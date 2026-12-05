# Development Plan: practice (feat/practice-kit-local-validation branch)

*Generated on 2026-12-05 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Practice-Assistenten (Weg 1 ohne `npx`) lesen künftig nur noch die kompakten Markdown-Referenzen statt des 72-KB-JSON-Schemas und erhalten ein fertiges, abhängigkeitsfreies lokales Prüfskript (`validate.mjs`) im `lernapps-practice-kit.zip` (und unter `_site/agent/`), das ihre `src/`-Dateien direkt in einer Sandbox ohne `npx` und ohne Server validiert. Alle direkten Schema-Leseaufträge in `practice` entfernen und per Test absichern.

## Key Decisions
- **Kein Server-Endpunkt (`con-frontend-only`, `qg-privacy`):** Kein POST-/GET-Validierungsserver; Validierung bleibt 100 % lokal auf dem Gerät bzw. in der lokalen Code-Sandbox des Assistenten.
- **Lokales Prüfskript `validate.mjs` im Starter-Kit (Option 2a):** Basiert direkt auf dem vorhandenen `@lernapps/app-templates/explainer/browser`-Bundle (`loadAndCheck`), das Ajv-Validatoren bereits vorkompiliert enthält — braucht weder `npx` noch `.schema.json`-Dateien im Kit und prüft Schema, Inhaltsregeln und Seeds exakt wie der Build und `/practice/open/`.
- **Zusätzliche Practice-Regeln direkt mitprüfen:** Prüft (wie `/practice/open/` in `player/player.ts` / `player/didactics.ts`) auch Dateinamen, SVG-Sicherheit und didaktische Hinweise, sodass der Assistent alles vor dem ZIP-Export korrigieren kann.
- **Keine rohen `.schema.json`-Dateien mehr im Agent-Bundle:** `explainer.v1.schema.json`, `blocks.v1.schema.json`, `question.v1.schema.json`, `text.v1.schema.json` werden nicht mehr als Agent-Lesedateien unter `_site/agent/` und im Kit ausgeliefert; `docs/llms.txt`, `guide.md`, `player/player.ts` und `docs/rules.md` / `docs/en/rules.md` verweisen nicht mehr auf das JSON-Schema.
- **Plattform- & Architektur-Einordnung (`pdt` / `arc42`):** Verfeinert `bb-agent-bundle` (`if-agent-bundle`, `docs/arc42/05-building-blocks.arc42.md`) unter Wahrung von `con-frontend-only`, `concept-local-sandbox-player` und `concept-privacy-by-construction`.

## Notes
- Alle gefundenen Schema-Referenzen in `practice`:
  - `docs/llms.txt` (Z. 9): `und das exakte Schema https://lernapps.net/practice/agent/explainer.v1.schema.json`
  - `scripts/build-agent-bundle.mjs` (Z. 4, 25, 66, 72, 191–194): kopiert 4 `.schema.json`-Dateien ins Agent-Bundle/Kit und weist in `GUIDE` Phase 3 & 4 an, sie zu lesen/zu prüfen.
  - `player/player.ts` (Z. 59 DE, Z. 95 EN): `copyPromptFooter` verweist auf `explainer.v1.schema.json`.
  - `docs/rules.md` (Z. 5) und `docs/en/rules.md` (Z. 5): verlinken auf `explainer.v1.schema.json` auf GitHub.
  - `docs/arc42/05-building-blocks.arc42.md` (Z. 626, 635, 645): beschreibt `bb-agent-bundle` noch mit `JSON Schema`.
  - `test/guide.test.ts` (Z. 39) und `test/site/local-player.test.ts` (Z. 28–35): prüfen bisher die Präsenz der 4 `.schema.json`-Dateien.
- Hinweis zur lokalen Abhängigkeit: `practice` nutzt in `scripts/build-agent-bundle.mjs` und `scripts/build-player.mjs` bereits eine Sibling-Erkennung (`../app-templates` bzw. `node_modules/@lernapps/tooling`). Für Tests gegen unsere lokalen `tooling`-Änderungen prüfen wir, wie `build-agent-bundle.mjs` `toolingDir` auflöst.

## Explore
### Entrance Criteria
- Nutzer hat Option 2a (lokales Prüfskript im Kit) und das Audit auf keine direkten Schema-Referenzen bestätigt; `lernapps/practice` ist lokal geklont.

### Tasks
- [x] `lernapps/practice` klonen und Plattform-/Architektur-Einordnung (`docs/arc42/`) prüfen
- [x] Alle Verweise auf `explainer.v1.schema.json` und Sub-Schemas im Repo inventarisieren
- [x] `scripts/build-agent-bundle.mjs`, `scripts/build-player.mjs` und `player/player.ts` analysieren

