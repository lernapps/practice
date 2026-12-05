# lernapps practice – Phasenplan ohne npx (Browser-Chat)

Mit diesem Plan baust du aus Arbeitsblättern, Buchseiten oder Notizen eine gültige Lern-App vom Archetyp **`explainer` (Format 1)** als ZIP-Datei (`src/`) – ganz ohne `npx` oder GitHub-Konto.

Die Didaktik, alle Regeln und alle exakten Feldtypen stehen in den unten verlinkten Markdown-Skills (Single Source of Truth – du musst kein JSON-Schema laden). Arbeite die Checkliste **Phase für Phase** ab und lade die jeweiligen Skills genau dann, wenn der Schritt sie nennt.
*(Hast du keinen Web-Zugriff oder eine lokale Node-Sandbox zum Vorab-Prüfen, findest du exakt dieselben Dateien samt `validate.mjs` im hochgeladenen `lernapps-practice-kit.zip` oder gebündelt in `starter-kit.md`.)*

## Unterschiede zum `npx`-Weg (gelten für alle verlinkten Skills)

- **Format 1, keine eigenen Vue-Komponenten:** Schreibe `src/app.yaml` **ohne** `format: 2` und ohne `strand`/`competencies` (überspringe den Format-2-Abschnitt in `structure.md`). Lasse `src/components/`, `src/main.ts`, `.js`-, `.html`-, `.json`- und versteckte Dateien weg. Wo ein Skill eine `vue-component` vorschlägt, wähle stattdessen die reichhaltigen eingebauten Explainer-Blöcke (`labelled-figure`, `matching` mit `distractors`, `ordering`, `timeline`, `number`/`generated` mit `mistakes`, `open-task`).
- **Vorrang & Ablauf:** Bei Widersprüchen gilt `lernapps-practice-plan` (**„Erst erklären, dann üben“**) vor `lernapps-explainer-design` (*„task before explanation“*). Eine geplante `selfAssessment` schreibst du direkt in Phase 3 (jede Übung darf nur einmal darin vorkommen).
- **YAML-Falle bei Inline-LaTeX:** Setze Texte mit `$\frac{...}$` oder `$\text{...}$` **nie** in doppelte Anführungszeichen (`"..."`, dort werden `\f`/`\t` zu Steuerzeichen), sondern in einfache Anführungszeichen (`'...'`) oder einen Block-Skalar (`|`).
- **Lokal & privat öffnen statt GitHub-Issue:** Der Creator öffnet dein fertiges ZIP direkt unter **https://lernapps.net/practice/pr-preview/pr-132/open/** – dort bleibt alles privat auf seinem Gerät, wird gegen alle Inhalts-, Sicherheits- **und** didaktischen Strukturregeln geprüft, lokal gespeichert und lässt sich als einzelne Offline-HTML-Datei herunterladen.

---

## Phase 1: Explore (Umfang und Material klären – noch kein YAML)

- [ ] Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-explore/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-explore/SKILL.md): Stelle alle offenen Fragen gebündelt in **einer** kurzen Nachricht (Anlass, Fach, Klassenstufe 1–13, Bundesland, Material). Weise darauf hin, dass beim lokalen Öffnen auf `/practice/open/` alles privat bleibt (erst freiwilliges Einreichen macht es öffentlich) und keine Namen oder Handschriften übernommen werden. Prüfe über `https://lernapps.net/apps/llms.txt`, ob eine fertige App im Katalog passt (scheitert der Abruf, gib dem Creator kurz den Link), und bleib strikt beim Umfang des Materials.
- [ ] Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-photos/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-photos/SKILL.md): Lies Fotos/Material vollständig, übernimm keine Handschrift und keine Originalfotos, plane Abbildungen als reine SVG-Zeichnungen.
- [ ] Falls Fakten unsicher sind: Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-content-research/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-content-research/SKILL.md).

## Phase 2: Plan (Didaktisches Konzept festlegen – noch kein YAML)

- [ ] Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-plan/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-plan/SKILL.md): Wende **„Erst erklären, dann üben“**, die Anlass-Tabelle (bei einer Arbeit: Selbsteinschätzung vorn, Schwerpunkte nach Material/Fehlern) und **„Reichere Formen vorschlagen“** an (`open-task` nur dort, wo echte Begründungen oder eigene Texte gefragt sind – nie als Ersatz für Auswahl-, Zuordnungs-, Ordnungs- oder Rechenaufgaben).
- [ ] Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer-design/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer-design/SKILL.md) und die Planungsregeln [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer-design/references/rules.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer-design/references/rules.md) – insbesondere `explainer-interaction`, `explainer-page-variety`, `explainer-text-load`, `explainer-visual`, `explainer-exercise-progression`, `explainer-figure-hides-answer`, `explainer-mistakes-diagnosed`.
- [ ] Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/SKILL.md) samt [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/references/page-structures.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/references/page-structures.md), [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/references/figures.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/references/figures.md), [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/references/success.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-exercise-patterns/references/success.md), der passenden Fach-Referenz unter `skills/lernapps-exercise-patterns/references/` (`mathematics.md`, `biology-geography.md`, `chemistry.md`, `physics.md`, `history.md`, `foreign-languages.md`, `computer-science.md`) und [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-photos/references/aufgabentypen.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-practice-photos/references/aufgabentypen.md).
- [ ] Halte dein Konzept (`Content method`) fest: Kapitel & Seiten, Abschnittsaufbau je Seite (Ziel/Anschauung → Regel/Merke → Beispiel → Übung), konkreter Aufgabenmix (≥ 4 abwechslungsreiche Übungen je Seite), typische Schülerfehler fürs Feedback, SVGs und ggf. Selbsteinschätzung.
- [ ] **Checkpoint Vorschlag:** Zeige dem Creator einen kurzen, gegliederten Vorschlag (Annahmen mit `(Vorschlag)` markiert, unsichere Fakten zum Prüfen) und warte auf sein „Ja“, bevor du YAML schreibst.

## Phase 3: Code (`src/` schreiben – Format 1, ohne Vue-Komponenten)

