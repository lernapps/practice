// Site-build integration tests (run by `npm run check` after `npm ci` + `npm run build`) for the static no-npx agent
// bundle (scripts/build-agent-bundle.mjs) and local browser player (scripts/build-player.mjs + player/player.ts).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { inspectZip, unpackZipMemory } from "../../actions/lib/zip-core.ts";
import { buildZip } from "../zip-builder.ts";

const root = new URL("../..", import.meta.url).pathname;

function makeTempDir(prefix: string): string {
  const dir = join(tmpdir(), `${prefix}-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`);
  mkdirSync(dir, { recursive: true });
  return dir;
}

describe("no-npx agent bundle (scripts/build-agent-bundle.mjs)", () => {
  it("generates guide, exact Format 1 schema, references, minimal example, starter-kit.md and kit ZIP", () => {
    const out = makeTempDir("practice-agent");
    try {
      execFileSync(process.execPath, [join(root, "scripts/build-agent-bundle.mjs"), out], { stdio: "pipe" });
      const agent = join(out, "agent");
      assert.ok(existsSync(join(agent, "guide.md")));
      assert.ok(existsSync(join(agent, "starter-kit.md")));
      assert.ok(existsSync(join(agent, "explainer.v1.schema.json")));
      assert.ok(existsSync(join(agent, "blocks.v1.schema.json")));
      assert.ok(existsSync(join(agent, "question.v1.schema.json")));
      assert.ok(existsSync(join(agent, "text.v1.schema.json")));
      assert.ok(existsSync(join(agent, "references/explainer-blocks.md")));
      assert.ok(existsSync(join(agent, "references/practice-photos.md")));
      assert.ok(existsSync(join(agent, "minimal/src/app.yaml")));
      assert.ok(existsSync(join(agent, "lernapps-practice-kit.zip")));

      const schema = JSON.parse(readFileSync(join(agent, "explainer.v1.schema.json"), "utf8")) as { $id?: string };
      assert.equal(schema.$id, "urn:lernapps:schema:explainer.v1");

      const guide = readFileSync(join(agent, "guide.md"), "utf8");
      assert.match(guide, /https:\/\/lernapps\.net\/practice\/open\//);
      assert.match(guide, /explainer\.v1\.schema\.json/);

      // The starter kit ZIP must be a valid ZIP archive
      const kitBytes = readFileSync(join(agent, "lernapps-practice-kit.zip"));
      assert.equal(kitBytes.readUInt32LE(0), 0x04034b50);
      assert.ok(kitBytes.length > 10_000);
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});

describe("local browser player (scripts/build-player.mjs)", () => {
  it("bundles a Node-free player.js and generates DE/EN /open/ pages that process minimal fixture ZIP", async () => {
    const out = makeTempDir("practice-player");
    try {
      execFileSync(process.execPath, [join(root, "scripts/build-player.mjs"), out], { stdio: "pipe" });
      assert.ok(existsSync(join(out, "open/index.html")));
      assert.ok(existsSync(join(out, "en/open/index.html")));
      assert.ok(existsSync(join(out, "open/player.js")));

      const js = readFileSync(join(out, "open/player.js"), "utf8");
      assert.ok(!/from\s*["']node:|import\s*\(\s*["']node:/.test(js), "player.js must not import node:*");

      const deHtml = readFileSync(join(out, "open/index.html"), "utf8");
      assert.match(deHtml, /lang="de"/);
      assert.match(deHtml, /data-dropzone/);
      assert.match(deHtml, /data-download-html/);
      assert.match(deHtml, /data-library-list/);

      const enHtml = readFileSync(join(out, "en/open/index.html"), "utf8");
      assert.match(enHtml, /lang="en"/);

      // Import the built player module and run processZip on the minimal fixture ZIP
      const mod = (await import(join(out, "open/player.js"))) as {
        processZip: (
          bytes: Uint8Array,
          lang?: "de" | "en",
        ) => Promise<
          { ok: true; title: string; slug: string; pageCount: number; html: string } | { ok: false; problems: string[] }
        >;
      };
      const minimalDir = join(root, "test/fixtures/minimal/src");
      const zip = buildZip([
        { name: "src/app.yaml", data: readFileSync(join(minimalDir, "app.yaml")) },
        { name: "src/kapitel/chapter.yaml", data: readFileSync(join(minimalDir, "kapitel/chapter.yaml")) },
        { name: "src/kapitel/seite.yaml", data: readFileSync(join(minimalDir, "kapitel/seite.yaml")) },
      ]);
      assert.deepEqual(inspectZip(zip).problems, []);
      assert.deepEqual((await unpackZipMemory(zip)).problems, []);

      const result = await mod.processZip(zip, "de");
      assert.equal(result.ok, true, result.ok ? "" : result.problems.join("\n"));
      if (!result.ok) return;
      assert.equal(result.pageCount, 1);
      assert.match(result.html, /<!DOCTYPE html>/);
      assert.match(result.html, /connect-src 'none'/);
      assert.match(result.html, /explainer-single-pages/);
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});
