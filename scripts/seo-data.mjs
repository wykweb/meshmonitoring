import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "./typescript-runtime.mjs";

export const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SITE_URL = "https://meshmonitoring.com/";
export const STRUCTURED_DATA_ID = "directory-structured-data";
export const DIRECTORY_DESCRIPTION = "Community directory of Meshtastic and MeshCore monitoring feeds, maps, dashboards, software, regional communities, and articles in Canada, the USA, and beyond.";

// Titles and anchors describe the existing homepage sections, not separate routes.
export const SECTIONS = [
  { key: "coreServices", title: "Canada Core Services", anchor: "canada" },
  { key: "communityServices", title: "Community Networks and Services", anchor: "community" },
  { key: "resourceServices", title: "Mesh Tools and Resources", anchor: "resources" },
  { key: "usaServices", title: "USA Regional Mesh Communities", anchor: "usa" },
  { key: "articleServices", title: "Community Articles", anchor: "articles" },
];

const CRITICAL_FIELDS = ["id", "title", "subtitle", "description", "url", "badge", "badgeColor", "tag"];
const URL_FIELDS = new Set(["url", "noteUrl", "note2Url", "qrCode", "qrLink"]);

/**
 * Extract the five ServiceCard arrays without executing Home.tsx.
 * Returns { coreServices, communityServices, resourceServices, usaServices, articleServices }.
 * Every non-icon property must be a plain string literal or no-substitution template.
 * Unsupported expressions, spreads, computed keys, duplicate IDs, and missing fields fail closed.
 * An alternate sourcePath can be supplied by README generators and validation tests.
 */
export function extractServiceArrays(sourcePath = path.join(PROJECT_ROOT, "client/src/pages/Home.tsx")) {
  const source = readFileSync(sourcePath, "utf8");
  const file = ts.createSourceFile(sourcePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (file.parseDiagnostics.length) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(file.parseDiagnostics, {
      getCanonicalFileName: (name) => name,
      getCurrentDirectory: () => PROJECT_ROOT,
      getNewLine: () => "\n",
    }));
  }
  const arrays = {};
  const keys = new Set(SECTIONS.map((section) => section.key));
  const ids = new Set();
  const fail = (node, message) => {
    const location = file.getLineAndCharacterOfPosition(node.getStart(file));
    throw new Error(`${sourcePath}:${location.line + 1}:${location.character + 1}: ${message}`);
  };

  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || !keys.has(declaration.name.text)) continue;
      const key = declaration.name.text;
      if (Object.hasOwn(arrays, key)) fail(declaration, `Duplicate directory array ${key}`);
      if (!declaration.initializer || !ts.isArrayLiteralExpression(declaration.initializer)) {
        fail(declaration, `${key} must be a literal array`);
      }
      if (!declaration.initializer.elements.length) fail(declaration, `${key} must not be empty`);
      arrays[key] = declaration.initializer.elements.map((element, index) => {
        if (!ts.isObjectLiteralExpression(element)) fail(element, `${key}[${index}] must be a literal object`);
        const card = {};
        const propertyNames = new Set();
        for (const property of element.properties) {
          if (!ts.isPropertyAssignment(property)) fail(property, "Only explicit property assignments are supported; no spreads, methods, or shorthand");
          if (!ts.isIdentifier(property.name) && !ts.isStringLiteral(property.name)) fail(property, "Computed property names are unsupported");
          const name = property.name.text;
          if (propertyNames.has(name)) fail(property, `Duplicate property ${name}`);
          propertyNames.add(name);
          if (name === "icon") continue;
          if (!ts.isStringLiteral(property.initializer) && !ts.isNoSubstitutionTemplateLiteral(property.initializer)) {
            fail(property, `${key}[${index}].${name} must be a plain string literal`);
          }
          if (["__proto__", "prototype", "constructor"].includes(name)) fail(property, `Unsupported property ${name}`);
          card[name] = property.initializer.text;
          if (URL_FIELDS.has(name)) {
            let url;
            try { url = new URL(card[name]); } catch { fail(property, `Invalid URL in ${name}`); }
            if (!["https:", "http:"].includes(url.protocol)) fail(property, `Only absolute HTTP(S) URLs are supported in ${name}`);
          }
        }
        for (const name of CRITICAL_FIELDS) {
          if (typeof card[name] !== "string" || !card[name].trim()) fail(element, `${key}[${index}] is missing critical field ${name}`);
        }
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.id)) fail(element, `Resource ID must be kebab-case: ${card.id}`);
        if (ids.has(card.id)) fail(element, `Duplicate resource ID ${card.id}`);
        ids.add(card.id);
        return card;
      });
    }
  }
  for (const key of keys) {
    if (!Object.hasOwn(arrays, key)) throw new Error(`Missing directory array ${key} in ${sourcePath}`);
  }
  return arrays;
}

