// Generates the static no-npx agent bundle under `_site/agent/` from the installed @lernapps/tooling,
// @lernapps/app-templates and this repository's own skills and minimal fixture (single source of truth, no duplication):
//   - _site/agent/guide.md                    phase-driven checklist linking every skill for browser chats without npx
//   - _site/agent/explainer.v1.schema.json    exact explainer Format 1 JSON Schema (+ referenced sub-schemas)
//   - _site/agent/skills/<name>/...           verbatim skills & references from practice + @lernapps/tooling
//   - _site/agent/minimal/src/...             working minimal explainer example
//   - _site/agent/starter-kit.md              single combined Markdown file assembled verbatim for single-file upload chats
//   - _site/agent/lernapps-practice-kit.zip   downloadable ZIP with guide, schemas, skills and minimal example
//
//   node scripts/build-agent-bundle.mjs _site
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crc32, deflateRawSync } from "node:zlib";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(process.argv[2] ?? join(ROOT, "_site"));
const agentDir = join(outDir, "agent");
const require = createRequire(import.meta.url);

const toolingDir = dirname(require.resolve("@lernapps/tooling/package.json"));
const templatesDir = (() => {
  const sibling = resolve(ROOT, "../app-templates");
  if (existsSync(join(sibling, "runtime/explainer/explainer.v1.schema.json"))) return sibling;
  return dirname(require.resolve("@lernapps/app-templates/package.json"));
})();

const prefix = process.env.SITE_PATH_PREFIX ?? "/practice/";
const BASE = `https://lernapps.net${prefix}agent`;
const OPEN_URL = `https://lernapps.net${prefix}open/`;
const skillUrl = (path) => `${BASE}/skills/${path}`;

