# Development Plan: practice (claude/blissful-babbage-nmbvze branch)

*Generated on 2026-12-06 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Die Anleitung für Browser-Chats ohne `npx` (Weg 1: `docs/llms.txt`, `GUIDE` in `scripts/build-agent-bundle.mjs`, Skills in `skills/`) so überarbeiten, dass ein Chat-Agent sie vollständig liest, vor der Übergabe prüft und beim Umfang des Materials bleibt. Die Anleitung wird dabei nicht länger, sondern kürzer. Danach `docs/evaluation.md` (und `docs/en/evaluation.md`) auf den no-npx Weg erweitern, damit eine Vorschau-URL einen Agenten fahren und die Sitzung überwachen kann.

## Key Decisions
- KD-1: Auslöser ist der Export der Sitzung „Fisch-Checker“ (Claude Chat, 06.12.2026, 68 Minuten, 6 ZIPs, 3 Rückläufe von `/practice/open/`). Der Export liegt nicht im Repo (Material des Nutzers, Handschrift, Schulbuch).
- KD-2: Kürzen vor Ergänzen. Nur Änderungen, die sich kürzend unterbringen lassen. Maßstab: `guide.md` und die vier practice-Skills sind danach insgesamt nicht länger als der Ist-Stand.
- KD-3: Inhalts-Skills des Tooling (`lernapps-explainer*`, `lernapps-exercise-patterns`, `lernapps-content-questions`) gehören nicht in dieses Repo; Befunde dazu gehen als Issue an lernapps/tooling.
- KD-4: Gleiche Erkenntnis wie KD-05 im Plan `development-plan.md`: Ein zusammenfassendes Fetch-Werkzeug verfälscht die Anleitung. Im Chat ist das Kit (`starter-kit.md`, ZIP) deshalb der Normalweg, nicht der Notweg.
- KD-5: Die Eval läuft in dieser Sitzung mit einem Unteragenten (Agent-Tool, `general-purpose`), nicht in einer neuen Sitzung. Er spielt den Chat ohne Shell-Zugang zum Netz: nur `WebFetch` für Webseiten, kein `curl`. Ich spiele den Creator. Zwei Läufe: (a) nur Vorschau-URL, (b) Kit hochgeladen. Der Unteragent führt ein Protokoll seiner Abrufe und Befehle. Vorschau-URL: `https://lernapps.net/practice/pr-preview/pr-<Nummer>/` (Workflow `pr-preview.yml`).
- KD-6: Umsetzung je Datei (Netto ≤ 0 Zeichen):
  - `GUIDE` in `scripts/build-agent-bundle.mjs`: neuer Kopf „Das Wichtigste“ (A, B, C, D, E in je 1 bis 2 Zeilen) ersetzt die Aufzählung „Unterschiede zum npx-Weg“ (die LaTeX-Falle geht in die YAML-Regel C auf) und den Punkt „Ohne Node-Sandbox“ in Phase 4 (wiederholt `rules.md`). Phase 2: die drei Leseaufträge zu `exercise-patterns` werden einer (Hauptseite plus Fach-Referenz). Pflichtlinks bleiben mindestens 8; der Test `local-player.test.ts` (≥ 12) wird auf ≥ 8 angepasst.
  - `docs/llms.txt`: Weg 1 Schritt 1: Kit (`starter-kit.md`, ZIP) ist der Normalweg, wenn nur ein Abruf-Werkzeug da ist; höchstens 25 Zeilen, Pflichtstrings des Tests bleiben.
  - `lernapps-practice-explore`: H (Fotos legen das Thema fest, keine Auswahl von Themen anbieten; das Bundesland entfällt, siehe KD-8). Kürzung im Abschnitt „Der Creator hat wenig Zeit“.
  - `lernapps-practice-plan`: F (Schwierigkeit: Distraktoren aus Fehlvorstellungen des Materials, Anwendungsfälle statt Rechnen ohne Lerneffekt, offene Aufgaben sparsam: höchstens 1 bis 2 je Seite) im Abschnitt „Reichere Formen“; Streichung von „Ideen zum Weiterdenken“ und der doppelten Blockliste, soweit `exercises.md` sie schon enthält.
  - `lernapps-practice-photos`, `lernapps-practice-submit`: nur anfassen, wenn Platz frei wird; keine Pflicht.
  - G (Meldung „is not allowed here“ bei Kommas in Optionen): kein Teil dieses PR; Issue an lernapps/tooling oder app-templates mit dem Testbeispiel aus dem Export (ohne Material).
  - `docs/evaluation.md` und `docs/en/evaluation.md`: neuer Abschnitt „Weg ohne npx (Chat)“ mit dem Ablauf aus KD-5, den Beobachtungen aus diesem Export (Wie viele Seiten wurden gelesen? Lief die Prüfung vor dem ersten ZIP? Wie viele Rückläufe von `/open/`?) und der Einschränkung, dass der Unteragent kein echtes Chat-Werkzeug ist.
