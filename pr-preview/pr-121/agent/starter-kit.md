# lernapps practice – Anleitung ohne npx (Browser-Chat)

Mit dieser Anleitung baust du aus Arbeitsblättern, Buchseiten oder Notizen eine schemakompatible Lern-App vom Archetyp **`explainer` (Format 1)** als ZIP-Datei (`src/`), ganz ohne Node, `npx` oder GitHub-Konto.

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
- welche interaktiven Aufgabenformen du nutzt (`single-choice`, `multiple-choice`, `true-false`, `matching`, `ordering`, `number`, `generated`, `open-task`, `timeline`, `labelled-figure`, `selfAssessment`),
- welche Abbildungen du als reine SVG-Zeichnung neu baust,
- welche Fakten der Nutzer kurz prüfen sollte.

Warte auf ein kurzes „Ja“ oder Änderungswünsche, dann baue die Dateien.

## Schritt 3: Inhalte unter `src/` schreiben (Format 1, ohne Vue-Komponenten)

Erzeuge diese Dateistruktur (alle Dateinamen nur Kleinbuchstaben `a-z`, Ziffern `0-9` und Bindestriche `-`, keine Umlaute in Dateinamen):

- `src/app.yaml` (Format 1: **kein** `format: 2`, **kein** `strand`/`competencies` nötig)
- `src/<kapitel>/chapter.yaml`
- `src/<kapitel>/<seite>.yaml`
- optional `src/data/<name>.yaml` (muss von mindestens einer Seite genutzt werden)
- optional `src/images/<name>.svg` (oder `.png`, `.jpg`, `.webp`)

**Wichtig im Modus ohne `npx`:**
- **Keine eigenen Vue-Komponenten** (`src/components/` weglassen) – nutze ausschließlich die eingebauten Explainer-Blöcke und reine SVG-Zeichnungen.
- **Kein `src/main.ts`**, keine `.js`-, `.html`- oder `.json`-Dateien, keine versteckten Dateien (`.DS_Store`).

### Die häufigsten Fehler, die du vermeiden musst

1. **YAML-Anführungszeichen:** Enthält ein Text `: ` (Doppelpunkt + Leerzeichen) oder beginnt mit Ziffern/Sonderzeichen, setze ihn in doppelte Anführungszeichen `"..."`. Formeln in einfache Anführungszeichen `'...'`.
2. **Pflichtfelder bei Fragen:** Jede Option braucht `text`, `correct` und `info`; jede Frage braucht `explanation`. Jede Inhaltsseite braucht mindestens eine Übung.
3. **Überschriften:** Immer als `section`-Block mit `id` und `title` – nie Markdown-`#` in einem `text`-Block.
4. **Textlast:** Höchstens 350 Wörter pro Seite, höchstens 4 Textblöcke in Folge; innerhalb der ersten 4 Blöcke etwas zum Anschauen oder Tun.
5. **Formeln:** Nur die erlaubten LaTeX-Befehle aus `references/explainer-blocks.md` (z. B. `\frac`, `\cdot`, `\times`, `\div`, `\%`, `\sqrt`, `\approx`, `\le`, `\ge`, `\neq`, `\ce`, `\pu`).
6. **`generated`-Übungen:** Platzhalter mit doppelten Klammern `{{G}}`. Kein `mistake` darf für irgendeine gültige Belegung dasselbe Ergebnis liefern wie `answer`.
7. **SVG-Zeichnungen (`src/images/<name>.svg`):** Nur reines Zeichnen (`<svg>`, Formen, Pfade, `<text>`) mit `viewBox` und explizitem `width`/`height`. **Verboten:** `<script>`, `on...=`, `<foreignObject>`, `<iframe>`, `javascript:`, externe `href`/`url(...)` (nur `#id` in derselben Datei). Jede `figure` braucht `alt`, `caption`, `source: eigene Zeichnung` und `licence: CC-BY-4.0`.
8. **Vollständige Referenz:** Lies das exakte Schema in `explainer.v1.schema.json`, das funktionierende Beispiel in `minimal/src/` und bei Bedarf die Detail-Referenzen in `references/`.