### Completed
- [x] Created development plan file
- [x] `lernapps/practice` klonen und Plattform-/Architektur-Einordnung (`docs/arc42/`) prüfen
- [x] Alle Verweise auf `explainer.v1.schema.json` und Sub-Schemas im Repo inventarisieren
- [x] `scripts/build-agent-bundle.mjs`, `scripts/build-player.mjs` und `player/player.ts` analysieren

## Plan
### Entrance Criteria
- Explore-Befunde sind vollständig und vom Nutzer bestätigt.

### Tasks
- [x] Design des lokalen, abhängigkeitsfreien Prüfskripts `validate.mjs` (gebündelt aus `explainer-browser.mjs` + `actions/lib/zip-core.ts` + `player/didactics.ts`, akzeptiert `src/`-Ordner oder `.zip`) festlegen
- [x] Entfernung aller direkten Schema-Dateien und -Verweise aus `_site/agent/`, `guide.md`, `docs/llms.txt`, `player/player.ts`, `docs/rules.md`, `docs/en/rules.md` und `docs/arc42/05-building-blocks.arc42.md` planen
- [x] Tests und Audit gegen direkte Schema-Referenzen festlegen

### Completed
- [x] Design des lokalen, abhängigkeitsfreien Prüfskripts `validate.mjs` (gebündelt aus `explainer-browser.mjs` + `actions/lib/zip-core.ts` + `player/didactics.ts`, akzeptiert `src/`-Ordner oder `.zip`) festlegen
- [x] Entfernung aller direkten Schema-Dateien und -Verweise aus `_site/agent/`, `guide.md`, `docs/llms.txt`, `player/player.ts`, `docs/rules.md`, `docs/en/rules.md` und `docs/arc42/05-building-blocks.arc42.md` planen
- [x] Tests und Audit gegen direkte Schema-Referenzen festlegen

## Code
### Entrance Criteria
- Konkreter Umsetzungs- und Testplan (inkl. arc42-Update) ist abgestimmt.

### Tasks
- [x] `npm ci` im geklonten `practice`-Repo ausführen
- [x] Eigenständiges CLI-Prüfskript `scripts/agent-validate.ts` schreiben und in `scripts/build-agent-bundle.mjs` per Vite als abhängigkeitsfreies `_site/agent/validate.mjs` (und im `lernapps-practice-kit.zip`) bündeln
- [x] `scripts/build-agent-bundle.mjs`: keine `.schema.json`-Dateien mehr ins Agent-Bundle/Kit legen; `GUIDE` auf Markdown-Referenzen + `node validate.mjs src/` umstellen
- [x] `docs/llms.txt`, `player/player.ts` (DE/EN `copyPromptFooter`), `docs/rules.md` und `docs/en/rules.md`: alle direkten Verweise auf `explainer.v1.schema.json` entfernen
- [x] `docs/arc42/05-building-blocks.arc42.md`: `bb-agent-bundle` / `if-agent-bundle` und Level-1-Kanten aktualisieren (`arc42 validate --strict`: 0 errors, 0 warnings, 0 hints)
- [x] Tests (`test/guide.test.ts`, `test/site/local-player.test.ts`) aktualisieren & erweitern: End-to-End-Ausführung von `node validate.mjs` (gültig + ungültig inkl. `(allowed: ...)`) und Audit
- [x] `npm test` (242/242), `npm run build` und `npm run check` grün ausführen

### Completed
- [x] `_site/agent/validate.mjs` und `lernapps-practice-kit.zip` (334,4 kB) ohne rohe `.schema.json`-Dateien gebaut und E2E-getestet
- [x] `arc42 validate --strict` (0 errors, 0 warnings, 0 hints), `site-check`, `npm run check` und `npm test` grün

## Commit
### Entrance Criteria
- Alle Tests (`npm test`, `npm run build`, `npm run check`), `arc42 validate --strict` und das Schema-Referenz-Audit sind grün.

### Tasks
- [x] `@lernapps/tooling` auf `0.22.0` (inkl. `@lernapps/app-templates@0.38.0`) aktualisieren und gegen das echte npm-Release verifizieren
- [x] Conventional Commit (inkl. `.vibe/`) auf Feature-Branch `feat/practice-kit-local-validation` erstellen

### Completed
- [x] `@lernapps/tooling@0.22.0` und `@lernapps/app-templates@0.38.0` aus npm installiert; `npm test` (242/242), `npm run build` (`arc42`: 0/0/0) und `npm run check` gegen das veröffentlichte Release bestanden
- [x] Alle Prüfungen und Cross-Repo-Audit bestanden (0 `.schema.json`-Dateien, 0 unerwünschte Schema-Referenzen, 6 generierte TypeScript-Blöcke in `starter-kit.md`)

---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
