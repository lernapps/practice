# lernapps practice – Ablauf ohne npx (Browser-Chat)

Weiche nicht ab und erfinde nichts. Kannst du etwas nicht (Dateien laden oder lesen, `validate.mjs` ausführen), sage genau was und frage den Creator; bitte ihn bei Bedarf, das Starter-Paket (ZIP) hochzuladen.

Die Dateien unten liegen auch im Starter-Paket, im Ordner `agent/` mit demselben Pfad wie in der Adresse ab `/agent/`; hast du das Starter-Paket entpackt, lies sie dort.

ZIEL: App-ZIP mit `src/` (Archetyp `explainer`) aus dem Material des Creators. Alle Feldtypen und Regeln stehen in den verlinkten Skills; kein JSON-Schema laden.

## Das Wichtigste (Verstoß = nochmal)

- LESEN: Lies jede genannte Datei ganz, nacheinander, bis zur letzten Zeile. Kürzt dein Werkzeug (Zeilenlimit, „truncated“, Auszug), lies in Abschnitten weiter, bis du das Ende gesehen hast; `head`, `grep` und Teilbereiche sind kein Ersatz. Fehlt dir eine Datei oder bekommst du nur eine Zusammenfassung, sage das dem Creator und frage nach. Nenne am Ende die Dateien, die du nicht ganz gelesen hast.
- ABLAUF: Erst prüfen, dann packen, nie im selben Befehl. `node validate.mjs src/` bis `OK:`. Geht das nicht: dem Creator vor dem ersten App-ZIP sagen.
- JE SEITE: ≥ 4 Übungen, < 75 % Auswahlfragen. `open-task` ≤ 1–2, nie statt `matching`/`ordering`. `number` nur, wenn das Rechnen etwas erklärt.
- AUFGABEN: Jede Seite hat ≥ 1 Aufgabe, die auf einen Fall aus dem Material anwendet oder begründet. Keine zwei Aufgaben zum selben Satz. Die Antwort steht nicht in den zwei Zeilen darüber.
- FALSCHANTWORTEN (Auswahl, Zuordnung): Jede ist ein übliches Missverständnis des Stoffs (das Material nennt oder nahelegt es) oder eine halbwegs plausible Verwechslung, die ein Kind wirklich wählen würde. Kein offensichtlicher Unsinn. Die `info` sagt, woran man den Irrtum erkennt.
- TEXT: Eigene Worte, keine Sätze des Materials. Die Erklärung bringt ein Beispiel oder eine Ursache, die nicht schon in der Aufgabe steht.
- ABBILDUNG: Im Bild steht keine Beschriftung, die die Lösung der Seite verrät (`labelled-figure` mit Markern). Kein Text über Linien. Zeichne nur, was du erklären kannst.
- JE APP: ≥ ½ der Seiten mit Abbildung, Formel, Zeitleiste oder Zitat. Anlass „Arbeit“: `selfAssessment` vorn.
- UMFANG: Nur das Material. Jede Aussage und Aufgabe stammt daraus. Vor der Übergabe: alles Ergänzte auflisten, dann streichen oder mit `(Vorschlag)` kennzeichnen.
- PRIVAT: Keine Namen, Schule, Klasse, Lehrkraft, Handschrift, keine Fotos in `src/`. Unter **https://lernapps.net/practice/pr-preview/pr-151/open/** bleibt die App auf dem Gerät des Creators.

## Bewusste Abweichungen von den Skills

Wo ein Skill etwas anderes sagt, gilt hier dies:

- FORMAT (die Skills beschreiben auch Format 2 mit Strang und Kompetenzen der Lernkarte): `src/app.yaml` beginnt mit `format: 2` und `strand: none`; kein `subject`, `competencies`, `ahead`, `recap` (überspringe die Karten-Abschnitte der Skills). Nur YAML und SVG in `src/`. Vue-Komponenten (`vue-component`, `src/components/`) gehen auf diesem Weg nicht; für eine Lernkontrolle braucht man sie kaum: nimm `labelled-figure`, `matching` mit `distractors`, `ordering`, `timeline`, `open-task`.
- YAML (die Beispiele der Skills zeigen auch doppelte Anführungszeichen): Text immer in einfache Anführungszeichen (`'...'`) oder `|`. Unquotiert brechen `?` `:` `,` `#`; keine Flow-Schreibweise (`{}`, `[]`) für Text; LaTeX (`$\frac{...}$`) nie in `"..."` (`\f`, `\t` werden Steuerzeichen).
- Widerspruch zwischen Skills → `lernapps-practice-plan` gewinnt.

