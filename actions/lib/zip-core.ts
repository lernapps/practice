// Browser- and Node-safe ZIP inspection and in-memory extraction enforcing all limits, path rules, CRC32 checksums
// and SVG drawing-only checks without external dependencies (uses standard Web DecompressionStream for deflate-raw).
import { svgProblems } from "./svg.ts";
import {
  ALLOWED_EXTENSIONS,
  COMPONENT_FILE,
  SVG_FILE,
  TEMPLATE_FILES,
  MAX_DEPTH,
  MAX_DOWNLOAD_BYTES,
  MAX_ENTRIES,
  MAX_FILE_BYTES,
  MAX_FILES,
  MAX_NAME_LENGTH,
  MAX_PATH_LENGTH,
  MAX_UNPACKED_BYTES,
} from "./limits.ts";

/** A finding for the submitter: a stable code for tests and logs, a sentence in plain German. */
export interface Problem {
  code: string;
  text: string;
}

export interface Entry {
  /** The name as stored in the ZIP file (with the wrapper folder, if any). */
  name: string;
  /** The path below the unpacked folder: src/… */
  path: string;
  isDirectory: boolean;
  method: number;
  crc: number;
  compressedSize: number;
  size: number;
  /** Start of the local header and of the data. */
  headerOffset: number;
  dataOffset: number;
}

export interface Inspection {
  entries: Entry[];
  problems: Problem[];
  /** The folder around src/ that was cut off ("mathe-arithmetik-main/"), or "" when src/ is at the root. */
  wrapper: string;
  /** Entries outside src/ that are ignored, never unpacked. */
  ignored: number;
}

const EOCD = 0x06054b50;
const CENTRAL = 0x02014b50;
const LOCAL = 0x04034b50;
const FLAG_ENCRYPTED = 0x1 | 0x40 | 0x2000;
const S_IFMT = 0o170000;
const S_IFREG = 0o100000;
const S_IFDIR = 0o040000;

const utf8Strict = new TextDecoder("utf-8", { fatal: true });
const utf8Loose = new TextDecoder("utf-8");
const latin1 = new TextDecoder("iso-8859-1");

const u16 = (view: DataView, at: number) => view.getUint16(at, true);
const u32 = (view: DataView, at: number) => view.getUint32(at, true);

/** A name for a message: printable, short, no markup that could change a comment. */
export function show(name: string): string {
  const clean = Array.from(name)
    .map((ch) => (/[\x20-\x7e]/.test(ch) && !"`<>[]&|\\".includes(ch) ? ch : "?"))
    .join("");
  return clean.length > 50 ? `${clean.slice(0, 47)}...` : clean;
}

const problem = (code: string, text: string): Problem => ({ code, text });

const EXTENSION_HELP = (shown: string) =>
  `Die Datei \`${shown}\` hat eine nicht erlaubte Endung. Erlaubt sind: ${ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(", ")}; dazu \`.svg\` im Ordner \`src/images/\` und Komponenten (\`.vue\`, \`.ts\`) im Ordner \`src/components/\`. Anderer Programmcode (zum Beispiel \`.js\`, \`.html\`, \`.json\`) gehört nicht in eine Einreichung.`;

const HELP_ZIP =
  "Lege in Deinem Ordner alles unter einen Ordner `src` und packe dann den Ordner `src` selbst ein, nicht den Ordner darüber.";

/** What is wrong with a name whatever its place: nothing an honest tool writes. */
export function hostileName(name: string): Problem | undefined {
  const shown = show(name);
  if (/[\u0000-\u001f\u007f-\u009f]/.test(name)) {
    return problem("path-control", `Ein Pfad (\`${shown}\`) enthält ein Steuerzeichen.`);
  }
  if (name.includes("\\")) {
    return problem("path-backslash", `Der Pfad \`${shown}\` enthält einen Rückwärtsstrich. Pfade nutzen nur den Schrägstrich /.`);
  }
  if (name.startsWith("/") || /^[A-Za-z]:/.test(name)) {
    return problem("path-absolute", `Der Pfad \`${shown}\` ist ein absoluter Pfad. Das ist nicht erlaubt.`);
  }
  if (name.split("/").some((part) => part === "..")) {
    return problem("path-dotdot", `Der Pfad \`${shown}\` verlässt mit \`..\` den Ordner \`src\`. Das ist nicht erlaubt.`);
  }
  return undefined;
}

