// Site-build integration tests (run by `npm run check` after `npm ci` + `npm run build`) for the static no-npx agent
// bundle (scripts/build-agent-bundle.mjs) and local browser player (scripts/build-player.mjs + player/player.ts).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
  it("generates phase checklist guide, standalone validate.mjs, verbatim skills, minimal example and kit ZIP without raw JSON schemas", () => {
    const out = makeTempDir("practice-agent");
    try {
      execFileSync(process.execPath, [join(root, "scripts/build-agent-bundle.mjs"), out], { stdio: "pipe" });
      const agent = join(out, "agent");
            assert.ok(existsSync(join(agent, "validate.mjs")));
      assert.ok(existsSync(join(agent, "minimal/src/app.yaml")));
      assert.ok(existsSync(join(agent, "lernapps-practice-kit.zip")));

      // Raw explainer JSON Schemas must not be shipped to agents
      for (const raw of ["explainer.v1.schema.json", "blocks.v1.schema.json", "question.v1.schema.json", "text.v1.schema.json"]) {
        assert.equal(existsSync(join(agent, raw)), false, `agent bundle must not ship ${raw}`);
      }

      const prefix = process.env.SITE_PATH_PREFIX ?? "/practice/";
      const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.match(readFileSync(join(agent, "ablauf.md"), "utf8"), /validate\.mjs/);
      const ablauf = readFileSync(join(agent, "ablauf.md"), "utf8");
      assert.match(ablauf, /## Plan \(Explore, Plan, Code\)/);
      assert.match(ablauf, /## Commit/);

      // What a chat session without a shell got wrong, in the first screen of the guide (see docs/evaluation.md)
      const top = ablauf.slice(0, ablauf.indexOf("## Plan (Explore"));
      assert.match(top, /Erst prüfen, dann packen/);
      assert.match(top, /einfache Anführungszeichen/);
      assert.match(top, /Nur das Material/);
      // ablauf.md is the index: absolute links (with the preview prefix) to every skill and file it names must resolve inside the kit
      const named = [...ablauf.matchAll(new RegExp(`\\(https:\\/\\/lernapps\\.net${escapedPrefix}agent\\/((?:skills|minimal)\\/[a-zA-Z0-9_./-]+|validate\\.mjs|plan\\.md)\\)`, "g"))].map((m) => m[1]!);
      assert.ok(named.length >= 12, `expected files named in ablauf.md, got ${named.length}`);
      for (const rel of named) assert.ok(existsSync(join(agent, rel)), `ablauf.md names missing ${rel}`);
      assert.doesNotMatch(ablauf, /Bundesland/, "the scope comes from the material, not from the federal state");

      // ablauf.md carries the rule not to deviate or invent, and the address where the creator opens the ZIP
      assert.match(ablauf, /erfinde nichts/);
      assert.match(ablauf, new RegExp(`https:\\/\\/lernapps\\.net${escapedPrefix}open\\/`));
      assert.doesNotMatch(ablauf, /(?:explainer\.v[12]|blocks\.v1|question\.v1|text\.v1)\.schema\.json/);

      // What a skill marks with [coding-agent] (only with a shell and a project folder) is not in the kit
      for (const rel of ["lernapps-practice-explore/SKILL.md", "lernapps-practice-plan/SKILL.md"]) {
        const skill = readFileSync(join(agent, "skills", rel), "utf8");
        assert.doesNotMatch(skill, /\[shell\]|\.vibe\/plans|curl/, `skills/${rel} keeps shell-only text`);
      }

      // No skill of the kit names a command or a path that a chat does not have
      const skillsDir = join(agent, "skills");
      for (const file of readdirSync(skillsDir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md"))) {
        const text = readFileSync(join(skillsDir, file), "utf8");
        assert.doesNotMatch(text, /npx|node_modules|\.agents\/|\.vibe\/|npm run|curl|\[shell\]/, `skills/${file} names something only a shell has`);
      }

      // Every relative link of a kit skill leads to a file of the kit
      for (const file of readdirSync(skillsDir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md"))) {
        const dir = join(skillsDir, file, "..");
        for (const [, target] of readFileSync(join(skillsDir, file), "utf8").matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
          if (/^[a-z]+:/.test(target!)) continue;
          assert.ok(existsSync(join(dir, target!)), `skills/${file} links ${target}, which the kit lacks`);
        }
      }

      // plan.md is the plan template without what holds only with a shell, and without its front matter
      const plan = readFileSync(join(agent, "plan.md"), "utf8");
      assert.doesNotMatch(plan, /\[shell\]|npx|node_modules|\.agents\/|\.vibe\/|npm run|\bgrep\b|prePushFailures/);
      for (const heading of ["## Goal", "## Key decisions", "## Notes", "## Explore", "## Plan", "## Code", "### Answers"]) {
        assert.ok(plan.includes(heading), `plan.md lacks ${heading}`);
      }
      assert.ok(!plan.startsWith("---"), "plan.md keeps the front matter");
      assert.equal(plan.split("<!--").length, plan.split("-->").length, "plan.md has an HTML comment that is not closed");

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

      // The bundled validate.mjs runs standalone without npm/npx on a valid src/ directory
      const okOut = execFileSync(process.execPath, [join(agent, "validate.mjs"), join(agent, "minimal/src")], {
        encoding: "utf8",
      });
      assert.match(okOut, /^OK:/);
      assert.match(okOut, /Format 2 valid/);
      assert.match(ablauf, /`format: 2`[^\n]*`strand: none`/, "ablauf.md names the format of src/app.yaml");

      // An app without format: 2 and strand: none is rejected with a clear message
      const oldFormat = makeTempDir("practice-format1");
      try {
        cpSync(join(agent, "minimal/src"), join(oldFormat, "src"), { recursive: true });
        const appYaml = join(oldFormat, "src/app.yaml");
        writeFileSync(appYaml, readFileSync(appYaml, "utf8").replace(/^format: 2\nstrand: none\n/, ""));
        assert.throws(
          () => execFileSync(process.execPath, [join(agent, "validate.mjs"), join(oldFormat, "src")], { encoding: "utf8", stdio: "pipe" }),
          /format: 2/,
        );
      } finally {
        rmSync(oldFormat, { recursive: true, force: true });
      }

      // And fails cleanly with actionable ERROR lines on invalid YAML content
      const brokenDir = makeTempDir("practice-broken");
      try {
        cpSync(join(agent, "minimal/src"), join(brokenDir, "src"), { recursive: true });
        const pagePath = join(brokenDir, "src/kapitel/seite.yaml");
        const pageYaml = readFileSync(pagePath, "utf8");
        writeFileSync(pagePath, `${pageYaml}\n  - type: text\n    text: Hallo\n    bogus: 1\n`);
        let failed = false;
        let stderr = "";
        try {
          execFileSync(process.execPath, [join(agent, "validate.mjs"), join(brokenDir, "src")], {
            encoding: "utf8",
            stdio: ["ignore", "pipe", "pipe"],
          });
        } catch (err) {
          failed = true;
          stderr = (err as { stderr?: string }).stderr ?? "";
        }
        assert.equal(failed, true, "validate.mjs must exit non-zero on invalid content");
        assert.match(stderr, /ERROR:.*bogus is not a field of a text block \(allowed: text\)/);
      } finally {
        rmSync(brokenDir, { recursive: true, force: true });
      }

      // The starter kit ZIP must be a valid ZIP archive containing validate.mjs
      const kitBytes = readFileSync(join(agent, "lernapps-practice-kit.zip"));
      assert.equal(kitBytes.readUInt32LE(0), 0x04034b50);
      assert.ok(kitBytes.length > 20_000);
      // the kit holds the files at the path of their address from /agent/ on, below the folder agent/
      const names = execFileSync("unzip", ["-Z1", join(agent, "lernapps-practice-kit.zip")], { encoding: "utf8" }).split("\n");
      for (const rel of ["agent/ablauf.md", "agent/plan.md", "agent/validate.mjs", "agent/skills/lernapps-practice-explore/SKILL.md"]) {
        assert.ok(names.includes(`lernapps-practice-kit/${rel}`), `kit ZIP lacks ${rel}`);
      }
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
      assert.match(deHtml, /data-player-bar/);
      assert.match(deHtml, /data-menu-toggle/);
      assert.match(deHtml, /data-menu/);
      assert.match(deHtml, /data-open-new/);
      assert.match(deHtml, /data-hints-toggle/);
      assert.match(deHtml, /data-hints/);
      assert.match(deHtml, /data-copy-hints/);
      assert.match(deHtml, /data-download-html/);
      assert.match(deHtml, /data-library-list/);
      assert.doesNotMatch(deHtml, /data-fullscreen/);

      const enHtml = readFileSync(join(out, "en/open/index.html"), "utf8");
      assert.match(enHtml, /lang="en"/);
      assert.match(enHtml, /data-player-bar/);
      assert.match(enHtml, /data-menu-toggle/);
      assert.match(enHtml, /data-hints/);

      const mod = (await import(join(out, "open/player.js"))) as {
        decorateFrameHtml: (html: string) => string;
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
      assert.doesNotMatch(minimalResult.html, /lernapps-player-scroll/, "offline HTML must not include iframe scroll bridge");
      const decorated = mod.decorateFrameHtml(minimalResult.html);
      assert.match(decorated, /lernapps-player-pad/);
      assert.match(decorated, /lernapps-player-scroll/);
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
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});
