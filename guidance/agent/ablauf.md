# lernapps practice – Ablauf ohne npx (Browser-Chat)

Weiche nicht ab und erfinde nichts. Kannst du etwas nicht (Dateien laden oder lesen, `validate.mjs` ausführen), sage genau was und frage den Creator; bitte ihn bei Bedarf, das Kit-ZIP hochzuladen.

Kennzeichen `[shell]` am Anfang einer Zeile, eines Listenpunkts, eines Absatzes oder einer Überschrift: gilt nur mit Shell und Projektordner. Überspringe es (`npx`, `lernapps check`, `node_modules`, `.agents/`, `.vibe/`, `curl`); wo die Skills `lernapps check` nennen, gilt auf diesem Weg `validate.mjs`.

ZIEL: ZIP mit `src/` (Archetyp `explainer`) aus dem Material des Creators. Alle Feldtypen und Regeln stehen in den verlinkten Skills; kein JSON-Schema laden.

## Das Wichtigste (Verstoß = nochmal)

- LESEN: Lies jede genannte Datei ganz, nacheinander. Fehlt dir eine oder bekommst du nur eine Zusammenfassung, sage das dem Creator und frage nach.
- ABLAUF: Erst prüfen, dann packen, nie im selben Befehl. `node validate.mjs src/` bis `OK:`. Geht das nicht: dem Creator vor dem ersten ZIP sagen.
- YAML: Text immer in einfache Anführungszeichen (`'...'`) oder `|`. Unquotiert brechen `?` `:` `,` `#`; keine Flow-Schreibweise (`{}`, `[]`) für Text; LaTeX (`$\frac{...}$`) nie in `"..."` (`\f`, `\t` werden Steuerzeichen).
- JE SEITE: ≥ 4 Übungen, < 75 % Auswahlfragen. `open-task` ≤ 1–2, nie statt `matching`/`ordering`. `number` nur, wenn das Rechnen etwas erklärt.
- AUFGABEN: Jede Seite hat ≥ 1 Aufgabe, die auf einen Fall aus dem Material anwendet oder begründet. Keine zwei Aufgaben zum selben Satz. Die Antwort steht nicht in den zwei Zeilen darüber.
- FALSCHANTWORTEN (Auswahl, Zuordnung): Jede ist ein übliches Missverständnis des Stoffs (das Material nennt oder nahelegt es) oder eine halbwegs plausible Verwechslung, die ein Kind wirklich wählen würde. Kein offensichtlicher Unsinn. Die `info` sagt, woran man den Irrtum erkennt.
- TEXT: Eigene Worte, keine Sätze des Materials. Die Erklärung bringt ein Beispiel oder eine Ursache, die nicht schon in der Aufgabe steht.
- ABBILDUNG: Eine Beschriftung, die die Lösung der Seite verrät, gehört nicht ins Bild (`labelled-figure` mit Markern). Kein Text über Linien. Zeichne nur, was du erklären kannst.
- JE APP: ≥ ½ der Seiten mit Abbildung, Formel, Zeitleiste oder Zitat. Anlass „Arbeit“: `selfAssessment` vorn.
- UMFANG: Nur das Material. Jede Aussage und Aufgabe stammt daraus. Vor der Übergabe: alles Ergänzte auflisten, dann streichen oder mit `(Vorschlag)` kennzeichnen.
- FORMAT: `src/app.yaml` beginnt mit `format: 2` und `strand: none`; kein `subject`, `competencies`, `ahead`, `recap` (überspringe die Karten-Abschnitte der Skills). Nur YAML und SVG in `src/`. Vue-Komponenten (`vue-component`, `src/components/`) gehen auf diesem Weg nicht; für eine Lernkontrolle braucht man sie kaum: nimm `labelled-figure`, `matching` mit `distractors`, `ordering`, `timeline`, `open-task`. Widerspruch zwischen Skills → `lernapps-practice-plan` gewinnt.
- PRIVAT: Keine Namen, Schule, Klasse, Lehrkraft, Handschrift, keine Fotos in `src/`. Unter **{{OPEN_URL}}** bleibt die App auf dem Gerät des Creators.

## Dateien (lies in dieser Reihenfolge, jede ganz, bevor du die Phase beginnst)