- KD-8: Das Bundesland wird nicht mehr erfragt; der Umfang kommt allein aus dem Material (Nutzer, 06.12.2026). Der Chat-Agent stellt nur noch Anlass, Fach, Klassenstufe und Material. Gestrichen in `GUIDE` und `lernapps-practice-explore`, das spart Zeichen. Nicht berührt: das Pflichtfeld `federalState` im Formular der Einreichung (`.github/ISSUE_TEMPLATE/submit.yml`, Tests, Link in `lernapps-practice-submit`). Der Creator wählt es dort selbst, falls er einreicht. Ob das Feld entfallen soll, ist eine eigene Frage und nicht Teil dieses PR.
- KD-9: Der Guide ist für Agenten, nicht für Eltern: Regeln und Ablauf als knappe Stichpunkte im Befehlston (Nutzer, 06.12.2026). `guide.md`: 10.250 → 5.603 Zeichen. Die Eval läuft als höchstens 3 Iterationen mit je 2 Läufen (Haiku, Sonnet) mit dem Testmaterial des Nutzers (5 Fotos, außerhalb des Repos).
- KD-7: Test der Änderungen: `npm test`, `npm run build`, `npm run check` grün; Länge nach dem Bau gemessen und mit dem Ist-Stand verglichen; danach PR, Vorschau, Eval-Lauf (a) und (b), Ergebnisse in die Tabelle von `evaluation.md`.

## Notes
### Befunde aus dem Export (Auswahl)
1. Der Agent las 6 von etwa 15 verlinkten Skills, nur über `WebFetch` (Zusammenfassung durch ein kleineres Modell). Nicht gelesen: practice-explore, -plan, -photos, exercise-patterns (Biologie-Referenz), explainer-self-assessment.
2. `curl` auf `lernapps.net` lieferte 403 (Proxy); `validate.mjs` (1,68 Mio. Zeichen) war nicht lesbar. Es lief keine Prüfung vor der ersten Übergabe.
3. Vermeidbare YAML-Fehler: unquotiertes `?`, Kommas in Flow-Mappings, Doppelpunkte in `alt`/`caption`. Die Meldung „is not allowed here“ nennt die Ursache nicht.
4. Eine ZIP mit Syntaxfehler wurde geliefert, weil Prüfen und Packen in einem Befehl verkettet waren.
5. Planregeln gelesen, aber nicht angewendet: 2 von 14 Seiten visuell; keine Selbsteinschätzung trotz Material „Checkliste zur Lernkontrolle“; 39 von 70 Übungen Auswahl; `number`-Aufgabe ohne Lerneffekt.
6. Schwierigkeit: „kniffliger“ führte zu 15 offenen Aufgaben, dann „zu viele“. Kein Maß in der Anleitung.
7. Allgemeinwissen außerhalb des Materials ergänzt (Rogen, Schleim, Zähne, Messwerte, Gerüche); die Nutzerin fand es erst durch Nachfrage.
8. Rückfragen als feste Auswahl („Zelle, Genetik …“), obwohl Fotos das Thema festlegten. (Das Bundesland nicht zu erfragen war richtig, siehe KD-8.)