const GUIDE = `# lernapps practice – Phasenplan ohne npx (Browser-Chat)

Mit diesem Plan baust du aus Arbeitsblättern, Buchseiten oder Notizen eine schemakompatible Lern-App vom Archetyp **\`explainer\` (Format 1)** als ZIP-Datei (\`src/\`) – ganz ohne Node, \`npx\` oder GitHub-Konto.

Die Didaktik und die Regeln stehen in den unten verlinkten Skills (Single Source of Truth). Arbeite die Checkliste **Phase für Phase** ab und lade die jeweiligen Skills genau dann, wenn der Schritt sie nennt.
*(Hast du keinen Web-Zugriff, findest du exakt dieselben Dateien im hochgeladenen \`lernapps-practice-kit.zip\` unter \`skills/...\` oder gebündelt in \`starter-kit.md\`.)*

## Unterschiede zum \`npx\`-Weg (gelten für alle verlinkten Skills)

- **Format 1, keine eigenen Vue-Komponenten:** Schreibe \`src/app.yaml\` **ohne** \`format: 2\` und ohne \`strand\`/\`competencies\`. Lasse \`src/components/\`, \`src/main.ts\`, \`.js\`-, \`.html\`-, \`.json\`- und versteckte Dateien weg. Wo ein Skill eine \`vue-component\` vorschlägt, wähle stattdessen die reichhaltigen eingebauten Explainer-Blöcke (\`labelled-figure\`, \`matching\` mit \`distractors\`, \`ordering\`, \`timeline\`, \`number\`/\`generated\` mit \`mistakes\`, \`open-task\`).
- **Vorrang & Ablauf:** Bei Widersprüchen gilt \`lernapps-practice-plan\` (**„Erst erklären, dann üben“**) vor \`lernapps-explainer-design\` (*„task before explanation“*). Eine geplante \`selfAssessment\` schreibst du direkt in Phase 3 (jede Übung darf laut Schema nur einmal darin vorkommen).
- **YAML-Falle bei Inline-LaTeX:** Setze Texte mit \`$\\frac{...}$\` oder \`$\\text{...}$\` **nie** in doppelte Anführungszeichen (\`"..."\`, dort werden \`\\f\`/\`\\t\` zu Steuerzeichen), sondern in einfache Anführungszeichen (\`'...'\`) oder einen Block-Skalar (\`|\`).
- **Lokal & privat öffnen statt GitHub-Issue:** Der Creator öffnet dein fertiges ZIP direkt unter **${OPEN_URL}** – dort bleibt alles privat auf seinem Gerät, wird gegen Schema, Sicherheit **und** didaktische Strukturregeln geprüft, lokal gespeichert und lässt sich als einzelne Offline-HTML-Datei herunterladen.

---

## Phase 1: Explore (Umfang und Material klären – noch kein YAML)

- [ ] Lies [${skillUrl("lernapps-practice-explore/SKILL.md")}](${skillUrl("lernapps-practice-explore/SKILL.md")}): Stelle alle offenen Fragen gebündelt in **einer** kurzen Nachricht (Anlass, Fach, Klassenstufe 1–13, Bundesland, Material). Weise darauf hin, dass beim lokalen Öffnen auf \`/practice/open/\` alles privat bleibt (erst freiwilliges Einreichen macht es öffentlich) und keine Namen oder Handschriften übernommen werden. Prüfe über \`https://lernapps.net/apps/llms.txt\`, ob eine fertige App im Katalog passt (scheitert der Abruf, gib dem Creator kurz den Link), und bleib strikt beim Umfang des Materials.
- [ ] Lies [${skillUrl("lernapps-practice-photos/SKILL.md")}](${skillUrl("lernapps-practice-photos/SKILL.md")}): Lies Fotos/Material vollständig, übernimm keine Handschrift und keine Originalfotos, plane Abbildungen als reine SVG-Zeichnungen.
- [ ] Falls Fakten unsicher sind: Lies [${skillUrl("lernapps-content-research/SKILL.md")}](${skillUrl("lernapps-content-research/SKILL.md")}).

## Phase 2: Plan (Didaktisches Konzept festlegen – noch kein YAML)

- [ ] Lies [${skillUrl("lernapps-practice-plan/SKILL.md")}](${skillUrl("lernapps-practice-plan/SKILL.md")}): Wende **„Erst erklären, dann üben“**, die Anlass-Tabelle (bei einer Arbeit: Selbsteinschätzung vorn, Schwerpunkte nach Material/Fehlern) und **„Reichere Formen vorschlagen“** an (\`open-task\` nur dort, wo echte Begründungen oder eigene Texte gefragt sind – nie als Ersatz für Auswahl-, Zuordnungs-, Ordnungs- oder Rechenaufgaben).
- [ ] Lies [${skillUrl("lernapps-explainer-design/SKILL.md")}](${skillUrl("lernapps-explainer-design/SKILL.md")}) und die Planungsregeln [${skillUrl("lernapps-explainer-design/references/rules.md")}](${skillUrl("lernapps-explainer-design/references/rules.md")}) – insbesondere \`explainer-interaction\`, \`explainer-page-variety\`, \`explainer-text-load\`, \`explainer-visual\`, \`explainer-exercise-progression\`, \`explainer-figure-hides-answer\`, \`explainer-mistakes-diagnosed\`.
- [ ] Lies [${skillUrl("lernapps-exercise-patterns/SKILL.md")}](${skillUrl("lernapps-exercise-patterns/SKILL.md")}) samt [${skillUrl("lernapps-exercise-patterns/references/page-structures.md")}](${skillUrl("lernapps-exercise-patterns/references/page-structures.md")}), [${skillUrl("lernapps-exercise-patterns/references/figures.md")}](${skillUrl("lernapps-exercise-patterns/references/figures.md")}), [${skillUrl("lernapps-exercise-patterns/references/success.md")}](${skillUrl("lernapps-exercise-patterns/references/success.md")}), der passenden Fach-Referenz unter \`skills/lernapps-exercise-patterns/references/\` (\`mathematics.md\`, \`biology-geography.md\`, \`chemistry.md\`, \`physics.md\`, \`history.md\`, \`foreign-languages.md\`, \`computer-science.md\`) und [${skillUrl("lernapps-practice-photos/references/aufgabentypen.md")}](${skillUrl("lernapps-practice-photos/references/aufgabentypen.md")}).
- [ ] Halte dein Konzept (\`Content method\`) fest: Kapitel & Seiten, Abschnittsaufbau je Seite (Ziel/Anschauung → Regel/Merke → Beispiel → Übung), konkreter Aufgabenmix (≥ 4 abwechslungsreiche Übungen je Seite), typische Schülerfehler fürs Feedback, SVGs und ggf. Selbsteinschätzung.
- [ ] **Checkpoint Vorschlag:** Zeige dem Creator einen kurzen, gegliederten Vorschlag (Annahmen mit \`(Vorschlag)\` markiert, unsichere Fakten zum Prüfen) und warte auf sein „Ja“, bevor du YAML schreibst.

## Phase 3: Code (\`src/\` schreiben – Format 1, ohne Vue-Komponenten)

- [ ] Lies [${skillUrl("lernapps-explainer/SKILL.md")}](${skillUrl("lernapps-explainer/SKILL.md")}) mit [${skillUrl("lernapps-explainer/references/blocks.md")}](${skillUrl("lernapps-explainer/references/blocks.md")}), [${skillUrl("lernapps-explainer/references/exercises.md")}](${skillUrl("lernapps-explainer/references/exercises.md")}), [${skillUrl("lernapps-explainer/references/rules.md")}](${skillUrl("lernapps-explainer/references/rules.md")}) und [${skillUrl("lernapps-explainer/references/structure.md")}](${skillUrl("lernapps-explainer/references/structure.md")}), die Schemas [${BASE}/explainer.v1.schema.json](${BASE}/explainer.v1.schema.json), [${BASE}/blocks.v1.schema.json](${BASE}/blocks.v1.schema.json), [${BASE}/question.v1.schema.json](${BASE}/question.v1.schema.json), [${BASE}/text.v1.schema.json](${BASE}/text.v1.schema.json) sowie [${skillUrl("lernapps-content-questions/SKILL.md")}](${skillUrl("lernapps-content-questions/SKILL.md")}) und [${skillUrl("lernapps-content-questions/references/question-types.md")}](${skillUrl("lernapps-content-questions/references/question-types.md")}). Orientiere dich am funktionierenden Format-1-Minimal-Beispiel ([${BASE}/minimal/src/app.yaml](${BASE}/minimal/src/app.yaml), [${BASE}/minimal/src/kapitel/chapter.yaml](${BASE}/minimal/src/kapitel/chapter.yaml), [${BASE}/minimal/src/kapitel/seite.yaml](${BASE}/minimal/src/kapitel/seite.yaml)).
- [ ] Erzeuge \`src/app.yaml\`, \`src/<kapitel>/chapter.yaml\`, alle \`<seite>.yaml\` und \`src/images/<name>.svg\` nach deinem Konzept (Dateinamen nur \`a-z\`, \`0-9\`, \`-\`; reine SVGs mit \`viewBox\`, \`width\`/\`height\`, ohne \`<script>\`/\`on…=\`/\`<foreignObject>\`/externe Links, \`source: eigene Zeichnung\`, \`licence: CC-BY-4.0\`; optional \`src/data/<name>.yaml\`).
- [ ] Falls eine Selbsteinschätzung geplant ist: Lies [${skillUrl("lernapps-explainer-self-assessment/SKILL.md")}](${skillUrl("lernapps-explainer-self-assessment/SKILL.md")}) und ergänze \`selfAssessment\` in jeder \`chapter.yaml\` (jede Übung höchstens einmal).

## Phase 4: Selbstprüfung & ZIP übergeben

- [ ] Prüfe alle Dateien unter \`src/\` gegen \`explainer.v1.schema.json\` und die Regeln aus \`lernapps-explainer-design/references/rules.md\` (u. a. erst erklären dann üben, ≥ 4 abwechslungsreiche Übungen je Seite, Wortbudget ≤ 350, visuelles Element in den ersten 4 Blöcken, Aufgabenbild verrät Lösung nicht, jeder Fehler gibt hilfreiches Feedback ohne Spoiler).
- [ ] Packe \`src/\` in eine ZIP-Datei (z. B. \`<anlass>.zip\`, oben in der ZIP-Datei steht \`src/app.yaml\`) und gib sie dem Creator zusammen mit **${OPEN_URL}**.
- [ ] Meldet \`/practice/open/\` technische Fehler oder didaktische Hinweise (über den Kopier-Button), korrigiere sie in \`src/\` und erzeuge ein neues ZIP.
`;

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
function copySkill(sourceDir, targetName, exclude = new Set()) {
  if (!existsSync(sourceDir)) throw new Error(`missing skill source: ${sourceDir}`);
  const destDir = join(agentDir, "skills", targetName);
  mkdirSync(destDir, { recursive: true });
  for (const file of collectFiles(sourceDir)) {
    if (!file.name.endsWith(".md") || exclude.has(file.name)) continue;
    const out = join(destDir, file.name);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, file.data);
  }
}

