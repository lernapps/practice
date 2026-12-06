# Development Plan: practice (feat/minimal-open-player branch)

*Generated on 2026-12-06 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Den lokalen Browser-Player unter `/practice/open/` (DE & EN) nach dem Laden einer ZIP-Datei auf ein minimales Vollflächen-UI umstellen: Landeseite, doppelter App-Titel und mehrreihige Button-Leiste verschwinden; stattdessen gibt es eine einzige 44-px-Kopfzeile (`← Apps`, optional kompakte Hinweise-Pill, `Speichern ▾`-Menü für HTML-/ZIP-Export, neue ZIP und Vorschlagen), die beim Runterscrollen ausblendet und beim Hochscrollen wieder erscheint.

## Key Decisions
- **Vollfläche als Standard (`body.is-playing`):** Sobald eine App geöffnet ist, werden Seitenkopf (`la-header`), Fußzeile (`la-footer`), Einleitung, Dropzone, Statuszeile und Bibliothek ausgeblendet. Der bisherige „Vollbild“-Button entfällt.
- **Minimale 44-px-Kopfzeile mit `Speichern ▾`-Menü:** Links `← Apps` (`data-close`), rechts `Speichern ▾` (Popover mit *Als einzelne HTML-Datei speichern*, *ZIP speichern*, *Neue ZIP-Datei laden …*, *Für andere auf lernapps.net vorschlagen →* und Meta-Zeile) sowie optional eine kompakte Hinweise-Pill (`data-hints-toggle`) nur bei `hints.length > 0`, die ein klappbares Hinweise-Panel unter der Kopfzeile öffnet.
- **Smart-Header beim Scrollen unter Wahrung der opaken Sandbox (`concept-local-sandbox-player`):** Der Iframe behält unverändert `sandbox="allow-scripts allow-forms"` (ohne `allow-same-origin`). Nur für `iframe.srcdoc` (niemals für den Offline-HTML-Export `active.html`) werden `padding-top: 44px` und ein minimales Scroll-Skript injiziert, das einseitig `{ type: "lernapps-player-scroll", y, dy }` per `postMessage` meldet; `player.ts` prüft `event.source === activeFrame.contentWindow` und blendet die Kopfzeile ab `y >= 24 && dy > 4` aus bzw. bei `dy < -4 || y < 24` wieder ein (unter Berücksichtigung von `prefers-reduced-motion`).
- **Plattform- & Architektur-Einordnung:** Betrifft ausschließlich die Oberfläche von `bb-local-player` (`player/player.ts`, `scripts/build-player.mjs`, `site/open.css`); `concept-local-sandbox-player`, `con-frontend-only` und `qg-privacy` bleiben unverändert gewahrt.

## Notes
- Mobile-Screenshot des Nutzers (`IMG_2352.png`) zeigte ~68 % Chrom-Fläche über der App auf Mobilgeräten.
- Interaktives Mockup (`open_player_mockup.html`) vom Nutzer abgenommen („Passt so bauen. Bei grüner CI direkt mergen“).
- `single-html.ts` nutzt `script-src 'unsafe-inline'` und `connect-src 'none'`; das injizierte Scroll-Snippet läuft somit sauber in der opaken Sandbox ohne Netzwerkzugriff.

## Explore
### Entrance Criteria
- Nutzer-Feedback und Screenshot (`IMG_2352.png`) liegen vor; Player-Dateien (`player/player.ts`, `scripts/build-player.mjs`, `site/open.css`) sind identifiziert.

### Tasks
- [x] Aktuelles `/practice/open/`-Markup, Styles (`site/open.css`), `lernapps-frame`-Wrapper und `single-html.ts`-CSP prüfen
- [x] Architektur-Konzepte (`concept-local-sandbox-player`) und bestehende Tests (`test/site/local-player.test.ts`) prüfen
- [x] Interaktives Mockup mit Nutzer abstimmen

### Completed
- [x] Created development plan file
- [x] Aktuelles `/practice/open/`-Markup, Styles, CSP und arc42-Grenzen analysiert
- [x] Interaktives Mockup erstellt und vom Nutzer bestätigt

## Plan
### Entrance Criteria
- Mockup und Scroll-Mechanismus (Smart-Header via einseitigem `postMessage` in `iframe.srcdoc`) sind abgestimmt.

### Tasks
- [x] HTML-Struktur in `scripts/build-player.mjs` (DE & EN) für 44-px-Kopfzeile, `Speichern ▾`-Popover und optionales Hinweise-Panel entwerfen
- [x] CSS in `site/open.css` (`body.is-playing`, Smart-Header mit Transition + `prefers-reduced-motion`, Popover, Hinweise-Drawer, Dark Mode, 360-px-Tauglichkeit) planen
- [x] `player/player.ts` (Sandbox-`srcdoc`-Decorator ohne Änderung am Offline-Download, `postMessage`-Listener mit `event.source`-Check, Menü-/Hinweise-Toggles, Escape/Outside-Click, `Neue ZIP-Datei laden …`) und Tests planen

### Completed
- [x] Umsetzung für `scripts/build-player.mjs`, `site/open.css`, `player/player.ts` und Tests festgelegt

## Code
### Entrance Criteria
- Plan ist vollständig; Feature-Branch `feat/minimal-open-player` ist aktiv.

### Tasks
- [x] `scripts/build-player.mjs` auf minimale 44-px-Kopfzeile, `Speichern ▾`-Menü und kompaktes Hinweise-Panel (DE & EN) umbauen
- [x] `site/open.css` auf Vollflächen-Spielmodus (`body.is-playing`), ausblendbare Kopfzeile, Popover, Hinweise-Drawer und 360-px-/Dark-Mode-Darstellung umstellen
- [x] `player/player.ts` aktualisieren (Export `decorateFrameHtml`, `postMessage`-Scroll-Handler mit `event.source`-Prüfung, Menü-/Hinweise-Logik, `data-open-new`, sauberes Wiederherstellen beim Schließen)
- [x] Tests (`test/site/local-player.test.ts`) erweitern (HTML-Struktur, `decorateFrameHtml` lässt Offline-Export unberührt, Live-Playwright-Check bei 375 px & 1280 px inkl. Scroll-to-Hide)
- [x] `npm test`, `npm run build` (`arc42 validate --strict`) und `npm run check` grün ausführen

### Completed
- [x] `scripts/build-player.mjs`, `site/open.css`, `player/player.ts` und `test/site/local-player.test.ts` umgesetzt
- [x] `npm test` (242/242), `npm run build` (`arc42`: 0/0/0), `npm run check` (`site-check` + Integrationstests) und Live-Playwright-Prüfung bei 375 × 667 px (inkl. Scroll-to-Hide, Scroll-Up-Show, Menü-Popover, `← Apps` und `[hidden]`-Fix an `.player-bar-btn`) bestanden

## Commit
### Entrance Criteria
- Alle Tests, Build, `arc42 validate --strict`, `site-check` und Browser-Sichtprüfung (Mobil + Desktop) sind grün.

### Tasks
- [x] Conventional Commit (inkl. `.vibe/`) erstellen, Branch pushen, PR erstellen, CI abwarten und per Squash mergen

### Completed
- [x] Bereit für Commit, PR, CI und Squash-Merge

---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
