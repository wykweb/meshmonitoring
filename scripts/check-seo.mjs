import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { PROJECT_ROOT, SITE_URL, extractServiceArrays, allResources } from "./seo-data.mjs";
import { assertResourceCoverage } from "./prerender.mjs";

const output = path.join(PROJECT_ROOT, "dist/public");
const read = (name) => readFileSync(path.join(output, name), "utf8");
const html = read("index.html");
const resources = allResources(extractServiceArrays());
assertResourceCoverage(html, resources);
assert.equal((html.match(/<h1\b/g) ?? []).length, 1, "Homepage must have one primary heading");
assert.equal((html.match(/<main\b/g) ?? []).length, 1, "Homepage must have one main landmark");
const canonicals = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"[^>]*>/g)];
assert.equal(canonicals.length, 1, "Homepage must have one canonical");
assert.equal(canonicals[0][1], SITE_URL);
assert.match(html, /<meta\b[^>]*\bname="robots"[^>]*\bcontent="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"/);
assert.ok(!/<meta\b[^>]*\bcontent="[^"]*noindex/i.test(html), "Homepage must not be noindex");
const schemaMatch = html.match(/<script\b[^>]*\bid="directory-structured-data"[^>]*>([\s\S]*?)<\/script>/);
assert.ok(schemaMatch, "Structured data must be present in initial HTML");
const graph = JSON.parse(schemaMatch[1])["@graph"];
assert.deepEqual(graph.map((node) => node["@type"]), ["Organization", "WebSite", "CollectionPage", "ItemList"]);
const list = graph.find((node) => node["@type"] === "ItemList");
assert.equal(list.numberOfItems, resources.length);
assert.equal(list.itemListElement.length, resources.length);
const byUrlAndName = new Set(list.itemListElement.map((item) => `${item.url}\n${item.name}\n${item.description}`));
for (const resource of resources) {
  assert.ok(byUrlAndName.has(`${resource.url}\n${resource.title}\n${resource.description}`), `Schema missing ${resource.id}`);
}
assert.equal((html.match(/<script\b[^>]*src="https:\/\/t\.meshmonitoring\.com\/mw\.js"/g) ?? []).length, 1);
assert.match(html, /<script\b[^>]*async[^>]*src="https:\/\/t\.meshmonitoring\.com\/mw\.js"/);
assert.ok(html.includes("googletagmanager.com/gtag/js?id=G-CY6R20VV9L"));
assert.ok(html.includes("/umami"));
assert.ok(!html.includes("%VITE_"), "Build must resolve analytics placeholders");

const sitemap = read("sitemap.xml");
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]), [SITE_URL]);
const modified = sitemap.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
if (modified) assert.ok(new Date(modified).getTime() <= Date.now(), "lastmod must not be in the future");

const robots = read("robots.txt");
// The maintained policy uses one shared group for named and wildcard crawlers.
const agents = [...robots.matchAll(/^User-agent:\s*(.+)$/gm)].map((match) => match[1].toLowerCase());
for (const name of ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "Claude-SearchBot", "ClaudeBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "*"]) {
  assert.ok(agents.includes(name.toLowerCase()), `Crawler policy missing ${name}`);
}
const rules = [...robots.matchAll(/^(Allow|Disallow):\s*(.+)$/gm)].map((match) => ({ allow: match[1] === "Allow", path: match[2] }));
const permitted = (urlPath) => {
  const matching = rules.filter((rule) => urlPath.startsWith(rule.path)).sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow));
  return matching[0]?.allow ?? true;
};
for (const urlPath of ["/", "/assets/app.js", "/assets/styles.css", "/llms.txt", "/llms-full.txt", "/404/"]) assert.ok(permitted(urlPath), `Public access blocked: ${urlPath}`);
assert.ok(!permitted("/__manus__/debug-collector.js"), "Debug endpoints must remain excluded");
assert.ok(robots.includes(`Sitemap: ${SITE_URL}sitemap.xml`));
for (const name of ["robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt"]) {
  assert.equal(read(name), readFileSync(path.join(PROJECT_ROOT, "client/public", name), "utf8"), `Stale build asset ${name}`);
}
const fullText = read("llms-full.txt");
for (const resource of resources) assert.ok(fullText.includes(`Resource ID: ${resource.id}\n`), `Text directory missing ${resource.id}`);
for (const name of ["404.html", "404/index.html"]) {
  const error = read(name);
  assert.match(error, /<meta\b[^>]*\bname="robots"[^>]*\bcontent="noindex, follow"/);
  assert.ok(!error.includes('id="directory-structured-data"'), "Error page must not carry homepage directory schema");
  assert.ok(!error.includes('rel="canonical"'), "Error page must not canonicalize to the homepage");
  assert.ok(!error.includes("data-resource-id="), "Error page must not expose homepage listings");
  assert.match(error, /<a\b[^>]*href="\/"/);
}
console.log(`[seo] PASS: ${resources.length} unique initial-HTML listings and schema entries, crawlable links, metadata, open public crawler policy, sitemap, text exports, preserved trackers, and noindex error documents.`);