mkdirSync(join(agentDir, "skills"), { recursive: true });
mkdirSync(join(agentDir, "minimal"), { recursive: true });

// 1. Guide (phase-driven checklist linking the individual skills)
writeFileSync(join(agentDir, "guide.md"), GUIDE);

// 2. Exact Explainer Format 1 JSON Schema + its referenced shared sub-schemas
const schemas = [
  ["explainer.v1.schema.json", join(templatesDir, "runtime/explainer/explainer.v1.schema.json")],
  ["blocks.v1.schema.json", join(templatesDir, "runtime/shared/blocks/blocks.v1.schema.json")],
  ["question.v1.schema.json", join(templatesDir, "runtime/shared/questions/question.v1.schema.json")],
  ["text.v1.schema.json", join(templatesDir, "runtime/shared/text/text.v1.schema.json")],
];
for (const [targetName, sourcePath] of schemas) {
  if (!existsSync(sourcePath)) throw new Error(`missing schema source: ${sourcePath}`);
  writeFileSync(join(agentDir, targetName), readFileSync(sourcePath, "utf8"));
}

// 3. Verbatim skills from this repo and @lernapps/tooling (single source of truth; relative links stay intact)
copySkill(join(ROOT, "skills/process/lernapps-practice-explore"), "lernapps-practice-explore");
copySkill(join(ROOT, "skills/process/lernapps-practice-plan"), "lernapps-practice-plan");
copySkill(join(ROOT, "skills/content/lernapps-practice-photos"), "lernapps-practice-photos");
copySkill(join(toolingDir, "skills/content/lernapps-content-research"), "lernapps-content-research");
copySkill(
  join(toolingDir, "skills/archetypes/lernapps-explainer-design"),
  "lernapps-explainer-design",
  new Set(["references/map-rules.md"]),
);
copySkill(join(toolingDir, "skills/content/lernapps-exercise-patterns"), "lernapps-exercise-patterns");
copySkill(
  join(toolingDir, "skills/archetypes/lernapps-explainer"),
  "lernapps-explainer",
  new Set(["references/components.md"]),
);
copySkill(join(toolingDir, "skills/content/lernapps-content-questions"), "lernapps-content-questions");
copySkill(join(toolingDir, "skills/archetypes/lernapps-explainer-self-assessment"), "lernapps-explainer-self-assessment");

