// Generates the static no-npx agent bundle under `_site/agent/` from the installed @lernapps/tooling,
// @lernapps/app-templates and this repository's own skills and minimal fixture (single source of truth, no duplication):
//   - _site/agent/ablauf.md                   the one procedure: rules, a table of files per phase (relative links), the phases
//   - _site/agent/validate.mjs                self-contained local validator CLI (node validate.mjs src/ | app.zip)
//   - _site/agent/skills/<name>/...           verbatim skills & references from practice + @lernapps/tooling
//   - _site/agent/minimal/src/...             working minimal explainer example
//   - _site/agent/lernapps-practice-kit.zip   downloadable ZIP with guide, validate.mjs, skills and minimal example
//
//   node scripts/build-agent-bundle.mjs _site
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crc32, deflateRawSync } from "node:zlib";
import { build } from "vite";
import { stripCodingAgent } from "./strip-coding-agent.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(process.argv[2] ?? join(ROOT, "_site"));
const agentDir = join(outDir, "agent");
const require = createRequire(import.meta.url);

const toolingDir = (() => {
  const override = process.env.TOOLING_DIR;
  if (override && existsSync(join(override, "skills"))) return resolve(override);
  return dirname(require.resolve("@lernapps/tooling/package.json"));
})();

function resolveExplainerBrowser() {
  const override = process.env.EXPLAINER_BROWSER_PATH;
  if (override && existsSync(override)) return resolve(override);
  try {
    return require.resolve("@lernapps/app-templates/explainer/browser");
  } catch {
    const sibling = resolve(ROOT, "../app-templates/dist/explainer-browser.mjs");
    if (existsSync(sibling)) return sibling;
    throw new Error(
      "Could not resolve @lernapps/app-templates/explainer/browser. Install an @lernapps/app-templates version that exports it, or set EXPLAINER_BROWSER_PATH.",
    );
  }
}

const prefix = process.env.SITE_PATH_PREFIX ?? "/practice/";
const BASE = `https://lernapps.net${prefix}agent`;
const OPEN_URL = `https://lernapps.net${prefix}open/`;