/**
 * The reason a path of the ZIP file is not allowed, or undefined. `file` is false for a folder.
 * The checks run from the worst case to the mildest; the first that applies names the reason.
 */
export function pathProblem(name: string, file: boolean): Problem | undefined {
  const shown = show(name);
  if (name === "" || name.length > MAX_PATH_LENGTH) {
    return problem("path-length", `Der Pfad \`${shown}\` ist leer oder zu lang (höchstens ${MAX_PATH_LENGTH} Zeichen).`);
  }
  const hostile = hostileName(name);
  if (hostile) return hostile;
  const parts = (file ? name : name.replace(/\/$/, "")).split("/");
  if (parts.some((part) => part === "..")) {
    return problem("path-dotdot", `Der Pfad \`${shown}\` verlässt mit \`..\` den Ordner \`src\`. Das ist nicht erlaubt.`);
  }
  if (parts.some((part) => part === "")) {
    return problem("path-empty-part", `Der Pfad \`${shown}\` hat einen leeren Teil (doppelter Schrägstrich).`);
  }
  if (parts.some((part) => part.startsWith("."))) {
    return problem("path-hidden", `Die Datei oder der Ordner \`${shown}\` ist versteckt (der Name beginnt mit einem Punkt). Lass versteckte Dateien weg.`);
  }
  if (parts[0] !== "src") {
    return problem("path-outside-src", `Der Pfad \`${shown}\` liegt nicht im Ordner \`src\`. ${HELP_ZIP}`);
  }
  if (parts.length > MAX_DEPTH + 1) {
    return problem("path-deep", `Der Pfad \`${shown}\` ist mehr als ${MAX_DEPTH} Ordner tief.`);
  }
  if (TEMPLATE_FILES.includes(name)) {
    return problem("path-template", `\`${shown}\` ist Teil der Vorlage und gehört nicht in die entpackten Dateien.`);
  }
  if (parts[1] === "components" && (parts.length > 2 || file)) {
    if (!file || parts.length > 3) {
      return problem("component-folder", `\`${shown}\`: Im Ordner \`src/components/\` gibt es keine Unterordner.`);
    }
    if (parts.some((part) => part.length > MAX_NAME_LENGTH)) {
      return problem("name-length", `Ein Name in \`${shown}\` ist länger als ${MAX_NAME_LENGTH} Zeichen.`);
    }
    if (!COMPONENT_FILE.test(name)) {
      return problem(
        "component-name",
        `\`${shown}\` ist keine Datei einer Komponente. Im Ordner \`src/components/\` liegen nur \`<Name>.vue\`, \`<Name>.ts\` und \`<Name>.test.ts\`; der Name beginnt mit einem Großbuchstaben und hat nur Buchstaben und Ziffern (zum Beispiel \`Zahlenstrahl.vue\`).`,
      );
    }
    return undefined;
  }
  if (file && /\.svg$/i.test(name) && !SVG_FILE.test(name)) {
    return problem(
      "svg-place",
      `Das SVG-Bild \`${shown}\` liegt nicht im Ordner \`src/images/\` oder hat einen anderen Namen als Kleinbuchstaben, Ziffern und Bindestriche. SVG-Bilder gehören nach \`src/images/<name>.svg\`.`,
    );
  }
  if (SVG_FILE.test(name)) return undefined;
  const last = parts.length - 1;
  for (const [i, part] of parts.entries()) {
    if (part.length > MAX_NAME_LENGTH) {
      return problem("name-length", `Ein Name in \`${shown}\` ist länger als ${MAX_NAME_LENGTH} Zeichen.`);
    }
    const isFileName = file && i === last;
    if (!isFileName) {
      if (!/^[A-Za-z0-9_-]+$/.test(part)) {
        return problem(
          "name-characters",
          `Der Ordnername \`${shown}\` enthält andere Zeichen als a-z, A-Z, 0-9, Bindestrich und Unterstrich (kein Punkt, kein Leerzeichen, keine Umlaute).`,
        );
      }
      continue;
    }
    const dots = part.split(".").length - 1;
    const lastEnding = part.slice(part.lastIndexOf(".") + 1).toLowerCase();
    // a name that ends in a forbidden ending is told as that (BinomBild.test.ts is code), before the count of dots
    if (dots >= 1 && !ALLOWED_EXTENSIONS.includes(lastEnding)) {
      return problem("extension", EXTENSION_HELP(shown));
    }
    if (dots !== 1) {
      return problem(
        dots === 0 ? "name-no-extension" : "name-double-extension",
        dots === 0
          ? `Die Datei \`${shown}\` hat keine Endung.`
          : `Der Dateiname \`${shown}\` hat mehr als einen Punkt (zum Beispiel \`bild.png.js\`). Erlaubt ist genau eine Endung.`,
      );
    }
    const [base = "", extension = ""] = part.split(".");
    if (!/^[A-Za-z0-9_-]+$/.test(base)) {
      return problem(
        "name-characters",
        `Der Dateiname \`${shown}\` enthält andere Zeichen als a-z, A-Z, 0-9, Bindestrich und Unterstrich (kein Leerzeichen, keine Umlaute).`,
      );
    }
    if (!ALLOWED_EXTENSIONS.includes(extension.toLowerCase())) {
      return problem("extension", EXTENSION_HELP(shown));
    }
  }
  return undefined;
}