## Schritt 4: Als ZIP packen und an den Nutzer geben

- Packe den Ordner `src/` in eine ZIP-Datei (z. B. `<anlass>.zip`), sodass oben in der ZIP-Datei `src/app.yaml` steht.
- Gib dem Nutzer die ZIP-Datei zum Herunterladen und diesen Link:

  **https://lernapps.net/practice/open/**

- Sag ihm kurz:
  1. ZIP dort hineinziehen – die App startet sofort privat im Browser und wird lokal gespeichert.
  2. Mit **„Als einzelne HTML-Datei speichern“** lässt sie sich offline auf Handy oder Tablet weitergeben.
  3. Meldet die Prüfung Fehler, einfach auf **„Fehlermeldung für den Assistenten kopieren“** klicken und hier einfügen – dann korrigierst du `src/` und gibst ein neues ZIP aus.

---

## Minimal-Beispiel (`src/`)

### `src/app.yaml`

```yaml
title: Probe
intro: Eine kleine App, die nur prüft, ob der Bau auf GitHub läuft.
languages: [de]
chapters: [kapitel]
scope:
  out: [alles andere]
```

### `src/kapitel/chapter.yaml`

```yaml
title: Kapitel
summary: Ein Kapitel mit einer Seite.
pages: [seite]
```

### `src/kapitel/seite.yaml`

```yaml
title: Seite
description: Eine Seite mit Text und einer Übung.
scope: Die Seite hat einen Text und eine Übung.
blocks:
  - type: section
    id: text
    title: Text
    blocks:
      - type: text
        text: Ein Hund ist ein Tier. Eine Rose ist eine Pflanze.
  - type: section
    id: uebung
    title: Übung
    blocks:
      - type: matching
        id: zuordnen
        text: Ordne jedem Wort seine Gruppe zu.
        pairs:
          - { left: Hund, right: Tier }
          - { left: Rose, right: Pflanze }
        explanation: Ein Hund gehört zu den Tieren, eine Rose zu den Pflanzen.
        links:
          - { title: Tiere (Wikipedia), url: "https://de.wikipedia.org/wiki/Tiere" }
```

---

## Kurzreferenz Blöcke & Aufgaben

# Blocks

- A page = list of blocks from a closed set. Every text field: text or language map.
- Prose: restricted Markdown: paragraphs, `**bold**`, `*italics*`, lists, links, line breaks, `$…$`.
- No headings (use `section`), HTML, images, code, quotes, tables in Markdown: each has its block.
- App-internal links start with `/` (`/prozent/grundwert/#regel`); the build checks them.