export function allResources(arrays) {
  return SECTIONS.flatMap((section) => arrays[section.key]);
}

export function createDirectoryStructuredData(arrays) {
  const resources = allResources(arrays);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: "MeshMonitoring",
        url: SITE_URL,
        description: "Community mesh network resource directory.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: "MeshMonitoring",
        url: SITE_URL,
        description: DIRECTORY_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}#organization` },
      },
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}#webpage`,
        name: "MeshMonitoring — Meshtastic and MeshCore Resource Directory",
        url: SITE_URL,
        description: DIRECTORY_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}#website` },
        publisher: { "@id": `${SITE_URL}#organization` },
        mainEntity: { "@id": `${SITE_URL}#directory` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}#directory`,
        name: "MeshMonitoring Resource Directory",
        description: DIRECTORY_DESCRIPTION,
        numberOfItems: resources.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: resources.map((resource, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: resource.title,
          description: resource.description,
          url: resource.url,
          item: {
            "@type": "WebPage",
            name: resource.title,
            description: resource.description,
            url: resource.url,
          },
        })),
      },
    ],
  };
}

/** Escape JSON for safe embedding inside an HTML script element. */
export function serializeStructuredData(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

/** Preserve every other HTML byte, including all analytics scripts. */
export function injectDirectoryStructuredData(html, data) {
  const scripts = [...html.matchAll(/(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)/gi)];
  const matches = scripts.filter((match) => /\bid\s*=\s*(["'])directory-structured-data\1/i.test(match[1]));
  if (matches.length !== 1) throw new Error(`Expected exactly one <script id="${STRUCTURED_DATA_ID}" type="application/ld+json"> marker; found ${matches.length}`);
  const match = matches[0];
  if (!/\btype\s*=\s*(["'])application\/ld\+json\1/i.test(match[1])) throw new Error("Directory structured-data marker must have type application/ld+json");
  const replacement = `${match[1]}${serializeStructuredData(data)}${match[3]}`;
  return html.slice(0, match.index) + replacement + html.slice(match.index + match[0].length);
}

/**
 * Use the last committed frontend/content change, not a build timestamp or a hardcoded date.
 * Generated assets/scripts do not advance lastmod by themselves. Without Git history, omit it.
 * Never publish a future date even if a commit has an incorrect clock.
 */
export function lastMeaningfulSourceChange(root = PROJECT_ROOT) {
  try {
    const value = execFileSync("git", ["log", "-1", "--format=%cI", "--", "client/src", "client/index.html", "shared"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    const date = new Date(value);
    if (!value || !Number.isFinite(date.getTime()) || date.getTime() > Date.now()) {
      console.warn("[seo] No valid non-future source commit timestamp; omitting sitemap lastmod.");
      return null;
    }
    return date.toISOString().slice(0, 10);
  } catch {
    console.warn("[seo] Git source history unavailable; omitting sitemap lastmod.");
    return null;
  }
}