### Ist-Stand (Maßstab, gebaut mit `node scripts/build-agent-bundle.mjs`)
- `guide.md`: 42 Zeilen, 10.250 Zeichen (Quelltext `GUIDE`: 34 Zeilen, 7.338 Zeichen vor dem Einsetzen der URLs).
- Skills practice: explore 55 Zeilen / 2.847 Zeichen; plan 82 / 4.924; photos 85 / 5.545; submit 90 / 5.226 (nur Plan-Weg, nicht im no-npx-Kit). Summe der drei im Kit: 223 Zeilen / 13.316 Zeichen.
- `docs/llms.txt`: 25 Zeilen, 2.259 Zeichen (Test: höchstens 30 Zeilen).
- `starter-kit.md`: 1.600 Zeilen, 83.409 Zeichen.
- Tests, die den Text binden: `test/guide.test.ts`, `test/site/local-player.test.ts` (≥ 12 Links im Guide, vier Phasen-Überschriften).

### Vorschläge (aus der Sitzung), Reihenfolge nach Wirkung
A Kit zuerst hochladen lassen, wenn nur `WebFetch` da ist · B Kopf „Das Wichtigste“ im GUIDE mit harten Zahlen · C YAML-Regel (einfache Anführungszeichen) · D erst prüfen, dann packen; Validator nicht lauffähig → vorher melden · E Abgleich mit dem Material vor der Übergabe · F Hinweise zur Schwierigkeit · G bessere Validator-Meldung (Code, nur falls billig) · H Rückfragen freier; kein Bundesland.

## Explore
### Tasks
- [x] Export gelesen und gegen `llms.txt`, `GUIDE` und Skills abgeglichen
- [x] Ist-Stand der Länge gemessen
- [x] `docs/evaluation.md` gelesen: beschreibt nur den Shell-Weg (`init`, `npx`, `npm run try`)

### Completed
- [x] Created development plan file

## Plan
### Tasks
- [x] Konkrete Kürzungen und Ergänzungen je Datei festlegen (KD-6)
- [x] Ablauf der Eval mit Unteragent festlegen (KD-5)
- [x] Prüfweg festlegen (KD-7)

## Code
### Tasks
- [x] `GUIDE` überarbeiten, Tests anpassen, Länge messen: guide.md 10.250 → 7.957 Zeichen; guide + explore + plan + photos 23.566 → 21.856 (−7 %); der Test zählt jetzt Kernsätze des Kopfes, die Link-Zahl (≥ 12) bleibt erfüllt (23)
- [x] `docs/llms.txt`, explore- und plan-Skill anpassen
- [x] `npm test`, `npm run build`, `npm run check`
- [x] `docs/evaluation.md` und `docs/en/evaluation.md` ergänzen (Abschnitt ohne Ergebnisse)
- [x] Commit, Push, PR, Vorschau abwarten
- [x] Eval-Läufe (a) und (b) mit Unteragent, Ergebnisse eintragen, Befunde zuordnen
- [ ] Issue für G (tooling): Meldung „is not allowed here“ bei Kommas in Optionen; Meldung „source is missing“ bei erratenen `points` der `open-task`; Abbildung verrät die Lösung wird nicht erkannt. Nicht angelegt: Der Nutzer hat es nicht verlangt.

### Completed
*None yet*

### Befunde der Eval (Iteration 1: Haiku und Sonnet, nur Vorschau-Adresse)
- Beide lasen `guide.md` nur als Zusammenfassung (0 Seiten im Wortlaut). Sonnet bat sofort um das Kit; Haiku erst beim Vorschlag und nannte „ohne Prüfung bauen“ als Möglichkeit.
- `explore`-Skill sagte „zwei Wochen öffentlich“ auch im Chat: behoben.
- `starter-kit.md` ohne `explainer/SKILL.md`, `explainer/references/rules.md`, `content-research`, Fach-Referenzen: behoben, Test ergänzt.

