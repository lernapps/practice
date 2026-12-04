// Browser-safe didactic structure checks for /practice/open/.
// Mirrors the structural rules of @lernapps/tooling (explainer-interaction, explainer-page-variety,
// explainer-text-load, explainer-visual) plus the practice rule "explain before practising" on the parsed Site,
// returning non-blocking hints that the creator can copy back to their AI chat.
import type { Site } from "@lernapps/app-templates/explainer/browser";

type Page = Site["chapters"][number]["pages"][number];
type Block = Page["blocks"][number];
type Obj = Record<string, unknown>;

export interface DidacticHint {
  rule: string;
  where: string;
  found: string;
  fix: string;
}

const PROSE = new Set(["text", "definition", "quote"]);
const BOXES = new Set(["section", "example", "note"]);
const PICTURE = new Set([
  "figure",
  "labelled-figure",
  "timeline",
  "video",
  "vue-component",
  "formula",
  "code",
  "quote",
]);
const VISUAL = new Set(["figure", "labelled-figure", "table", "timeline", "video", "formula", "code"]);
const CHOICE = new Set(["single-choice", "true-false", "multiple-choice"]);
const EXERCISE = new Set([
  "single-choice",
  "multiple-choice",
  "true-false",
  "number",
  "ordering",
  "matching",
  "generated",
  "language-task",
  "speaking-task",
  "open-task",
]);

const MAX_PROSE_WORDS = 350;
const MAX_FEEDBACK_WORDS = 350;
const MAX_PROSE_RUN = 4;
const MAX_BLOCKS_BEFORE_ACTIVITY = 4;
const MIN_PRACTICE = 4;
const MAX_CHOICE_SHARE = 0.75;
const MIN_VARIETY_PAGES = 4;
const MAX_SAME_SHARE = 0.5;
const MIN_VISUAL_SHARE = 0.5;