## Dateien (jede ganz lesen, wenn der Plan sie nennt)

| Phase | Datei | Nutzen |
| --- | --- | --- |
| alle | [plan.md](https://lernapps.net/practice/pr-preview/pr-151/agent/plan.md) | Aufgaben, Checkpoints und Abschnitte des Plans |
| 1 Explore | [explore](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-practice-explore/SKILL.md) | was du den Creator fragst und was nicht |
| 1 | [photos](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-practice-photos/SKILL.md) | Fotos lesen, Seitenliste, Datenschutz |
| 1 | [aufgabentypen](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-practice-photos/references/aufgabentypen.md) | Aufgabenarten im Material erkennen |
| 1 | [research](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-content-research/SKILL.md) | nur bei unsicheren Fakten |
| 2 Plan | [plan](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-practice-plan/SKILL.md) | Vorschlag an den Creator, Aufgabenmix |
| 2 | [design](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer-design/SKILL.md), [design-Regeln](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer-design/references/rules.md) | Aufbau jeder Seite |
| 2 | [exercise-patterns](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-exercise-patterns/SKILL.md), [Seitenaufbau](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-exercise-patterns/references/page-structures.md), [Abbildungen](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-exercise-patterns/references/figures.md), [Erfolg](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-exercise-patterns/references/success.md) | Übungsmuster |
| 2 | Fach-Referenz in `skills/lernapps-exercise-patterns/references/`: `mathematics`, `biology-geography`, `chemistry`, `physics`, `history`, `computer-science`, `foreign-languages` | nur das Fach des Materials |
| 3 Code | [explainer](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer/SKILL.md), [structure](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer/references/structure.md) | Dateien und Felder von `src/` |
| 3 | [blocks](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer/references/blocks.md), [exercises](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer/references/exercises.md), [rules](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer/references/rules.md) | Bausteine, Aufgabentypen, Prüfregeln |
| 3 | [content-questions](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-content-questions/SKILL.md), [question-types](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-content-questions/references/question-types.md) | Fragen und Falschantworten |
| 3 | [language-tasks](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer/references/language-tasks.md) | nur Fremdsprachen |
| 3 | [self-assessment](https://lernapps.net/practice/pr-preview/pr-151/agent/skills/lernapps-explainer-self-assessment/SKILL.md) | nur wenn `selfAssessment` geplant |
| 3 | [app.yaml](https://lernapps.net/practice/pr-preview/pr-151/agent/minimal/src/app.yaml), [chapter.yaml](https://lernapps.net/practice/pr-preview/pr-151/agent/minimal/src/kapitel/chapter.yaml), [seite.yaml](https://lernapps.net/practice/pr-preview/pr-151/agent/minimal/src/kapitel/seite.yaml) | Muster |
| 4 Prüfen | [validate.mjs](https://lernapps.net/practice/pr-preview/pr-151/agent/validate.mjs) | `node validate.mjs src/` |

## Plan (Explore, Plan, Code)

Folge [plan.md](https://lernapps.net/practice/pr-preview/pr-151/agent/plan.md): Aufgaben je Phase, Checkpoints und die Skills, die du dort lädst. Schreibe den Plan als Datei; kannst du keine Dateien schreiben, führe ihn im Chat. Überschriften und Abschnitte bleiben (Goal, Key decisions, Notes, Answers).

## Commit (prüfen, packen, übergeben)

- `selfAssessment` geplant: jetzt schreiben, wenn die Seiten feststehen; in jede `chapter.yaml`, jede Übung höchstens einmal
- `node validate.mjs src/` ([Kit](https://lernapps.net/practice/pr-preview/pr-151/agent/validate.mjs)) → jeden `ERROR` beheben → `HINT`s prüfen → `OK:`
- mit dem Material abgleichen (UMFANG)
- Sieh dir jede Abbildung an, wenn du sie rendern kannst (zum Beispiel mit einem Browser ohne Oberfläche); sonst bitte den Creator, jede auf `/open/` zu prüfen (Beschriftungen, Zahlen, Marker)
- erst dann: den Ordner `src/` als App-ZIP packen (im App-ZIP liegt `src/app.yaml`), dem Creator das App-ZIP + **https://lernapps.net/practice/pr-preview/pr-151/open/** geben
- `/open/` meldet Fehler oder Hinweise (Kopier-Button) → `src/` korrigieren → neu prüfen → neues App-ZIP
- nenne am Ende, wo du raten musstest (Lücken in Anleitung, Skills oder Antworten) und was du gewählt hast: „Where I had to guess“ im Plan