### Iteration 2 (neuer Guide: Regeln und Schritte als Stichpunkte; Haiku und Sonnet, nur Vorschau-Adresse)
- Sonnet bat in der ersten Antwort um das Kit, las es aber nur in Teilen (Zeilen 1–1044 von 2166; die Explainer-Skills kamen später). Haiku bat wieder nicht um das Kit, obwohl der Guide es verlangte: Die Regel stand in der Mitte der Zusammenfassung, nicht am Anfang. Beide fragten außerdem nach dem Umfang, obwohl er das Material ist.
- Änderung: Der erste Satz des Guides bittet unbedingt um `starter-kit.md` (ohne Bedingung „wenn du nur eine Zusammenfassung hast“, die ein Agent nicht prüfen kann). Das Kit beginnt mit einem Hinweis, es abschnittsweise zu lesen.

### Iteration 3 und Ergebnis
- Beide Agenten lasen den Guide wieder nur als Zusammenfassung und baten nicht in der ersten Antwort um das Kit; Sonnet lieferte ein ungeprüftes ZIP (9 Fehler bei meiner Prüfung). Daher: `guide.md` ist nur noch eine Startseite (654 Zeichen), der Ablauf steht in `ablauf.md` und am Anfang des Kits. Diese Änderung ist nicht mehr in einem Lauf geprüft (Limit 3 × 2 erreicht).
- Ergebnisse stehen in `docs/evaluation.md` (de, en).

### Didaktische Durchsicht der Apps und Folge (Nutzer: Falschantworten wichtig)
- Befunde: Aufgaben prüfen oft nur das Lesen des Absatzes darüber; Texte fast wörtlich aus dem Material; Abbildungen mit Beschriftung, die die Lösung verrät (zwei Modelle); abstrakte Kiemenzeichnung ohne Beschriftung; dünne Erklärung (Haiku, etwa 60 Wörter); Falschantworten teils unsinnig.
- Änderung: Regeln AUFGABEN, FALSCHANTWORTEN (übliche Missverständnisse oder plausible Verwechslungen), TEXT, ABBILDUNG im Ablauf; `plan`-Skill entsprechend. `llms.txt` der Vorschau verweist jetzt auf die Vorschau (sed in `build.sh`), damit Agenten dort einsteigen können.
- Iteration 4 (Nutzer verlangt): Einstieg über `llms.txt` der Vorschau, Haiku und Sonnet, frisch.

## Commit
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*

## Iteration 4 (Startseite mit Pflichtbitte, neue Regeln)
- Haiku und Sonnet baten in der ersten Antwort um das Kit; beide ZIPs bestehen validate.mjs ohne Fehler und Hinweise (Haiku 4 Seiten, Sonnet 5 Seiten).
- Sonnet: echte Fehlvorstellungen als Falschantworten, Zeichnungen ohne Lösungsbeschriftung, selbst gerendert. Haiku: allgemeine Optionen, Aufgaben wiederholen teils den Absatz, Zeichnung zeigt die Antwort, Selbsteinschätzung versprochen, nicht geliefert.
- Docs (de, en) aktualisiert. Offen: Issue für lernapps/tooling (nur auf Wunsch), PR-Text.

## KD-10: eine Quelle statt zwei Wege
Die Teil-Dateien (teil/) wurden zurückgenommen: gleiche Inhalte nicht auf zwei Arten instruieren. guide.md = Ansatz + Link auf das Kit + Umgang + nichts erfinden/nachfragen. Der Ablauf steht einmal als ablauf.md im Kit, Links relativ (skills/...). Die Skills sind einzeln ≤ 11 kB und werden nacheinander gelesen. Nicht geprüft: ob die Agenten das Kit selbst laden können (ohne Shell-Netz nein, dann fragen sie).

