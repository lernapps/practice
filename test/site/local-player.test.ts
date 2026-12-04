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
  it("generates phase checklist guide, exact Format 1 schemas, verbatim skills, minimal example, starter-kit.md and kit ZIP", () => {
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
      assert.ok(existsSync(join(agent, "minimal/src/app.yaml")));
      assert.ok(existsSync(join(agent, "lernapps-practice-kit.zip")));

      const schema = JSON.parse(readFileSync(join(agent, "explainer.v1.schema.json"), "utf8")) as { $id?: string };
      assert.equal(schema.$id, "urn:lernapps:schema:explainer.v1");

      const prefix = process.env.SITE_PATH_PREFIX ?? "/practice/";
      const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const guide = readFileSync(join(agent, "guide.md"), "utf8");
      assert.match(guide, new RegExp(`https:\\/\\/lernapps\\.net${escapedPrefix}open\\/`));
      assert.match(guide, /explainer\.v1\.schema\.json/);
      assert.match(guide, /## Pflichtregel:/);
      assert.match(guide, /Material-Inventur/);
      assert.match(guide, /Material-Abgleich/);
      assert.match(guide, /## Phase 1: Explore/);
      assert.match(guide, /## Phase 2: Plan/);
      assert.match(guide, /## Phase 3: Code/);
      assert.match(guide, /## Phase 4:/);

      assert.ok(existsSync(join(agent, "minimal.md")));
      // Every linked agent URL in guide.md must resolve to an emitted file under _site/agent/
      const links = [
        ...guide.matchAll(new RegExp(`https:\\/\\/lernapps\\.net${escapedPrefix}agent\\/([a-zA-Z0-9_./-]+)`, "g")),
      ].map((m) => m[1]!);
      assert.ok(links.length >= 12, `expected linked skills in guide.md, got ${links.length}`);
      for (const rel of links) {
        assert.ok(existsSync(join(agent, rel)), `guide.md links missing file: agent/${rel}`);
        assert.ok(!rel.endsWith(".yaml"), `avoid raw .yaml web URL in guide.md (use minimal.md): ${rel}`);
      }
      for (const line of guide.split("\n").filter((l) => l.startsWith("- [ ]"))) {
        const urls = new Set([...line.matchAll(/https:\/\/[^\s)\]`>]+/g)].map((m) => m[0]));
        assert.ok(urls.size <= 5, `too many URLs (${urls.size}) in one checklist bullet: ${line}`);
      }

      // Key didactic skills must be present verbatim
      for (const skill of [
        "skills/lernapps-practice-explore/SKILL.md",
        "skills/lernapps-practice-plan/SKILL.md",
        "skills/lernapps-practice-photos/SKILL.md",
        "skills/lernapps-practice-photos/references/aufgabentypen.md",
        "skills/lernapps-explainer-design/SKILL.md",
        "skills/lernapps-explainer-design/references/rules.md",
        "skills/lernapps-exercise-patterns/SKILL.md",
        "skills/lernapps-exercise-patterns/references/page-structures.md",
        "skills/lernapps-content-questions/SKILL.md",
        "skills/lernapps-explainer/SKILL.md",
        "skills/lernapps-explainer-self-assessment/SKILL.md",
      ]) {
        assert.ok(existsSync(join(agent, skill)), `missing skill: ${skill}`);
      }

      // The starter kit ZIP must be a valid ZIP archive
      const kitBytes = readFileSync(join(agent, "lernapps-practice-kit.zip"));
      assert.equal(kitBytes.readUInt32LE(0), 0x04034b50);
      assert.ok(kitBytes.length > 20_000);
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});

interface DidacticHint {
  rule: string;
  where: string;
  found: string;
  fix: string;
}

describe("local browser player (scripts/build-player.mjs)", () => {
  it("bundles a Node-free player.js, renders DE/EN /open/ pages and reports didactic hints cleanly", async () => {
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
      assert.match(deHtml, /data-hints/);
      assert.match(deHtml, /data-copy-hints/);
      assert.match(deHtml, /data-download-html/);
      assert.match(deHtml, /data-library-list/);

      const enHtml = readFileSync(join(out, "en/open/index.html"), "utf8");
      assert.match(enHtml, /lang="en"/);
      assert.match(enHtml, /data-hints/);

      const mod = (await import(join(out, "open/player.js"))) as {
        processZip: (
          bytes: Uint8Array,
          lang?: "de" | "en",
        ) => Promise<
          | { ok: true; title: string; slug: string; pageCount: number; html: string; hints: DidacticHint[] }
          | { ok: false; problems: string[] }
        >;
      };

      // 1. Minimal fixture (1 page, 1 exercise) opens cleanly and gets an explainer-interaction hint
      const minimalDir = join(root, "test/fixtures/minimal/src");
      const minimalZip = buildZip([
        { name: "src/app.yaml", data: readFileSync(join(minimalDir, "app.yaml")) },
        { name: "src/kapitel/chapter.yaml", data: readFileSync(join(minimalDir, "kapitel/chapter.yaml")) },
        { name: "src/kapitel/seite.yaml", data: readFileSync(join(minimalDir, "kapitel/seite.yaml")) },
      ]);
      assert.deepEqual(inspectZip(minimalZip).problems, []);
      assert.deepEqual((await unpackZipMemory(minimalZip)).problems, []);

      const minimalResult = await mod.processZip(minimalZip, "de");
      assert.equal(minimalResult.ok, true, minimalResult.ok ? "" : minimalResult.problems.join("\n"));
      if (!minimalResult.ok) return;
      assert.equal(minimalResult.pageCount, 1);
      assert.match(minimalResult.html, /<!DOCTYPE html>/);
      assert.match(minimalResult.html, /connect-src 'none'/);
      assert.match(minimalResult.html, /explainer-single-pages/);
      assert.ok(
        minimalResult.hints.some((h) => h.rule === "explainer-interaction"),
        "1-exercise page should trigger explainer-interaction hint",
      );

      // 2. ChatGPT-style "intro + 2 open-tasks" opens cleanly and flags low count + single exercise kind
      const twoOpenZip = buildZip([
        { name: "src/app.yaml", data: readFileSync(join(minimalDir, "app.yaml")) },
        { name: "src/kapitel/chapter.yaml", data: readFileSync(join(minimalDir, "kapitel/chapter.yaml")) },
        {
          name: "src/kapitel/seite.yaml",
          data: Buffer.from(
            `title: Brueche\nscope: Brueche erkennen und vergleichen.\nblocks:\n  - type: section\n    id: einstieg\n    title: Einfuehrung\n    blocks:\n      - type: text\n        text: Ein Bruch beschreibt Teile eines Ganzen.\n  - type: section\n    id: uebung\n    title: Uebungen\n    blocks:\n      - type: open-task\n        id: o1\n        task: Erklaere einen Bruch.\n        solution: Ein Bruch teilt ein Ganzes in gleich grosse Teile.\n        points:\n          - text: Nennt Zaehler und Nenner.\n            source: /kapitel/seite/#einstieg\n          - text: Gibt ein Beispiel an.\n            source: /kapitel/seite/#einstieg\n      - type: open-task\n        id: o2\n        task: Vergleiche ein Halb und ein Drittel.\n        solution: Ein Halb ist groesser als ein Drittel.\n        points:\n          - text: Sagt welches groesser ist.\n            source: /kapitel/seite/#einstieg\n          - text: Begruendet mit der Groesse der Teile.\n            source: /kapitel/seite/#einstieg\n`,
          ),
        },
      ]);
      const openResult = await mod.processZip(twoOpenZip, "de");
      assert.equal(openResult.ok, true, openResult.ok ? "" : openResult.problems.join("\n"));
      if (!openResult.ok) return;
      const interactionHint = openResult.hints.find((h) => h.rule === "explainer-interaction");
      assert.ok(interactionHint, "2 open-tasks should trigger explainer-interaction hint");
      assert.match(interactionHint.found, /nur 2 Übungen/);
      assert.match(interactionHint.found, /gleichen Typ \(open-task\)/);

      // 3. Well-structured page (explanation + formula + 4 varied exercises) produces 0 hints
      const richZip = buildZip([
        { name: "src/app.yaml", data: readFileSync(join(minimalDir, "app.yaml")) },
        { name: "src/kapitel/chapter.yaml", data: readFileSync(join(minimalDir, "kapitel/chapter.yaml")) },
        {
          name: "src/kapitel/seite.yaml",
          data: Buffer.from(
            `title: Brueche\nscope: Brueche erkennen, ordnen und zuordnen.\nblocks:\n  - type: section\n    id: einstieg\n    title: Erklaerung\n    blocks:\n      - type: text\n        text: Ein Bruch zeigt Teile eines Ganzen.\n      - type: formula\n        formula: '\\frac{3}{4}'\n  - type: section\n    id: uebung\n    title: Uebungen\n    blocks:\n      - type: single-choice\n        id: q1\n        text: Was steht im Nenner von 3/4?\n        options:\n          - text: '4'\n            correct: true\n            info: Unten steht der Nenner.\n          - text: '3'\n            correct: false\n            info: Oben steht der Zaehler.\n        explanation: Der Nenner steht unten.\n      - type: number\n        id: q2\n        text: Wie viele Viertel sind ein Ganzes?\n        answer: 4\n        tolerance: 0\n        explanation: Vier Viertel ergeben ein Ganzes.\n      - type: ordering\n        id: q3\n        text: Ordne vom kleinsten zum groessten Bruch.\n        items:\n          - Ein Viertel\n          - Ein Halb\n          - Drei Viertel\n        explanation: Ein Viertel ist kleiner als ein Halb.\n      - type: matching\n        id: q4\n        text: Ordne die Begriffe zu.\n        pairs:\n          - left: Zaehler\n            right: Zahl oben\n          - left: Nenner\n            right: Zahl unten\n        explanation: Zaehler oben, Nenner unten.\n`,
          ),
        },
      ]);
      const richResult = await mod.processZip(richZip, "de");
      assert.equal(richResult.ok, true, richResult.ok ? "" : richResult.problems.join("\n"));
      if (!richResult.ok) return;
      assert.deepEqual(richResult.hints, []);

      // 4. App without scope in app.yaml triggers explainer-scope hint
      const appWithoutScope = readFileSync(join(minimalDir, "app.yaml"), "utf8").replace(/\nscope:[\s\S]*$/m, "\n");
      const pageWithoutScope = readFileSync(join(minimalDir, "kapitel/seite.yaml"), "utf8").replace(/^scope:.*\n/m, "");
      const noScopeZip = buildZip([
        { name: "src/app.yaml", data: Buffer.from(appWithoutScope) },
        { name: "src/kapitel/chapter.yaml", data: readFileSync(join(minimalDir, "kapitel/chapter.yaml")) },
        { name: "src/kapitel/seite.yaml", data: Buffer.from(pageWithoutScope) },
      ]);
      const noScopeResult = await mod.processZip(noScopeZip, "de");
      assert.equal(noScopeResult.ok, true, noScopeResult.ok ? "" : noScopeResult.problems.join("\n"));
      if (!noScopeResult.ok) return;
      assert.ok(
        noScopeResult.hints.some((h) => h.rule === "explainer-scope"),
        "app without scope should trigger explainer-scope hint",
      );
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});