function findEnd(bytes: Uint8Array, view: DataView): number {
  const lowest = Math.max(0, bytes.length - 22 - 0xffff);
  for (let i = bytes.length - 22; i >= lowest; i--) {
    if (u32(view, i) === EOCD) return i;
  }
  return -1;
}

interface Row {
  name: string;
  utf8: boolean;
  madeBy: number;
  flags: number;
  method: number;
  crc: number;
  compressedSize: number;
  size: number;
  externalAttributes: number;
  headerOffset: number;
}

/** One problem per code: the first, with the number of the others, so that a long list does not drown the message. */
export function collapse(problems: readonly Problem[]): Problem[] {
  const counts = new Map<string, number>();
  for (const p of problems) counts.set(p.code, (counts.get(p.code) ?? 0) + 1);
  const done = new Set<string>();
  const result: Problem[] = [];
  for (const p of problems) {
    if (done.has(p.code)) continue;
    done.add(p.code);
    const more = (counts.get(p.code) ?? 1) - 1;
    result.push(more > 0 ? { code: p.code, text: `${p.text} (Das trifft noch auf ${more} weitere Dateien zu.)` } : p);
  }
  return result;
}

/**
 * Reads the directory of the ZIP file and checks it. Nothing is unpacked. `problems` empty means the file may be
 * unpacked. Works identically in Node and the browser.
 */
