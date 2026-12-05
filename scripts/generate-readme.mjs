#!/usr/bin/env node
/**
 * Regenerate only README.md's Listed Resources block from Home.tsx.
 * Run: node scripts/generate-readme.mjs
 * Card data uses the shared TypeScript AST extractor; group memberships are
 * read from the same source rather than copied IDs or hardcoded line ranges.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "./typescript-runtime.mjs";
import { extractServiceArrays } from "./seo-data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOME_TSX = join(ROOT, "client/src/pages/Home.tsx");
const README = join(ROOT, "README.md");
const source = ts.createSourceFile(HOME_TSX, readFileSync(HOME_TSX, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const pools = extractServiceArrays(HOME_TSX);
const allCards = Object.values(pools).flat();
const declarations = new Map();

function visit(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
    const entries = declarations.get(node.name.text) || [];
    entries.push(node.initializer);
    declarations.set(node.name.text, entries);
  }
  ts.forEachChild(node, visit);
}
visit(source);

// Repeated named lists are allowed only when their memberships are identical.
function readMembership(name, extract) {
  const initializers = declarations.get(name);
  if (!initializers?.length) throw new Error(`Missing Home.tsx group definition: ${name}`);
  const lists = initializers.map(extract);
  if (lists.some(ids => JSON.stringify(ids) !== JSON.stringify(lists[0]))) {
    throw new Error(`Conflicting Home.tsx group definitions: ${name}`);
  }
  if (new Set(lists[0]).size !== lists[0].length) throw new Error(`Duplicate IDs in group definition: ${name}`);
  return lists[0];
}

function groupIds(name) {
  return readMembership(name, node => {
    if (!ts.isArrayLiteralExpression(node)) throw new Error(`${name} must be a literal ID array`);
    return node.elements.map(element => {
      if (!ts.isStringLiteral(element)) throw new Error(`${name} contains a non-literal ID`);
      return element.text;
    });
  });
}

function isCardId(node) {
  return ts.isPropertyAccessExpression(node) && node.name.text === "id";
}

// Canada's dedicated groups currently use filter callbacks rather than named
// ID arrays. Read their literal .includes(c.id) / c.id === "..." memberships.
function filterIds(name) {
  return readMembership(name, node => {
    if (!ts.isCallExpression(node) || !ts.isPropertyAccessExpression(node.expression) || node.expression.name.text !== "filter") {
      throw new Error(`${name} must be a filter expression`);
    }
    const ids = [];
    function collect(child) {
      if (ts.isBinaryExpression(child) && child.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken) {
        if (isCardId(child.left) && ts.isStringLiteral(child.right)) ids.push(child.right.text);
        else if (isCardId(child.right) && ts.isStringLiteral(child.left)) ids.push(child.left.text);
      }
      if (ts.isCallExpression(child) && ts.isPropertyAccessExpression(child.expression) && child.expression.name.text === "includes" && isCardId(child.arguments[0])) {
        const array = child.expression.expression;
        if (!ts.isArrayLiteralExpression(array) || array.elements.some(element => !ts.isStringLiteral(element))) {
          throw new Error(`${name} must use literal ID memberships`);
        }
        ids.push(...array.elements.map(element => element.text));
      }
      ts.forEachChild(child, collect);
    }
    collect(node);
    if (!ids.length) throw new Error(`No literal ID memberships found in ${name}`);
    return ids;
  });
}

// Escape literal data rather than truncating on quotes, pipes, or apostrophes.
function cell(value = "") {
  return String(value).replace(/[\\`*_[\]<>|]/g, "\\$&").replace(/\r\n|\r|\n/g, "<br>");
}
function link(card) {
  const label = card.tag || new URL(card.url).hostname.replace(/^www\./, "");
  const url = card.url.replace(/[\s<>()[\]|]/g, character => encodeURIComponent(character));
  return `[${cell(label)}](${url})`;
}
function cardRow(card, article = false) {
  const values = [cell(card.title), link(card)];
  if (article) values.push(cell(card.note || ""));
  values.push(cell(card.description || card.subtitle || ""));
  return `| ${values.join(" | ")} |`;
}

const sections = [];
const assigned = new Map(Object.keys(pools).map(key => [key, new Set()]));
function addSection(poolName, heading, cards, article = false) {
  if (!cards.length) return;
  const pool = new Map(pools[poolName].map(card => [card.id, card]));
  const seen = assigned.get(poolName);
  for (const card of cards) {
    if (pool.get(card.id) !== card) throw new Error(`Cross-pool card in ${heading}: ${card.id}`);
    if (seen.has(card.id)) throw new Error(`Card listed more than once in ${poolName}: ${card.id}`);
    seen.add(card.id);
  }
  sections.push({ poolName, heading, cards, article });
}
function addIds(poolName, heading, ids, sourceOrder = false) {
  const pool = pools[poolName];
  const byId = new Map(pool.map(card => [card.id, card]));
  // A group can reference an ID absent from this pool (e.g. a community
  // analyzer referenced by a USA region). Never resolve it in another pool.
  const cards = sourceOrder ? pool.filter(card => ids.includes(card.id)) : ids.map(id => byId.get(id)).filter(Boolean);
  addSection(poolName, heading, cards);
}
function unassigned(poolName) {
  return pools[poolName].filter(card => !assigned.get(poolName).has(card.id));
}

addIds("coreServices", "Canada — PotatoMesh", filterIds("potatoCards"), true);
addIds("coreServices", "Canada — Alberta MeshCore", filterIds("albertaCards"), true);
const remainingCore = unassigned("coreServices");
addSection("coreServices", "Canada — Firehose Feeds", remainingCore.filter(card => card.badge === "Firehose"));
addSection("coreServices", "Canada — Chat Streams", remainingCore.filter(card => card.badge === "Chat"));
addSection("coreServices", "Canada — Maps & Analysis", remainingCore.filter(card => !["Firehose", "Chat"].includes(card.badge)));

const communityGroups = [
  ["Canadaverse Network", "canadaverseIds"],
  ["Regional Communities", "regionalIds"],
  ["CedarMesh — GTA+", "cedarMeshIds"],
  ["MeshCore Canada", "meshcoreCanadaIds"],
  ["Canadaverse Extended", "canadaverseExtIds"],
  ["Krabs Lagoon", "krabsLagoonIds"],
  ["MeshCore Beacon", "beaconIds"],
  ["YYC Calgary — CoreScope", "yycCorescopeIds"],
  ["CoreScope Analyzers — Canada", "corescopeCanadaIds"],
  ["CoreScope Analyzers — USA", "corescopeUSAIds"],
  ["Social & Chat", "socialIds"],
];
for (const [heading, name] of communityGroups) addIds("communityServices", heading, groupIds(name));
addSection("communityServices", "More Community Resources", unassigned("communityServices"));

addSection("resourceServices", "Mesh Tools & Resources", pools.resourceServices);

const usaGroups = [
  ["New York Networks", "newYorkIds"],
  ["Adjacent NY Meshes", "adjacentNYIds"],
  ["Mid-Atlantic — PA / NJ / CT / DE", "midAtlanticIds"],
  ["New England", "newEnglandIds"],
  ["Pacific Northwest", "pnwIds"],
  ["Florida — Are You Meshing With Us?", "floridaIds"],
  ["Southeast USA — TN / NC / GA", "southeastIds"],
  ["Texas", "texasIds"],
  ["Nevada — Las Vegas", "nevadaIds"],
  ["Nebraska", "nebraskaIds"],
];
for (const [heading, name] of usaGroups) addIds("usaServices", `USA — ${heading}`, groupIds(name), true);
const remainingUSA = unassigned("usaServices");
addSection("usaServices", "USA — Community Hubs", remainingUSA.filter(card => card.badge === "Community"));
addSection("usaServices", "USA — MeshView & Map Viewers", remainingUSA.filter(card => !["MeshMonitor", "MeshInfo", "Community"].includes(card.badge)));
addSection("usaServices", "USA — MeshMonitor Instances", remainingUSA.filter(card => card.badge === "MeshMonitor"));
addSection("usaServices", "USA — MeshInfo Instances", remainingUSA.filter(card => card.badge === "MeshInfo"));

addSection("articleServices", "Community Articles", pools.articleServices, true);

// Validate real emitted rows, not just the number of objects extracted.
const emitted = sections.flatMap(section => section.cards);
if (new Set(allCards.map(card => card.id)).size !== allCards.length) throw new Error("Duplicate source card IDs");
if (new Set(emitted.map(card => card.id)).size !== emitted.length) throw new Error("Duplicate README card rows");
for (const [poolName, cards] of Object.entries(pools)) {
  const missing = cards.filter(card => !assigned.get(poolName).has(card.id));
  if (missing.length) throw new Error(`Missing README rows in ${poolName}: ${missing.map(card => card.id).join(", ")}`);
}
if (emitted.length !== allCards.length) throw new Error(`README row count ${emitted.length} differs from source ${allCards.length}`);

const blocks = sections.map(({ heading, cards, article }) => {
  const columns = article ? ["Article", "URL", "Author", "Description"] : ["Service", "URL", "Description"];
  return `### ${heading}\n\n| ${columns.join(" | ")} |\n|${"---|".repeat(columns.length)}\n${cards.map(card => cardRow(card, article)).join("\n")}\n`;
});
const listedResourcesBlock = `## Listed Resources\n\n${blocks.join("\n")}\n`;
const tableRows = listedResourcesBlock.split("\n").filter(line => line.startsWith("| "));
if (tableRows.length - sections.length !== allCards.length) throw new Error("Rendered Markdown row coverage failed");

const readme = readFileSync(README, "utf8");
const startMarker = "## Listed Resources\n";
const endMarker = "\n---\n\n## Submit a Resource";
const start = readme.indexOf(startMarker);
const end = readme.indexOf(endMarker, start);
if (start === -1 || end === -1) throw new Error("README Listed Resources block markers not found");
if (readme.indexOf(startMarker, start + startMarker.length) !== -1) throw new Error("Multiple Listed Resources blocks in README");
const updated = readme.slice(0, start) + listedResourcesBlock + readme.slice(end);
if (updated !== readme) writeFileSync(README, updated, "utf8");
console.log(`README.md ${updated === readme ? "unchanged" : "updated"} — ${emitted.length} unique card rows across ${sections.length} groups (${Object.entries(pools).map(([name, cards]) => `${name}: ${cards.length}`).join(", ")}).`);