| Phase | Datei | Nutzen |
| --- | --- | --- |
| 1 Explore | [explore](skills/lernapps-practice-explore/SKILL.md) | was du den Creator fragst und was nicht |
| 1 | [photos](skills/lernapps-practice-photos/SKILL.md) | Fotos lesen, Seitenliste, Datenschutz |
| 1 | [aufgabentypen](skills/lernapps-practice-photos/references/aufgabentypen.md) | Aufgabenarten im Material erkennen |
| 1 | [research](skills/lernapps-content-research/SKILL.md) | nur bei unsicheren Fakten |
| 2 Plan | [plan](skills/lernapps-practice-plan/SKILL.md) | Vorschlag an den Creator, Aufgabenmix |
| 2 | [design](skills/lernapps-explainer-design/SKILL.md), [design-Regeln](skills/lernapps-explainer-design/references/rules.md) | Aufbau jeder Seite |
| 2 | [exercise-patterns](skills/lernapps-exercise-patterns/SKILL.md), [Seitenaufbau](skills/lernapps-exercise-patterns/references/page-structures.md), [Abbildungen](skills/lernapps-exercise-patterns/references/figures.md), [Erfolg](skills/lernapps-exercise-patterns/references/success.md) | Übungsmuster |
| 2 | Fach-Referenz in `skills/lernapps-exercise-patterns/references/`: `mathematics`, `biology-geography`, `chemistry`, `physics`, `history`, `computer-science`, `foreign-languages` | nur das Fach des Materials |
| 3 Code | [explainer](skills/lernapps-explainer/SKILL.md), [structure](skills/lernapps-explainer/references/structure.md) | Dateien und Felder von `src/` |
| 3 | [blocks](skills/lernapps-explainer/references/blocks.md), [exercises](skills/lernapps-explainer/references/exercises.md), [rules](skills/lernapps-explainer/references/rules.md) | Bausteine, Aufgabentypen, Prüfregeln |
| 3 | [content-questions](skills/lernapps-content-questions/SKILL.md), [question-types](skills/lernapps-content-questions/references/question-types.md) | Fragen und Falschantworten |
| 3 | [language-tasks](skills/lernapps-explainer/references/language-tasks.md) | nur Fremdsprachen |
| 3 | [self-assessment](skills/lernapps-explainer-self-assessment/SKILL.md) | nur wenn `selfAssessment` geplant |
| 3 | [app.yaml](minimal/src/app.yaml), [chapter.yaml](minimal/src/kapitel/chapter.yaml), [seite.yaml](minimal/src/kapitel/seite.yaml) | Muster |
| 4 Prüfen | [validate.mjs](validate.mjs) | `node validate.mjs src/` |

## Phase 1: Explore (kein YAML)

- lies alle Fotos, dann erst die Seitenliste schreiben
- frage EINMAL, nur was die Fotos nicht sagen (Anlass, Fach, Klassenstufe 1–13 stehen oft darauf) und was nur der Creator weiß. Frage nicht nach dem Umfang: er ist das Material. Biete keine Themen an, die das Material festlegt
- Katalog prüfen: `https://lernapps.net/apps/llms.txt`; passt eine App → Link nennen
- Umfang := Material

## Phase 2: Plan (kein YAML)

- je Seite: Ziel → Anschauung → Regel → Beispiel → Übung; Aufgabenmix; typische Schülerfehler fürs Feedback; SVGs
- zeige einen kurzen, gegliederten Vorschlag (Annahmen `(Vorschlag)`, unsichere Fakten) ; nenne, welche Themen des Materials ohne Erklärung bewusst fehlen → **warte auf „Ja“**

## Phase 3: Code

- schreibe `src/app.yaml`, `src/<kapitel>/chapter.yaml`, `<seite>.yaml`, `src/images/<name>.svg`; Namen nur `a-z` `0-9` `-`
- SVG: `viewBox`; kein `<script>`, `on…=`, `<foreignObject>`, kein externer Link; `source: eigene Zeichnung`, `licence: CC-BY-4.0`
- `selfAssessment` geplant: in jede `chapter.yaml`, jede Übung höchstens einmal

## Phase 4: Prüfen, übergeben

- `node validate.mjs src/` ([Kit](validate.mjs)) → jeden `ERROR` beheben → `HINT`s prüfen → `OK:`
- mit dem Material abgleichen (UMFANG)
- Abbildungen kannst du nicht ansehen: bitte den Creator, jede auf `/open/` zu prüfen (Beschriftungen, Zahlen, Marker)
- erst dann: `src/` als ZIP packen (`src/app.yaml` oben), dem Creator ZIP + **{{OPEN_URL}}** geben
- `/open/` meldet Fehler oder Hinweise (Kopier-Button) → `src/` korrigieren → neu prüfen → neues ZIP