| `type` | Fields | Shows |
|---|---|---|
| `section` | `id`, `title`, `blocks` | heading and blocks |
| `text` | `text` | prose |
| `formula` | `formula` (LaTeX subset, no `$`) | formula on its own line, MathML |
| `figure` | `draw` (`hundred-grid` with `filled`, `bar` with `part`, `whole`) or `image` (`images/<name>.svg`, `source`, `licence`); `alt`, `caption` | inline SVG or bundled image; `bar` is one strip, the whole, with the part shaded and labelled with its percentage: a part of a whole only, never two quantities side by side or a value above the whole (an `image` or a `table` instead) |
| `labelled-figure` | `image`, `alt`, `caption`, `labels` (`x`, `y` in %, `text`, optional `marker` of 1 to 3 characters, e.g. the material's `A` to `E`, else the number), `legend` (default `true`; `false` shows only the markers, then `alt` names every marker), `source`, `licence` | image with markers (letters or numbers) and a legend of the texts |
| `table` | `caption`, `header`, `rowHeaders`, `rows` | table with caption |
| `timeline` | `events` (`date`, `title`, `label`, `text`) or `data` | dated events, earliest first |
| `definition` | `term`, `explanation` | term in place, in the glossary |
| `quote` | `text`, `origin` (`author`, `work`, `year`), `source`, `licence` | quotation with origin |
| `code` | `language` (bash, c, css, html, java, javascript, json, plaintext, python, sql, typescript), `code`, `caption` | highlighted code |
| `example`, `note` | `title`, `blocks` | box: worked example, hint |
| `video` | `youtube` (the 11-character id, not the address), `title`, `channel` (both as on YouTube, plain strings) | YouTube video behind two clicks: link, channel, privacy note; player only after a click |
| exercises | quiz's six types, `generated` | `exercises.md` |
| `vue-component` | `component`, `props`, `nojs` | `components.md` |

```yaml
- type: section
  id: regel
  title: Regel
  blocks:
    - type: formula
      formula: 'W = \frac{G \cdot p}{100}'
    - type: definition
      term: Prozentwert
      explanation: Der Prozentwert $W$ ist der Anteil am Ganzen, in der Einheit des Grundwerts.
    - type: figure
      draw: { kind: hundred-grid, filled: 12 }
      alt: Ein Hunderterfeld mit 100 Kästchen, 12 davon sind gefärbt.
      caption: Die 12 gefärbten Kästchen sind 12 % des Ganzen.
```

- Images in `src/images/`: found under a free licence (e.g. Wikimedia Commons) or your own, generated or drawn as
  SVG. Always `source` (URL or citation, e.g. `eigene Zeichnung`, `KI-generiert`) and `licence` (SPDX id, e.g.
  `CC-BY-SA-4.0`, or `gemeinfrei`). Several languages: a citation is a language map; a URL one string.

## Videos

- YouTube only, explainer only (not in a quiz question's `material`). No thumbnail, no video files in the bundle.
- `title`, `channel`: as YouTube names them, in the video's language; the page's language does not change them.
- What the learner should notice in the video: a `text` block before it; the block has no note field.
- An app with a video loads from another server after a click: its catalog entry says `fitness.thirdParty: on-click`,
  and with the choice "Videos immer direkt laden" also `fitness.storage: device`.

```yaml
- type: video
  youtube: rkLmLaFHodo
  title: einstufiger Zufallsversuch | Wahrscheinlichkeitsrechnung - einfach erklärt
  channel: Lehrerschmidt
```

## Formulas

- LaTeX subset → MathML; `formula` block or inline `$…$`.
- Commands: `\frac`, `\cdot`, `\times`, `\div`, `\%`, `\text`, `^`, `_`, `\sqrt`, `\approx`, `\pm`, `\le`, `\ge`,
  `\neq`, `\,`, parentheses, braces (`\{`, `\}`).
- Trigonometry and more: `\sin`, `\cos`, `\tan`, `\arcsin` (or `\sin^{-1}`), `\arccos`, `\arctan`, Greek letters
  (`\alpha`, `\varphi`, `\pi`, `\Delta`, …), degrees (`30^\circ`), spaces (`\ `, `\quad`, `\qquad`), `\Rightarrow`,
  `\Leftrightarrow`, `\left(` … `\right)`:
  `'\sin \alpha = \frac{a}{c} \quad \Rightarrow \quad a = c \cdot \sin \alpha'`.
- Chemistry (mhchem): `\ce{2H2 + O2 -> 2H2O}`, `\ce{CO2 + H2O <=> H2CO3}`, units `\pu{123 kJ/mol}`.
- Other command or parse error → build fails with the place.
- YAML formulas in single quotes. Same in every language unless `\text{…}` differs (then a map).

## Languages

- `languages` in `src/app.yaml`, German first: `[de]` or `[de, en]` (runtime texts: de, en).
- Never English only: with `[de]` the pages and the runtime's texts are German, so English strings mix both.
  English wanted → `[de, en]`.
- A string = German, enough only while German is the only language. Else every text a map:
  `title: { de: Die drei Stände, en: The three estates }`.
- Build fails on a missing translation (`the translation is missing; write the text as a map: { de: …, en: … }`)
  and an undeclared language.
- Same in every language: ids, addresses, numbers, formulas, drawn figures.
- Trees: German at root, others under `/<language>/`; `lang`, `hreflang`, plain-link switch.

## Data files

- `src/data/<name>.yaml`: list of records, same fields; a field name starts with a lower-case letter, then letters
  and digits (`masse`, `hoeheM`; not `Masse`, `h_m`); values number, boolean, text (map if several languages).
- Used by `timeline` (`data: ereignisse`) and `generated` (`from: { data: elemente }`). Each fact once, there.

# Exercises

- Every page has at least one exercise, except a recap page (`topic-has-exercises`), which may have one or two to check what it repeats, never
  more. An exercise component does not count: the page also needs a question or a `generated` exercise.
- What counts as right and what each wrong answer is told comes from "Content method" of the plan.
- A wrong answer gets the most specific reason there is: the `info` of the chosen option, a matching entry of
  `mistakes`, the `hint`, else "look again". So write an `info` that says why the option does not fit, two or three
  `mistakes`, and a `hint`.

## Questions

- `single-choice`, `multiple-choice`, `true-false`, `number`, `ordering`, `matching` are blocks with the fields of a
  quiz question. The fields of each type are in `references/question-types.md` of skill
  `lernapps-content-questions`; how to write a good question is in that skill.
- The schema requires `id`, `type`, `text` and `explanation` for every question (`links` is optional), and `text`,
  `correct` and `info` for every option, the right one too. After a wrong answer the page shows the `info` of every
  option.

## `generated`

- New task per seed.
- `given`: `int: [min, max]` + `step`; `decimal: [min, max]` + `step`; `oneOf: [...]`; `pick: <n>` `from:` list or
  `{ data: <name> }` (`distinct: true`; `pick: 1` = one record).
- An inline `from:` list holds numbers or texts only: a record in it (`{ de: …, en: … }`) is read as a text by
  language and takes text values only. Records with numbers (`{ name: Stein, masse: 2 }`) → a data file
  (`src/data/<name>.yaml`, `blocks.md`) and `from: { data: <name> }`.
- `where`: boolean expressions; failing draws are redrawn.
- `task`: `text`. A figure that changes with the task: an exercise component (`components.md`).
- `answer`: `value` (expression) and `compare`: `number` or
  `{ number: { format: integer|decimal|money|percent, decimals, tolerance, unit } }`, `{ choice: <options> }`,
  `order`, `pairs` or `{ pairs: { left, right } }`.
- `mistakes`: `value` + `message` each. `hint`, `steps`: help, the way to the solution.
- Expressions (no eval): exact fractions, `+ - * /`, parentheses, `== != < <= > >=`, `and`, `or`, `not`, strings,
  fields (`e.year`), index (`xs[0]`), lists, `round(x, n)`, `decimals`, `map(xs, field)`,
  `sortBy(xs, field)`, `reverse`.
- `sqrt(x)`, `pow(x, n)`, `sin(x)`, `cos(x)`, `tan(x)`, `asin(x)`, `acos(x)`, `atan(x)`, angles in degrees
  (`sin(30)` is `1/2`, `asin(0.5)` is `30`). A rational result is exact; any other (`sqrt(2)`, `sin(10)`) has 12
  decimal places: give the answer with `round(…, n)` and `compare: { number: { decimals: n, tolerance } }`.

### Placeholders

- Always two braces around a declared name or field: `{{G}}`, `{{e.name}}`, `{{answer}}` in steps. Prose and
  formulas alike.
- One brace is never a placeholder: `G`, `{G}`, `\frac{W}{G}` are letters. Group around a value stays:
  `$\frac{{{W}}}{{{G}}} \cdot 100 = {{answer}}$`.
- Build fails on: undeclared name; `{G}` or `{{ G }}` in prose; a `given` variable nothing uses (`where` does not
  count); a placeholder left after filling.

```yaml
- type: generated
  id: prozentwert-ueben
  given:
    G: { int: [150, 1500], step: 5 }
    p: { oneOf: [5, 10, 12, 15, 20, 25, 30, 40] }
  where: ["decimals(G * p / 100) <= 2"]
  task:
    text: "Ein Fahrrad kostet {{G}} €. Im Angebot gibt es {{p}} % Rabatt. Wie viel Euro sparst du?"
  answer: { value: "G * p / 100", compare: { number: { format: money } } }
  mistakes:
    - { value: "G * p", message: "Du hast vergessen, durch 100 zu teilen: {{p}} % sind {{p}} Hundertstel." }
    - { value: "G - G * p / 100", message: "Das ist der neue Preis, nicht der Rabatt." }
  hint: "Rechne erst 1 % aus: {{G}} € geteilt durch 100."
  steps:
    - '$W = \frac{G \cdot p}{100}$'
    - '$W = \frac{{{G}} \cdot {{p}}}{100} = {{answer}}$, also {{answer}} € Rabatt.'
```

- Data-file example: `given: { events: { pick: 3, distinct: true, from: { data: ereignisse } } }`,
  `where: ["events[0].date != events[1].date"]`, `answer: { value: "map(sortBy(events, date), title)", compare: order }`,
  mistake `map(reverse(sortBy(events, date)), title)`.

### Steps with every number

- A step can name only drawn values, not one computed from them. For steps that show each number (rule
  `explainer-steps-explain`), draw a record that holds them all from a data file (`pick: 1` from `{ data: … }`), e.g.
  the given values, the factor and the result, and write `{{e.factor}}` in the step.

### Property test (200 fixed seeds; first problem with its seed)

- `where` holds in at least 1 of 10 draws.
- Answer defined, in its format, passes its own comparator.
- No mistake equals the answer (`for seed 17 the mistake equals the answer (20); …`); each mistake is enterable.
- Same task for the same seed; no placeholder left.
- Mistake equal to the answer for some values = range too wide (`G - G * p / 100` = `G * p / 100` at 50 %: so `p`
  ≤ 40).

## `open-task`

- For what learners answer in their own words: describe, explain, compare, argue; a short text in German or a foreign
  language. Not for what a quiz type can check.
- The learner answers first, typed or on paper with a photo (`answer: [text, photo]`, both by default), then compares:
  the points show as tick boxes, each point of the content with its link "Nachlesen", and the model answer opens.
  The ticks give right, partly right or wrong for the self-assessment and the tutor.
- `task`: what to write and how long ("in zwei bis vier Sätzen").
- `points`: 2 to 5, each one checkable sentence a good answer has, in its order. A point of the content has `source`,
  the section of the app where its content is, `/<chapter>/<page>/#<section>` (the build checks it like a link); a
  point of form (whole sentences, a thread, the words to use, the tense) has `kind: form` and no source. Only what the
  material teaches.
- `solution`: the model answer, in the words a learner of the class would write, with every point. `hint` optional.

```yaml
- type: open-task
  id: tauschen-erklaeren
  task: Erkläre in zwei bis vier Sätzen, warum 20 % von 50 € genauso viel sind wie 50 % von 20 €.
  points:
    - text: Der Prozentwert ist Grundwert mal Prozentsatz, geteilt durch 100.
      source: /prozent/prozentwert/#regel
    - text: Beim Malnehmen darf man die Zahlen tauschen, darum ist das Ergebnis gleich.
      source: /prozent/prozentwert/#regel
    - text: Ganze Sätze mit einer Begründung (weil …, darum …).
      kind: form
  solution: |
    Den Prozentwert rechnet man mit $W = \frac{G \cdot p}{100}$. Für 20 % von 50 € ist das
    $\frac{50 \cdot 20}{100} = 10$, für 50 % von 20 € ebenso 10. Weil man beim Malnehmen tauschen darf, kommt beide
    Male 10 € heraus.
```

## Examples

- Any exercise: `examples: { accepted, rejected }`, checked by the build, never shown. `generated`: expressions of
  `given` and `answer`, checked per seed (e.g. `reverse(answer)`).