## KD-11: starter-kit.md entfällt
ablauf.md ist der einzige Index: Regeln, Tabelle Phase/Datei/Nutzen mit relativen Links, Phasen. Das Kit-ZIP behält die Struktur; keine zusammengesetzte Einzeldatei mehr. Ohne Dateiladen ruft der Agent ablauf.md und die Links einzeln ab oder bittet um das ZIP. Offen: ob Chats ein hochgeladenes ZIP öffnen können.

## KD-12: guide.md entfällt
llms.txt (Weg 1 und Weg 2, je zwei Sätze) + die Anweisung, jede verlinkte Anleitung wörtlich bis zum Ende zu lesen. guide.md und der String im Build sind weg; ablauf.md (guidance/agent/) enthält „nichts erfinden, nachfragen“. Runde 5 testet diese Struktur (Vorschau, ohne Kit-Upload, dann bei Bedarf mit ZIP).

## Iteration 5 (llms.txt kurz, ablauf.md Index, Kit nur auf Bitte)
- Beide: llms.txt/ablauf.md nur als Zusammenfassung, gemeldet, gezielt nachgefragt, dann Kit-Dateien ganz gelesen; beide ZIPs OK.
- Sonnet: echte Fehlvorstellungen in den Falschantworten. Haiku: Unsinnsoptionen (Wasserstoff, Haut, Verdauen).
- Befund: Format 2/strand-Verwirrung aus den tooling-Skills (structure.md); Kürzung ZIEL/FORMAT 1 in ablauf.md vorgeschlagen, nicht umgesetzt.

## KD-13: Format 2 für den Browser-Weg
Die Runtime beruht auf Format 2. Der Browser-Weg schreibt `format: 2` + `strand: none` (nicht auf der Karte; keine competencies/ahead/recap/subject). validate.mjs verlangt das und meldet sonst einen Fehler. Vue-Komponenten gehen auf dem Weg nicht und werden für eine Lernkontrolle kaum gebraucht; ablauf.md sagt es in einem Satz. ZIEL-Zeile ohne npx.

## Iteration 6 (Format 2, ohne Einreichung, Kit als ZIP)
- Beide Apps OK (Format 2, strand none). Falschantworten besser, bei Sonnet teils Unsinnsoptionen.
- Befunde aus den tooling-Skills (npx-Befehle, fehlende Dateien im ZIP, links optional/Pflicht, Commit-Phase, biology.json): Issue für lernapps/tooling nur auf Wunsch.
- Offen: Zeichnungen auf /open/ prüfen (nur ein Mensch), PR-Text aktualisieren.

## KD-14: [shell]-Kennzeichen in den Skills
Was nur mit Shell und Projektordner gilt (npx, lernapps check, node_modules, .agents/, .vibe/, curl, npm run), beginnt mit `[shell]` (Zeile, Listenpunkt, Absatz oder Überschrift). tooling: Kennzeichen in den Skills des Browser-Wegs + test/skills-shell-marker.test.ts (Branch claude/blissful-babbage-nmbvze, ohne Issue, ohne PR). practice: gleiche Kennzeichen in explore/plan, eine Regel in ablauf.md. Wirkt im Kit erst, wenn tooling released und hier aktualisiert ist.

## Iteration 7 (tooling 0.23.0, [shell] im Build entfernt)
- Beide Apps OK (Format 2). Kein npx/node_modules/.vibe/curl mehr im Kit; Sonnet holte das ZIP selbst, Haiku bat darum.
- Offen für tooling: labelled-figure ohne Legende verlangt alle Teilnamen im alt (widerspricht „Abbildung verrät die Lösung nicht“); links optional/Pflicht; Commit-Phase; fehlende Dateien im Kit (map-rules.md, story-characters.svg, components.md).

## Iteration 8 (absolute Links)
- Beide holten das ZIP selbst (WebFetch legt es als Datei ab); Haiku erst nach dem Plan. Beide Apps OK.
- Offen: llms.txt „Lade zuerst das Kit-ZIP“; ablauf.md „Abbildungen nicht ansehbar“ lockern; Reste in tooling-Skills (Commit/Notes, Anführungszeichen, links).

