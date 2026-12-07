// Local browser player for lernapps.net/practice/open/:
// Unpacks an explainer content ZIP in memory (zip-core.ts + svg.ts), validates and bundles it into one self-contained
// HTML document (@lernapps/app-templates/explainer/browser), saves the original ZIP locally in IndexedDB (store.ts),
// runs the app isolated inside a sandboxed iframe (opaque origin, connect-src 'none'), and offers one-click single-HTML
// download for offline or tablet use.
import { checkAndBundle, type Site } from "@lernapps/app-templates/explainer/browser";
import { unpackZipMemory } from "../actions/lib/zip-core.ts";
import { checkDidactics, formatDidacticPrompt, type DidacticHint } from "./didactics.ts";
import { appSlug, deleteSavedApp, getSavedApp, listSavedApps, savePracticeApp, type SavedAppMeta } from "./store.ts";

interface Strings {
  dropTitle: string;
  dropHint: string;
  chooseFile: string;
  checking: string;
  errorHeading: string;
  errorIntro: string;
  copyErrors: string;
  copied: string;
  copyFailed: string;
  copyPromptHeader: string;
  copyPromptFooter: string;
  hintsBadge: (n: number) => string;
  hintsSummary: (n: number) => string;
  hintsIntro: string;
  copyHints: string;
  pagesCount: (n: number) => string;
  savedHeading: string;
  savedEmpty: string;
  savedNotice: string;
  savedLocalOk: string;
  savedLocalOff: string;
  barSavedOk: string;
  barSavedOff: string;
  openBtn: string;
  exportHtmlBtn: string;
  deleteBtn: string;
  deletedStatus: (title: string) => string;
  readError: string;
  iframeTitle: (title: string) => string;
}

