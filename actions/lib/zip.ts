// Reads a ZIP file without running anything and without trusting it: directory inspection and path/SVG rules live in
// browser-safe zip-core.ts; this module adds disk extraction for GitHub Actions intake.
import { crc32, inflateRawSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { svgProblems } from "./svg.ts";
import { MAX_UNPACKED_BYTES } from "./limits.ts";
import { collapse, show, type Entry, type Problem } from "./zip-core.ts";

export {
  collapse,
  crc32Bytes,
  hostileName,
  inspectZip,
  pathProblem,
  scopeProblem,
  show,
  unpackZipMemory,
  type Entry,
  type Inspection,
  type Problem,
} from "./zip-core.ts";

const problem = (code: string, text: string): Problem => ({ code, text });

/**
 * Unpacks the files of an inspected ZIP file into `target`. Every file is inflated with a limit of its stated size,
 * and must come out with exactly that size and the stated checksum; an SVG image must pass the content check
 * (svg.ts). Returns problems (a lying directory, an SVG that does more than draw); on any problem the caller discards
 * `target`.
 */
export function extractZip(buffer: Buffer, entries: readonly Entry[], target: string): Problem[] {
  const problems: Problem[] = [];
  let total = 0;
  for (const entry of entries) {
    if (entry.isDirectory) {
      mkdirSync(join(target, entry.path), { recursive: true });
      continue;
    }
    const raw = buffer.subarray(entry.dataOffset, entry.dataOffset + entry.compressedSize);
    let data: Buffer;
    if (entry.method === 0) {
      data = Buffer.from(raw);
    } else {
      try {
        data = inflateRawSync(raw, { maxOutputLength: Math.max(entry.size, 1) });
      } catch {
        problems.push(
          problem("bomb", `Die Datei \`${show(entry.path)}\` ist beim Entpacken größer als angegeben. Sie wird nicht entpackt.`),
        );
        return problems;
      }
    }
    total += data.length;
    if (data.length !== entry.size || total > MAX_UNPACKED_BYTES) {
      problems.push(problem("size-mismatch", `Die Größe der Datei \`${show(entry.path)}\` stimmt nicht mit dem Verzeichnis überein.`));
      return problems;
    }
    if (crc32(data) !== entry.crc) {
      problems.push(problem("checksum", `Die Datei \`${show(entry.path)}\` ist beschädigt (Prüfsumme falsch).`));
      return problems;
    }
    if (/\.svg$/i.test(entry.path)) {
      const found = svgProblems(show(entry.path), data);
      if (found.length > 0) {
        problems.push(...found);
        continue;
      }
    }
    const path = join(target, entry.path);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data, { flag: "wx" });
  }
  return collapse(problems);
}
