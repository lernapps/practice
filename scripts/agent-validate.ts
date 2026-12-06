// Standalone CLI validator bundled into `_site/agent/validate.mjs` and `lernapps-practice-kit.zip` for no-npx
// practice assistants that have a local Node.js sandbox (no npm/npx, no network, no raw JSON Schema files).
// Validates a `src/` directory or `.zip` archive with the exact same checks as `/practice/open/`:
//   1. ZIP / path / extension / SVG safety rules (actions/lib/zip-core.ts, actions/lib/svg.ts)
//   2. Format 2 explainer schema, content, expression and 200-seed checks (@lernapps/app-templates/explainer/browser)
//   3. Didactic structure hints (player/didactics.ts)
//
//   node validate.mjs src/
//   node validate.mjs my-app.zip
import { lstatSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { loadAndCheck } from "@lernapps/app-templates/explainer/browser";
import { svgProblems } from "../actions/lib/svg.ts";
import { collapse, pathProblem, scopeProblem, unpackZipMemory, type Problem } from "../actions/lib/zip-core.ts";
import { checkDidactics } from "../player/didactics.ts";

function collectDir(inputDir: string): { files: Map<string, Uint8Array>; problems: Problem[] } {
  const abs = resolve(inputDir);
  const srcRoot =
    statSync(abs).isDirectory() && readdirSync(abs).includes("src") && !readdirSync(abs).includes("app.yaml")
      ? join(abs, "src")
      : abs;

  const files = new Map<string, Uint8Array>();
  const problems: Problem[] = [];

  const walk = (dir: string): void => {
    for (const name of readdirSync(dir).sort()) {
      const full = join(dir, name);
      const st = lstatSync(full);
      const rel = `src/${relative(srcRoot, full).replaceAll("\\", "/")}`;
      if (st.isSymbolicLink()) {
        problems.push({ path: rel, message: "Symlinks sind nicht erlaubt." });
        continue;
      }
      if (st.isDirectory()) {
        const p = pathProblem(rel, false);
        if (p) {
          problems.push(p);
          continue;
        }
        walk(full);
      } else if (st.isFile()) {
        const p = pathProblem(rel, true);
        if (p) {
          problems.push(p);
          continue;
        }
        const bytes = new Uint8Array(readFileSync(full));
        if (rel.endsWith(".svg")) {
          const svgErrs = svgProblems(rel, bytes);
          if (svgErrs.length > 0) {
            problems.push(...svgErrs);
            continue;
          }
        }
        files.set(rel, bytes);
      }
    }
  };

  walk(srcRoot);
  if (!files.has("src/app.yaml")) {
    problems.push({ path: "src/app.yaml", message: "src/app.yaml fehlt." });
  } else {
    const appText = new TextDecoder().decode(files.get("src/app.yaml"));
    const sp = scopeProblem(appText);
    if (sp) problems.push(sp);
  }
  return { files, problems: collapse(problems) };
}

async function main(): Promise<void> {
  const target = process.argv[2];
  if (!target || target === "--help" || target === "-h") {
    process.stdout.write("Usage: node validate.mjs <src-dir | archive.zip>\n");
    process.exit(target ? 0 : 1);
  }

  const abs = resolve(target);
  let files: Map<string, Uint8Array>;
  let intakeProblems: Problem[];

  const st = statSync(abs);
  if (st.isDirectory()) {
    const collected = collectDir(abs);
    files = collected.files;
    intakeProblems = collected.problems;
  } else {
    const unpacked = await unpackZipMemory(new Uint8Array(readFileSync(abs)));
    files = unpacked.files;
    intakeProblems = unpacked.problems;
  }

  if (intakeProblems.length > 0) {
    for (const p of intakeProblems) {
      process.stderr.write(`ERROR: ${p.path ? `${p.path}: ` : ""}${p.message}\n`);
    }
    process.exit(1);
  }

  const result = loadAndCheck(files);
  if (!result.ok) {
    for (const line of result.problems) {
      process.stderr.write(`ERROR: ${line}\n`);
    }
    process.exit(1);
  }

  const app = result.site.app as { strand?: unknown; subject?: unknown };
  if (result.format !== 2 || app.strand !== "none" || app.subject !== undefined) {
    process.stderr.write(
      "ERROR: src/app.yaml: Practice apps must start with `format: 2` and `strand: none` (no subject, no competencies).\n",
    );
    process.exit(1);
  }

  const pageCount = result.site.chapters.reduce((sum, ch) => sum + ch.pages.length, 0);
  const title =
    typeof result.site.app.title === "string" ? result.site.app.title : (result.site.app.title["de"] ?? "App");
  process.stdout.write(`OK: "${title}" (${pageCount} page${pageCount === 1 ? "" : "s"}, Format 2 valid)\n`);

  const hints = checkDidactics(result.site, "de");
  for (const h of hints) {
    process.stdout.write(`HINT [${h.rule}] ${h.where}: ${h.found} -> ${h.fix}\n`);
  }
}

await main();