export function inspectZip(bytes: Uint8Array): Inspection {
  const problems: Problem[] = [];
  const stop = (p: Problem): Inspection => ({ entries: [], problems: [p], wrapper: "", ignored: 0 });
  if (bytes.length < 22) return stop(problem("not-zip", "Die Datei ist keine ZIP-Datei oder sie ist leer."));
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = findEnd(bytes, view);
  if (end < 0) return stop(problem("not-zip", "Die Datei ist keine ZIP-Datei (oder sie ist beschädigt)."));
  const disk = u16(view, end + 4);
  const diskWithDirectory = u16(view, end + 6);
  const countOnDisk = u16(view, end + 8);
  const count = u16(view, end + 10);
  const directorySize = u32(view, end + 12);
  const directoryOffset = u32(view, end + 16);
  if (count === 0xffff || directorySize === 0xffffffff || directoryOffset === 0xffffffff) {
    return stop(problem("zip64", "Die ZIP-Datei nutzt das Format ZIP64. Sie ist für diese Einreichung viel zu groß."));
  }
  if (disk !== 0 || diskWithDirectory !== 0 || countOnDisk !== count) {
    return stop(problem("multi-disk", "Die ZIP-Datei ist auf mehrere Dateien verteilt. Das geht nicht."));
  }
  if (count === 0) return stop(problem("empty", "Die ZIP-Datei enthält keine Dateien."));
  if (count > MAX_ENTRIES) {
    return stop(problem("too-many-entries", `Die ZIP-Datei enthält mehr als ${MAX_ENTRIES} Einträge.`));
  }
  if (directoryOffset + directorySize > end) {
    return stop(problem("directory", "Das Verzeichnis der ZIP-Datei ist beschädigt."));
  }

  // Pass 1: the directory as rows.
  const rows: Row[] = [];
  let at = directoryOffset;
  for (let i = 0; i < count; i++) {
    if (at + 46 > directoryOffset + directorySize || u32(view, at) !== CENTRAL) {
      return stop(problem("directory", "Das Verzeichnis der ZIP-Datei ist beschädigt."));
    }
    const nameLength = u16(view, at + 28);
    const next = at + 46 + nameLength + u16(view, at + 30) + u16(view, at + 32);
    if (next > directoryOffset + directorySize) {
      return stop(problem("directory", "Das Verzeichnis der ZIP-Datei ist beschädigt."));
    }
    const nameBytes = bytes.subarray(at + 46, at + 46 + nameLength);
    let name: string;
    let utf8 = true;
    try {
      name = utf8Strict.decode(nameBytes);
    } catch {
      name = latin1.decode(nameBytes);
      utf8 = false;
    }
    rows.push({
      name,
      utf8,
      madeBy: u16(view, at + 4),
      flags: u16(view, at + 8),
      method: u16(view, at + 10),
      crc: u32(view, at + 16),
      compressedSize: u32(view, at + 20),
      size: u32(view, at + 24),
      externalAttributes: u32(view, at + 38),
      headerOffset: u32(view, at + 42),
    });
    at = next;
  }

  // Where is src/? At the root, or inside the one folder that holds everything.
  const tops = new Set(rows.map((row) => row.name.split("/")[0] ?? ""));
  let wrapper = "";
  if (!tops.has("src")) {
    const only = tops.size === 1 ? [...tops][0] : undefined;
    if (only !== undefined && only !== "" && rows.some((row) => row.name.startsWith(`${only}/src/`) || row.name === `${only}/src`)) {
      wrapper = `${only}/`;
    } else {
      const names = [...tops].filter((t) => t !== "").slice(0, 4).map((t) => `\`${show(t)}\``);
      return stop(
        problem(
          "no-src",
          `In der ZIP-Datei fehlt der Ordner \`src\` (oben stehen: ${names.join(", ") || "nichts"}). ${HELP_ZIP}`,
        ),
      );
    }
  }

  // Pass 2: every row is hostile, ignored (outside src/), or an entry of src/ that is checked strictly.
  const entries: Entry[] = [];
  let ignored = 0;
  for (const row of rows) {
    const hostile = hostileName(row.name);
    if (hostile) {
      problems.push(hostile);
      continue;
    }
    const inside = row.name.startsWith(wrapper) ? row.name.slice(wrapper.length) : undefined;
    if (inside === undefined || !(inside === "src/" || inside.startsWith("src/"))) {
      ignored++;
      continue;
    }
    if (TEMPLATE_FILES.includes(inside)) {
      ignored++;
      continue;
    }
    const { name: full, madeBy, flags, method, crc, compressedSize, size, externalAttributes, headerOffset } = row;
    const name = inside;
    const shown = show(name);
    if (!row.utf8) {
      problems.push(problem("name-encoding", `Der Name \`${shown}\` in der ZIP-Datei ist kein gültiger UTF-8-Text.`));
      continue;
    }
    if (compressedSize === 0xffffffff || size === 0xffffffff || headerOffset === 0xffffffff) {
      return stop(problem("zip64", "Die ZIP-Datei nutzt das Format ZIP64. Sie ist für diese Einreichung viel zu groß."));
    }
    const isDirectory = name.endsWith("/");

    if (madeBy >> 8 === 3) {
      const kind = (externalAttributes >>> 16) & S_IFMT;
      if (kind !== 0 && kind !== S_IFREG && kind !== S_IFDIR) {
        problems.push(problem("special-file", `\`${shown}\` ist ein Link oder eine andere besondere Datei. Erlaubt sind nur normale Dateien und Ordner.`));
        continue;
      }
      if (kind === S_IFDIR && !isDirectory) {
        problems.push(problem("special-file", `\`${shown}\` ist als Ordner markiert, hat aber keinen Schrägstrich am Ende.`));
        continue;
      }
    } else if ((externalAttributes & 0x400) !== 0) {
      problems.push(problem("special-file", `\`${shown}\` ist ein Link oder eine andere besondere Datei.`));
      continue;
    }
    if ((flags & FLAG_ENCRYPTED) !== 0) {
      problems.push(problem("encrypted", `Die Datei \`${shown}\` ist verschlüsselt (mit Passwort). Das geht nicht.`));
      continue;
    }
    if (method !== 0 && method !== 8) {
      problems.push(problem("method", `Die Datei \`${shown}\` ist auf eine nicht unterstützte Art gepackt.`));
      continue;
    }
    const bad = pathProblem(name, !isDirectory);
    if (bad) {
      problems.push(bad);
      continue;
    }
    if (isDirectory && (size !== 0 || compressedSize > 2)) {
      problems.push(problem("directory-size", `Der Ordner \`${shown}\` hat einen Inhalt. Das ist nicht erlaubt.`));
      continue;
    }
    if (size > MAX_FILE_BYTES) {
      problems.push(problem("file-too-large", `Die Datei \`${shown}\` ist entpackt größer als ${MAX_FILE_BYTES / 1024 / 1024} MB.`));
      continue;
    }
    if (method === 0 && size !== compressedSize) {
      problems.push(problem("size-mismatch", `Die Größe der Datei \`${shown}\` stimmt nicht. Die ZIP-Datei ist beschädigt.`));
      continue;
    }
    entries.push({ name: full, path: name, isDirectory, method, crc, compressedSize, size, headerOffset, dataOffset: -1 });
  }

  const files = entries.filter((entry) => !entry.isDirectory);
  if (files.length > MAX_FILES) {
    problems.push(problem("too-many-files", `Im Ordner \`src\` liegen ${files.length} Dateien. Erlaubt sind höchstens ${MAX_FILES}.`));
  }
  const unpacked = files.reduce((sum, entry) => sum + entry.size, 0);
  if (unpacked > MAX_UNPACKED_BYTES) {
    problems.push(problem("too-large", `Entpackt sind die Dateien zusammen größer als ${MAX_UNPACKED_BYTES / 1024 / 1024} MB.`));
  }

  const seen = new Map<string, string>();
  for (const entry of entries) {
    const key = entry.path.normalize("NFKC").toLowerCase().replace(/\/$/, "");
    if (seen.has(key)) {
      problems.push(problem("duplicate", `Der Name \`${show(entry.path)}\` kommt doppelt vor (auch Groß- und Kleinschreibung zählt als gleich).`));
    }
    seen.set(key, entry.path);
  }
  for (const entry of entries) {
    if (entry.isDirectory) continue;
    if (entries.some((other) => other !== entry && other.path.startsWith(`${entry.path}/`))) {
      problems.push(problem("file-and-folder", `\`${show(entry.path)}\` ist zugleich Datei und Ordner.`));
    }
  }
  if (!files.some((entry) => entry.path === "src/app.yaml")) {
    problems.push(
      problem("no-app-yaml", `Die Datei \`src/app.yaml\` fehlt. Sie beschreibt die App (Titel, Kapitel). ${HELP_ZIP}`),
    );
  }

  const ranges: { start: number; end: number }[] = [];
  for (const entry of entries) {
    const header = entry.headerOffset;
    if (header + 30 > directoryOffset || u32(view, header) !== LOCAL) {
      problems.push(problem("local-header", `Der Eintrag \`${show(entry.path)}\` ist beschädigt.`));
      continue;
    }
    const nameLength = u16(view, header + 26);
    const extraLength = u16(view, header + 28);
    const localName = utf8Loose.decode(bytes.subarray(header + 30, header + 30 + nameLength));
    if (localName !== entry.name) {
      problems.push(problem("local-name", `Der Name des Eintrags \`${show(entry.path)}\` ist an zwei Stellen verschieden.`));
      continue;
    }
    entry.dataOffset = header + 30 + nameLength + extraLength;
    const dataEnd = entry.dataOffset + entry.compressedSize;
    if (dataEnd > directoryOffset) {
      problems.push(problem("local-header", `Der Eintrag \`${show(entry.path)}\` ist beschädigt.`));
      continue;
    }
    ranges.push({ start: header, end: dataEnd });
  }
  ranges.sort((a, b) => a.start - b.start);
  for (let i = 1; i < ranges.length; i++) {
    const before = ranges[i - 1];
    const here = ranges[i];
    if (before && here && here.start < before.end) {
      problems.push(problem("overlap", "Einträge der ZIP-Datei überlappen sich. Die Datei ist beschädigt oder absichtlich so gebaut."));
      break;
    }
  }
  return { entries, problems: collapse(problems), wrapper, ignored };
}

