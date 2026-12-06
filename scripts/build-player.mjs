// Builds the static local browser player at `_site/open/` (German) and `_site/en/open/` (English):
// bundles `player/player.ts` with Vite into `_site/open/player.js` (resolving @lernapps/app-templates/explainer/browser
// from the installed package, EXPLAINER_BROWSER_PATH, or a sibling ../app-templates checkout) and writes both HTML pages.
//
//   node scripts/build-player.mjs _site
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(process.argv[2] ?? join(ROOT, "_site"));
const prefix = process.env.SITE_PATH_PREFIX ?? "/practice/";
const require = createRequire(import.meta.url);

function resolveExplainerBrowser() {
  const override = process.env.EXPLAINER_BROWSER_PATH;
  if (override && existsSync(override)) return resolve(override);
  try {
    return require.resolve("@lernapps/app-templates/explainer/browser");
  } catch {
    const sibling = resolve(ROOT, "../app-templates/dist/explainer-browser.mjs");
    if (existsSync(sibling)) return sibling;
    throw new Error(
      "Could not resolve @lernapps/app-templates/explainer/browser. Install an @lernapps/app-templates version that exports it, or set EXPLAINER_BROWSER_PATH.",
    );
  }
}

const explainerBrowserPath = resolveExplainerBrowser();
const openOut = join(outDir, "open");
mkdirSync(openOut, { recursive: true });

await build({
  root: ROOT,
  configFile: false,
  logLevel: "warn",
  resolve: {
    alias: [
      { find: "@lernapps/app-templates/explainer/browser", replacement: explainerBrowserPath },
    ],
  },
  build: {
    outDir: openOut,
    emptyOutDir: false,
    minify: true,
    lib: {
      entry: join(ROOT, "player/player.ts"),
      formats: ["es"],
      fileName: () => "player.js",
    },
    rolldownOptions: {
      output: {
        codeSplitting: false,
      },
    },
  },
});

const PAGES = {
  de: {
    dir: join(outDir, "open"),
    root: "",
    title: "Übungs-App direkt öffnen",
    suffix: "Lern-App nach Maß – lernapps.net",
    description: "Öffne das ZIP deines KI-Assistenten direkt im Browser, speichere die App lokal oder lade sie als einzelne Offline-HTML-Datei herunter.",
    back: "Zur Startseite",
    home: "Lern-App nach Maß",
    lead: "Ziehe die ZIP-Datei deines KI-Assistenten hier hinein. Deine App startet sofort – ohne GitHub-Konto und ohne etwas hochzuladen.",
    dropTitle: "ZIP-Datei hierher ziehen oder auswählen",
    dropHint: "Deine App wird direkt in deinem Browser geprüft und geöffnet. Nichts verlässt dein Gerät.",
    chooseFile: "ZIP-Datei auswählen",
    errorHeading: "In der ZIP-Datei stimmt noch etwas nicht",
    errorIntro: "Kopiere diese Meldungen und schicke sie deinem KI-Assistenten. Er korrigiert die Dateien und erstellt ein neues ZIP.",
    copyErrors: "Fehlermeldung für den Assistenten kopieren",
    hintsIntro: "Die App funktioniert schon – dein Assistent kann sie mit diesen Punkten aber noch abwechslungsreicher und lernwirksamer machen.",
    copyHints: "Verbesserungs-Prompt für den Assistenten kopieren",
    closeHints: "Hinweise schließen",
    backToApps: "Apps",
    backToAppsAria: "Zurück zur App-Auswahl",
    menuBtn: "Speichern",
    menuAria: "Export und Optionen",
    downloadHtml: "Als einzelne HTML-Datei speichern",
    downloadHtmlHint: "Läuft offline auf Handy und Tablet",
    downloadZip: "Original-ZIP speichern",
    downloadZipHint: "Zum Weiterbearbeiten im KI-Chat",
    openNewZip: "Neue ZIP-Datei laden …",
    shareLink: "Für andere auf lernapps.net vorschlagen →",
    savedHeading: "Auf diesem Gerät gespeichert",
    savedEmpty: "Noch keine Übungs-Apps gespeichert. Sobald du ein gültiges ZIP öffnest, bleibt es hier griffbereit.",
    savedNotice: "Alles bleibt privat in deinem Browser. Manche Browser (z. B. Safari) löschen lokale Daten nach längerer Pause – lade wichtige Apps als einzelne HTML-Datei herunter.",
    noscript: "Zum Öffnen einer ZIP-Datei im Browser braucht diese Seite JavaScript.",
    submitHref: `${prefix}submit/`,
    scriptSrc: `${prefix}open/player.js`,
  },
  en: {
    dir: join(outDir, "en", "open"),
    root: "en/",
    title: "Open practice app locally",
    suffix: "App made to measure – lernapps.net",
    description: "Open the ZIP from your AI assistant directly in the browser, save the app locally or download it as a single offline HTML file.",
    back: "To the start page",
    home: "App made to measure",
    lead: "Drop the ZIP file from your AI assistant here. Your app starts right away — without a GitHub account and without uploading anything.",
    dropTitle: "Drop your ZIP file here or choose a file",
    dropHint: "Your app is checked and opened directly in your browser. Nothing leaves your device.",
    chooseFile: "Choose ZIP file",
    errorHeading: "Something in the ZIP file needs fixing",
    errorIntro: "Copy these messages and send them to your AI assistant. It will fix the files and create a new ZIP.",
    copyErrors: "Copy error report for your assistant",
    hintsIntro: "Your app works already — your assistant can use these points to make the explanations and exercises richer.",
    copyHints: "Copy improvement prompt for your assistant",
    closeHints: "Close hints",
    backToApps: "Apps",
    backToAppsAria: "Back to app picker",
    menuBtn: "Save",
    menuAria: "Export and options",
    downloadHtml: "Save as single HTML file",
    downloadHtmlHint: "Works offline on phone and tablet",
    downloadZip: "Save original ZIP",
    downloadZipHint: "For editing in your AI chat",
    openNewZip: "Open another ZIP file …",
    shareLink: "Suggest it for others on lernapps.net →",
    savedHeading: "Saved on this device",
    savedEmpty: "No practice apps saved yet. As soon as you open a valid ZIP, it stays ready here.",
    savedNotice: "Everything stays private in your browser. Some browsers (such as Safari) may clear local data after inactivity — download important apps as a single HTML file.",
    noscript: "Opening a ZIP file in the browser requires JavaScript.",
    submitHref: `${prefix}en/submit/`,
    scriptSrc: `${prefix}open/player.js`,
  },
};

