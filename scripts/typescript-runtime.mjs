import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const localRequire = createRequire(import.meta.url);
const version = "5.6.3";

// The existing README workflow intentionally does not install project dependencies.
// Prefer the project's pinned parser; bootstrap only in an actual Actions runner.
function loadTypeScript() {
  try {
    return localRequire("typescript");
  } catch (error) {
    if (error.code !== "MODULE_NOT_FOUND" || process.env.GITHUB_ACTIONS !== "true") throw error;
  }

  const cache = path.join(tmpdir(), `meshmonitoring-typescript-${version}`);
  const cachedRequire = createRequire(path.join(cache, "package.json"));
  let ts;
  try { ts = cachedRequire("typescript"); } catch (error) {
    if (error.code !== "MODULE_NOT_FOUND") throw error;
  }
  if (ts?.version === version) return ts;

  mkdirSync(cache, { recursive: true });
  console.log(`[readme] Installing pinned TypeScript ${version} in the runner's temporary directory.`);
  execFileSync("npm", ["install", "--prefix", cache, "--no-save", "--no-package-lock", "--ignore-scripts", "--no-audit", "--no-fund", `typescript@${version}`], { stdio: "inherit", timeout: 120_000 });
  ts = cachedRequire("typescript");
  if (ts.version !== version) throw new Error(`Expected TypeScript ${version}; found ${ts.version}`);
  return ts;
}

export default loadTypeScript();
