import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  PROJECT_ROOT,
  SITE_URL,
  SECTIONS,
  DIRECTORY_DESCRIPTION,
  extractServiceArrays,
  allResources,
  lastMeaningfulSourceChange,
} from "./seo-data.mjs";

// These small text files are copied unchanged by Vite's public directory handling.
// JSON-LD is injected only into dist/public/index.html by the prerender step.
const arrays = extractServiceArrays();
const resources = allResources(arrays);
const publicDir = path.join(PROJECT_ROOT, "client/public");
mkdirSync(publicDir, { recursive: true });
const lastmod = lastMeaningfulSourceChange();
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}
  </url>
</urlset>
`;
writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap);

const overview = `# MeshMonitoring

> ${DIRECTORY_DESCRIPTION}

The homepage lists ${resources.length} resources across five sections. Listings link to independently operated external services; inclusion does not establish affiliation or guarantee availability. Some resources require an account or a configured radio network.

## Homepage sections

${SECTIONS.map((section) => `- [${section.title}](${SITE_URL}#${section.anchor}): ${arrays[section.key].length} directory listings.`).join("\n")}

## Full directory

- [Full directory text](${SITE_URL}llms-full.txt): All ${resources.length} listings with their descriptions and actual destination URLs.

These optional text summaries are provided for people and AI tools. They are not an official indexing guarantee or a replacement for the public homepage.
`;
writeFileSync(path.join(publicDir, "llms.txt"), overview);

const markdownText = (value) => value.replace(/([\\`*_[\]<>])/g, "\\$1").replace(/\r?\n/g, " ");
const full = `# MeshMonitoring — Full Resource Directory

Homepage: ${SITE_URL}

${DIRECTORY_DESCRIPTION}

This file is generated from the same five resource arrays used by the homepage. It contains ${resources.length} listings. Destination services are operated independently and can change or become unavailable; listing is not an endorsement, affiliation, or uptime guarantee. The descriptions below are the directory's descriptions, not independent verification of service claims. This optional text summary is for human and AI reference and does not guarantee indexing.

${SECTIONS.map((section) => {
  const cards = arrays[section.key];
  return `## ${section.title} (${cards.length} listings)\n\nHomepage section: ${SITE_URL}#${section.anchor}\n\n` + cards.map((card) => {
    const notes = [["Note", card.note, card.noteUrl], ["Additional note", card.note2, card.note2Url]].filter(([, text]) => text);
    return `### ${markdownText(card.title)}\n\n` +
      `- Resource ID: ${card.id}\n` +
      `- Location or context: ${markdownText(card.subtitle)}\n` +
      `- Category: ${markdownText(card.badge)}\n` +
      `- URL: ${card.url}\n\n` +
      `${markdownText(card.description)}\n` +
      notes.map(([label, text, url]) => `\n${label}: ${markdownText(text)}${url ? ` — ${url}` : ""}\n`).join("");
  }).join("\n");
}).join("\n")}`;
writeFileSync(path.join(publicDir, "llms-full.txt"), full.endsWith("\n") ? full : `${full}\n`);
console.log(`[seo] Generated sitemap (1 homepage URL${lastmod ? `; lastmod ${lastmod}` : ""}), llms.txt, and llms-full.txt (${resources.length} resources).`);
console.log(`[seo] ${SECTIONS.map((section) => `${section.key}=${arrays[section.key].length}`).join("; ")}`);
