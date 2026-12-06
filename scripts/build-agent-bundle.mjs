// Generates the static no-npx agent bundle under `_site/agent/` from the installed @lernapps/tooling,
// @lernapps/app-templates and this repository's own skills and minimal fixture (single source of truth, no duplication):
//   - _site/agent/guide.md                    the start page: ask the creator for starter-kit.md (a fetch tool summarises longer pages)
//   - _site/agent/ablauf.md                   the whole phase-driven procedure linking every skill (also the head of starter-kit.md)
//   - _site/agent/validate.mjs                self-contained local validator CLI (node validate.mjs src/ | app.zip)
//   - _site/agent/skills/<name>/...           verbatim skills & references from practice + @lernapps/tooling
//   - _site/agent/minimal/src/...             working minimal explainer example
//   - _site/agent/starter-kit.md              single combined Markdown file assembled verbatim for single-file upload chats
//   - _site/agent/lernapps-practice-kit.zip   downloadable ZIP with guide, validate.mjs, skills and minimal example
//
//   node scripts/build-agent-bundle.mjs _site
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crc32, deflateRawSync } from "node:zlib";
import { build } from "vite";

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
const skillUrl = (path) => `${BASE}/skills/${path}`;

const BOOT = `# lernapps practice – Start (Browser-Chat ohne npx)

1. **Jetzt** den Creator bitten: [starter-kit.md](${BASE}/starter-kit.md) herunterladen und hochladen. Die Datei enthält den vollständigen Ablauf und alle Regeln. Ohne sie arbeitest du mit Zusammenfassungen und machst Fehler.
2. Mit der Datei: Lies ihren Anfang („Ablauf ohne npx“) und folge ihm. Die Datei ist lang: lies sie abschnittsweise.
3. Ohne Datei: [ablauf.md](${BASE}/ablauf.md) ist derselbe Ablauf. Seine Phasen nennen kurze Teil-Dateien (\`teil/\`); lies sie nacheinander, jede bis zur Zeile \`ENDE Teil n\`.

Der Creator öffnet das fertige ZIP unter **${OPEN_URL}**.
`;

