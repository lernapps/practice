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
    downloadHtml: "Als einzelne HTML-Datei speichern",
    downloadZip: "ZIP speichern",
    fullscreen: "Vollbild",
    closeApp: "Andere App öffnen",
    sharePrompt: "Hat diese App gut geholfen?",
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
    downloadHtml: "Save as single HTML file",
    downloadZip: "Save ZIP",
    fullscreen: "Fullscreen",
    closeApp: "Open another app",
    sharePrompt: "Did this app help?",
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
        <details class="player-hints" data-hints hidden>
          <summary data-hints-summary></summary>
          <p>${p.hintsIntro}</p>
          <ul data-hints-list></ul>
          <textarea class="player-error-copy" data-hints-copy-text rows="6" readonly aria-label="${p.copyHints}"></textarea>
          <div class="player-copy-row">
            <button type="button" class="btn-primary" data-copy-hints>${p.copyHints}</button>
            <span data-copy-hints-status role="status" aria-live="polite"></span>
          </div>
        </details>
        <div class="player-toolbar">
          <div class="player-toolbar-info">
            <h2 id="player-viewer-title" data-viewer-title></h2>
            <p class="player-toolbar-meta" data-viewer-meta></p>
          </div>
          <div class="player-toolbar-actions">
            <button type="button" class="btn-primary" data-download-html>${p.downloadHtml}</button>
            <button type="button" data-download-zip>${p.downloadZip}</button>
            <button type="button" data-fullscreen>${p.fullscreen}</button>
            <button type="button" data-close>${p.closeApp}</button>
          </div>
        </div>
        <div class="player-frame-host" data-frame-host></div>
        <p class="player-share">${p.sharePrompt} <a data-share-link href="${p.submitHref}">${p.shareLink}</a></p>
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