const MESSAGES: Record<"de" | "en", Strings> = {
  de: {
    dropTitle: "App-ZIP hierher ziehen oder auswählen",
    dropHint: "Deine App wird direkt in deinem Browser geprüft und geöffnet. Nichts wird hochgeladen.",
    chooseFile: "App-ZIP auswählen",
    checking: "Prüfe Inhalt und baue App …",
    errorHeading: "Im App-ZIP stimmt noch etwas nicht",
    errorIntro: "Kopiere diese Meldungen und schicke sie deinem KI-Assistenten. Er korrigiert die Dateien und erstellt ein neues App-ZIP.",
    copyErrors: "Fehlermeldung für den Assistenten kopieren",
    copied: "Kopiert – füge den Text jetzt in deinen KI-Chat ein.",
    copyFailed: "Kopieren hat nicht geklappt. Markiere den Text im Feld unten selbst.",
    copyPromptHeader: "Die lokale Prüfung auf lernapps.net/practice/open/ hat folgende Fehler in meinem App-ZIP gemeldet. Bitte korrigiere sie in src/ und erzeuge ein neues App-ZIP:",
    copyPromptFooter: "Achte auf die Feldtypen in den Markdown-Referenzen (lernapps-explainer) und lass alle vorhandenen Inhalte vollständig erhalten.",
    hintsBadge: (n) => (n === 1 ? "1 Hinweis" : `${n} Hinweise`),
    hintsSummary: (n) =>
      n === 1 ? "1 Didaktik-Hinweis für deinen Assistenten" : `${n} Didaktik-Hinweise für deinen Assistenten`,
    hintsIntro: "Die App funktioniert schon – dein Assistent kann sie mit diesen Punkten aber noch abwechslungsreicher und lernwirksamer machen.",
    copyHints: "Verbesserungs-Prompt für den Assistenten kopieren",
    pagesCount: (n) => (n === 1 ? "1 Seite" : `${n} Seiten`),
    savedHeading: "Auf diesem Gerät gespeichert",
    savedEmpty: "Noch keine Übungs-Apps gespeichert. Sobald du ein gültiges App-ZIP öffnest, bleibt es hier griffbereit.",
    savedNotice: "Alles bleibt privat in deinem Browser. Manche Browser (z. B. Safari) löschen lokale Daten nach längerer Pause – lade wichtige Apps als einzelne HTML-Datei herunter.",
    savedLocalOk: "Lokal im Browser gespeichert.",
    savedLocalOff: "Dein Browser erlaubt kein lokales Speichern – nutze „Als einzelne HTML-Datei speichern“, um die App zu behalten.",
    barSavedOk: "Lokal gespeichert",
    barSavedOff: "Nicht gespeichert",
    openBtn: "Öffnen",
    exportHtmlBtn: "Als HTML",
    deleteBtn: "Löschen",
    deletedStatus: (title) => `„${title}“ wurde von diesem Gerät gelöscht.`,
    readError: "Die Datei konnte nicht gelesen werden. Bitte wähle eine gültige .zip-Datei.",
    iframeTitle: (title) => `Lern-App: ${title}`,
  },
  en: {
    dropTitle: "Drop your app ZIP here or choose a file",
    dropHint: "Your app is checked and opened directly in your browser. Nothing is uploaded.",
    chooseFile: "Choose app ZIP",
    checking: "Checking content and building app …",
    errorHeading: "Something in the app ZIP needs fixing",
    errorIntro: "Copy these messages and send them to your AI assistant. It will fix the files and create a new app ZIP.",
    copyErrors: "Copy error report for your assistant",
    copied: "Copied – paste this into your AI chat.",
    copyFailed: "Could not copy automatically. Please select the text below.",
    copyPromptHeader: "The local check on lernapps.net/practice/open/ found these problems in my app ZIP. Please fix them in src/ and create a new app ZIP:",
    copyPromptFooter: "Follow the field types in the Markdown references (lernapps-explainer) and keep all existing content intact.",
    hintsBadge: (n) => (n === 1 ? "1 hint" : `${n} hints`),
    hintsSummary: (n) =>
      n === 1 ? "1 didactic hint for your assistant" : `${n} didactic hints for your assistant`,
    hintsIntro: "Your app works already — your assistant can use these points to make the explanations and exercises richer.",
    copyHints: "Copy improvement prompt for your assistant",
    pagesCount: (n) => (n === 1 ? "1 page" : `${n} pages`),
    savedHeading: "Saved on this device",
    savedEmpty: "No practice apps saved yet. As soon as you open a valid app ZIP, it stays ready here.",
    savedNotice: "Everything stays private in your browser. Some browsers (such as Safari) may clear local data after inactivity — download important apps as a single HTML file.",
    savedLocalOk: "Saved locally in your browser.",
    savedLocalOff: "Your browser blocks local storage — use “Save as single HTML file” to keep the app.",
    barSavedOk: "Saved locally",
    barSavedOff: "Not saved",
    openBtn: "Open",
    exportHtmlBtn: "Save HTML",
    deleteBtn: "Delete",
    deletedStatus: (title) => `Deleted “${title}” from this device.`,
    readError: "Could not read the file. Please choose a valid .zip file.",
    iframeTitle: (title) => `Learning app: ${title}`,
  },
};

const FRAME_SCROLL_MSG = "lernapps-player-scroll";

const FRAME_HEAD_STYLE = `<style id="lernapps-player-pad">body{padding-top:44px!important;}</style>`;
const FRAME_SCROLL_SCRIPT = `<script>(function(){var y=window.scrollY||0;function send(n,dy){try{window.parent.postMessage({type:"${FRAME_SCROLL_MSG}",y:n,dy:dy},"*");}catch(e){}}window.addEventListener("scroll",function(){var n=window.scrollY||0;var dy=n-y;y=n;send(n,dy);},{passive:true});window.addEventListener("hashchange",function(){y=0;send(0,-999);});})();</script>`;

/**
 * Adds top spacing for the 44 px player bar and a one-way scroll reporter to iframe `srcdoc` HTML only.
 * The downloadable offline HTML (`active.html`) is never modified.
 */