## KD-15: Plan-Vorlage als einziger Ablauf, Phase Commit
Phase 4 heißt Commit (Selbsteinschätzung dort). Das Kit enthält alle verlinkten Dateien (map-rules.md, story-characters.svg, components.md als Einzeiler). guidance/plan-template.md trägt jetzt `[shell]` bei allem, was nur mit Shell gilt; der Build schreibt daraus `plan.md` (ohne [shell], ohne Front matter). ablauf.md verweist für Explore/Plan/Code auf plan.md und behält nur Commit (prüfen, packen). llms.txt: erst das Kit-ZIP laden. Bundesland aus der Vorlage entfernt.

## Iteration 9 (plan.md im Kit)
- Beide führten den Plan nach plan.md; beide Apps OK (Format 2). Haiku 7 Seiten (eine über den Umfang), Sonnet 4.
- plan.md-Reste behoben. npx-Weg: erst nach Merge und Release manuell prüfen (Entscheidung des Maintainers).

## KD-16: [coding-agent] statt [shell]
Das Kennzeichen bedeutet „gilt nur für einen Coding-Agenten mit Shell und Projektordner“. tooling #374 (0.23.1) und practice (Vorlage, Skills, scripts/strip-coding-agent.mjs, Tests) benennen es um; @lernapps/tooling auf 0.23.1.

## Iteration 10 (Sonnet, no-npx, tooling 0.23.1)
- Prüfung OK (Format 2). Plan-Reihenfolge (Material vor Frage) und offene Kommentare in plan.md behoben; Test zählt Kommentare. Nächster Schritt: Merge, Release, npx-Lauf.

## KD-17: Plan ohne Skill-Inhalte, Abweichungen benannt
Die Plan-Vorlage verweist auf die Skills statt deren Regeln zu wiederholen (keine Fragenzahl, keine Form des Vorschlags, kein Wortlaut zum Scope). ablauf.md führt „Bewusste Abweichungen von den Skills“ (Format 2 mit strand none, einfache Anführungszeichen).

## Iteration 11 (veröffentlicht, npx und no-npx)
- Beide Wege laufen durch. npx: Plan-Vorlage an `lernapps plan` angepasst (keine Phase von Hand, Commit ohne Einreichung); Archetyp-Platzhalter, `tasks:`-Orte, Selbsteinschätzung in Commit: später.

## KD-18: Archetyp-Slot und Ort für plan add (Regression von 0.8.1)
0.8.1 löschte die Handaufgabe „Archetyp setzen“, aber die Vorlage hatte keinen Slot `<!-- archetype: … -->`: `lernapps skills` ließ `archetype: null`, `lernapps create` verweigerte. Behoben: Slot `content-method` und Ort `tasks: pages`; mit der echten CLI geprüft (archetype: explainer, plan add --at pages).

## Iteration 12/13 und Kit-Ordner
- 0.8.1 brach den npx-Weg (kein Archetyp-Slot); 0.8.2 behebt es. Kit-ZIP legt die Dateien jetzt unter agent/ (Pfad wie in der Adresse). Offen: Skill lernapps-practice-submit (Entscheidung des Maintainers).

## KD-19: kein Submit-Skill in practice
Der Skill lernapps-practice-submit entfällt (Entscheidung des Maintainers): practice legt ihn nicht mehr an. Der Dienst (Formular, Bot, docs/submit.md) bleibt.

## KD-20: Starter-Paket (Eingabe) und App-ZIP (Ausgabe)
Zwei ZIP-Dateien tragen verschiedene Namen: das Starter-Paket (lernapps-practice-kit.zip, Dateiname bleibt) mit Anleitung, Regeln und Prüfung; das App-ZIP mit src/ der fertigen App. Startseite: Starter-Paket als eigener sichtbarer Absatz; Übersichtsseite unter /practice/agent/ (vorher 404).
