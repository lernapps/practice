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

## Notes
### Befunde aus dem Export (Auswahl)
1. Der Agent las 6 von etwa 15 verlinkten Skills, nur über `WebFetch` (Zusammenfassung durch ein kleineres Modell). Nicht gelesen: practice-explore, -plan, -photos, exercise-patterns (Biologie-Referenz), explainer-self-assessment.
2. `curl` auf `lernapps.net` lieferte 403 (Proxy); `validate.mjs` (1,68 Mio. Zeichen) war nicht lesbar. Es lief keine Prüfung vor der ersten Übergabe.
3. Vermeidbare YAML-Fehler: unquotiertes `?`, Kommas in Flow-Mappings, Doppelpunkte in `alt`/`caption`. Die Meldung „is not allowed here“ nennt die Ursache nicht.
4. Eine ZIP mit Syntaxfehler wurde geliefert, weil Prüfen und Packen in einem Befehl verkettet waren.
5. Planregeln gelesen, aber nicht angewendet: 2 von 14 Seiten visuell; keine Selbsteinschätzung trotz Material „Checkliste zur Lernkontrolle“; 39 von 70 Übungen Auswahl; `number`-Aufgabe ohne Lerneffekt.
6. Schwierigkeit: „kniffliger“ führte zu 15 offenen Aufgaben, dann „zu viele“. Kein Maß in der Anleitung.
7. Allgemeinwissen außerhalb des Materials ergänzt (Rogen, Schleim, Zähne, Messwerte, Gerüche); die Nutzerin fand es erst durch Nachfrage.
8. Rückfragen als feste Auswahl („Zelle, Genetik …“), obwohl Fotos das Thema festlegten; Bundesland nie erfragt.

### Ist-Stand (Maßstab, gebaut mit `node scripts/build-agent-bundle.mjs`)
- `guide.md`: 42 Zeilen, 10.250 Zeichen (Quelltext `GUIDE`: 34 Zeilen, 7.338 Zeichen vor dem Einsetzen der URLs).
- Skills practice: explore 55 Zeilen / 2.847 Zeichen; plan 82 / 4.924; photos 85 / 5.545; submit 90 / 5.226 (nur Plan-Weg, nicht im no-npx-Kit). Summe der drei im Kit: 223 Zeilen / 13.316 Zeichen.
- `docs/llms.txt`: 25 Zeilen, 2.259 Zeichen (Test: höchstens 30 Zeilen).
- `starter-kit.md`: 1.600 Zeilen, 83.409 Zeichen.
- Tests, die den Text binden: `test/guide.test.ts`, `test/site/local-player.test.ts` (≥ 12 Links im Guide, vier Phasen-Überschriften).

### Vorschläge (aus der Sitzung), Reihenfolge nach Wirkung
A Kit zuerst hochladen lassen, wenn nur `WebFetch` da ist · B Kopf „Das Wichtigste“ im GUIDE mit harten Zahlen · C YAML-Regel (einfache Anführungszeichen) · D erst prüfen, dann packen; Validator nicht lauffähig → vorher melden · E Abgleich mit dem Material vor der Übergabe · F Hinweise zur Schwierigkeit · G bessere Validator-Meldung (Code, nur falls billig) · H Rückfragen freier, Bundesland nennen.

## Explore
### Tasks
- [x] Export gelesen und gegen `llms.txt`, `GUIDE` und Skills abgeglichen
- [x] Ist-Stand der Länge gemessen
- [x] `docs/evaluation.md` gelesen: beschreibt nur den Shell-Weg (`init`, `npx`, `npm run try`)

### Completed
- [x] Created development plan file

## Plan
### Tasks
- [ ] Konkrete Kürzungen und Ergänzungen je Datei festlegen (Netto ≤ 0 Zeichen)
- [ ] Gliederung der neuen Abschnitte in `docs/evaluation.md` festlegen (no-npx Lauf, Überwachung über die Vorschau-URL)

### Completed
*None yet*

## Code
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Commit
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