export function decorateFrameHtml(html: string): string {
  const withPad = html.includes("</head>")
    ? html.replace("</head>", `${FRAME_HEAD_STYLE}</head>`)
    : `${FRAME_HEAD_STYLE}${html}`;
  return withPad.includes("</body>")
    ? withPad.replace("</body>", `${FRAME_SCROLL_SCRIPT}</body>`)
    : `${withPad}${FRAME_SCROLL_SCRIPT}`;
}

function titleOf(site: Site, lang: "de" | "en"): string {
  const { title } = site.app;
  if (typeof title === "string") return title;
  return title[lang] ?? title["de"] ?? title["en"] ?? Object.values(title)[0] ?? "Lern-App";
}

function countPages(site: Site): number {
  return site.chapters.reduce((sum, chapter) => sum + chapter.pages.length, 0);
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function formatDate(iso: string, lang: "de" | "en"): string {
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "de-DE", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function triggerDownload(filename: string, content: BlobPart, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Unpacks, validates and bundles a ZIP archive into a single-HTML document (exported for tests). */
export async function processZip(
  zipBytes: Uint8Array,
  lang: "de" | "en" = "de",
): Promise<
  | { ok: true; title: string; slug: string; pageCount: number; html: string; site: Site; hints: DidacticHint[] }
  | { ok: false; problems: string[] }
> {
  const unpacked = await unpackZipMemory(zipBytes);
  if (unpacked.problems.length > 0) {
    return { ok: false, problems: unpacked.problems.map((p) => p.text) };
  }
  const bundled = checkAndBundle(unpacked.files, { seeds: 50, storage: "practice" });
  if (!bundled.ok) {
    return { ok: false, problems: bundled.problems };
  }
  const title = titleOf(bundled.site, lang);
  const hints = checkDidactics(bundled.site, lang);
  return {
    ok: true,
    title,
    slug: appSlug(title),
    pageCount: countPages(bundled.site),
    html: bundled.html,
    site: bundled.site,
    hints,
  };
}

function startPlayer(): void {
  const root = document.getElementById("practice-player");
  if (!root) return;
  const lang: "de" | "en" = document.documentElement.lang.startsWith("en") ? "en" : "de";
  const t = MESSAGES[lang];
  const submitHref = root.dataset["submitHref"] ?? "../submit/";

  const statusEl = root.querySelector<HTMLElement>("[data-status]");
  const dropzone = root.querySelector<HTMLElement>("[data-dropzone]");
  const fileInput = root.querySelector<HTMLInputElement>("[data-file-input]");
  const errorBox = root.querySelector<HTMLElement>("[data-errors]");
  const errorList = root.querySelector<HTMLElement>("[data-error-list]");
  const errorCopyArea = root.querySelector<HTMLTextAreaElement>("[data-error-copy-text]");
  const copyBtn = root.querySelector<HTMLButtonElement>("[data-copy-errors]");
  const copyStatus = root.querySelector<HTMLElement>("[data-copy-status]");

  const viewer = root.querySelector<HTMLElement>("[data-viewer]");
  const viewerTitle = root.querySelector<HTMLElement>("[data-viewer-title]");
  const viewerMeta = root.querySelector<HTMLElement>("[data-viewer-meta]");
  const playerBar = root.querySelector<HTMLElement>("[data-player-bar]");
  const barSavedEl = root.querySelector<HTMLElement>("[data-bar-saved]");
  const menuToggleBtn = root.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menuPanel = root.querySelector<HTMLElement>("[data-menu]");
  const hintsToggleBtn = root.querySelector<HTMLButtonElement>("[data-hints-toggle]");
  const hintsBox = root.querySelector<HTMLElement>("[data-hints]");
  const hintsCloseBtn = root.querySelector<HTMLButtonElement>("[data-hints-close]");
  const hintsSummaryEl = root.querySelector<HTMLElement>("[data-hints-summary]");
  const hintsList = root.querySelector<HTMLElement>("[data-hints-list]");
  const hintsCopyArea = root.querySelector<HTMLTextAreaElement>("[data-hints-copy-text]");
  const copyHintsBtn = root.querySelector<HTMLButtonElement>("[data-copy-hints]");
  const copyHintsStatus = root.querySelector<HTMLElement>("[data-copy-hints-status]");
  const downloadHtmlBtn = root.querySelector<HTMLButtonElement>("[data-download-html]");
  const downloadZipBtn = root.querySelector<HTMLButtonElement>("[data-download-zip]");
  const openNewBtn = root.querySelector<HTMLButtonElement>("[data-open-new]");
  const closeBtn = root.querySelector<HTMLButtonElement>("[data-close]");
  const frameHost = root.querySelector<HTMLElement>("[data-frame-host]");
  const shareLink = root.querySelector<HTMLAnchorElement>("[data-share-link]");

  const libraryList = root.querySelector<HTMLElement>("[data-library-list]");
  const libraryEmpty = root.querySelector<HTMLElement>("[data-library-empty]");

  if (shareLink) shareLink.href = submitHref;

  let active: { title: string; slug: string; html: string; zipBytes: Uint8Array } | undefined;
  let activeIframe: HTMLIFrameElement | undefined;

  const announce = (text: string) => {
    if (statusEl) statusEl.textContent = text;
  };

  const setMenuOpen = (open: boolean) => {
    if (menuPanel) menuPanel.hidden = !open;
    if (menuToggleBtn) menuToggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      setHintsOpen(false);
      playerBar?.classList.remove("is-hidden");
    }
  };

  const setHintsOpen = (open: boolean) => {
    if (hintsBox) hintsBox.hidden = !open;
    if (hintsToggleBtn) hintsToggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      if (menuPanel) menuPanel.hidden = true;
      if (menuToggleBtn) menuToggleBtn.setAttribute("aria-expanded", "false");
      playerBar?.classList.remove("is-hidden");
    }
  };

  const closeOverlays = () => {
    setMenuOpen(false);
    setHintsOpen(false);
  };

  const showErrors = (problems: readonly string[]) => {
    closeOverlays();
    active = undefined;
    activeIframe = undefined;
    document.body.classList.remove("is-playing");
    if (frameHost) frameHost.replaceChildren();
    if (viewer) viewer.hidden = true;
    if (dropzone) dropzone.hidden = false;
    if (!errorBox || !errorList || !errorCopyArea) return;
    errorList.replaceChildren(
      ...problems.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      }),
    );
    errorCopyArea.value = [
      t.copyPromptHeader,
      "",
      ...problems.map((p) => `- ${p}`),
      "",
      t.copyPromptFooter,
    ].join("\n");
    if (copyStatus) copyStatus.textContent = "";
    errorBox.hidden = false;
    errorBox.focus();
  };

  const renderHints = (hints: readonly DidacticHint[]) => {
    if (!hintsBox || !hintsSummaryEl || !hintsList || !hintsCopyArea) return;
    setHintsOpen(false);
    if (hints.length === 0) {
      if (hintsToggleBtn) {
        hintsToggleBtn.hidden = true;
        hintsToggleBtn.textContent = "";
      }
      hintsList.replaceChildren();
      hintsCopyArea.value = "";
      return;
    }
    if (hintsToggleBtn) {
      hintsToggleBtn.textContent = t.hintsBadge(hints.length);
      hintsToggleBtn.hidden = false;
    }
    hintsSummaryEl.textContent = t.hintsSummary(hints.length);
    hintsList.replaceChildren(
      ...hints.map((hint) => {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = `${hint.where} (${hint.rule}): `;
        li.append(strong, document.createTextNode(`${hint.found} — ${hint.fix}`));
        return li;
      }),
    );
    hintsCopyArea.value = formatDidacticPrompt(hints, lang);
    if (copyHintsStatus) copyHintsStatus.textContent = "";
  };

  const showViewer = (
    item: {
      title: string;
      slug: string;
      pageCount: number;
      html: string;
      zipBytes: Uint8Array;
      hints: readonly DidacticHint[];
    },
    savedOk: boolean,
  ) => {
    active = item;
    closeOverlays();
    if (errorBox) errorBox.hidden = true;
    if (dropzone) dropzone.hidden = true;
    if (viewerTitle) viewerTitle.textContent = item.title;
    if (viewerMeta) {
      viewerMeta.textContent = `${t.pagesCount(item.pageCount)} · ${savedOk ? t.savedLocalOk : t.savedLocalOff}`;
    }
    if (barSavedEl) {
      barSavedEl.textContent = savedOk ? t.barSavedOk : t.barSavedOff;
    }
    renderHints(item.hints);
    if (frameHost) {
      const iframe = document.createElement("iframe");
      iframe.className = "player-frame";
      iframe.title = t.iframeTitle(item.title);
      // allow-forms is required so question <form> submit events reach client JS; no allow-same-origin keeps the iframe opaque.
      iframe.setAttribute("sandbox", "allow-scripts allow-forms");
      iframe.setAttribute("referrerpolicy", "no-referrer");
      iframe.srcdoc = decorateFrameHtml(item.html);
      frameHost.replaceChildren(iframe);
      activeIframe = iframe;
    }
    playerBar?.classList.remove("is-hidden");
    if (viewer) viewer.hidden = false;
    document.body.classList.add("is-playing");
    announce(`${item.title} (${t.pagesCount(item.pageCount)})`);
  };

  const renderLibrary = async () => {
    if (!libraryList || !libraryEmpty) return;
    const apps: SavedAppMeta[] = await listSavedApps();
    libraryEmpty.hidden = apps.length > 0;
    libraryList.replaceChildren(
      ...apps.map((app) => {
        const li = document.createElement("li");
        li.className = "library-item";

        const info = document.createElement("div");
        info.className = "library-info";
        const name = document.createElement("strong");
        name.textContent = app.title;
        const meta = document.createElement("span");
        meta.className = "library-meta";
        meta.textContent = `${t.pagesCount(app.pageCount)} · ${formatSize(app.sizeBytes)} · ${formatDate(app.savedAt, lang)}`;
        info.append(name, meta);

        const actions = document.createElement("div");
        actions.className = "library-actions";

        const open = document.createElement("button");
        open.type = "button";
        open.className = "btn-primary";
        open.textContent = t.openBtn;
        open.addEventListener("click", async () => {
          const full = await getSavedApp(app.id);
          if (!full) return;
          await handleBytes(full.zipBytes, full.fileName, false);
        });

        const exportHtml = document.createElement("button");
        exportHtml.type = "button";
        exportHtml.textContent = t.exportHtmlBtn;
        exportHtml.addEventListener("click", async () => {
          const full = await getSavedApp(app.id);
          if (!full) return;
          announce(t.checking);
          const result = await processZip(full.zipBytes, lang);
          if (!result.ok) {
            showErrors(result.problems);
            return;
          }
          triggerDownload(`${result.slug}.html`, result.html, "text/html;charset=utf-8");
          announce("");
        });

        const del = document.createElement("button");
        del.type = "button";
        del.className = "btn-danger";
        del.textContent = t.deleteBtn;
        del.addEventListener("click", async () => {
          await deleteSavedApp(app.id);
          announce(t.deletedStatus(app.title));
          await renderLibrary();
        });

        actions.append(open, exportHtml, del);
        li.append(info, actions);
        return li;
      }),
    );
  };

  const handleBytes = async (zipBytes: Uint8Array, fileName: string, persist: boolean) => {
    announce(t.checking);
    if (errorBox) errorBox.hidden = true;
    try {
      const result = await processZip(zipBytes, lang);
      if (!result.ok) {
        announce("");
        showErrors(result.problems);
        return;
      }
      let savedOk = true;
      if (persist) {
        savedOk = await savePracticeApp({
          id: result.slug,
          title: result.title,
          fileName,
          pageCount: result.pageCount,
          sizeBytes: zipBytes.byteLength,
          savedAt: new Date().toISOString(),
          zipBytes,
        });
        await renderLibrary();
      }
      showViewer({ ...result, zipBytes }, savedOk);
    } catch {
      announce("");
      showErrors([t.readError]);
    }
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      await handleBytes(bytes, file.name, true);
    } catch {
      showErrors([t.readError]);
    }
  };

  fileInput?.addEventListener("change", () => {
    void handleFile(fileInput.files?.[0]);
    fileInput.value = "";
  });

  dropzone?.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("is-dragover");
  });
  dropzone?.addEventListener("dragleave", () => {
    dropzone.classList.remove("is-dragover");
  });
  dropzone?.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("is-dragover");
    void handleFile(event.dataTransfer?.files?.[0]);
  });

  copyBtn?.addEventListener("click", async () => {
    if (!errorCopyArea) return;
    try {
      await navigator.clipboard.writeText(errorCopyArea.value);
      if (copyStatus) copyStatus.textContent = t.copied;
    } catch {
      errorCopyArea.select();
      if (copyStatus) copyStatus.textContent = t.copyFailed;
    }
  });

  copyHintsBtn?.addEventListener("click", async () => {
    if (!hintsCopyArea) return;
    try {
      await navigator.clipboard.writeText(hintsCopyArea.value);
      if (copyHintsStatus) copyHintsStatus.textContent = t.copied;
    } catch {
      hintsCopyArea.select();
      if (copyHintsStatus) copyHintsStatus.textContent = t.copyFailed;
    }
  });

  menuToggleBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    setMenuOpen(menuPanel ? menuPanel.hidden : false);
  });

  hintsToggleBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    setHintsOpen(hintsBox ? hintsBox.hidden : false);
  });

  hintsCloseBtn?.addEventListener("click", () => {
    setHintsOpen(false);
    hintsToggleBtn?.focus();
  });

  downloadHtmlBtn?.addEventListener("click", () => {
    if (!active) return;
    closeOverlays();
    triggerDownload(`${active.slug}.html`, active.html, "text/html;charset=utf-8");
  });

  downloadZipBtn?.addEventListener("click", () => {
    if (!active) return;
    closeOverlays();
    triggerDownload(`${active.slug}.zip`, new Uint8Array(active.zipBytes), "application/zip");
  });

  openNewBtn?.addEventListener("click", () => {
    closeOverlays();
    fileInput?.click();
  });

  closeBtn?.addEventListener("click", () => {
    closeOverlays();
    active = undefined;
    activeIframe = undefined;
    document.body.classList.remove("is-playing");
    if (frameHost) frameHost.replaceChildren();
    if (viewer) viewer.hidden = true;
    if (dropzone) dropzone.hidden = false;
    announce("");
  });

  document.addEventListener("click", (event) => {
    const target = event.target as Node | null;
    if (menuPanel && !menuPanel.hidden && target && !menuPanel.contains(target) && target !== menuToggleBtn) {
      setMenuOpen(false);
    }
    if (hintsBox && !hintsBox.hidden && target && !hintsBox.contains(target) && target !== hintsToggleBtn) {
      setHintsOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (menuPanel && !menuPanel.hidden) {
      setMenuOpen(false);
      menuToggleBtn?.focus();
    } else if (hintsBox && !hintsBox.hidden) {
      setHintsOpen(false);
      hintsToggleBtn?.focus();
    }
  });

  window.addEventListener("message", (event) => {
    if (!activeIframe || event.source !== activeIframe.contentWindow) return;
    const data = event.data as { type?: unknown; y?: unknown; dy?: unknown } | null;
    if (!data || typeof data !== "object" || data.type !== FRAME_SCROLL_MSG) return;
    if (typeof data.y !== "number" || typeof data.dy !== "number") return;
    const overlayOpen = (menuPanel && !menuPanel.hidden) || (hintsBox && !hintsBox.hidden);
    if (overlayOpen) return;
    if (data.y < 24 || data.dy < -6) {
      playerBar?.classList.remove("is-hidden");
    } else if (data.dy > 6) {
      playerBar?.classList.add("is-hidden");
    }
  });

  void renderLibrary();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startPlayer, { once: true });
  } else {
    startPlayer();
  }
}
