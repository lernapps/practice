# Development Plan: practice (feat/local-player-and-agent-bundle branch)

*Generated on 2026-11-28 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Casual Usern ermöglichen, mit jedem KI-Chat (ohne Entwicklungsumgebung, `npx`, Codespaces oder GitHub-Konto) eine schemakompatible Explainer-Lern-App (`src.zip`) zu erstellen, sie auf `lernapps.net/practice/open/` sofort im Browser zu prüfen und isoliert zu öffnen, lokal im Browser (IndexedDB) zu speichern und optional als eigenständige Offline-HTML-Datei herunterzuladen. Der bisherige `npx`- und GitHub-Einreichungsweg bleibt als optionaler Weg zum öffentlichen Teilen und für Katalog-Vorschläge erhalten.

## Key Decisions
- **KD-01 (Null zusätzliche ZIP-Abhängigkeiten):** Browser-ZIP-Entpacken nutzt `DecompressionStream("deflate-raw")` (nativ im Browser und in Node 22) und teilt die Pfad-, Limit- und SVG-Prüfregeln mit dem Server-Intake (`actions/lib/zip-rules.ts`, `actions/lib/svg.ts`).
- **KD-02 (Sandbox-Iframe + Single-HTML):** Der lokale Player nutzt `@lernapps/app-templates/explainer/browser` (`checkAndBundle`). Dasselbe Single-HTML-Dokument (CSP `connect-src 'none'`, `data:`-Medien, Hash-Router) läuft im `<iframe sandbox="allow-scripts allow-forms">` (ohne `allow-same-origin`) und wird unverändert als Offline-Download (`<slug>.html`) angeboten.
- **KD-03 (Lokale Bibliothek in IndexedDB):** Gespeichert wird das geprüfte Original-ZIP (`lernapps-practice-library`), nicht das gerenderte HTML — klein, mit automatischem Runtime-Upgrade und klarem Hinweis auf Browser-Eviction (z. B. Safari) samt HTML-Export.
- **KD-04 (Statisches Agent-Bundle aus Single Source of Truth):** `scripts/build-agent-bundle.mjs` generiert `_site/agent/` (`guide.md`, `explainer.v1.schema.json` + referenzierte Sub-Schemas `blocks.v1`, `question.v1`, `text.v1`, Referenzen aus `@lernapps/tooling` und `skills/`, Minimal-Beispiel, `starter-kit.md`, `lernapps-practice-kit.zip`) direkt beim Site-Build. `docs/llms.txt` wird zur schlanken Weiche (mit `npx` vs. ohne `npx`).
- **KD-05 (Katalog-Zufluss erhalten):** Im lokalen Player gibt es einen unaufdringlichen Link „Hat geholfen? Für den Katalog vorschlagen →“ zum bestehenden Einreichungsweg.

## Notes
- `test/repo.test.ts` prüft, dass `package.json` keinen eigenen `appTemplates`-Pin enthält — die Browser-Runtime wird beim Build aus `@lernapps/app-templates` (über `@lernapps/tooling` oder optional per `EXPLAINER_BROWSER_PATH`) eingebunden.
- `actions/lib/svg.ts` akzeptiert `Uint8Array` statt `Buffer` (abwärtskompatibel für Node und direkt browserfähig).

## Explore
### Entrance Criteria
- Plattformarchitektur (`lernapps/docs`) und Browser-Runtime (`lernapps/app-templates`) stehen bereit.

### Tasks
- [x] `actions/lib/zip.ts`, `actions/lib/svg.ts`, `scripts/build.sh`, `scripts/pages.mjs` und alle Tests (`guide.test.ts`, `repo.test.ts`, `site-on-gh-pages.test.ts`) analysieren
- [x] Bestehende `docs/arc42/` und `docs/index.md` / `docs/en/index.md` prüfen

### Completed
- [x] Created development plan file
- [x] Alle bestehenden Regeln, Limits und Tests in `lernapps/practice` analysiert

## Plan
### Entrance Criteria
- Explore abgeschlossen.

### Tasks
- [x] `actions/lib/zip-rules.ts` (browser-safe Pfad-/Namensregeln aus `zip.ts`), `actions/lib/svg.ts` (`Uint8Array`) und `actions/lib/zip-browser.ts` (`DecompressionStream`-Entpacker + CRC32 + SVG-Check) planen
- [x] Lokalen Player (`player/store.ts` für IndexedDB, `player/player.ts` für UI/Drag-Drop/Sandbox/Fehler-Copy/Single-HTML-Download/Bibliothek, `scripts/build-player.mjs` für `_site/open/` & `_site/en/open/`) planen
- [x] Statisches Agent-Bundle (`scripts/build-agent-bundle.mjs` für `_site/agent/` + `lernapps-practice-kit.zip`) und Weiche in `docs/llms.txt` planen
- [x] Startseite (`docs/index.md`, `docs/en/index.md`) und Architektur (`docs/arc42/*`) aktualisieren
- [x] Unit-Tests (`zip-browser.test.ts`, `agent-bundle.test.ts`, `player.test.ts`, aktualisiertes `guide.test.ts`) sowie `npm run build` & `npm run check` planen

### Completed
- [x] Implementierungsplan steht

## Code
### Entrance Criteria
- Plan abgeschlossen und `app-templates` Browser-Runtime gebaut.

### Tasks
- [x] `actions/lib/svg.ts` (`Uint8Array`), `actions/lib/zip-core.ts` und `actions/lib/zip.ts` umsetzen
- [x] `player/store.ts`, `player/player.ts`, `site/open.css` und `scripts/build-player.mjs` implementieren
- [x] `scripts/build-agent-bundle.mjs` und Weiche in `docs/llms.txt` umsetzen und in `scripts/build.sh` einhängen
- [x] `docs/index.md`, `docs/en/index.md` und `docs/arc42/*` aktualisieren
- [x] Tests (`zip-browser.test.ts`, `local-player.test.ts`, `guide.test.ts`), `npm test`, `npm run build`, `npm run check`, Chrome-E2E-Prüfung und `arc42 validate --strict` grün bekommen

### Completed
- [x] `npm run build`, `arc42 validate --strict` (0/0/0), `npm test` (241/241), `npm run check` (`site-check`) und echter Chrome-E2E-Test (Sandbox-Iframe, Hash-Navigation, Übung, IndexedDB, Single-HTML via `file://`, Fehlerblock) grün

## Commit
### Entrance Criteria
- Alle Tests, `npm run build`, `npm run check` und `arc42 validate --strict` sind grün.

### Tasks
- [x] Änderungen zusammen mit `.vibe/` als Conventional Commit auf `feat/local-player-and-agent-bundle` committen

### Completed
- [x] Feature-Branch `feat/local-player-and-agent-bundle` vorbereitet und committet

---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
