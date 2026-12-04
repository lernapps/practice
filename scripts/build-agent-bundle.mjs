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

## Pflichtregel: Erst die passenden Skills vollständig lesen

Diese Seite ist **nur der Phasenplan**, nicht die eigentliche Anleitung. Alle Regeln zu Umfang, Material-Treue, Fotos/Abbildungen, Didaktik, Aufgabenformen und YAML-Syntax stehen in den einzelnen verlinkten Skills (Single Source of Truth).

- **Vollständig lesen statt raten:** Rufe in jeder Phase die passenden verlinkten Dateien **einzeln und vollständig** ab, **bevor** du diesen Schritt ausführst (bei Bedarf in kleinen Gruppen von 3–5 URLs nacheinander, falls dein Chat parallele Abrufe begrenzt). Überspringe keinen passenden Skill.
- **Abbruch-Regel ohne Web-Abruf:** Kann dein Chat die verlinkten URLs auch nacheinander nicht vollständig abrufen (oder werden sie gekürzt), **baue nicht aus dem Gedächtnis weiter**. Bitte den Creator sofort, [${BASE}/lernapps-practice-kit.zip](${BASE}/lernapps-practice-kit.zip) herunterzuladen und dir hochzuladen (dort liegen exakt dieselben Dateien unter \`skills/...\`).

## Unterschiede zum \`npx\`-Weg (gelten für alle verlinkten Skills)

- **Format 1, keine eigenen Vue-Komponenten:** Schreibe \`src/app.yaml\` **ohne** \`format: 2\` und ohne \`strand\`/\`competencies\`. Lasse \`src/components/\`, \`src/main.ts\`, \`.js\`-, \`.html\`-, \`.json\`- und versteckte Dateien weg. Wo ein Skill eine \`vue-component\` nennt, nutze die eingebauten Explainer-Blöcke.
- **Vorrang & Ablauf:** Bei Widersprüchen gilt \`lernapps-practice-plan\` vor \`lernapps-explainer-design\`. Eine geplante \`selfAssessment\` schreibst du direkt in Phase 3 (jede Übung darf laut Schema nur einmal vorkommen).
- **YAML-Falle bei Inline-LaTeX:** Texte mit \`$\\frac{...}$\` oder \`$\\text{...}$\` nie in doppelte Anführungszeichen (\`"..."\`, dort werden \`\\f\`/\`\\t\` zu Steuerzeichen), sondern in einfache Anführungszeichen (\`'...'\`) oder einen Block-Skalar (\`|\`).
- **Lokal & privat öffnen statt GitHub-Issue:** Der Creator öffnet dein ZIP unter **${OPEN_URL}** – dort bleibt alles privat auf seinem Gerät (erst freiwilliges Einreichen macht es öffentlich), wird gegen Schema, Sicherheit und Didaktik-Regeln geprüft, lokal gespeichert und lässt sich als einzelne Offline-HTML-Datei herunterladen.

---

## Phase 1: Explore (Umfang und Material klären – noch kein YAML)

- [ ] **Vollständig lesen:** [${skillUrl("lernapps-practice-explore/SKILL.md")}](${skillUrl("lernapps-practice-explore/SKILL.md")}) – danach handeln (eine gebündelte Rückfrage + Katalog-Check; scheitert der Abruf von \`https://lernapps.net/apps/llms.txt\`, gib dem Creator kurz den Link).
- [ ] **Vollständig lesen (Pflicht bei Fotos/Material):** [${skillUrl("lernapps-practice-photos/SKILL.md")}](${skillUrl("lernapps-practice-photos/SKILL.md")}) – erstelle daraus vor dem Planen eine **Material-Inventur** je Foto/Blatt (Themen, Kästen, Fachbegriffe, Zahlen, Aufgaben, alle Buchstaben/Beschriftungen wie \`A–E\` auf Abbildungen; streng nur was im Material steht, nichts aus Weltwissen hinzudichten; unklare Buchstaben, Handschrift oder abweichende Zählweisen sofort beim Creator klären).
- [ ] **Vollständig lesen (falls Fakten unsicher sind):** [${skillUrl("lernapps-content-research/SKILL.md")}](${skillUrl("lernapps-content-research/SKILL.md")}).

## Phase 2: Plan (Didaktisches Konzept festlegen – noch kein YAML)

- [ ] **Vollständig lesen:** [${skillUrl("lernapps-practice-plan/SKILL.md")}](${skillUrl("lernapps-practice-plan/SKILL.md")}), [${skillUrl("lernapps-explainer-design/SKILL.md")}](${skillUrl("lernapps-explainer-design/SKILL.md")}) und [${skillUrl("lernapps-explainer-design/references/rules.md")}](${skillUrl("lernapps-explainer-design/references/rules.md")}).
- [ ] **Vollständig lesen:** [${skillUrl("lernapps-exercise-patterns/SKILL.md")}](${skillUrl("lernapps-exercise-patterns/SKILL.md")}), [${skillUrl("lernapps-exercise-patterns/references/page-structures.md")}](${skillUrl("lernapps-exercise-patterns/references/page-structures.md")}), [${skillUrl("lernapps-exercise-patterns/references/figures.md")}](${skillUrl("lernapps-exercise-patterns/references/figures.md")}) und [${skillUrl("lernapps-exercise-patterns/references/success.md")}](${skillUrl("lernapps-exercise-patterns/references/success.md")}).
- [ ] **Vollständig lesen:** [${skillUrl("lernapps-practice-photos/references/aufgabentypen.md")}](${skillUrl("lernapps-practice-photos/references/aufgabentypen.md")}) sowie **genau die passende** Fach-Referenz unter \`${BASE}/skills/lernapps-exercise-patterns/references/\` (\`mathematics.md\`, \`biology-geography.md\`, \`chemistry.md\`, \`physics.md\`, \`history.md\`, \`foreign-languages.md\` oder \`computer-science.md\`).
- [ ] Erarbeite intern dein Konzept (\`Content method\`) strikt innerhalb der Material-Inventur aus Phase 1 (Kapitel & Seiten, Abschnittsaufbau, abwechslungsreicher Aufgabenmix je Seite, Fehlerdiagnosen, inhaltsgleiche SVGs mit unveränderten Buchstaben, ggf. Selbsteinschätzung).
- [ ] **Checkpoint Vorschlag:** Zeige dem Creator kurz und gegliedert:
  1. welche Skills du gelesen hast,
  2. die **Material-Abdeckung** (welche Themen, Kästen, Begriffe/Zahlen und Abbildungs-Buchstaben aus dem Material abgedeckt sind und was bewusst draußen bleibt – nichts außerhalb des Materials hinzugedichtet),
  3. die geplanten reicheren Aufgabenformen & Abbildungen mit \`(Vorschlag)\`-Markierungen,
  4. offene Fakten, Zählweisen oder unklare Vorlagen-Buchstaben zum Gegenprüfen.
  Warte auf sein „Ja“, bevor du YAML schreibst.

## Phase 3: Code (\`src/\` schreiben – Format 1, ohne Vue-Komponenten)

- [ ] **Vollständig lesen:** [${skillUrl("lernapps-explainer/SKILL.md")}](${skillUrl("lernapps-explainer/SKILL.md")}) mit [${skillUrl("lernapps-explainer/references/blocks.md")}](${skillUrl("lernapps-explainer/references/blocks.md")}), [${skillUrl("lernapps-explainer/references/exercises.md")}](${skillUrl("lernapps-explainer/references/exercises.md")}), [${skillUrl("lernapps-explainer/references/rules.md")}](${skillUrl("lernapps-explainer/references/rules.md")}) und [${skillUrl("lernapps-explainer/references/structure.md")}](${skillUrl("lernapps-explainer/references/structure.md")}).
- [ ] **Vollständig lesen:** [${skillUrl("lernapps-content-questions/SKILL.md")}](${skillUrl("lernapps-content-questions/SKILL.md")}) und [${skillUrl("lernapps-content-questions/references/question-types.md")}](${skillUrl("lernapps-content-questions/references/question-types.md")}).
- [ ] **Vollständig lesen:** die Schemas ([${BASE}/explainer.v1.schema.json](${BASE}/explainer.v1.schema.json), [${BASE}/blocks.v1.schema.json](${BASE}/blocks.v1.schema.json), [${BASE}/question.v1.schema.json](${BASE}/question.v1.schema.json), [${BASE}/text.v1.schema.json](${BASE}/text.v1.schema.json)) und das Format-1-Minimal-Beispiel [${BASE}/minimal.md](${BASE}/minimal.md).
- [ ] Schreibe \`src/app.yaml\` (mit \`scope: { text, out }\` zu den Stoffgrenzen des Materials), \`src/<kapitel>/chapter.yaml\`, alle \`<seite>.yaml\` (je mit \`scope:\`) und alle \`src/images/<name>.svg\` streng nach Konzept und Material-Inventur (Dateinamen nur \`a-z\`, \`0-9\`, \`-\`).
- [ ] **Vollständig lesen (falls eine Selbsteinschätzung geplant ist):** [${skillUrl("lernapps-explainer-self-assessment/SKILL.md")}](${skillUrl("lernapps-explainer-self-assessment/SKILL.md")}) – ergänze \`selfAssessment\` in jeder \`chapter.yaml\` (jede Übung höchstens einmal).

## Phase 4: Material-Abgleich, Selbstprüfung & ZIP übergeben

- [ ] **Material-Abgleich:** Vergleiche jede fertige Seite und jedes SVG gegen deine Material-Inventur aus Phase 1: keine dazugedichteten Begriffe/Fakten außerhalb des Materials, kein vergessenes Blatt/Brauchtum/Kasten/Symbol, Buchstaben wie \`A–E\` unverändert wie auf der Vorlage (bei \`labelled-figure\` mit \`legend: false\` nicht zusätzlich ins SVG gemalt).
- [ ] **Technik- & Didaktik-Abgleich:** Prüfe alle Dateien gegen \`explainer.v1.schema.json\` und \`lernapps-explainer-design/references/rules.md\`.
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

// 4. Minimal working example (both raw files for ZIP and combined minimal.md for web fetchers)
const minimalSrc = join(ROOT, "test/fixtures/minimal/src");
cpSync(minimalSrc, join(agentDir, "minimal/src"), { recursive: true });

const minimalFiles = collectFiles(join(agentDir, "minimal/src"), join(agentDir, "minimal"));
const minimalSection = minimalFiles
  .map((f) => `### \`${f.name}\`\n\n\`\`\`yaml\n${f.data.toString("utf8").trimEnd()}\n\`\`\``)
  .join("\n\n");
writeFileSync(join(agentDir, "minimal.md"), `# Minimal-Beispiel (Format 1)\n\n${minimalSection}\n`);

// 5. Combined single-file starter-kit.md (verbatim assembly for single-file upload chats without web access)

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