/** Minimal deterministic ZIP builder (stored/deflate) with zero external dependencies. */
function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBytes = Buffer.from(name, "utf8");
    const raw = Buffer.isBuffer(data) ? data : Buffer.from(data);
    const compressed = deflateRawSync(raw);
    const useDeflate = compressed.length < raw.length;
    const body = useDeflate ? compressed : raw;
    const method = useDeflate ? 8 : 0;
    const sum = crc32(raw) >>> 0;

    const local = Buffer.alloc(30 + nameBytes.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(sum, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(nameBytes.length, 26);
    local.writeUInt16LE(0, 28);
    nameBytes.copy(local, 30);

    const central = Buffer.alloc(46 + nameBytes.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE((3 << 8) | 20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(sum, 16);
    central.writeUInt32LE(body.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(nameBytes.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38);
    central.writeUInt32LE(offset, 42);
    nameBytes.copy(central, 46);

    localParts.push(local, body);
    centralParts.push(central);
    offset += local.length + body.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

function readdirSyncSafe(path) {
  try {
    readdirSync(path);
    return true;
  } catch {
    return false;
  }
}

function collectFiles(dir, base = dir) {
  const found = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (existsSync(full) && readdirSyncSafe(full)) {
      found.push(...collectFiles(full, base));
    } else {
      found.push({
        name: relative(base, full).replaceAll("\\", "/"),
        data: readFileSync(full),
      });
    }
  }
  return found;
}

/** Copies a skill folder (SKILL.md + Markdown references, excluding files not relevant in no-npx mode). */
function copySkill(sourceDir, targetName) {
  if (!existsSync(sourceDir)) throw new Error(`missing skill source: ${sourceDir}`);
  const destDir = join(agentDir, "skills", targetName);
  mkdirSync(destDir, { recursive: true });
  for (const file of collectFiles(sourceDir)) {
    if (!/\.(md|svg)$/.test(file.name)) continue;
    const out = join(destDir, file.name);
    mkdirSync(dirname(out), { recursive: true });
    if (file.name.endsWith(".svg")) {
      writeFileSync(out, file.data);
      continue;
    }
    // a file that is for a coding agent only as a whole stays as a stub, so that no link of a skill leads nowhere
    const text = stripCodingAgent(file.data.toString("utf8"));
    writeFileSync(out, text.trim() === "" ? "Gilt nur mit Shell und Projektordner, auf diesem Weg nicht.\n" : text);
  }
}

mkdirSync(join(agentDir, "skills"), { recursive: true });
mkdirSync(join(agentDir, "minimal"), { recursive: true });

// 1. Guide (phase-driven checklist linking the individual skills)
// The source links relative (skills/…, minimal/…, validate.mjs); the page links absolute, with the preview's prefix, so
// that a link resolves wherever the assistant read the page. The same path below /agent/ is the path in the kit ZIP.
const fill = (file) =>
  readFileSync(join(ROOT, "guidance/agent", file), "utf8")
    .replace(/\]\(((?:skills|minimal)\/[^)\s]+|validate\.mjs|plan\.md)\)/g, (_, path) => `](${BASE}/${path})`)
    .replaceAll("{{BASE}}", BASE)
    .replaceAll("{{OPEN_URL}}", OPEN_URL);
writeFileSync(join(agentDir, "ablauf.md"), fill("ablauf.md"));
// The plan of the npx path, without what holds only for a coding agent and without its front matter (read by hooks)
writeFileSync(
  join(agentDir, "plan.md"),
  stripCodingAgent(readFileSync(join(ROOT, "guidance/plan-template.md"), "utf8")).replace(/^---\n[\s\S]*?\n---\n+/, ""),
);

// 2. Self-contained local validator CLI (`node validate.mjs src/ | app.zip`), zero npm/npx dependencies
const explainerBrowserPath = resolveExplainerBrowser();
await build({
  root: ROOT,
  configFile: false,
  logLevel: "warn",
  resolve: {
    alias: [{ find: "@lernapps/app-templates/explainer/browser", replacement: explainerBrowserPath }],
  },
  build: {
    outDir: agentDir,
    emptyOutDir: false,
    minify: true,
    target: "node22",
    lib: {
      entry: join(ROOT, "scripts/agent-validate.ts"),
      formats: ["es"],
      fileName: () => "validate.mjs",
    },
    rolldownOptions: {
      external: [/^node:/],
      output: {
        codeSplitting: false,
      },
    },
  },
});

// 3. Verbatim skills from this repo and @lernapps/tooling (single source of truth; relative links stay intact)
copySkill(join(ROOT, "skills/process/lernapps-practice-explore"), "lernapps-practice-explore");
copySkill(join(ROOT, "skills/process/lernapps-practice-plan"), "lernapps-practice-plan");
copySkill(join(ROOT, "skills/content/lernapps-practice-photos"), "lernapps-practice-photos");
copySkill(join(toolingDir, "skills/content/lernapps-content-research"), "lernapps-content-research");
copySkill(join(toolingDir, "skills/archetypes/lernapps-explainer-design"), "lernapps-explainer-design");
copySkill(join(toolingDir, "skills/content/lernapps-exercise-patterns"), "lernapps-exercise-patterns");
copySkill(join(toolingDir, "skills/archetypes/lernapps-explainer"), "lernapps-explainer");
copySkill(join(toolingDir, "skills/content/lernapps-content-questions"), "lernapps-content-questions");
copySkill(join(toolingDir, "skills/archetypes/lernapps-explainer-self-assessment"), "lernapps-explainer-self-assessment");

// 4. Minimal working example
const minimalSrc = join(ROOT, "test/fixtures/minimal/src");
cpSync(minimalSrc, join(agentDir, "minimal/src"), { recursive: true });

// 5. Downloadable starter kit ZIP (guide + validate.mjs + all skills + minimal example)
const kitEntries = collectFiles(agentDir)
  .filter((f) => f.name !== "lernapps-practice-kit.zip" && f.name !== "index.html")
  .map((f) => ({ name: `lernapps-practice-kit/agent/${f.name}`, data: f.data }));
const kitZip = buildZip(kitEntries);
writeFileSync(join(agentDir, "lernapps-practice-kit.zip"), kitZip);

console.log(
  `agent-bundle: wrote _site/agent/ (${kitEntries.length} files, kit ZIP ${(kitZip.length / 1024).toFixed(1)} kB)`,
);
