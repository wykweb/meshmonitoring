import { build } from "esbuild";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  PROJECT_ROOT,
  extractServiceArrays,
  allResources,
  createDirectoryStructuredData,
  injectDirectoryStructuredData,
} from "./seo-data.mjs";

/**
 * Render the real application, not a second SEO-only template.
 * Browser effects do not execute during renderToString. The Wouter SSR path selects
 * the homepage without accessing browser location. No user agent detection or server
 * runtime is involved; dist/public remains a normal static deployment.
 */
export async function renderPage(ssrPath = "/") {
  const cacheRoot = path.join(PROJECT_ROOT, "node_modules/.cache");
  mkdirSync(cacheRoot, { recursive: true });
  const tempDir = mkdtempSync(path.join(cacheRoot, "meshmonitoring-prerender-"));
  const entryPath = path.join(tempDir, "homepage.mjs");
  try {
    await build({
      absWorkingDir: PROJECT_ROOT,
      stdin: {
        contents: `import React from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./client/src/App";
export function render(ssrPath) {
  return renderToString(<Router ssrPath={ssrPath}><App /></Router>);
}
`,
        resolveDir: PROJECT_ROOT,
        sourcefile: "prerender-entry.tsx",
        loader: "tsx",
      },
      outfile: entryPath,
      bundle: true,
      platform: "node",
      format: "esm",
      target: "node20",
      packages: "external",
      jsx: "automatic",
      alias: {
        "@": path.join(PROJECT_ROOT, "client/src"),
        "@shared": path.join(PROJECT_ROOT, "shared"),
        "@assets": path.join(PROJECT_ROOT, "attached_assets"),
      },
      define: {
        "process.env.NODE_ENV": '"production"',
        "import.meta.env.MODE": '"production"',
        "import.meta.env.PROD": "true",
        "import.meta.env.DEV": "false",
      },
      logLevel: "warning",
    });
    const { render } = await import(pathToFileURL(entryPath).href);
    return render(ssrPath);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

export const renderHomepage = () => renderPage("/");

const escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

/** Fail the build rather than silently ship a partial or non-linkable directory. */
export function assertResourceCoverage(markup, resources) {
  const expected = new Set(resources.map((resource) => resource.id));
  const rendered = [...markup.matchAll(/\bdata-resource-id="([^"]+)"/g)].map((match) => match[1]);
  const counts = new Map();
  for (const id of rendered) counts.set(id, (counts.get(id) ?? 0) + 1);
  const missing = [...expected].filter((id) => !counts.has(id));
  const duplicate = [...counts].filter(([, count]) => count !== 1).map(([id]) => id);
  const unknown = [...counts.keys()].filter((id) => !expected.has(id));
  if (missing.length || duplicate.length || unknown.length || rendered.length !== resources.length) {
    throw new Error(`Prerender coverage failure: expected ${resources.length} unique cards, found ${rendered.length}. Missing: ${missing.join(", ") || "none"}; duplicate: ${duplicate.join(", ") || "none"}; unknown: ${unknown.join(", ") || "none"}`);
  }
  const hrefs = new Set([...markup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((match) => match[1]));
  const nonLinkable = resources.filter((resource) => !hrefs.has(escapeHtml(resource.url))).map((resource) => resource.id);
  if (nonLinkable.length) throw new Error(`Prerender cards missing native destination anchors: ${nonLinkable.join(", ")}`);
  const missingDescriptions = resources.filter((resource) => !markup.includes(escapeHtml(resource.description))).map((resource) => resource.id);
  if (missingDescriptions.length) throw new Error(`Prerender cards missing their full descriptions: ${missingDescriptions.join(", ")}`);
}

export async function prerender(outputPath = path.join(PROJECT_ROOT, "dist/public/index.html")) {
  const arrays = extractServiceArrays();
  const resources = allResources(arrays);
  const html = readFileSync(outputPath, "utf8");
  const markup = await renderHomepage();
  assertResourceCoverage(markup, resources);

  // Vite starts with an empty mount element. Fail on unexpected structure instead of
  // using a greedy replacement that could erase another div, metadata, or tracking.
  const roots = [...html.matchAll(/<div\b[^>]*\bid\s*=\s*(["'])root\1[^>]*>\s*<\/div>/g)];
  if (roots.length !== 1) throw new Error(`Expected exactly one empty #root in Vite output, found ${roots.length}. Run vite build before prerender.`);
  const root = roots[0];
  const opening = root[0].slice(0, root[0].indexOf(">") + 1);
  let result = html.slice(0, root.index) + `${opening}${markup}</div>` + html.slice(root.index + root[0].length);
  result = injectDirectoryStructuredData(result, createDirectoryStructuredData(arrays));
  writeFileSync(outputPath, result.endsWith("\n") ? result : `${result}\n`);
  console.log(`[seo] Prerendered full App at /: ${resources.length} unique resources, native destinations, and full descriptions; generated Organization/WebSite/CollectionPage/ItemList JSON-LD.`);

  // Publish an explicit static error document. Unknown SPA paths also receive
  // noindex from NotFound after React runs; actual HTTP 404 status is host-controlled.
  const errorMarkup = await renderPage("/404");
  let errorHtml = html.slice(0, root.index) + `${opening}${errorMarkup}</div>` + html.slice(root.index + root[0].length);
  errorHtml = errorHtml
    .replace(/<title>[\s\S]*?<\/title>/i, "<title>Page Not Found — MeshMonitoring</title>")
    .replace(/(<meta\b[^>]*\bname="robots"[^>]*\bcontent=")[^"]*(")/i, '$1noindex, follow$2')
    .replace(/<link\b[^>]*\brel="canonical"[^>]*>/gi, "")
    .replace(/<script\b[^>]*\bid="directory-structured-data"[^>]*>[\s\S]*?<\/script>/i, "");
  const outputDir = path.dirname(outputPath);
  mkdirSync(path.join(outputDir, "404"), { recursive: true });
  writeFileSync(path.join(outputDir, "404.html"), `${errorHtml}\n`);
  writeFileSync(path.join(outputDir, "404/index.html"), `${errorHtml}\n`);
  console.log("[seo] Generated static /404.html and /404/ error documents with noindex, omitted from the sitemap.");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await prerender();
}