- [ ] Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/SKILL.md) mit [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/blocks.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/blocks.md), [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/exercises.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/exercises.md), [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/rules.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/rules.md) und [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/structure.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/structure.md) (bei Fremdsprachen zusätzlich [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/language-tasks.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer/references/language-tasks.md)) sowie [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-content-questions/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-content-questions/SKILL.md) und [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-content-questions/references/question-types.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-content-questions/references/question-types.md). Alle exakten Feldtypen stehen dort kompakt als TypeScript-Typen. Orientiere dich am funktionierenden Format-1-Minimal-Beispiel ([https://lernapps.net/practice/pr-preview/pr-132/agent/minimal/src/app.yaml](https://lernapps.net/practice/pr-preview/pr-132/agent/minimal/src/app.yaml), [https://lernapps.net/practice/pr-preview/pr-132/agent/minimal/src/kapitel/chapter.yaml](https://lernapps.net/practice/pr-preview/pr-132/agent/minimal/src/kapitel/chapter.yaml), [https://lernapps.net/practice/pr-preview/pr-132/agent/minimal/src/kapitel/seite.yaml](https://lernapps.net/practice/pr-preview/pr-132/agent/minimal/src/kapitel/seite.yaml)).
- [ ] Erzeuge `src/app.yaml`, `src/<kapitel>/chapter.yaml`, alle `<seite>.yaml` und `src/images/<name>.svg` nach deinem Konzept (Dateinamen nur `a-z`, `0-9`, `-`; reine SVGs mit `viewBox`, `width`/`height`, ohne `<script>`/`on…=`/`<foreignObject>`/externe Links, `source: eigene Zeichnung`, `licence: CC-BY-4.0`; optional `src/data/<name>.yaml`).
- [ ] Falls eine Selbsteinschätzung geplant ist: Lies [https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer-self-assessment/SKILL.md](https://lernapps.net/practice/pr-preview/pr-132/agent/skills/lernapps-explainer-self-assessment/SKILL.md) und ergänze `selfAssessment` in jeder `chapter.yaml` (jede Übung höchstens einmal).

## Phase 4: Selbstprüfung & ZIP übergeben

- [ ] **Mit lokaler Node-Sandbox:** Führe `node validate.mjs src/` (oder `node validate.mjs <anlass>.zip`) aus `lernapps-practice-kit.zip` aus (oder lade [https://lernapps.net/practice/pr-preview/pr-132/agent/validate.mjs](https://lernapps.net/practice/pr-preview/pr-132/agent/validate.mjs)). Es prüft ohne `npx` und ohne Netz alle Feld-, Inhalts-, Seed-, SVG- und Didaktikregeln. Behebe jeden `ERROR` (und prüfe alle `HINT`s), bis `OK:` erscheint.
- [ ] **Ohne Node-Sandbox:** Prüfe alle Dateien unter `src/` anhand der Feldtypen in den Markdown-Referenzen und der Regeln aus `lernapps-explainer-design/references/rules.md` (u. a. erst erklären dann üben, ≥ 4 abwechslungsreiche Übungen je Seite, Wortbudget ≤ 350, visuelles Element in den ersten 4 Blöcken, Aufgabenbild verrät Lösung nicht, jeder Fehler gibt hilfreiches Feedback ohne Spoiler).
- [ ] Packe `src/` in eine ZIP-Datei (z. B. `<anlass>.zip`, oben in der ZIP-Datei steht `src/app.yaml`) und gib sie dem Creator zusammen mit **https://lernapps.net/practice/pr-preview/pr-132/open/**.
- [ ] Meldet `/practice/open/` technische Fehler oder didaktische Hinweise (über den Kopier-Button), korrigiere sie in `src/` und erzeuge ein neues ZIP.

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

<!-- source: skills/lernapps-practice-explore/SKILL.md -->

---
name: lernapps-practice-explore
description: Use in Explore of a lernapps practice plan when someone needs a learning app for an occasion - a class test, a cover lesson, finding out where a class stands, missed work - even if they only say "Klassenarbeit", "Vertretung" or "für die Arbeit üben". Ask once what only the creator knows, search the catalog, say what the preview means for privacy, set the scope from the material and stick to it, then move on to Plan without asking.
license: MIT
---

# Anlass, Katalog und Umfang

## Wann benutzen

- Explore des Plans aus der Plan-Vorlage von lernapps practice (`.vibe/plans/01-<anlass>.md`). Der Plan sagt, wann Du
  diesen Skill lädst und wann Du wartest.
- Das Ergebnis: Anlass, Lernende und der Umfang aus dem Material, unter „Answers“ und „Notes“ des Plans.

## Der Creator hat wenig Zeit

Eltern haben keine Zeit für viele Rückfragen. Frage nur, was nur der Creator weiß, in einer Nachricht:

- wofür die App gebraucht wird (der Anlass),
- Fach, Klassenstufe (1 bis 13), Bundesland; bei Religion die Konfession, denn Zählweisen (Bücher der Bibel, Gebote)
  hängen davon ab,
- nach dem Material (Fotos von Arbeitsblättern, Buchseiten, Selbsttests).

Sage in derselben Nachricht, was der Creator vorher wissen muss:

- Die App ist zwei Wochen lang öffentlich erreichbar, unter einer Adresse mit Nummer. Das Issue, in dem sie
  eingereicht wird, ist ebenfalls öffentlich.
- Namen, Schule, Klasse, Lehrkraft und die Handschrift des Kindes kommen nicht in die App.
- Am meisten hilft die App, wenn das Kind vorher selbst sein Material durchsieht. Das ist ein Tipp; Du wartest nicht
  darauf.

Frage nicht nach Lehrwerk oder Verlag und nenne beides nirgends. Gewichtung, Abbildungen und Aufgabenformen
entscheidest Du im Plan selbst.

## Den Katalog durchsuchen

Lies den Katalog vollständig: https://lernapps.net/apps/llms.txt (mit curl laden, dann lesen). Suche nach Fach, Stufe
und Thema. Passt eine App zum Anlass, nenne den Link und frage, ob sie reicht. Reicht sie, endet der Plan.

## Beim Umfang bleiben

Der Umfang ist das Material des Creators: seine Themen, seine Begriffe, seine Aufgaben. Recherchiere nur, um diesen
Stoff zu erklären und Fakten zu prüfen, nie, um weiteren Stoff oder weitere Fragen zu finden. Das hält die App
fokussiert, und das Kind übt genau das, was in der Arbeit drankommt.

## Weiter zum Plan

Steht der Umfang, gehst Du ohne Rückfrage in den Plan. Sage dem Creator in einem Satz, dass Du jetzt den Vorschlag
für die App vorbereitest.

## Typische Stolpersteine

- Der Anlass fehlt, und die App wird zu breit. Frage ihn zuerst, auch wenn schon Fotos da sind.
- Eine fertige App im Katalog passt fast. Nenne sie trotzdem; der Creator entscheidet.
- Eine Quelle bringt interessanten Stoff, der nicht im Material steht. Lass ihn weg.

---

<!-- source: skills/lernapps-practice-plan/SKILL.md -->

---
name: lernapps-practice-plan
description: Use in Plan of a lernapps practice plan when the occasion and the scope of the material are clear - decide the app yourself and propose it to the creator for one yes, briefly and with your guesses highlighted - pages that explain before they practise, a self-assessment, figures, richer and interactive forms beyond choice and true-false.
license: MIT
---

# Die App vorschlagen

## Wann benutzen

- Plan des Plans aus der Plan-Vorlage von lernapps practice (`.vibe/plans/01-<anlass>.md`), wenn Anlass und Umfang
  aus Explore feststehen.
- Das Ergebnis ist ein Vorschlag, dem der Creator mit einem Ja zustimmt. Er steht unter „Key decisions“ und in den
  Aufgaben von Code.

## Ein Vorschlag, kurz

Eltern haben keine Zeit für Rückfragen. Entscheide selbst und lege einen Vorschlag vor, den der Creator in einem Zug
liest. Nicht Seite für Seite: Hebe hervor, was besonders ist, kurz und gegliedert, zum Beispiel:

- der Schwerpunkt und warum,
- was die App erklärt, bevor das Kind übt,
- die reicheren Formen und die nachgebauten Abbildungen,
- Deine Vermutungen, sichtbar markiert („(Vorschlag)“), damit der Creator sie mit einem Blick findet,
- die Fakten, die er prüfen sollte.

Bleib beim Umfang aus Explore. Was nicht im Material steht, kommt nicht hinzu.

## Erst erklären, dann üben

Die App vermittelt den Stoff und prüft ihn dann. Jede Themenseite erklärt zuerst: herleiten, ein Beispiel, eine
Abbildung, wo sie hilft. Danach kommen die Aufgaben zu genau dem, was die Seite erklärt hat. Nur die
Selbsteinschätzung prüft ohne zu erklären.

| Anlass | Seiten |
| --- | --- |
| Eine Arbeit steht an | Selbsteinschätzung zuerst, dann je Thema eine Seite; die Themen mit viel Raum im Material oder vielen Fehlern im Selbsttest ausführlicher |
| Eine Vertretungsstunde | wenige Seiten in der Reihenfolge der Stunde; eine Seite zum Abschluss |
| Den Stand einer Klasse feststellen | Fragen quer durch den Stoff mit Auswertung zuerst, dann je Thema eine Seite zum Nacharbeiten |
| Verpasster Stoff | je Thema eine Seite in der Reihenfolge des Unterrichts |

- **Selbsteinschätzung:** die Selbsteinschätzung des Explainers (`selfAssessment`, Skill
  `lernapps-explainer-self-assessment`): Aufgaben quer durch den Stoff, und am Ende sagt sie je Seite, ob das Kind sie
  schon kann oder noch einmal ansehen sollte. Sie steht in der Struktur vorn, geschrieben wird sie aber erst in Commit,
  wenn die Seiten feststehen (so sagt es der Skill `lernapps-explainer-self-assessment`): Plane sie hier, schreibe sie dort.
- Keine Seite nur mit Plan, Etappen oder Inhaltsverzeichnis: Die App hat ihre Navigation schon, und eine Aufgabe
  dazu prüft nichts vom Stoff.

Sage dem Creator dabei: Die App speichert nichts über die Lernenden außerhalb ihres Browsers. Antworten zählt die
Seite nur, solange sie offen ist; eine offene Antwort bleibt, bis der Tab geschlossen wird. Auf einem anderen Gerät
beginnt man von vorn.

## Reichere Formen vorschlagen

Über Auswahl und Wahr-oder-falsch hinaus ist viel möglich. Wähle selbst, was zu diesem Material passt, und schlage es
mit einer groben Skizze vor: was das Kind tut und was ihm das bringt.

Reichhaltige Blöcke des Explainers (wie, sagt der Skill `lernapps-explainer`):

- `labelled-figure` mit den Buchstaben des Materials als `marker` und `legend: false`; dazu ein `matching` mit
  `pairsFrom: material`: Das Kind beschriftet die Abbildung.
- `matching` mit `distractors`: Zuordnen, bei dem nicht alles aufgeht.
- `ordering` und `timeline`: Ereignisse, Schritte, Feste in ihre Reihenfolge bringen.
- `generated`: Aufgaben, die bei jedem Durchgang neu sind.
- `number` mit `mistakes`: Rückmeldung genau auf den typischen Fehler.
- `open-task`: Das Kind antwortet in eigenen Worten, getippt oder auf Papier mit Foto, und vergleicht dann mit den
  Punkten einer guten Antwort. Schlage sie vor, wo das Material beschreiben, erklären, vergleichen oder einen eigenen
  Text verlangt, besonders in Deutsch, Fremdsprachen und Fächern wie Religion; nicht für das, was eine Auswahl
  prüfen kann. Mit oder ohne Tutor.
- `video` und `figure`: zeigen, was ein Text nur beschreibt.
- `vue-component`: alles, wofür kein Block passt.

Ideen zum Weiterdenken: auf eine Abbildung, eine Karte oder einen Kreis ziehen; Fehler in einem Text finden; in
Gruppen sortieren; erst schätzen, dann prüfen; eine kleine Geschichte mit Entscheidungen; eine Simulation, an der das
Kind dreht.

## Typische Stolpersteine

- Eine Seite beginnt mit Aufgaben. Dann rät das Kind, statt zu lernen. Erst erklären, dann üben.
- Du fragst nach Gewichtung oder Aufgabenformen. Schlage sie vor; der Creator ändert, was ihm nicht passt.
- Der Vorschlag beschreibt jede Seite. Der Creator liest ihn dann nicht. Nenne das Besondere.
- Fragen zu Stoff, der nicht im Material steht. Die App wird breit und unscharf. Bleib beim Umfang.

---

<!-- source: skills/lernapps-practice-photos/SKILL.md -->

---
name: lernapps-practice-photos
description: Use in Explore of a lernapps practice plan when you read photos of school material (worksheets, book pages, self-tests), and in Code when you redraw its figures for the explainer. How to order and divide the pages, how to treat highlighted boxes, cut-off margins and the child's handwriting, which block a task of the material becomes, and how to rebuild a figure with the same content and labels as a generated image or an SVG drawing.
license: MIT
---

# Fotos von Schulmaterial lesen und Abbildungen nachbauen

## Wann benutzen

- In Explore: Du bekommst Fotos von Arbeitsblättern, Buchseiten oder Selbsttests und leitest daraus die Themen und eine
  Seitenliste ab. Lies erst alle Fotos, schreibe erst danach die Seitenliste.
- In Code: Du baust die Abbildungen des Materials für die App nach.
- Schreibe keinen Text der Fotos ab. Du schreibst eigene Texte und Aufgaben zu denselben Themen.
- Die Fotos kommen nie in die App, nie in das Repo und nie in die ZIP-Datei, auch keine Ausschnitte. Beschreibungen
  des Materials kommen nicht in den Plan.

## Fotos lesen

### Reihenfolge

- Die Reihenfolge ist die der Dateinamen oder der Aufnahmezeit, nicht die der Nachricht. Lies erst alle Fotos, dann
  schreibe die Seitenliste.

### Seiten gliedern

- Gliedere jede Seite: Titel, Spalten, Text, Abbildungen, Aufgaben. Kennzeichne hervorgehobene Kästen (Info, Merke,
  nummerierte Kurztexte), damit sie in der App wieder als Kasten erscheinen.
- Notiere jede Abbildung mit ihrem Inhalt: was sie zeigt, ihre Beschriftungen, Zahlen und die Anordnung.

### Ränder

- Am Rand hereinragende Nachbarseiten sind abgeschnitten. Nimm nur die Hauptseite.

### Handschrift des Kindes

- Kreuze, Durchstreichungen, Zahlen und ausgefüllte Felder stammen vom Kind und können falsch sein. Leite Lösungen aus
  den Fakten ab.
- Hängt eine Lösung an der Vorlage selbst (welcher Buchstabe welcher Teil ist, welches Feld wohin gehört) und lässt sie
  sich nicht sicher ablesen, frage den Creator in Explore. Buchstaben, Nummern und Beschriftungen des Materials änderst
  Du nie: Das Kind übt für dieselbe Vorlage.

### Aufgaben des Materials

- Welche Aufgabe des Materials welcher Block wird: [references/aufgabentypen.md](references/aufgabentypen.md).

## Abbildungen nachbauen

Eine Abbildung des Materials baust Du inhaltsgleich nach: dieselben Teile, dieselbe Anordnung, dieselben
Beschriftungen und Zahlen. Nur die Gestaltung ist Deine.

1. **Kannst Du Bilder erzeugen,** erzeuge die Abbildung neu, nach Deiner Beschreibung des Inhalts, nicht nach dem
   Foto als Vorlage. Speichere sie als `.png`, `.jpg` oder `.webp`.
2. **Sonst zeichne sie schematisch als SVG** von Hand: Formen, Linien, Pfeile, Text mit `<text>`. Ein SVG darf nur
   zeichnen: kein `<script>`, kein `on…=`, kein `<foreignObject>`, kein `<iframe>`, `<embed>` oder `<object>`, kein
   `javascript:`, kein Verweis nach außen (`href` und `url(…)` nur auf `#…` in derselben Datei), kein `@import`, kein
   `<!ENTITY`. Sonst lehnt die Einreichung das Bild ab.
3. **Ablage:** `src/images/<name>.svg` (oder `.png`, `.jpg`, `.webp`), der Name aus Kleinbuchstaben, Ziffern und
   Bindestrichen.
4. **Block:** `figure` mit `image`, `alt`, `caption`, `source` und `licence`; mit nummerierten Markern
   `labelled-figure` (`labels` mit `x`, `y` in Prozent und `text`). Wie, sagt der Skill `lernapps-explainer`.
   - `source`: `eigene Zeichnung` für ein SVG von Hand, `KI-generiert` für ein erzeugtes Bild.
   - `licence`: `CC-BY-4.0`, die Lizenz der Einreichung.
   - `alt` beschreibt den Inhalt so, dass er ohne Bild verständlich ist; die Beschriftungen gehören dazu.
5. Prüfe am Ende jede Abbildung einzeln in voller Größe, nicht im Screenshot der ganzen Seite: Stimmen alle
   Beschriftungen und Zahlen mit dem Material überein? Fehlt ein Teil? Passt jeder Buchstabe zu Form und Ort seines
   Teils, zeigt jede Linie auf das Richtige? Nennen Abbildung, `alt` und Text dieselben Fakten? Ändert sich eine
   Zuordnung, prüfe die Zeichnung erneut.

## Typische Stolpersteine

- Ein Selbsttest sieht oft wie die Fortsetzung der Seite davor aus, ist aber ein eigenes Blatt. Darum erst alle Fotos
  lesen, dann gliedern.
- Seiten liegen übereinander und Nachbarseiten schauen heraus: Randtext ist abgeschnitten und nicht verlässlich.
- Kinderschrift steht mitten in der Vorlage (Kreuze im Selbsttest, Zahlen an Diagrammen, ausgefüllte Tabellen, Datum
  am Rand). Übernimm nichts davon, auch nicht in eine Abbildung. Sind im Selbsttest mehrere Kreuze falsch oder
  durchgestrichen, lässt sich daraus keine Lösung ablesen. Leite sie aus den Fakten ab.
- Zählweisen unterscheiden sich (nach Konfession, Bundesland, Lehrwerk). Eine Zahl auf dem Foto ist eine Zählung, nicht
  das einzige richtige Ergebnis. Schreibe dann beide Zählungen mit dem Hinweis auf die Zählung.
- Eine Abbildung mit Beschriftungen zum Eintragen („Beschrifte A bis E“): eine `labelled-figure` mit den Buchstaben
  des Materials als `marker` und `legend: false`, die Zeichnung selbst ohne Buchstaben; dazu ein `matching` mit
  `pairsFrom: material`. So stehen Buchstaben und Bezeichnungen nur einmal da, und die Lösung steht nicht daneben.
- Hervorgehobene Kästen früh erkennen (Info-Kasten, nummerierte Kurztexte, Kästen mit Buchstaben). Jeder bekommt einen
  eigenen Block (`note`), damit er auf der Seite wieder sichtbar ist.
- Die Bildanalyse und das Schreiben der Seitenliste dauern lange, wenn Seiten dicht sind. Plane Zeit ein.

---

<!-- source: skills/lernapps-practice-photos/references/aufgabentypen.md -->

# Welcher Block für welche Aufgabe des Materials

| Aufgabe im Material | Block im Explainer |
|---|---|
| Kreuze die richtige Antwort an (eine) | `single-choice` |
| Mehrere Antworten können richtig sein | `multiple-choice` (mindestens eine richtige Option) |
| Ordne Bezeichnungen den Kurzbeschreibungen zu | `matching` mit `pairs` (2 bis 8 Paare) |
| Bringe in die richtige Reihenfolge | `ordering` mit `items` (2 bis 8) |
| Wie viele …? | `number` mit `answer`, `tolerance`, `mistakes` (je mit `answer` und `message`) |
| Stimmt die Aussage? | `true-false` mit `answer` |
| Rechne aus (mit neuen Zahlen je Versuch) | `generated` (Skill `lernapps-explainer`) |
| Beschreibe, erkläre, vergleiche, begründe; schreibe einen Text (offen) | `open-task`: Aufgabe, 2 bis 5 Punkte einer guten Antwort, jeder Punkt des Inhalts mit seiner `source` (der Abschnitt, in dem er steht), Punkte der Form mit `kind: form`, Musterlösung als `solution` (Skill `lernapps-explainer`). Das Kind schreibt erst selbst, auch auf Papier mit Foto, dann vergleicht es |
| Beschrifte den Plan mit A bis E | `labelled-figure` mit den Buchstaben als Marker und `matching` der Bezeichnungen |
| Info-Kasten des Materials | `note` mit Titel „Info: …“ |
| Fachwort mit Erklärung | `definition` (kommt ins Glossar) |
| Tabelle, Datumsliste | `table` |
| Zeitleiste | `timeline` mit `events` (`date` als Jahr, `label` für die Anzeige) |
| Zeichnung, Kreisdiagramm, Plan | nachgebaute Abbildung als `figure` (siehe „Abbildungen nachbauen“) und eine Aufgabe dazu |
| Etwas einzeichnen, verschieben, ablesen | eine Komponente, nur wenn kein Block passt (Skill `lernapps-explainer`, Komponenten) |
| Selbsttest des Materials | `selfAssessment` im Kapitel (Skill `lernapps-explainer-self-assessment`): Aufgaben der Seiten, das Ergebnis je Seite |

---

<!-- source: skills/lernapps-explainer-design/SKILL.md -->

---
name: lernapps-explainer-design
description: Use in Explore right after choosing the `explainer` archetype, and again in Plan to map the confirmed content - how the content of a lernapps.net explainer maps onto chapters, pages, blocks and exercises.
license: MIT
---

# Designing an explainer

An explainer is chapters of pages that explain a topic, with exercises on every page. You will write its content as
YAML; the runtime makes navigation, contents, glossary, the tutor pages and other languages from it. What it can and
cannot do is in the template's README, `node_modules/@lernapps/app-templates/explainer/README.md`: read it first.

## Map the content

1. **Strand app or unit app.** Read `explainerFocus` in `https://lernapps.net/apps/map/<subject>.json`.
   - `strand` (most subjects): the app has one strand of the map, `<subject>/<strand>`, and every page practises
     competencies of that strand. An app that fits no strand has `strand: none` and is not on the map.
   - `competency` (foreign languages, German): the app may instead be a unit app across strands
     (`subject: <subject>`), for example the words, the grammar and the communication of one situation. Each page
     still practises competencies of one strand only.
2. **One competency, one page.** A competency is one teachable thing, one or two lessons. A large one may take
   several pages; several on one page are a hint of the check (`one-competency-per-page`). Each page names the
   competency of the map it practises. A competency the map lacks is proposed to the catalog (`lernapps/apps`), never
   invented in the app.
3. **Order by `requires`.** Read the `requires` of each competency in the map. What learners need first comes first;
   competencies that build on each other form a chapter (`prerequisites-in-order`).
4. **Prerequisites the app does not practise** (of another strand, or before the app's start). The page that needs
   one links it in its text, or a recap page repeats it before that page. A chapter that needs several gets one
   recap page at its start ("Das brauchst du hier"), not one each. A competency the app practises on a page of its
   own gets no recap page; a prerequisite between two competencies of the app is practised too, else the app has a
   gap.
5. **A page before its prerequisite, on purpose** (greetings as fixed phrases before the grammar behind them): the
   page names that prerequisite in `ahead`, and another page of the app practises it.
6. **Sections.** Give sections the same ids on every page (for example `einstieg`, `beispiel`, `uebung`). Which
   sections a page has and in which order follows what it teaches, not a template; each title says what the section
   does on that page (`explainer-honest-headings`). A page has at most two levels of sections: content that needs
   more is two apps.
7. **Data files.** Records that a `timeline` shows or a `generated` exercise draws from go into
   `src/data/<name>.yaml`, each fact once. No other block reads a data file.
8. **Components.** A Vue component only for what no block can show or check: reading a value off a scale, labelling
   a figure, dragging into place. It costs a logic module, a test and a text for readers without JavaScript; say in
   the plan why no block fits (`prefer-built-in-block`).

How to write strand, competencies, recap pages and `ahead` in YAML:
[structure.md](../lernapps-explainer/references/structure.md) of skill `lernapps-explainer`, in Code.

## Engagement

Per page, one line under "Content method" in the plan:

1. Opening: a first, easy task learners act on in the first blocks, before the explanation, with the reason for its answer.
2. Change: which activities alternate (look, do, read); never a long text run.
3. Reward: what learners made or can do now, not only "Richtig"; a chapter ends with a look back.
4. Story: how the concern shows on this page (a scene, messages, a case) and what comes next; none, none.
5. Repeat on purpose only: a fact met again in another form deepens it, the same words twice do not.

## Decide

- Languages: German, or German and English (`[de, en]`), each complete. Never English only: the runtime's texts are
  German first, so an English-only app mixes both.
- The tutor: the build writes it from the content. Plan only rules for the tutor that are special to this app, if
  any.

## Read when

- [references/rules.md](references/rules.md): before you write "Content method". The rules a page is planned by and
  reviewed against: what `lernapps check` counts on a page, how a page starts and ends, figures and controls,
  numbers and mistakes, the story.
- [references/map-rules.md](references/map-rules.md): when a finding names `prerequisites-in-order`,
  `competencies-on-map`, `one-competency-per-page`, `content-matches-competencies`, `recap-names-competencies` or `recap-no-setting`.

---

<!-- source: skills/lernapps-explainer-design/references/rules.md -->

# Explainer rules for planning

The rules a page is planned by. `lernapps check` counts what a number can decide, and the review reads each page
against the others. A finding names its rule; read that rule's section.

## Contents

- **What a page holds:** `topic-has-exercises`, `explainer-text-load`, `explainer-repetition`, `explainer-interaction`, `explainer-page-variety`, `explainer-visual`, `prefer-built-in-block`
- **How a page teaches:** `explainer-page-goal`, `explainer-learner-start`, `explainer-one-step`, `explainer-exercise-progression`, `explainer-honest-headings`, `explainer-age-appropriate`, `explainer-story-carries`
- **Figures and controls:** `explainer-representation-explained`, `explainer-control-purpose`, `explainer-text-figure-agree`, `explainer-figure-hides-answer`
- **Numbers, mistakes and sources:** `explainer-plausible-numbers`, `explainer-mistakes-diagnosed`, `explainer-steps-explain`, `explainer-quote-sourced`
- The rules for the place on the learning map: [map-rules.md](map-rules.md)

## What a page holds

### `topic-has-exercises`: Every page has exercises

```rule
id: topic-has-exercises
scope: archetype:explainer
severity: error
```

- Every page has at least one exercise that practises what the page explains, with solution or feedback; best in a
  last section "Übung".
- Except a recap page (`recap`, format 2): it repeats one or several prerequisites the app does not practise and needs
  no exercise; one or two to check what it repeats are fine, three are not. A page that practises is no recap page:
  give it `competencies`.

### `explainer-text-load`: A page is not mostly text

```rule
id: explainer-text-load
scope: tooling
severity: hint
```

- At most 350 words to read and 350 in tasks and feedback on a page, at most 4 text blocks in a row, and a figure,
  table or exercise within the first 4 blocks.
- A reading text (Lesestück) the page is about is no explainer text. Put the comment line `# reading-text` directly above
  its block, or above a section for every block in it; it then counts apart, with its own limit of 600 words. The
  comment is no field: the runtime ignores it.

### `explainer-repetition`: Each thing once

```rule
id: explainer-repetition
scope: tooling
severity: hint
```

- Not more than 10 phrases of five words said by two text blocks of a page, or by two exercises of one type.
  Repeating in another part (text, then task, then table) is a way to teach: do it on purpose, to deepen it differently.

### `explainer-interaction`: Learners do more than tick

```rule
id: explainer-interaction
scope: tooling
severity: hint
```

- At least four exercises on a page (a component counts), not three quarters or more guessable choices (single choice,
  multiple choice, true or false) without a component, and not all of one kind.

### `explainer-page-variety`: Pages do not all practise alike

```rule
id: explainer-page-variety
scope: tooling
severity: hint
```

- From four pages on, no one set of exercise kinds on half of the pages or more.

### `explainer-visual`: Something to look at

```rule
id: explainer-visual
scope: tooling
severity: hint
```

- At least half of the pages have something to look at besides tables and text: a figure, formula, code, quote, timeline,
  video or component.

### `prefer-built-in-block`: A component only where no block fits

```rule
id: prefer-built-in-block
scope: archetype:explainer
severity: hint
```

- Built-in blocks and exercises first. A component only for what none can express; say why in the plan.

## How a page teaches

### `explainer-page-goal`: A page says what learners will be able to do

```rule
id: explainer-page-goal
scope: archetype:explainer
severity: hint
```

- Near its start each page says, in the learner's words, what they will be able to do after it, and how it builds on
  the page before (or on what they know, for a chapter's first page).
- The page ends where it said: its exercises check that goal, and it says what comes next.

### `explainer-learner-start`: Start where learners stand

```rule
id: explainer-learner-start
scope: archetype:explainer
severity: hint
```

- Start each page from what learners of the grade know: the competencies its competency `requires` in the map, and
  their everyday life.
- Link the new idea to it with an analogy or a situation. Say where the analogy stops; two analogies for one idea:
  say what they share and where they differ.
- Explain a term where it is first needed. A definition box only where the page needs one.

### `explainer-one-step`: One new step per page

```rule
id: explainer-one-step
scope: archetype:explainer
severity: hint
```

- A page adds one new idea: one statement its exercises check. A figure with several readings can bring several.
- Nothing of a later competency (`requires` in the map) or page, also not among the options of an exercise.
- A second way to the same result is fine when it has its own derivation and example; one example per box.

### `explainer-exercise-progression`: Exercises go from recognising to applying

```rule
id: explainer-exercise-progression
scope: archetype:explainer
severity: hint
```

Recognising what the page showed is not yet knowing it. Learners need to use it where the page did not.

- A page's exercises go from easy to harder: first recognise or repeat what the page showed, then apply it with other
  values, then in a new situation (another context, a word problem, the reverse question).
- A `generated` exercise counts by the range of its tasks; one kind of task alone is one level.

### `explainer-honest-headings`: Headings say what the section does

```rule
id: explainer-honest-headings
scope: archetype:explainer
severity: hint
```

A heading is a promise. "Ausprobieren" over a figure to look at sends learners looking for a control.

- Section ids stay fixed across pages; titles fit what the section does on that page. "Ausprobieren" only where
  learners operate something. A heading that promises an action the section does not offer misleads.

### `explainer-age-appropriate`: Address fits the age

```rule
id: explainer-age-appropriate
scope: archetype:explainer
severity: hint
```

- Tone, examples and length fit the grade: younger learners get short sentences and things from their day; older
  learners are not talked down to and get situations of their own world.
- The same "du" or "Sie" throughout, as the content guide says.

### `explainer-story-carries`: A story carries the pages

```rule
id: explainer-story-carries
scope: archetype:explainer
severity: hint
```

- An explainer with a story: each page takes it on from the page before and ends with the next step; its tasks are
  steps of the story, and what is learned is used in it.
- The form fits age and subject, a person is not required (up to class 6 drawn children, or a place or a task; 7-9
  messages or a dialogue; 10 up a real case). A page without its scene or case has no story on it.

## Figures and controls

### `explainer-representation-explained`: Each figure and model says what it means

```rule
id: explainer-representation-explained
scope: archetype:explainer
severity: hint
```

- Each figure, diagram and component shows what the text next to it explains. Before learners use it, the text
  answers the questions that apply: What is the whole or the reference? What do its parts, colours and marks mean?
  How does it lead to the statement of the page? What do they enter or check afterwards? (What learners change in a
  component: rule `explainer-control-purpose`.)
- The caption says what to look at; `alt` says what the figure shows. Legend, colours, marks and text name the same
  things; a mark does not look like a sign it is not. Several figures: a visible label says which is which. A figure
  to read values from has a scale.
- Where learners commonly misread a figure (a graph taken for a picture of the path, a longer bar for a larger
  number) or confuse a rule, the text names it, in a box "Merke" before the exercises.

### `explainer-control-purpose`: Every control has a visible purpose

```rule
id: explainer-control-purpose
scope: archetype:explainer
severity: hint
```

- The page names each control of a component, says what to do with it and what to watch, on every page that has
  it. A reset or a "next" whose label says what it does needs no words. Each control changes something learners can see; one that changes nothing in a view on purpose says so there.
- The start state shows what stays the same; the next action changes it. After each change, labels, limits and
  positions agree. What learners compare stays in view.

### `explainer-text-figure-agree`: Text, figure and task tell the same

```rule
id: explainer-text-figure-agree
scope: archetype:explainer
severity: hint
```

- Text, figure and task use the same numbers and the same whole. A switch to another example is announced.
- The text names only views, tools and controls the page has.

### `explainer-figure-hides-answer`: The figure does not give the answer away

```rule
id: explainer-figure-hides-answer
scope: archetype:explainer
severity: error
```

- A task's figure shows what is given, never the answer. Its caption and `alt` name what is given, not the value
  to find.
- An exercise component shows nothing before "Prüfen" that answers the task: no counter or live sentence that states
  what is checked, no mark on the right spot. What learners need while they work (how many they marked) is fine
  when the task asks something else.
- Neither the task's text nor its caption repeats an option.

## Numbers, mistakes and sources

### `explainer-plausible-numbers`: Numbers that fit the story

```rule
id: explainer-plausible-numbers
scope: archetype:explainer
severity: warning
```

- Ranges fit the thing (prices in whole cents, people whole); preconditions rule out misfits (90.91 people).

### `explainer-mistakes-diagnosed`: Typical mistakes with their message

```rule
id: explainer-mistakes-diagnosed
scope: archetype:explainer
severity: hint
```

- Computed tasks list real mistakes. Each message says what went wrong and how to fix it ("Du hast vergessen, durch
  100 zu teilen", not "Falsch").
- An exercise component does the same: its `reason` names the mistake a wrong answer shows, not only that it is
  wrong.

### `explainer-steps-explain`: A solution step explains

```rule
id: explainer-steps-explain
scope: archetype:explainer
severity: hint
```

- Each step uses the numbers of the task and gives its reason. "Setze die Angaben in die Regel ein" explains nothing.
- Given values are shown worked out, unless working them out is the exercise.

### `explainer-quote-sourced`: Quotes exact, with their origin

```rule
id: explainer-quote-sourced
scope: archetype:explainer
severity: warning
```

- Quote exactly. Name its origin (author, work, year), source and licence.

---

<!-- source: skills/lernapps-exercise-patterns/SKILL.md -->

---
name: lernapps-exercise-patterns
description: Use in Explore, after the goal and the learners are known and before you choose the archetype - how learners of a lernapps.net app practise each kind of competency, which points to the archetype - and again in Plan to choose a pattern per competency, share material as data and say what a wrong answer is told. In an increment, for a kind of exercise the app's content guide lacks. For every archetype.
license: MIT
---

# Exercise patterns

- Learners act on every page or screen (`learners-act`).
- Learners derive, not only read off: show how a value comes about (tree diagram, step, model), then let them do it.
- The content guide `.agents/skills/app-content/SKILL.md` names the app's patterns. It takes precedence.
- Three levels. Take the next level only when the one before cannot express the competency.

## The kind of practice and the archetype

- In Explore, read the patterns of the subject before the archetype is chosen. How learners practise points to the
  archetype; the README of each template decides:
  - every competency fits a question with options or an input and feedback per answer, no page needs to explain
    first → `quiz`;
  - learners need explanations, figures or derivations on pages before they practise, with exercises in between →
    `explainer`;
  - learners act in a model of their own: a game, a simulation, a timed drill, something they move or build →
    `interactive`.
- Mixed: the kind most competencies need decides; tell the creator what the others become.

## 1. Data files

- Each fact once, as a record with the same fields as its neighbours (elements, circuit parts, events, organs).
- The skill `lernapps-<archetype>-design` says where data lives in the archetype.

## 2. Patterns

- A pattern is a kind of exercise for one kind of competency, written down once and varied per use (values,
  records, context).
- Choose by the competency's verb:

| The learner can … | Pattern |
|---|---|
| compute, convert, estimate | a computed task with unit; typical mistakes diagnosed; numbers drawn where possible |
| assign, name, recognise | match pairs, or pick one of things of the same kind |
| order, compare | put items in order by size, date or step |
| judge, decide | true or false with the reason in the feedback, or pick the right statement |
| read off, interpret | a figure or table given, a value or statement asked |
| explain | pick the right explanation among plausible wrong ones, each with background |

- Read the patterns of your subject before you choose: [mathematics](references/mathematics.md),
  [physics](references/physics.md), [chemistry](references/chemistry.md),
  [biology and geography](references/biology-geography.md), [history](references/history.md),
  [computer science](references/computer-science.md), [foreign languages](references/foreign-languages.md). Another
  subject: the one closest to it.
- Explainer: read [references/page-structures.md](references/page-structures.md) when you plan the sections of a
  page; any archetype with figures: [references/figures.md](references/figures.md), for a story with drawn children
  the template [references/story-characters.svg](references/story-characters.svg).
- Write each pattern into "Content method": name, kind of competency, form in the archetype (what is fixed, what
  varies), one example, data file. In Code it goes into the content guide.

## 3. Beyond the notation

- What the archetype's notation cannot express: the skill `lernapps-<archetype>-design` says the way out (a component
  of the explainer; code of an interactive app). Say in the plan why no pattern fits.
- A need other apps share (figure kind, block, question type) → an issue at
  <https://github.com/lernapps/app-templates/issues> with an example. Tell the creator; use the nearest pattern.
- Never code beyond the archetype; note the gap under "Where I had to guess".

## Checking answers

- Read [references/success.md](references/success.md) when you decide how an exercise checks an answer and what each
  wrong answer is told.

## Every pattern

- Works without seeing the figure: the figure explains, the check checks.
- The figure shows what is given, never the answer.
- Numbers fit the story; units are named; rounding is said.
- Wrong options and mistakes are real ones, each with a reason.
- Every figure works at 360 px and has a text alternative (`usable-at-360px`, `accessible`).

---

<!-- source: skills/lernapps-exercise-patterns/references/page-structures.md -->

# Page structures (explainer)

- Recommended starting points; keep the section ids alike across the app's pages, vary order and choice by what a
  page teaches.
- Maths, sciences: Warum, Regel (formula, figure), Beispiel (`example` box), Übung.
- History: Quelle (`quote`), Einordnung, Zeitleiste (`timeline` from data), Übung (ordering or `generated`).
- Biology, geography: Überblick, Aufbau (`labelled-figure`), Funktion (`table`), Übung (matching).
- Computer science: Idee, Beispiel, Code (`code`), Übung (output of the code).
- Quiz: one round per chapter, questions in the patterns above a question type can express.

---

<!-- source: skills/lernapps-exercise-patterns/references/figures.md -->

# Figures

- Shows what the text next to it says; caption: what to look at; `alt`: what it shows (`explainer-representation-explained`).
- Drawn from the given, never the answer (`explainer-figure-hides-answer`).
- Bundled; nothing from other servers before a click (`no-request-before-click`); others' images with source and
  licence (`third-party-licence`).
- Works at 360 px: trees top to bottom; too wide → table, or split by stage.
- Check each in its own image of `npx --no -- lernapps screenshots`, not in the page image.
- Same conventions (colours, labels, units, orientation) across the app; write them into the guide, "Figures".
- The same figures work in a quiz question (`material`, skill `lernapps-content-questions`): an image of `src/images/` with
  `alt`, `caption`, `source` and `licence`.

## Story scenes (younger learners)

- Only where the story has drawn children. Start from `story-characters.svg` in this folder (the two children of the French app): copy it,
  keep the style, change the children's looks to your own, change the scene. Write names, looks and style into the guide, "Figures". One scene per page, the characters
  in the same places, the words they say in the page's text.

---

<!-- source: skills/lernapps-exercise-patterns/references/success.md -->

# How an exercise checks success

## Property, not model solution

- Check what the text asks: "a fraction equal to 1/2" accepts 2/4 and 3/6; "a conductor" accepts every conductor.
- "Order the steps" only where the order is fixed.
- A type that cannot accept every correct answer (ordering with a free order, single choice with two defensible
  options) → another type or another text.

## Write down first, in the content method

1. The answers that fulfil the text, including correct ones other than yours.
2. The typical wrong answers.
3. The feedback for each.

## Feedback on a wrong answer

- Every wrong option says why it does not fit.
- Computed tasks: 2–3 common mistakes, each with its message.
- Optionally a hint: where to look, not the answer.
- A component of your own: right or wrong, plus a short reason.

## Examples as tests

- Each exercise lists other correct answers the text allows as accepted, and typical wrong ones as rejected. The
  build runs them through the real check; learners never see them.
- An accepted example fails → the exercise checks the wrong thing: change the type or the check, not the example.
- The archetype's skill says the notation (`examples`, `mistakes`, component tests).

---

<!-- source: skills/lernapps-content-questions/SKILL.md -->

---
name: lernapps-content-questions
description: Use in Code whenever you write or review questions with options and feedback for a lernapps.net app - the question bank of a quiz, or the quiz-type exercises of an explainer. The fields of the six question types, and how to write one clear question, options a learner could believe, feedback that explains, further reading, numbers with unit and rounding, and how to check every fact.
license: MIT
---

# Writing questions

- Read [references/question-types.md](references/question-types.md) before you write the first question of a type:
  the fields of each type, the same in a quiz and in an explainer.
- Write all questions of a round, then check every fact against its linked page, then commit.

## Gotchas

- Read every page you link before you commit: the meant article (no "Begriffsklärung"), saying what question and
  options say.
- Never guess an address. Never fill a fact from memory.
- Link resolution is the check's job: no scraper, script or API loop over the links.

## `quiz-bank-valid`: The question bank validates

```rule
id: quiz-bank-valid
scope: [archetype:quiz, archetype:explainer]
severity: error
```

- Valid against the schema. Build also checks: exactly one correct in single choice, at least one in multiple
  choice; unique ids and options.
- Broken bank: one line per problem (position, id); fix in `src/quiz.json`. Explainer exercise: named by file and
  block path.


## `quiz-clear-question`: One clear question at a time

```rule
id: quiz-clear-question
scope: [archetype:quiz, archetype:explainer]
severity: warning
```

- One thing per question, answerable before reading the options.
- Positive; avoid "nicht", never two negations. No trick questions.
- Plain, short sentences in every language (`learner-text-german`).

## `quiz-plausible-options`: Options a learner could believe

```rule
id: quiz-plausible-options
scope: [archetype:quiz, archetype:explainer]
severity: warning
```

- Wrong options are real things of the same kind (a river for a river), with true background.
- Options alike in length and form. No "Alle genannten", "Keine davon" or jokes. Three or four options.

## `quiz-feedback-explains`: Background and explanation say why

```rule
id: quiz-feedback-explains
scope: [archetype:quiz, archetype:explainer]
severity: hint
```

- Every option has an `info` (the schema requires it): one to three sentences on the option itself, true whether
  or not it is the right answer. For a wrong option it also says why it does not fit ("Der Nil fließt durch mehrere
  Länder Afrikas und mündet in Ägypten ins Mittelmeer. Gefragt war ein Fluss in Südamerika."). The page shows the
  `info` of every option after a wrong answer, and none after a right one.
- `explanation`: 1–3 sentences why the answer is right, shown after every answer; it does not repeat an `info`. For
  true-false, number, ordering and matching also the background.
- `number`: typical wrong numbers as `mistakes` (`answer`, `message`). Any question: an optional `hint`, not the
  answer.
- A wrong answer's `message` (and an exercise component's `reason`) says what does not fit and where to look, never
  the solution itself: the solution comes after the answer, with "Lösung" or the tutor.

## `quiz-further-reading`: Further reading only where it adds something

```rule
id: quiz-further-reading
scope: [archetype:quiz, archetype:explainer]
severity: warning
```

- `links` is optional, in a quiz and for a question of an explainer: the schema does not require it. Add a link only
  where a source adds something to exactly this question that the explanation does not say, e.g. the article on the
  very term or event asked about, best the German Wikipedia (`https://de.wikipedia.org/wiki/...`).
- `title` names the page ("Uluru (Wikipedia)").
- No page of its own (a term like "Wortgleichung"): the page that fits best, preferably the one the question's facts
  came from. Never no link: the schema requires one, in a quiz and for a question of an explainer.
- Never the learning map of lernapps.net (`https://lernapps.net/apps/map/…`): it is an index of competencies, no
  source on this question, and the build rejects it.
- A general article on the subject adds nothing ("Französische Sprache" for any question about French): leave the
  links out. No page of its own for a term (like "Wortgleichung"): leave them out too, rather than a page that fits
  badly.
- HTTP 429 → tell the creator which; mark the facts "not checked" in the plan; go on.

## `quiz-own-words`: Write in your own words

```rule
id: quiz-own-words
scope: archetype:quiz
severity: warning
```

- Take facts, never sentences: Wikipedia is CC BY-SA (copying needs attribution and relicenses).
- `info` and `explanation`: new, shorter, plainer, for the app's school year. Sources in `sources`
  (`third-party-licence`).

## `quiz-number-precision`: Numbers with unit and rounding

```rule
id: quiz-number-precision
scope: [archetype:quiz, archetype:explainer]
severity: warning
```

- The text says how exact the answer must be ("Bis zu 100 m daneben zählt noch als richtig"); `tolerance` matches
  it.
- The unit goes into `unit`, not into the answer.
- Sources differ → the tolerance covers them.

## `quiz-fitting-type`: The type that fits the question

```rule
id: quiz-fitting-type
scope: [archetype:quiz, archetype:explainer]
severity: hint
```

- One fact among things of a kind: `single-choice`; several facts: `multiple-choice`; estimate a size: `number`;
  compare sizes or dates: `ordering`; connect: `matching`; judge a statement: `true-false`.
- Mix the types. The type must accept every answer the text allows (`ordering` only for a fixed order).

## `quiz-answers-checked`: Check every fact

```rule
id: quiz-answers-checked
scope: archetype:quiz
severity: hint
```

- Check every marked option, number and `info` against the linked article before you commit.
- A source does not open → say so in the plan, mark it "not checked"; never fill it from memory.
- Learners report errors through `.github/ISSUE_TEMPLATE/inhaltsfehler.yml`.

---

<!-- source: skills/lernapps-content-questions/references/question-types.md -->

# Question types

<!-- schema: question-types (written by scripts/schema-refs.ts) -->

```ts
type Address = string /* https://... */ | Record<string, string /* https://... */>
type Link = { title: Text; url: Address }
type ExampleAnswer = unknown
type Examples = { accepted?: ExampleAnswer[] /* 1+ */; rejected?: ExampleAnswer[] /* 1+ */ }
type MaterialBlock = TextBlock | Formula | Figure | LabelledFigure | Table | Quote | Code
type QuestionBase = {
  id: string /* id */
  type: "single-choice" | "multiple-choice" | "true-false" | "number" | "ordering" | "matching"
  text: Text
  material?: MaterialBlock[] /* 1+ */
  explanation: Text
  links?: Link[]
  hint?: Text
  examples?: Examples
}
type Choice = QuestionBase & {
  type: "single-choice" | "multiple-choice"
  options: { text: Text; correct: boolean; info: Text; alt?: Text; link?: Link }[] /* 2..8 */
}
type TrueFalse = QuestionBase & { type: "true-false"; answer: boolean }
type NumberQuestion = QuestionBase & {
  type: "number"
  answer: number
  tolerance: number /* >=0 */
  unit?: Text
  mistakes?: { answer: number; message: Text }[] /* 1+ */
}
type Ordering = QuestionBase & { type: "ordering"; items: Text[] /* 2..8 */ }
type Matching = QuestionBase & { type: "matching"; pairsFrom?: "material"; distractors?: Text[] /* 1..4 */; pairs?: { left: Text; right: Text }[] /* 2..8 */ }
```

<!-- end of schema: question-types -->

- `single-choice`: exactly one `correct: true`; `multiple-choice`: at least one. `info` each, `link` where useful.
- `number`: `tolerance` (`0` = exact); the learner may type a comma or a point.
- `ordering`: `items` in the right order; the page mixes them.
- `matching`: `pairs` as they belong (page mixes the right side); `distractors` (1–4 wrong right entries); or
  `pairsFrom: material` from a `labelled-figure` in `material` (`legend: false`, marker left, text right).
- `links` is optional: only where a source adds something to this question (`quiz-further-reading`). Types without
  options carry their background in `explanation`.
- Optional `material`: shown between text and answers. A `figure` image (`images/<name>.svg|png|jpg|webp`, in
  `src/images/`) needs `alt`, `caption`, `source` and `licence` (`third-party-licence`). Use only where the question
  needs it, not as decoration.
- Optional `examples: { accepted, rejected }`: options/items by index from 0 or German text; numbers as number or typed
  (`"12,5"`; point = decimal mark: `8900`, never `8.900`). Checked by build, never shown; mistakes and wrong options'
  `info` already count as rejected.

```json
{
  "id": "ring",
  "type": "single-choice",
  "text": "Welche Form zeigt das Bild?",
  "material": [
    {
      "type": "figure",
      "image": "images/kreis.svg",
      "alt": "Ein blauer Kreis mit einem weißen Kreis in der Mitte",
      "caption": "Zwei Kreise mit demselben Mittelpunkt.",
      "source": "eigene Zeichnung",
      "licence": "CC0-1.0"
    }
  ],
  "options": [
    {
      "text": "Ein Ring",
      "correct": true,
      "info": "Ein Ring liegt zwischen zwei Kreisen mit demselben Mittelpunkt.",
      "link": { "title": "Kreisring (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Kreisring" }
    },
    { "text": "Eine Ellipse", "correct": false, "info": "Eine Ellipse hat zwei Brennpunkte." }
  ],
  "explanation": "Die weiße Fläche in der Mitte macht aus der Kreisscheibe einen Ring.",
  "links": [{ "title": "Kreisring (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Kreisring" }]
}
```

---

<!-- source: skills/lernapps-explainer/references/structure.md -->

# Structure

## Files (Format 1)

- `src/app.yaml` (`App`), `src/<chapter>/chapter.yaml` (`Chapter`), `src/<chapter>/<page>.yaml` (`Page`), `src/data/<name>.yaml` (`DataFile`).
- `chapters` and `pages` list every folder and file exactly once, in reading order. Nothing is sorted by name.
- An app with one chapter hides it in the navigation; the addresses keep it (`/<chapter>/<page>/`).
- Ids: lower-case letters, digits and hyphens, unique per level, kept once published. Reserved chapter ids:
  `data`, `images`, `audio`, `medien`, `glossar`, `components`, `datasets`, `assets`, `scope`, `einschaetzung`.
- Depth: page, section, subsection. Headings follow from the nesting. A box (`example`, `note`) holds no sections.
- The runtime generates navigation, breadcrumbs, contents (from 3 sections on), and glossary from `definition` blocks.

<!-- schema: structure-v1 (written by scripts/schema-refs.ts) -->

```ts
type Source = { title: Text; url?: string /* https://... */ }
type App = {
  title: Text
  intro: Markdown
  languages: (string /* 2-letter code */)[] /* 1+ */
  chapters: Id[] /* 1+ */
  sources?: Source[] /* 1+ */
  tutor?: { rules?: Markdown }
  tasks?: { start?: "random" | "first" }
  engines?: "sql"[] /* unique */
  scope?: { text?: Markdown; out: Text[] /* 1+ */ }
}
type Chapter = { title: Text; summary?: Markdown; pages: Id[] /* 1+ */; selfAssessment?: SelfAssessment; scope?: Markdown }
type Page = { title: Text; description?: Text; blocks: Block[]; scope?: Markdown }
type DataValue = number | boolean | Text | DataValue[] | Record<string, DataValue>
type DataFile = Record<string, DataValue>[] /* 1+ */
```

<!-- end of schema: structure-v1 -->

## The place on the learning map (Format 2)

Omit these in Format 1 apps (such as `practice` no-npx). Which strand, competency and order: skill
`lernapps-explainer-design` ("Map the content"). `lernapps check` compares ids with the map before the push.

<!-- schema: structure-v2 (written by scripts/schema-refs.ts) -->

```ts
type Strand = string /* "<subject>/<strand>" | "none" */
type Subject = string /* id */
type Competency = string /* "<subject>/<competency>" */
type AppV2 = App & { format: 2; strand?: Strand; subject?: Subject } // strand OR subject (not both)
type PageV2 = Page & {
  competencies?: Id[] /* 1+, unique */
  ahead?: Id[] /* 1+, unique */
  recap?: Competency | Competency[] /* 1+, unique */
  recapTitles?: Record<string, Text>
} // competencies OR recap (not both)
```

<!-- end of schema: structure-v2 -->

- `strand`: `<subject>/<strand>` or `none` (not on the map). `subject`: unit app across strands instead of `strand`
  (only where the map says `explainerFocus: competency`).
- `competencies`: map ids practised by the page (usually one; omit with `strand: none`). `ahead`: prerequisite ids placed
  later on purpose. `recap`: `<subject>/<competency>` (or list) instead of `competencies`.

```yaml
# src/app.yaml
format: 2
strand: mathematik/stochastik
title: Stochastik
```

```yaml
# src/zufall/laplace.yaml
title: Laplace-Wahrscheinlichkeit
competencies: [laplace]
blocks: [...]
```

### A recap page

A recap page repeats what the app needs but does not practise. It stands before the first page that needs it; a
chapter that needs several such competencies gets one recap page at its start, not one each.

```yaml
title: Das brauchst du hier
recap: [physik/kraft, physik/masse]   # one competency: recap: physik/kraft
blocks:
  - type: text
    text: |
      Kannst du das schon? Ich kann eine Kraft mit ihrem Betrag und ihrer Richtung angeben. Ich kann die Masse
      eines Körpers in Kilogramm angeben.
```

- It is short and has no new content. It needs no exercise: a self-check can be plain text or a `self-test` block
  (`blocks.md`, unchecked and stored nowhere). One or two exercises to check what it repeats are allowed, a third is a
  build problem; they are not part of a self-assessment. Do not build a normal page with exercises that says it repeats
  something: use a recap page.
- Its text names each competency of `recap`, with its name or its "Ich kann …" sentence from
  `https://lernapps.net/apps/map/<subject>.json` (`recap-names-competencies`). The runtime adds the link to each
  competency on the map by itself.
- A competency the app practises on a page of its own gets no recap page.
- "Loslegen" skips the start page and the recap pages at the start: the app's setting, characters and material go in
  `intro` in `src/app.yaml` (shown above the first learning page), not on a recap page (`recap-no-setting`).

## `scope`

- All or nothing: `scope` in `src/app.yaml` makes the build require a `scope` on every page; without it no page has
  one.
- The app needs it when it has an `open-task` (the tutor judges open answers by the scope, never from general
  knowledge) or when it follows the creator's material (the scope keeps the tutor to it). Else it is optional.
- How to write it: [runtime.md](runtime.md) ("Tutor") and rule `explainer-scope-matches`.

## What the build writes for the catalog

- `lernapps-pages.json`, beside `index.html`: the strand or subject and, per page in the app's order, its path, title
  and `competencies`, `ahead` or `recap`. The catalog lists the pages from it; you write no list of topics.
- An app made before the learning map has no `format` in `src/app.yaml`. `lernapps update` moves it to `format: 2`
  with `strand: none`.

---

<!-- source: skills/lernapps-explainer/references/blocks.md -->

# Blocks

- A page = list of blocks from a closed set. Every text field: text or language map.
- Prose: restricted Markdown: paragraphs, `**bold**`, `*italics*`, lists, links, line breaks, `$…$`.
- No headings (use `section`), HTML, images, code, quotes, tables in Markdown: each has its block.
- App-internal links start with `/` (`/prozent/grundwert/#regel`); the build checks them.
- Other block types: quiz's six types (`question-types.md`), `generated` and `open-task` (`exercises.md`),
  `vocabulary`, `language-task` and `speaking-task` (`language-tasks.md`), `vue-component` (`components.md`).

<!-- schema: blocks (written by scripts/schema-refs.ts) -->

```ts
type Text = string | Record<Lang, string> // string if only [de], else map per language
type Markdown = string | Record<Lang, string>
type ImageFile = string // images/<id>.(svg|png|jpg|webp)
type Image = ImageFile | Record<Lang, ImageFile>
type Section = { type: "section"; id: Id; title: Text; blocks: Block[] }
type TextBlock = { type: "text"; text: Markdown }
type Formula = { type: "formula"; formula: Latex }
type Drawing = { kind: "hundred-grid"; filled: number /* 0..100 */ } | { kind: "bar"; part: number /* >=0 */; whole: number /* >0 */ }
type Figure = {
  type: "figure"
  draw?: Drawing
  image?: Image /* requires source, licence */
  alt: Text
  caption: Markdown
  source?: string | Record<string, string>
  licence?: string
}
type LabelledFigure = {
  type: "labelled-figure"
  image: Image
  alt: Text
  caption?: Markdown
  legend?: boolean
  labels: ({ marker?: string /* 1..3 chars */; x: number /* 0..100 */; y: number /* 0..100 */; text: Text })[] /* 1+ */
  source: string | Record<string, string>
  licence: string
}
type Table = { type: "table"; caption: Text; header?: Markdown[] /* 1+ */; rowHeaders?: boolean; rows: (Markdown[] /* 1+ */)[] /* 1+ */ }
type Event = { date: number | string /* YYYY[-MM[-DD]] */; label?: Text; title: Text; text?: Markdown }
type Timeline = { type: "timeline"; events?: Event[] /* 1+ */; data?: Id }
type Definition = { type: "definition"; term: Text; explanation: Markdown }
type Quote = {
  type: "quote"
  text: Markdown
  origin: { author: Text; work?: Text; year?: number | Text }
  source: string | Record<string, string>
  licence: string
}
type Code = {
  type: "code"
  language: "bash" | "c" | "css" | "html" | "java" | "javascript" | "json" | "plaintext" | "python" | "sql" | "typescript"
  code: string
  caption?: Text
}
type Video = { type: "video"; youtube: string /* 11-char YouTube id */; title: string; channel: string }
type Box = { type: "example" | "note"; title: Text; blocks: Block[] }
type SelfTest = {
  type: "self-test"
  question: Text
  options: { text: Text; correct: boolean; info: Text }[] /* 2..5 */
  right?: Text
  wrong?: Text
}
```

<!-- end of schema: blocks -->

- `figure`: `bar` is one strip, the whole, with the part shaded and labelled with its percentage — a part of a whole
  only, never two quantities side by side or a value above the whole (use `image` or `table` instead).
- `labelled-figure`: `x`, `y` in %, optional `marker` (else numbered); `legend: false` shows only markers, then `alt`
  names every marker.
- `self-test`: short unchecked check for a recap page (not counted as an exercise). `definition` populates the glossary;
  `timeline` orders dated events earliest first.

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

- Images in `src/images/`: free licence (e.g. Wikimedia Commons) or own SVG/generated (`source`: URL or citation like
  `eigene Zeichnung`, `KI-generiert`; `licence`: SPDX id or `gemeinfrei`). Multi-language: citation = language map, URL = string.

## Videos

- YouTube only, explainer only (never in `material`). No thumbnail, no video files. `title`/`channel`: exact YouTube
  strings (never translated). Note what to watch for in a `text` block before it.
- Catalog entry needs `fitness.thirdParty: on-click` (and `fitness.storage: device` for "Videos immer direkt laden").
  Example: `{ type: video, youtube: rkLmLaFHodo, title: "...", channel: Lehrerschmidt }`.

## Formulas

- LaTeX subset → MathML (`formula` block or inline `$…$`). Commands: `\frac`, `\cdot`, `\times`, `\div`, `\%`,
  `\text`, `^`, `_`, `\sqrt`, `\approx`, `\pm`, `\le`, `\ge`, `\neq`, `\,`, `\{`, `\}`, `\sin`, `\cos`, `\tan`,
  `\arcsin`, `\arccos`, `\arctan`, Greek (`\alpha`, `\varphi`, `\pi`, `\Delta`, …), degrees (`30^\circ`), spaces
  (`\ `, `\quad`, `\qquad`), `\Rightarrow`, `\Leftrightarrow`, `\left(` … `\right)`, mhchem (`\ce{…}`, `\pu{…}`).
- Single-quote YAML formulas. Same in every language unless `\text{…}` differs (then a map).

## Languages

- `languages` in `src/app.yaml`, German first (`[de]` or `[de, en]`; never English only).
- `[de]` only → plain strings; multi-language → every learner text a map (`{ de: …, en: … }`); ids, numbers, formulas,
  drawn figures stay shared. Trees: German at root, others under `/<language>/`.

## Data files

- `src/data/<name>.yaml`: list of records, camelCase field names (`masse`, `hoeheM`), values number/boolean/Text. Used
  by `timeline` (`data: ereignisse`) and `generated` (`from: { data: elemente }`).

---

<!-- source: skills/lernapps-explainer/references/exercises.md -->

# Exercises

- Every page needs ≥ 1 exercise, except a recap page (`topic-has-exercises`, max 2). An exercise component does not
  count alone.
- Wrong answers show the most specific reason: chosen option's `info`, matching `mistakes` entry, `hint`, else generic.
  Write `info` per option, 2–3 `mistakes`, and a `hint`.

## Questions

- `single-choice`, `multiple-choice`, `true-false`, `number`, `ordering`, `matching`: exact fields in
  `references/question-types.md` of skill `lernapps-content-questions`. After a wrong answer the page shows every
  option's `info`.

## `generated`

- New task per seed (`pick: 1` = one record; `distinct: true` for unique draws; failing `where` draws are redrawn).
- Inline `from:` lists hold numbers or texts only (a map is read as a localized text). Structured records →
  `src/data/<name>.yaml` (`blocks.md`) + `from: { data: <name> }`. Changing figure → exercise component (`components.md`).
- Expressions (no eval): exact fractions, `+ - * /`, `== != < <= > >=`, `and`, `or`, `not`, strings, fields (`e.year`),
  index (`xs[0]`), lists, `round(x, n)`, `decimals`, `map(xs, field)`, `sortBy(xs, field)`, `reverse`, `sqrt`, `pow`,
  `sin`, `cos`, `tan`, `asin`, `acos`, `atan` (degrees; irrational results have 12 decimals → wrap in `round(…, n)` +
  `compare: { number: { decimals: n, tolerance } }`).

### Placeholders, steps & property test (200 seeds)

- Placeholders always use two braces: `{{G}}`, `{{e.name}}`, `{{answer}}` (`$\frac{{{W}}}{{{G}}} \cdot 100$`). One
  brace is literal. Every `given` variable must be used outside `where`.
- A step can name only drawn values (not computed intermediates): for all numbers (`explainer-steps-explain`), draw a
  record from a data file (`pick: 1`) and use `{{e.factor}}`.
- Build checks 200 fixed seeds: `where` holds ≥ 1/10 draws; answer fits its format; **no mistake equals the answer** for
  any seed (e.g. `G - G*p/100 == G*p/100` at `p = 50` → keep `p <= 40`); deterministic per seed.

```yaml
- type: generated
  id: prozentwert-ueben
  given:
    G: { int: [150, 1500], step: 5 }
    p: { oneOf: [5, 10, 12, 15, 20, 25, 30, 40] }
  where: ["decimals(G * p / 100) <= 2"]
  task: { text: "Ein Fahrrad kostet {{G}} €. Es gibt {{p}} % Rabatt. Wie viel Euro sparst du?" }
  answer: { value: "G * p / 100", compare: { number: { format: money } } }
  mistakes:
    - { value: "G * p", message: "Du hast vergessen, durch 100 zu teilen: {{p}} % sind {{p}} Hundertstel." }
    - { value: "G - G * p / 100", message: "Das ist der neue Preis, nicht der Rabatt." }
  hint: "Rechne erst 1 % aus: {{G}} € geteilt durch 100."
  steps:
    - '$W = \frac{{{G}} \cdot {{p}}}{100} = {{answer}}$, also {{answer}} € Rabatt.'
```

- Data-file example: `given: { events: { pick: 3, distinct: true, from: { data: ereignisse } } }`,
  `where: ["events[0].date != events[1].date"]`, `answer: { value: "map(sortBy(events, date), title)", compare: order }`.

## `open-task`

- For answers in the learner's own words (describe, explain, argue); not for what a quiz type checks. Learner answers
  first (`answer` defaults to `[text, photo]`), then ticks self-check `points` and sees `solution`.
- `points` (2–5): content points link `source` (`/<chapter>/<page>/#<section>`, checked by build); form points use
  `kind: form` without `source`. Only what the material teaches.

```yaml
- type: open-task
  id: tauschen-erklaeren
  task: Erkläre in zwei bis vier Sätzen, warum 20 % von 50 € genauso viel sind wie 50 % von 20 €.
  points:
    - { text: Der Prozentwert ist Grundwert mal Prozentsatz, geteilt durch 100., source: /prozent/prozentwert/#regel }
    - { text: Ganze Sätze mit einer Begründung (weil …, darum …)., kind: form }
  solution: |
    Den Prozentwert rechnet man mit $W = \frac{G \cdot p}{100}$. Weil man beim Malnehmen tauschen darf, kommt bei
    20 % von 50 € und 50 % von 20 € beide Male 10 € heraus.
```

## Examples

- Any exercise: `examples: { accepted, rejected }`, checked by build, never shown (`generated` uses expressions of
  `given` and `answer`, e.g. `reverse(answer)`).

## Exact fields

<!-- schema: exercises (written by scripts/schema-refs.ts) -->

```ts
type Literal = number | string | Record<string, string>
type List = Literal[] /* 1+ */ | { data: Id }
type Arbitrary = {
  int?: [number, number]
  decimal?: [number, number]
  step?: number /* >0 */
  oneOf?: Literal[] /* 1+ */
  pick?: number /* >=1 */
  from?: List
  distinct?: boolean
}
type NumberCompare = {
  format?: "integer" | "decimal" | "money" | "percent"
  decimals?: number /* 0..6 */
  tolerance?: number /* >=0 */
  unit?: Text
}
type Compare = "number" | "order" | "pairs" | { number?: NumberCompare; choice?: Literal[] /* 2+ */ | string; pairs?: { left: string; right: string } }
type Generated = {
  type: "generated"
  id: Id
  given: Record<string, Arbitrary>
  where?: Expression[] /* 1+ */
  task: { text: Markdown }
  answer: { value: Expression; compare: Compare }
  mistakes?: { value: Expression; message: Text }[] /* 1+ */
  practice?: Text
  hint?: Markdown
  steps?: Markdown[] /* 1+ */
  examples?: { accepted?: Expression[] /* 1+ */; rejected?: Expression[] /* 1+ */ }
}
type OpenTaskPoint = { text: Text; kind?: "content" | "form"; source?: string /* "/<chapter>/<page>/#<id>" */ }
type OpenTask = {
  type: "open-task"
  id: Id
  task: Markdown
  material?: MaterialBlock[] /* 1+ */
  answer?: ("text" | "photo")[] /* 1+, unique */
  points: OpenTaskPoint[] /* 2..5 */
  solution: Markdown
  hint?: Markdown
}
```

<!-- end of schema: exercises -->

---

<!-- source: skills/lernapps-explainer-self-assessment/SKILL.md -->

---
name: lernapps-explainer-self-assessment
description: Use in Commit of a lernapps.net explainer, once its content and its forms of teaching are final, to add, change or leave out its self-assessment (selfAssessment in each chapter.yaml) - which exercises it asks, how many on each of its pages, and what the build checks. Also when a build problem names selfAssessment.
license: MIT
---

# Self-assessment of an explainer

Four steps, each a section below: decide whether a chapter has one, choose its exercises, write it into
`chapter.yaml`, then do one run yourself in the browser at `/einschaetzung/` before you commit ("Check").

## What it is

- Two kinds of page: a content page of the app (`/<chapter>/<page>/`), and a step, one page of the
  self-assessment with a few exercises.
- Optional, for the learner and for the app. Before learning, the learner answers exercises of the content pages,
  without the page around them, a few on each step.
- No exercise is checked alone. "Auswerten" checks all of them together. The result per content page:
  "Kannst du wahrscheinlich schon" (all right), "Schau sie dir noch einmal an" (at least half), "Lies sie genau"
  (less), "Nicht abgefragt" (none of its exercises asked).
- JavaScript only: without it, it is not offered. The last result stays on the device; a new run replaces it.
- The chapter is the unit: each chapter declares its own in its `chapter.yaml` (at `<chapter>/einschaetzung/`,
  offered on the chapter's page). The app's (at `einschaetzung/`, offered on the start page) is every chapter's
  together; you write nothing for it. In an app with one chapter, the app's is the chapter's.
- The learner may take the result to their KI tutor. The tutor then guides chapter by chapter: to the pages that do
  not stick, then into a new round of the chapter's self-assessment. The build writes the tutor's page; you write
  nothing for the tutor.

## Decide

- Default: one in every chapter.
- None in a chapter whose pages teach what no exercise can check (an open activity, a discussion, making something):
  the tutor goes through it page by page. None in any chapter: write the reason under "Key decisions" and tell the
  creator in one sentence.
- Leave a page out when its competency cannot be checked by one of its exercises. The result says "Nicht
  abgefragt"; that is right for such a page.

## Choose the exercises

- Read each content page's competency under "Notes" ("Ich kann …"). No "Notes": take it from the page's title,
  description and rule. Ask the exercises that check it best.
- Prefer what draws a new task in each run: `generated`, or an exercise component (a `vue-component` block whose
  component emits an answer, by its anchor). Then `number`, `ordering`, `matching`, `multiple-choice`,
  `single-choice`. A content page asked only by exercises that can be guessed (`true-false`, a `single-choice` or a
  small `matching`) gives a weak result: add a `generated`, a component or a `number` one of the same page.
- Each must be clear without its page: no "wie im Beispiel oben", no figure that stands elsewhere on the page. A
  question carries its figure in `material`. Not clear alone → take another exercise of the page, or leave the page
  out.
- An exercise component shows its task without "Prüfen", feedback or task number. Take it only when its task is
  clear in the component itself (the task text is in the component, not in a block around it), and when it needs
  nothing the page has to play or show first.
- 2 or 3 exercises per content page asked: with one alone, the page is never "Kannst du wahrscheinlich schon". A page
  with one fitting `generated` exercise or exercise component: list it twice, each listing draws a task of its own.
  A question is listed once.

## Write it

- Steps: 2 to 5 exercises each, best 3; fewer or more gives a build hint. Keep the order of the course, also within a
  content page.
- About 3 to 8 exercises per chapter; the app's, every chapter's together, at most about 15 to 20: about ten minutes.
- Each exercise by its page and id: `/<chapter>/<page>/#<exercise>`, of the chapter's own pages.

```yaml
# src/prozent/chapter.yaml
selfAssessment:
  pages:
    - exercises:
        - /prozent/prozentwert/#prozentwert-ueben
        - /prozent/prozentsatz/#welche-rechnung
        - /prozent/prozentsatz/#prozentsatz-ueben
    - exercises:
        - /prozent/grundwert/#klammern
        - /prozent/grundwert/#grundwert-ueben
```

- In the content guide (`.agents/skills/app-content/SKILL.md`), in the procedure for a new chapter or page, add the
  step: "1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt."
  None in the app → the content guide says why.

## Check

- Build and `lernapps check`: one line per problem (the hint on the size of a step names its file and place), e.g.
  `src/prozent/chapter.yaml:9: selfAssessment.pages[0].exercises[0]: /prozent/prozentwert/#prozent-raten names no exercise of src/prozent/prozentwert.yaml; …`.
  Fix where it points.
- Do one run yourself in `npm run dev` at `/einschaetzung/`, and one at `/<chapter>/einschaetzung/?via=tutor`: it
  ends in "Zurück zum Tutor". For each exercise: no "oben", "im Beispiel" or other
  reference to its page; its figure shows with it; the task is the whole question. For each content page asked: one
  exercise at least that cannot be guessed. Then write the commit.
- The end-to-end tests do three runs of each self-assessment: every answer right; none; one a tutor opened.

## Gotchas

- An exercise renamed or moved → change its reference in the same commit.
- `einschaetzung` is reserved: no chapter or page may have that id.
- A recap page (`recap`) is never part of a self-assessment, whatever exercises it has (at most two).
- Never `selfAssessment` in `src/app.yaml` (build problem): the app's comes from the chapters.
- Nothing about a real learner in any file (`no-learner-data-in-texts`).

## Exact fields

<!-- schema: self-assessment (written by scripts/schema-refs.ts) -->

```ts
type SelfAssessment = { pages: ({ exercises: (string /* "/<chapter>/<page>/#<id>" */)[] /* 1+ */ })[] /* 1+ */ }
```

<!-- end of schema: self-assessment -->