const GUIDE = `# lernapps practice – Ablauf ohne npx (Browser-Chat)

**ZUERST:** Bitte den Creator in deiner ersten Nachricht, [starter-kit.md](${BASE}/starter-kit.md) herunterzuladen und hochzuladen. Ohne diese Datei fehlen dir Regeln.

ZIEL: ZIP mit \`src/\` (Archetyp \`explainer\`, Format 1) aus dem Material des Creators. Kein \`npx\`, kein GitHub-Konto. Alle Feldtypen und Regeln stehen in den verlinkten Skills; kein JSON-Schema laden.

## Das Wichtigste (Verstoß = nochmal)

- LESEN: Du bekommst diese Seite meist nur zusammengefasst; Felder und Regeln fehlen dann. Jede Datei in \`teil/\` endet mit \`ENDE Teil n\`: siehst du diese Zeile wörtlich, hast du den Teil ganz; sonst lies ihn erneut oder bitte um das Kit. Darum bittet deine erste Nachricht an den Creator immer um [starter-kit.md](${BASE}/starter-kit.md) (alle Skills in einer Datei; [Kit-ZIP](${BASE}/lernapps-practice-kit.zip) mit \`validate.mjs\`). Danach arbeitest du nur mit dieser Datei.
- ABLAUF: Erst prüfen, dann packen, nie im selben Befehl. \`node validate.mjs src/\` bis \`OK:\`. Geht das nicht: dem Creator vor dem ersten ZIP sagen und um das Kit bitten.
- YAML: Text immer in einfache Anführungszeichen (\`'...'\`) oder \`|\`. Unquotiert brechen \`?\` \`:\` \`,\` \`#\`; keine Flow-Schreibweise (\`{}\`, \`[]\`) für Text; LaTeX (\`$\\frac{...}$\`) nie in \`"..."\` (\`\\f\`, \`\\t\` werden Steuerzeichen).
- JE SEITE: ≥ 4 Übungen, < 75 % Auswahlfragen. \`open-task\` ≤ 1–2, nie statt \`matching\`/\`ordering\`. \`number\` nur, wenn das Rechnen etwas erklärt.
- AUFGABEN: Jede Seite hat ≥ 1 Aufgabe, die auf einen Fall aus dem Material anwendet oder begründet. Keine zwei Aufgaben zum selben Satz. Die Antwort steht nicht in den zwei Zeilen darüber.
- FALSCHANTWORTEN (Auswahl, Zuordnung): Jede ist ein übliches Missverständnis des Stoffs (das Material nennt oder nahelegt es) oder eine halbwegs plausible Verwechslung, die ein Kind wirklich wählen würde. Kein offensichtlicher Unsinn. Die \`info\` sagt, woran man den Irrtum erkennt.
- TEXT: Eigene Worte, keine Sätze des Materials. Die Erklärung bringt ein Beispiel oder eine Ursache, die nicht schon in der Aufgabe steht.
- ABBILDUNG: Eine Beschriftung, die die Lösung der Seite verrät, gehört nicht ins Bild (\`labelled-figure\` mit Markern). Kein Text über Linien. Zeichne nur, was du erklären kannst.
- JE APP: ≥ ½ der Seiten mit Abbildung, Formel, Zeitleiste oder Zitat. Anlass „Arbeit“: \`selfAssessment\` vorn.
- UMFANG: Nur das Material. Jede Aussage und Aufgabe stammt daraus. Vor der Übergabe: alles Ergänzte auflisten, dann streichen oder mit \`(Vorschlag)\` kennzeichnen.
- FORMAT 1: \`src/app.yaml\` ohne \`format: 2\`, \`strand\`, \`competencies\`. Kein \`vue-component\`, \`src/components/\`, \`.js\`, \`.html\`, \`.json\`, keine versteckten Dateien. Statt \`vue-component\`: \`labelled-figure\`, \`matching\` mit \`distractors\`, \`ordering\`, \`timeline\`, \`open-task\`. Widerspruch zwischen Skills → \`lernapps-practice-plan\` gewinnt.
- PRIVAT: Keine Namen, Schule, Klasse, Lehrkraft, Handschrift, keine Fotos in \`src/\`. Unter **${OPEN_URL}** bleibt die App auf dem Gerät des Creators.

## Phase 1: Explore (kein YAML)

- lies [Teil 1](${BASE}/teil/1-erkunden.md) ganz (bis \`ENDE Teil 1\`); bei unsicheren Fakten [research](${skillUrl("lernapps-content-research/SKILL.md")})
- lies alle Fotos, dann erst die Seitenliste schreiben
- frage EINMAL, nur was die Fotos nicht sagen (Anlass, Fach, Klassenstufe 1–13 stehen oft darauf) und was nur der Creator weiß; plus die Bitte um \`starter-kit.md\`. Frage nicht nach dem Umfang: er ist das Material. Biete keine Themen an, die das Material festlegt
- Katalog prüfen: \`https://lernapps.net/apps/llms.txt\`; passt eine App → Link nennen
- Umfang := Material

## Phase 2: Plan (kein YAML)

- lies nacheinander, jeden ganz: [Teil 2](${BASE}/teil/2-planen.md), [Teil 3](${BASE}/teil/3-gestalten.md); dazu die Fach-Referenz in \`skills/lernapps-exercise-patterns/references/\` (\`mathematics\`, \`biology-geography\`, \`chemistry\`, \`physics\`, \`history\`, \`computer-science\`; \`foreign-languages\` nur im Kit-ZIP)
- je Seite: Ziel → Anschauung → Regel → Beispiel → Übung; Aufgabenmix; typische Schülerfehler fürs Feedback; SVGs
- zeige einen kurzen, gegliederten Vorschlag (Annahmen \`(Vorschlag)\`, unsichere Fakten) ; nenne, welche Themen des Materials ohne Erklärung bewusst fehlen → **warte auf „Ja“**

## Phase 3: Code

- lies nacheinander, jeden ganz: [Teil 4](${BASE}/teil/4-bausteine.md), [Teil 5](${BASE}/teil/5-aufgaben.md), [Teil 6](${BASE}/teil/6-fragen.md) (Fremdsprachen auch [language-tasks](${skillUrl("lernapps-explainer/references/language-tasks.md")}), nur im Kit-ZIP)
- Muster: [app.yaml](${BASE}/minimal/src/app.yaml), [chapter.yaml](${BASE}/minimal/src/kapitel/chapter.yaml), [seite.yaml](${BASE}/minimal/src/kapitel/seite.yaml)
- schreibe \`src/app.yaml\`, \`src/<kapitel>/chapter.yaml\`, \`<seite>.yaml\`, \`src/images/<name>.svg\`; Namen nur \`a-z\` \`0-9\` \`-\`
- SVG: \`viewBox\`; kein \`<script>\`, \`on…=\`, \`<foreignObject>\`, kein externer Link; \`source: eigene Zeichnung\`, \`licence: CC-BY-4.0\`
- \`selfAssessment\` geplant → [Teil 7](${BASE}/teil/7-selbsteinschaetzung.md); in jede \`chapter.yaml\`, jede Übung höchstens einmal

## Phase 4: Prüfen, übergeben

- \`node validate.mjs src/\` ([Kit](${BASE}/validate.mjs)) → jeden \`ERROR\` beheben → \`HINT\`s prüfen → \`OK:\`
- mit dem Material abgleichen (UMFANG)
- Abbildungen kannst du nicht ansehen: bitte den Creator, jede auf \`/open/\` zu prüfen (Beschriftungen, Zahlen, Marker)
- erst dann: \`src/\` als ZIP packen (\`src/app.yaml\` oben), dem Creator ZIP + **${OPEN_URL}** geben
- \`/open/\` meldet Fehler oder Hinweise (Kopier-Button) → \`src/\` korrigieren → neu prüfen → neues ZIP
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
writeFileSync(join(agentDir, "guide.md"), BOOT);
writeFileSync(join(agentDir, "ablauf.md"), GUIDE);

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

// 4b. Reading parts: the skills in reading order, each file short enough to arrive whole, each ending in an ENDE line
const PARTS = [
  { slug: "1-erkunden", title: "Erkunden", files: ["lernapps-practice-explore/SKILL.md", "lernapps-practice-photos/SKILL.md", "lernapps-practice-photos/references/aufgabentypen.md"] },
  { slug: "2-planen", title: "Planen", files: ["lernapps-practice-plan/SKILL.md", "lernapps-exercise-patterns/SKILL.md", "lernapps-exercise-patterns/references/page-structures.md", "lernapps-exercise-patterns/references/figures.md", "lernapps-exercise-patterns/references/success.md"] },
  { slug: "3-gestalten", title: "Gestalten", files: ["lernapps-explainer-design/SKILL.md", "lernapps-explainer-design/references/rules.md"] },
  { slug: "4-bausteine", title: "Bausteine und Aufbau", files: ["lernapps-explainer/SKILL.md", "lernapps-explainer/references/structure.md", "lernapps-explainer/references/blocks.md"] },
  { slug: "5-aufgaben", title: "Aufgaben und Regeln", files: ["lernapps-explainer/references/exercises.md", "lernapps-explainer/references/rules.md"] },
  { slug: "6-fragen", title: "Fragen und Falschantworten", files: ["lernapps-content-questions/SKILL.md", "lernapps-content-questions/references/question-types.md"] },
  { slug: "7-selbsteinschaetzung", title: "Selbsteinschätzung (nur wenn geplant)", files: ["lernapps-explainer-self-assessment/SKILL.md"] },
];
mkdirSync(join(agentDir, "teil"), { recursive: true });
PARTS.forEach((part, i) => {
  const n = i + 1;
  const next = PARTS[i + 1];
  const head = `# Teil ${n} von ${PARTS.length}: ${part.title}\n\nLies diese Datei bis zur Zeile \`ENDE Teil ${n}\`. Fehlt sie, hast du nur eine Zusammenfassung: lies weiter oder bitte den Creator um \`starter-kit.md\`.`;
  const body = part.files
    .map((rel) => `<!-- source: skills/${rel} -->\n\n${readFileSync(join(agentDir, "skills", rel), "utf8").trimEnd()}`)
    .join("\n\n---\n\n");
  const foot = `ENDE Teil ${n}. ${next ? `Weiter mit [Teil ${n + 1}](${BASE}/teil/${next.slug}.md), wenn deine Phase ihn nennt.` : "Das war der letzte Teil."}`;
  writeFileSync(join(agentDir, "teil", `${part.slug}.md`), `${head}\n\n${body}\n\n${foot}\n`);
});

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
  "lernapps-explainer/SKILL.md",
  "lernapps-explainer/references/structure.md",
  "lernapps-explainer/references/blocks.md",
  "lernapps-explainer/references/exercises.md",
  "lernapps-explainer/references/rules.md",
  "lernapps-content-research/SKILL.md",
  // the subject references of lernapps-exercise-patterns (foreign-languages.md and language-tasks.md: kit ZIP only)
  "lernapps-exercise-patterns/references/mathematics.md",
  "lernapps-exercise-patterns/references/biology-geography.md",
  "lernapps-exercise-patterns/references/chemistry.md",
  "lernapps-exercise-patterns/references/physics.md",
  "lernapps-exercise-patterns/references/history.md",
  "lernapps-exercise-patterns/references/computer-science.md",
  "lernapps-explainer-self-assessment/SKILL.md",
];

const starterMd = [
  "> Lange Datei (über 2000 Zeilen): Lies sie in Abschnitten, je Phase die der Anleitung. Jeder Abschnitt beginnt mit `<!-- source: skills/<name>/... -->`; suche danach mit grep und lies dort weiter.",
  "",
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

// 6. Downloadable starter kit ZIP (guide + validate.mjs + all skills + minimal example)
const kitEntries = collectFiles(agentDir)
  .filter((f) => f.name !== "starter-kit.md" && f.name !== "lernapps-practice-kit.zip")
  .map((f) => ({ name: `lernapps-practice-kit/${f.name}`, data: f.data }));
const kitZip = buildZip(kitEntries);
writeFileSync(join(agentDir, "lernapps-practice-kit.zip"), kitZip);

console.log(
  `agent-bundle: wrote _site/agent/ (${kitEntries.length} files, kit ZIP ${(kitZip.length / 1024).toFixed(1)} kB)`,
);