const WORD = /[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu;

const isObj = (value: unknown): value is Obj => typeof value === "object" && value !== null && !Array.isArray(value);
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

function wordsOf(text: string): number {
  return (text.replace(/\$[^$]*\$/g, " ").match(WORD) ?? []).length;
}

function str(value: unknown, lang: "de" | "en"): string {
  if (typeof value === "string") return value;
  if (!isObj(value)) return "";
  const direct = value[lang] ?? value["de"] ?? value["en"];
  if (typeof direct === "string") return direct;
  const first = Object.values(value).find((v) => typeof v === "string");
  return typeof first === "string" ? first : "";
}

function feedbackTexts(block: Obj, lang: "de" | "en"): string[] {
  const texts = [str(block["explanation"], lang), str(block["hint"], lang)];
  for (const option of list(block["options"])) if (isObj(option)) texts.push(str(option["info"], lang));
  for (const mistake of list(block["mistakes"])) if (isObj(mistake)) texts.push(str(mistake["message"], lang));
  for (const step of list(block["steps"])) texts.push(str(step, lang));
  for (const item of list(block["items"])) {
    if (!isObj(item)) continue;
    for (const mistake of list(item["mistakes"])) if (isObj(mistake)) texts.push(str(mistake["message"], lang));
  }
  return texts.filter((text) => text !== "");
}

function kindOf(block: Obj, lang: "de" | "en"): string {
  return block["type"] === "language-task"
    ? `language-task:${str(block["mode"], lang) || "write"}`
    : String(block["type"]);
}

export interface PageMetrics {
  proseWords: number;
  feedbackWords: number;
  longestProseRun: number;
  firstActivity: number;
  firstExercise: number;
  exercises: string[];
  choiceExercises: number;
  components: number;
  pictures: number;
}

export function measureParsedPage(page: Page, lang: "de" | "en" = "de"): PageMetrics {
  const flat: Obj[] = [];
  const walk = (blocks: readonly Block[] | undefined): void => {
    for (const block of blocks ?? []) {
      const obj = block as unknown as Obj;
      const type = String(obj["type"]);
      if (BOXES.has(type)) {
        if (type !== "section") flat.push(obj);
        walk(obj["blocks"] as readonly Block[] | undefined);
      } else {
        flat.push(obj);
      }
    }
  };
  walk(page.blocks);

  let proseWords = 0;
  let feedbackWords = 0;
  let run = 0;
  let longestProseRun = 0;
  let firstActivity = 0;
  let firstExercise = 0;
  let components = 0;
  let pictures = 0;
  let choiceExercises = 0;
  const exercises: string[] = [];
  let position = 0;

  for (const block of flat) {
    const type = String(block["type"]);
    if (type === "example" || type === "note") continue;
    position++;
    const active = EXERCISE.has(type) || VISUAL.has(type) || type === "vue-component";
    if (active && firstActivity === 0) firstActivity = position;
    if (EXERCISE.has(type) && firstExercise === 0) firstExercise = position;

    if (PROSE.has(type)) {
      proseWords += wordsOf(str(block["text"], lang)) + wordsOf(str(block["explanation"], lang));
      run++;
      longestProseRun = Math.max(longestProseRun, run);
      continue;
    }
    run = 0;
    if (PICTURE.has(type)) pictures++;
    if (type === "vue-component") components++;
    if (EXERCISE.has(type)) {
      exercises.push(kindOf(block, lang));
      if (CHOICE.has(type)) choiceExercises++;
      feedbackWords += wordsOf(str(block["text"], lang)) + wordsOf(str(block["task"], lang));
      for (const text of feedbackTexts(block, lang)) feedbackWords += wordsOf(text);
    }
  }

  return {
    proseWords,
    feedbackWords,
    longestProseRun,
    firstActivity,
    firstExercise,
    exercises,
    choiceExercises,
    components,
    pictures,
  };
}

export function checkDidactics(site: Site, lang: "de" | "en" = "de"): DidacticHint[] {
  const de = lang === "de";
  const hints: DidacticHint[] = [];
  const pages = site.chapters.flatMap((chapter) => chapter.pages);
  const measured = pages.map((page) => ({ page, m: measureParsedPage(page, lang) }));

  for (const { page, m } of measured) {
    const isRecap = (page.recap?.length ?? 0) > 0;
    const where = page.file;

    // 1. Explain before practising (lernapps-practice-plan)
    if (!isRecap && m.firstExercise === 1) {
      hints.push({
        rule: "explainer-explain-first",
        where,
        found: de
          ? "Die Seite beginnt direkt mit einer Aufgabe, ohne den Stoff vorher zu erklären."
          : "The page starts directly with an exercise without explaining the topic first.",
        fix: de
          ? "Stelle zuerst Ziel, kurze Erklärung, Beispiel und ggf. Abbildung/Merke-Kasten voran, bevor die Aufgaben beginnen (lernapps-practice-plan)."
          : "Put the goal, short explanation, worked example and a figure or note before the exercises (lernapps-practice-plan).",
      });
    }

    // 2. Interaction & exercise variety per page (explainer-interaction)
    if (!isRecap) {
      const interactionIssues: string[] = [];
      const practice = m.exercises.length + m.components;
      if (practice < MIN_PRACTICE) {
        interactionIssues.push(
          de
            ? `nur ${practice} ${practice === 1 ? "Übung" : "Übungen"} (empfohlen: mindestens ${MIN_PRACTICE})`
            : `only ${practice} ${practice === 1 ? "exercise" : "exercises"} (recommended: at least ${MIN_PRACTICE})`,
        );
      }
      if (m.exercises.length >= 2 && new Set(m.exercises).size === 1) {
        interactionIssues.push(
          de
            ? `alle ${m.exercises.length} Übungen sind vom gleichen Typ (${m.exercises[0]})`
            : `all ${m.exercises.length} exercises are of the same kind (${m.exercises[0]})`,
        );
      }
      if (m.exercises.length >= 3 && m.choiceExercises / m.exercises.length >= MAX_CHOICE_SHARE && m.components === 0) {
        interactionIssues.push(
          de
            ? `${m.choiceExercises} von ${m.exercises.length} Übungen sind reine Auswahl-/Wahr-Falsch-Fragen`
            : `${m.choiceExercises} of ${m.exercises.length} exercises are guessable choice questions`,
        );
      }
      if (interactionIssues.length > 0) {
        hints.push({
          rule: "explainer-interaction",
          where,
          found: interactionIssues.join("; "),
          fix: de
            ? "Mische mindestens 4 abwechslungsreiche Übungen pro Seite (z. B. matching mit distractors, ordering, number/generated mit mistakes, labelled-figure, single/multiple-choice; open-task nur für echte Begründungen)."
            : "Mix at least 4 varied exercises per page (e.g. matching with distractors, ordering, number/generated with mistakes, labelled-figure, single/multiple-choice; use open-task only for genuine explanations).",
        });
      }
    }

    // 3. Text load & early visual/activity (explainer-text-load)
    const textIssues: string[] = [];
    if (m.proseWords > MAX_PROSE_WORDS) {
      textIssues.push(
        de
          ? `${m.proseWords} Lesewörter (mehr als ${MAX_PROSE_WORDS})`
          : `${m.proseWords} prose words (more than ${MAX_PROSE_WORDS})`,
      );
    }
    if (m.feedbackWords > MAX_FEEDBACK_WORDS) {
      textIssues.push(
        de
          ? `${m.feedbackWords} Wörter in Aufgaben und Feedback (mehr als ${MAX_FEEDBACK_WORDS})`
          : `${m.feedbackWords} words in tasks and feedback (more than ${MAX_FEEDBACK_WORDS})`,
      );
    }
    if (m.longestProseRun > MAX_PROSE_RUN) {
      textIssues.push(
        de
          ? `${m.longestProseRun} Textblöcke direkt hintereinander ohne Abbildung, Tabelle oder Übung`
          : `${m.longestProseRun} text blocks in a row with no figure, table or exercise in between`,
      );
    }
    if (m.firstActivity > MAX_BLOCKS_BEFORE_ACTIVITY) {
      textIssues.push(
        de
          ? `erstes Bild, Tabelle oder Übung steht erst ab Block ${m.firstActivity}`
          : `first figure, table or exercise appears only at block ${m.firstActivity}`,
      );
    }
    if (textIssues.length > 0) {
      hints.push({
        rule: "explainer-text-load",
        where,
        found: textIssues.join("; "),
        fix: de
          ? "Kürze lange Textblöcke, ziehe eine Abbildung, Tabelle oder erste Übung unter die ersten 4 Blöcke und fasse Erklärungen pro Option kurz."
          : "Trim long prose, move a figure, table or exercise into the first 4 blocks, and keep option feedback concise.",
      });
    }
  }

  // 4. Page-to-page exercise variety (explainer-page-variety)
  const sets = measured
    .map(({ m }) => [...new Set(m.exercises)].sort().join(", "))
    .filter((kinds) => kinds !== "");
  if (sets.length >= MIN_VARIETY_PAGES) {
    const counts = new Map<string, number>();
    for (const kinds of sets) counts.set(kinds, (counts.get(kinds) ?? 0) + 1);
    const [topKinds, topCount] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
    if (topCount / sets.length >= MAX_SAME_SHARE && topCount >= 3) {
      hints.push({
        rule: "explainer-page-variety",
        where: "src/app.yaml",
        found: de
          ? `${topCount} von ${sets.length} Seiten nutzen genau dasselbe Set aus Aufgabentypen (${topKinds}).`
          : `${topCount} of ${sets.length} pages use the exact same set of exercise kinds (${topKinds}).`,
        fix: de
          ? "Variiere die Kombination der Aufgabentypen von Seite zu Seite passend zum Thema (matching, ordering, generated, number, labelled-figure, timeline, open-task)."
          : "Vary the combination of exercise kinds from page to page to fit each topic (matching, ordering, generated, number, labelled-figure, timeline, open-task).",
      });
    }
  }

  // 5. Visual support (explainer-visual)
  const withPicture = measured.filter(({ m }) => m.pictures > 0).length;
  if (
    (measured.length >= MIN_VARIETY_PAGES && withPicture / measured.length < MIN_VISUAL_SHARE) ||
    (measured.length >= 2 && withPicture === 0)
  ) {
    hints.push({
      rule: "explainer-visual",
      where: "src/app.yaml",
      found: de
        ? `${withPicture} von ${measured.length} Seiten enthalten etwas Visuelles (Abbildung, Formel, Zeitleiste, Code oder Zitat).`
        : `${withPicture} of ${measured.length} pages include a visual element (figure, formula, timeline, code or quote).`,
      fix: de
        ? "Ergänze auf mindestens der Hälfte der Seiten klare SVG-Abbildungen (figure/labelled-figure), Formeln, Zeitleisten oder Zitate."
        : "Add clear SVG figures (figure/labelled-figure), formulas, timelines or quotes to at least half of the pages.",
    });
  }

  // 6. Scope boundaries declared (helps keep content strictly within the creator's material)
  if (!site.app.scope) {
    hints.push({
      rule: "explainer-scope",
      where: "src/app.yaml",
      found: de
        ? "In src/app.yaml fehlt das Feld scope (was aus dem Material drin ist und was draußen bleibt)."
        : "src/app.yaml has no scope field stating what belongs to the material and what stays out.",
      fix: de
        ? "Ergänze scope: { text, out } in src/app.yaml und scope: auf jeder Seite – und prüfe gegen das Material, ob nichts dazugedichtet und nichts Wichtiges weggelassen wurde."
        : "Add scope: { text, out } in src/app.yaml and scope: on each page, and verify against the source material that nothing was invented or omitted.",
    });
  }

  return hints;
}

export function formatDidacticPrompt(hints: readonly DidacticHint[], lang: "de" | "en" = "de"): string {
  if (lang === "en") {
    return [
      "The local check on lernapps.net/practice/open/ opened the app, but found these didactic improvements:",
      "",
      ...hints.map((h) => `- [${h.rule}] ${h.where}: ${h.found} -> ${h.fix}`),
      "",
      "Please improve src/ following https://lernapps.net/practice/agent/guide.md (especially lernapps-practice-plan and lernapps-explainer-design/references/rules.md), keep all existing facts and create an updated ZIP file.",
    ].join("\n");
  }
  return [
    "Die lokale Prüfung auf lernapps.net/practice/open/ hat die App geöffnet, aber folgende didaktische Verbesserungen gemeldet:",
    "",
    ...hints.map((h) => `- [${h.rule}] ${h.where}: ${h.found} → ${h.fix}`),
    "",
    "Bitte überarbeite src/ anhand von https://lernapps.net/practice/agent/guide.md (insbesondere lernapps-practice-plan und lernapps-explainer-design/references/rules.md), behalte alle vorhandenen Themen bei und erzeuge eine neue ZIP-Datei.",
  ].join("\n");
}
