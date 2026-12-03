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
