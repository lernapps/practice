// Generates the static no-npx agent bundle under `_site/agent/` from the installed @lernapps/tooling,
// @lernapps/app-templates and this repository's own skills and minimal fixture (single source of truth):
//   - _site/agent/guide.md                    concise chat workflow without npx / Node / GitHub
//   - _site/agent/explainer.v1.schema.json    exact explainer Format 1 JSON Schema
//   - _site/agent/references/*.md             explainer, question and photo skills/references
//   - _site/agent/minimal/src/...             working minimal explainer example
//   - _site/agent/starter-kit.md              single combined Markdown file for single-file upload chats
//   - _site/agent/lernapps-practice-kit.zip   downloadable ZIP with guide, schema, references and minimal example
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

const GUIDE = `# lernapps practice – Anleitung ohne npx (Browser-Chat)

Mit dieser Anleitung baust du aus Arbeitsblättern, Buchseiten oder Notizen eine schemakompatible Lern-App vom Archetyp **\`explainer\` (Format 1)** als ZIP-Datei (\`src/\`), ganz ohne Node, \`npx\` oder GitHub-Konto.

Der Nutzer öffnet das fertige ZIP danach direkt im Browser auf **https://lernapps.net/practice/open/** – dort wird es sofort geprüft, lokal auf dem Gerät gespeichert und kann mit einem Klick als einzelne Offline-HTML-Datei heruntergeladen werden.

## Schritt 1: Anlass, Eckdaten und Material klären

Stelle alle offenen Fragen gebündelt in **einer** kurzen Nachricht:
- **Anlass** (z. B. Klassenarbeit, Vertretungsstunde, verpasster Stoff),
- **Fach, Klassenstufe (1 bis 13), Bundesland** (bei Religion auch die Konfession),
- **Material** (Fotos von Arbeitsblättern, Buchseiten, Selbsttests oder Stichpunkte).

Wichtige Regeln für das Material:
- Lies zuerst alle Fotos in richtiger Reihenfolge und ignoriere abgeschnittene Nachbarseiten.
- Übernimm **keine Handschrift** des Kindes (Kreuze, Ausgefülltes, Namen, Datum) und **keine Fotos** des Materials in die App.
- Schreibe Texte und Aufgaben **neu in eigenen Worten** auf Deutsch in einfacher Sprache (ISO 24495). Verwende nur erfundene Namen, nie echte Namen, Schule oder Lehrkraft.
- Wenn du Internetzugriff hast, schau kurz in https://lernapps.net/apps/llms.txt, ob es schon eine passende fertige App im Katalog gibt.

## Schritt 2: Kurzen Konzept-Vorschlag abnicken lassen

Schlage kurz und übersichtlich (nicht Seite für Seite) vor:
- welche Kapitel und Seiten die App hat (immer erst erklären, dann üben),
- welche interaktiven Aufgabenformen du nutzt (\`single-choice\`, \`multiple-choice\`, \`true-false\`, \`matching\`, \`ordering\`, \`number\`, \`generated\`, \`open-task\`, \`timeline\`, \`labelled-figure\`, \`selfAssessment\`),
- welche Abbildungen du als reine SVG-Zeichnung neu baust,
- welche Fakten der Nutzer kurz prüfen sollte.

Warte auf ein kurzes „Ja“ oder Änderungswünsche, dann baue die Dateien.

## Schritt 3: Inhalte unter \`src/\` schreiben (Format 1, ohne Vue-Komponenten)

Erzeuge diese Dateistruktur (alle Dateinamen nur Kleinbuchstaben \`a-z\`, Ziffern \`0-9\` und Bindestriche \`-\`, keine Umlaute in Dateinamen):

- \`src/app.yaml\` (Format 1: **kein** \`format: 2\`, **kein** \`strand\`/\`competencies\` nötig)
- \`src/<kapitel>/chapter.yaml\`
- \`src/<kapitel>/<seite>.yaml\`
- optional \`src/data/<name>.yaml\` (muss von mindestens einer Seite genutzt werden)
- optional \`src/images/<name>.svg\` (oder \`.png\`, \`.jpg\`, \`.webp\`)

**Wichtig im Modus ohne \`npx\`:**
- **Keine eigenen Vue-Komponenten** (\`src/components/\` weglassen) – nutze ausschließlich die eingebauten Explainer-Blöcke und reine SVG-Zeichnungen.
- **Kein \`src/main.ts\`**, keine \`.js\`-, \`.html\`- oder \`.json\`-Dateien, keine versteckten Dateien (\`.DS_Store\`).

### Die häufigsten Fehler, die du vermeiden musst

1. **YAML-Anführungszeichen:** Enthält ein Text \`: \` (Doppelpunkt + Leerzeichen) oder beginnt mit Ziffern/Sonderzeichen, setze ihn in doppelte Anführungszeichen \`"..."\`. Formeln in einfache Anführungszeichen \`'...'\`.
2. **Pflichtfelder bei Fragen:** Jede Option braucht \`text\`, \`correct\` und \`info\`; jede Frage braucht \`explanation\`. Jede Inhaltsseite braucht mindestens eine Übung.
3. **Überschriften:** Immer als \`section\`-Block mit \`id\` und \`title\` – nie Markdown-\`#\` in einem \`text\`-Block.
4. **Textlast:** Höchstens 350 Wörter pro Seite, höchstens 4 Textblöcke in Folge; innerhalb der ersten 4 Blöcke etwas zum Anschauen oder Tun.
5. **Formeln:** Nur die erlaubten LaTeX-Befehle aus \`references/explainer-blocks.md\` (z. B. \`\\frac\`, \`\\cdot\`, \`\\times\`, \`\\div\`, \`\\%\`, \`\\sqrt\`, \`\\approx\`, \`\\le\`, \`\\ge\`, \`\\neq\`, \`\\ce\`, \`\\pu\`).
6. **\`generated\`-Übungen:** Platzhalter mit doppelten Klammern \`{{G}}\`. Kein \`mistake\` darf für irgendeine gültige Belegung dasselbe Ergebnis liefern wie \`answer\`.
7. **SVG-Zeichnungen (\`src/images/<name>.svg\`):** Nur reines Zeichnen (\`<svg>\`, Formen, Pfade, \`<text>\`) mit \`viewBox\` und explizitem \`width\`/\`height\`. **Verboten:** \`<script>\`, \`on...=\`, \`<foreignObject>\`, \`<iframe>\`, \`javascript:\`, externe \`href\`/\`url(...)\` (nur \`#id\` in derselben Datei). Jede \`figure\` braucht \`alt\`, \`caption\`, \`source: eigene Zeichnung\` und \`licence: CC-BY-4.0\`.
8. **Vollständige Referenz:** Lies das exakte Schema in \`explainer.v1.schema.json\`, das funktionierende Beispiel in \`minimal/src/\` und bei Bedarf die Detail-Referenzen in \`references/\`.

## Schritt 4: Als ZIP packen und an den Nutzer geben

- Packe den Ordner \`src/\` in eine ZIP-Datei (z. B. \`<anlass>.zip\`), sodass oben in der ZIP-Datei \`src/app.yaml\` steht.
- Gib dem Nutzer die ZIP-Datei zum Herunterladen und diesen Link:

  **https://lernapps.net/practice/open/**

- Sag ihm kurz:
  1. ZIP dort hineinziehen – die App startet sofort privat im Browser und wird lokal gespeichert.
  2. Mit **„Als einzelne HTML-Datei speichern“** lässt sie sich offline auf Handy oder Tablet weitergeben.
  3. Meldet die Prüfung Fehler, einfach auf **„Fehlermeldung für den Assistenten kopieren“** klicken und hier einfügen – dann korrigierst du \`src/\` und gibst ein neues ZIP aus.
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

function readdirSyncSafe(path) {
  try {
    readdirSync(path);
    return true;
  } catch {
    return false;
  }
}

mkdirSync(join(agentDir, "references"), { recursive: true });
mkdirSync(join(agentDir, "minimal"), { recursive: true });

// 1. Guide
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

// 3. References from @lernapps/tooling and this repo's skills (single source of truth)
const refs = [
  ["explainer-skill.md", join(toolingDir, "skills/archetypes/lernapps-explainer/SKILL.md")],
  ["explainer-blocks.md", join(toolingDir, "skills/archetypes/lernapps-explainer/references/blocks.md")],
  ["explainer-exercises.md", join(toolingDir, "skills/archetypes/lernapps-explainer/references/exercises.md")],
  ["explainer-rules.md", join(toolingDir, "skills/archetypes/lernapps-explainer/references/rules.md")],
  ["explainer-structure.md", join(toolingDir, "skills/archetypes/lernapps-explainer/references/structure.md")],
  ["content-questions.md", join(toolingDir, "skills/content/lernapps-content-questions/SKILL.md")],
  ["practice-photos.md", join(ROOT, "skills/content/lernapps-practice-photos/SKILL.md")],
  ["aufgabentypen.md", join(ROOT, "skills/content/lernapps-practice-photos/references/aufgabentypen.md")],
];
for (const [targetName, sourcePath] of refs) {
  if (!existsSync(sourcePath)) throw new Error(`missing reference source: ${sourcePath}`);
  writeFileSync(join(agentDir, "references", targetName), readFileSync(sourcePath, "utf8"));
}

// 4. Minimal working example
const minimalSrc = join(ROOT, "test/fixtures/minimal/src");
cpSync(minimalSrc, join(agentDir, "minimal/src"), { recursive: true });

// 5. Combined single-file starter-kit.md (for chats that accept one file best)
const minimalFiles = collectFiles(join(agentDir, "minimal/src"), join(agentDir, "minimal"));
const minimalSection = minimalFiles
  .map((f) => `### \`${f.name}\`\n\n\`\`\`yaml\n${f.data.toString("utf8").trimEnd()}\n\`\`\``)
  .join("\n\n");

const starterMd = [
  GUIDE.trimEnd(),
  "",
  "---",
  "",
  "## Minimal-Beispiel (`src/`)",
  "",
  minimalSection,
  "",
  "---",
  "",
  "## Kurzreferenz Blöcke & Aufgaben",
  "",
  readFileSync(join(agentDir, "references/explainer-blocks.md"), "utf8").trimEnd(),
  "",
  readFileSync(join(agentDir, "references/explainer-exercises.md"), "utf8").trimEnd(),
  "",
].join("\n");
writeFileSync(join(agentDir, "starter-kit.md"), starterMd);

// 6. Downloadable starter kit ZIP (guide + schema + all references + minimal example)
const kitEntries = collectFiles(agentDir)
  .filter((f) => f.name !== "starter-kit.md" && f.name !== "lernapps-practice-kit.zip")
  .map((f) => ({ name: `lernapps-practice-kit/${f.name}`, data: f.data }));
const kitZip = buildZip(kitEntries);
writeFileSync(join(agentDir, "lernapps-practice-kit.zip"), kitZip);

console.log(
  `agent-bundle: wrote _site/agent/ (${kitEntries.length} files, kit ZIP ${(kitZip.length / 1024).toFixed(1)} kB)`,
);