/** Standard IEEE 802.3 CRC-32 table (pure JS, Node + browser). */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32Bytes(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    c = (CRC_TABLE[(c ^ data[i]!) & 0xff]! ^ (c >>> 8)) >>> 0;
  }
  return (c ^ 0xffffffff) >>> 0;
}

/** Inflates raw deflate bytes with a hard output limit using Web DecompressionStream. */
async function inflateLimited(raw: Uint8Array, limit: number): Promise<Uint8Array> {
  const stream = new DecompressionStream("deflate-raw");
  const writer = stream.writable.getWriter();
  // write asynchronously so backpressure never deadlocks reading
  const writePromise = writer.write(new Uint8Array(raw)).then(() => writer.close());
  const reader = stream.readable.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        await reader.cancel().catch(() => {});
        throw new Error("limit exceeded");
      }
      chunks.push(value);
    }
    await writePromise;
  } catch (error) {
    await writePromise.catch(() => {});
    throw error;
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

/**
 * Inspects and unpacks a ZIP archive in memory (for the browser player). Enforces MAX_DOWNLOAD_BYTES, directory rules,
 * per-file and total size limits, CRC32 checksums and SVG drawing-only checks.
 */
export async function unpackZipMemory(bytes: Uint8Array): Promise<{ files: Map<string, Uint8Array>; problems: Problem[] }> {
  const files = new Map<string, Uint8Array>();
  if (bytes.byteLength > MAX_DOWNLOAD_BYTES) {
    return {
      files,
      problems: [problem("zip-too-large", `Die ZIP-Datei ist größer als ${MAX_DOWNLOAD_BYTES / 1024 / 1024} MB.`)],
    };
  }
  const inspection = inspectZip(bytes);
  if (inspection.problems.length > 0) {
    return { files, problems: inspection.problems };
  }
  const problems: Problem[] = [];
  let total = 0;
  for (const entry of inspection.entries) {
    if (entry.isDirectory) continue;
    const raw = bytes.subarray(entry.dataOffset, entry.dataOffset + entry.compressedSize);
    let data: Uint8Array;
    if (entry.method === 0) {
      data = new Uint8Array(raw);
    } else {
      try {
        data = await inflateLimited(raw, Math.max(entry.size, 1));
      } catch {
        problems.push(
          problem("bomb", `Die Datei \`${show(entry.path)}\` ist beim Entpacken größer als angegeben. Sie wird nicht entpackt.`),
        );
        return { files: new Map(), problems };
      }
    }
    total += data.byteLength;
    if (data.byteLength !== entry.size || total > MAX_UNPACKED_BYTES) {
      problems.push(problem("size-mismatch", `Die Größe der Datei \`${show(entry.path)}\` stimmt nicht mit dem Verzeichnis überein.`));
      return { files: new Map(), problems };
    }
    if (crc32Bytes(data) !== entry.crc) {
      problems.push(problem("checksum", `Die Datei \`${show(entry.path)}\` ist beschädigt (Prüfsumme falsch).`));
      return { files: new Map(), problems };
    }
    if (/\.svg$/i.test(entry.path)) {
      const found = svgProblems(show(entry.path), data);
      if (found.length > 0) {
        problems.push(...found);
        continue;
      }
    }
    files.set(entry.path, data);
  }
  const collapsed = collapse(problems);
  return { files: collapsed.length === 0 ? files : new Map(), problems: collapsed };
}

/**
 * The problem of an app.yaml without the scope for the tutor (`scope:` at its top level): with it, the tutor judges open
 * answers by the material, which it never sees, instead of by general knowledge.
 */
export function scopeProblem(appYaml: string): Problem | undefined {
  if (/^scope:/m.test(appYaml)) return undefined;
  return {
    code: "no-scope",
    text: "In `src/app.yaml` fehlt `scope:`. Damit misst der KI-Tutor offene Antworten am Lernstoff statt an Allgemeinwissen: `scope:` in jeder Seite sagt, was sie lehrt, in eigenen Worten, und `scope:` in `src/app.yaml`, was nicht dazugehört.",
  };
}