// 4. Minimal working example
const minimalSrc = join(ROOT, "test/fixtures/minimal/src");
cpSync(minimalSrc, join(agentDir, "minimal/src"), { recursive: true });

// 5. Combined single-file starter-kit.md (verbatim assembly for single-file upload chats without web access)
const minimalFiles = collectFiles(join(agentDir, "minimal/src"), join(agentDir, "minimal"));
const minimalSection = minimalFiles
  .map((f) => `### \`${f.name}\`\n\n\`\`\`yaml\n${f.data.toString("utf8").trimEnd()}\n\`\`\``)
  .join("\n\n");

const starterSkillFiles = [
  "lernapps-practice-explore/SKILL.md",
  "lernapps-practice-plan/SKILL.md",
  "lernapps-practice-photos/SKILL.md",
  "lernapps-practice-photos/references/aufgabentypen.md",
  "lernapps-explainer-design/SKILL.md",
  "lernapps-explainer-design/references/rules.md",
  "lernapps-exercise-patterns/SKILL.md",
  "lernapps-exercise-patterns/references/page-structures.md",
  "lernapps-exercise-patterns/references/figures.md",
  "lernapps-exercise-patterns/references/success.md",
  "lernapps-content-questions/SKILL.md",
  "lernapps-content-questions/references/question-types.md",
  "lernapps-explainer/references/blocks.md",
  "lernapps-explainer/references/exercises.md",
  "lernapps-explainer-self-assessment/SKILL.md",
];

const starterMd = [
  GUIDE.trimEnd(),
  "",
  "---",
  "",
  "## Minimal-Beispiel (`src/`)",
  "",
  minimalSection,
  ...starterSkillFiles.flatMap((rel) => [
    "",
    "---",
    "",
    `<!-- source: skills/${rel} -->`,
    "",
    readFileSync(join(agentDir, "skills", rel), "utf8").trimEnd(),
  ]),
  "",
].join("\n");
writeFileSync(join(agentDir, "starter-kit.md"), starterMd);

// 6. Downloadable starter kit ZIP (guide + schemas + all skills + minimal example)
const kitEntries = collectFiles(agentDir)
  .filter((f) => f.name !== "starter-kit.md" && f.name !== "lernapps-practice-kit.zip")
  .map((f) => ({ name: `lernapps-practice-kit/${f.name}`, data: f.data }));
const kitZip = buildZip(kitEntries);
writeFileSync(join(agentDir, "lernapps-practice-kit.zip"), kitZip);

console.log(
  `agent-bundle: wrote _site/agent/ (${kitEntries.length} files, kit ZIP ${(kitZip.length / 1024).toFixed(1)} kB)`,
);