for (const [lang, p] of Object.entries(PAGES)) {
  mkdirSync(p.dir, { recursive: true });
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="description" content="${p.description}">
  <title>${p.title} – ${p.suffix}</title>
  <link rel="stylesheet" href="${prefix}lernapps-page.css">
  <link rel="stylesheet" href="${prefix}style.css">
  <link rel="stylesheet" href="${prefix}open.css">
</head>
<body>
  <main id="main-content" tabindex="-1">
    <p class="zurueck"><a href="${prefix}${p.root}">${p.back}: ${p.home}</a></p>
    <h1>${p.title}</h1>
    <p>${p.lead}</p>
    <noscript><p class="hinweis">${p.noscript}</p></noscript>

    <div id="practice-player" data-submit-href="${p.submitHref}">
      <p class="player-status" data-status role="status" aria-live="polite"></p>

      <section class="player-dropzone" data-dropzone aria-label="${p.dropTitle}">
        <p><strong>${p.dropTitle}</strong></p>
        <p class="player-drop-hint">${p.dropHint}</p>
        <label class="player-file-label">
          ${p.chooseFile}
          <input class="player-file-input" data-file-input type="file" accept=".zip,application/zip">
        </label>
      </section>

      <section class="player-errors" data-errors hidden tabindex="-1" aria-labelledby="player-error-heading">
        <h2 id="player-error-heading">${p.errorHeading}</h2>
        <p>${p.errorIntro}</p>
        <ul data-error-list></ul>
        <textarea class="player-error-copy" data-error-copy-text rows="6" readonly aria-label="${p.copyErrors}"></textarea>
        <div class="player-copy-row">
          <button type="button" class="btn-primary" data-copy-errors>${p.copyErrors}</button>
          <span data-copy-status role="status" aria-live="polite"></span>
        </div>
      </section>

      <section class="player-viewer" data-viewer hidden aria-labelledby="player-viewer-title">
        <h2 id="player-viewer-title" class="sr-only" data-viewer-title></h2>
        <header class="player-bar" data-player-bar>
          <button type="button" class="player-bar-btn player-bar-back" data-close aria-label="${p.backToAppsAria}">
            <span aria-hidden="true">←</span> ${p.backToApps}
          </button>
          <span class="player-bar-saved" data-bar-saved></span>
          <div class="player-bar-actions">
            <button type="button" class="player-bar-btn player-bar-hints" data-hints-toggle hidden aria-expanded="false" aria-controls="player-hints-panel"></button>
            <button type="button" class="player-bar-btn player-bar-menu-btn" data-menu-toggle aria-expanded="false" aria-controls="player-menu" aria-haspopup="true">
              ${p.menuBtn} <span aria-hidden="true">▾</span>
            </button>
          </div>
        </header>

        <div id="player-menu" class="player-menu" data-menu hidden role="region" aria-label="${p.menuAria}">
          <button type="button" class="player-menu-item player-menu-primary" data-download-html>
            <strong>${p.downloadHtml}</strong>
            <span>${p.downloadHtmlHint}</span>
          </button>
          <button type="button" class="player-menu-item" data-download-zip>
            <strong>${p.downloadZip}</strong>
            <span>${p.downloadZipHint}</span>
          </button>
          <button type="button" class="player-menu-item" data-open-new>
            <strong>${p.openNewZip}</strong>
          </button>
          <hr class="player-menu-sep">
          <a class="player-menu-link" data-share-link href="${p.submitHref}">${p.shareLink}</a>
          <p class="player-menu-meta" data-viewer-meta></p>
        </div>

        <section id="player-hints-panel" class="player-hints-panel" data-hints hidden aria-labelledby="player-hints-heading">
          <div class="player-hints-head">
            <h3 id="player-hints-heading" data-hints-summary></h3>
            <button type="button" class="player-hints-close" data-hints-close aria-label="${p.closeHints}">✕</button>
          </div>
          <p>${p.hintsIntro}</p>
          <ul data-hints-list></ul>
          <textarea class="player-error-copy" data-hints-copy-text rows="5" readonly aria-label="${p.copyHints}"></textarea>
          <div class="player-copy-row">
            <button type="button" class="btn-primary" data-copy-hints>${p.copyHints}</button>
            <span data-copy-hints-status role="status" aria-live="polite"></span>
          </div>
        </section>

        <div class="player-frame-host" data-frame-host></div>
      </section>

      <section class="library-section" aria-labelledby="library-heading">
        <h2 id="library-heading">${p.savedHeading}</h2>
        <p data-library-empty>${p.savedEmpty}</p>
        <ul class="library-list" data-library-list></ul>
        <p class="library-notice">${p.savedNotice}</p>
      </section>
    </div>
  </main>
  <script type="module" src="${p.scriptSrc}"></script>
</body>
</html>
`;
  writeFileSync(join(p.dir, "index.html"), html);
}

console.log(`player: built _site/open/ and _site/en/open/ using ${explainerBrowserPath}`);
