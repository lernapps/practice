// Local library of saved practice app ZIPs in the browser's IndexedDB.
// Stores the original validated ZIP bytes (not rendered HTML) so saved apps stay compact and automatically benefit
// from runtime updates. Everything stays on the user's device; fails gracefully if IndexedDB is blocked.

export interface SavedApp {
  id: string;
  title: string;
  fileName: string;
  pageCount: number;
  sizeBytes: number;
  savedAt: string;
  zipBytes: Uint8Array;
}

export type SavedAppMeta = Omit<SavedApp, "zipBytes">;

const DB_NAME = "lernapps-practice-library";
const DB_VERSION = 1;
const STORE_NAME = "apps";

function openDb(): Promise<IDBDatabase | undefined> {
  if (typeof indexedDB === "undefined") return Promise.resolve(undefined);
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(undefined);
    } catch {
      resolve(undefined);
    }
  });
}

function txPromise<T>(tx: IDBTransaction, request: IDBRequest<T>): Promise<T | undefined> {
  return new Promise((resolve) => {
    let result: T | undefined;
    request.onsuccess = () => {
      result = request.result;
    };
    request.onerror = () => resolve(undefined);
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => resolve(undefined);
    tx.onabort = () => resolve(undefined);
  });
}

/** Stable URL-safe slug from an app title or filename, used as the local library key. */
export function appSlug(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "lernapp";
}

/** Lists all saved practice apps (metadata only), newest first. */
export async function listSavedApps(): Promise<SavedAppMeta[]> {
  const db = await openDb();
  if (!db) return [];
  try {
    const tx = db.transaction(STORE_NAME, "readonly");
    const raw = (await txPromise(tx, tx.objectStore(STORE_NAME).getAll())) as SavedApp[] | undefined;
    if (!raw) return [];
    return raw
      .map(({ zipBytes: _bytes, ...meta }) => meta)
      .sort((a, b) => (a.savedAt < b.savedAt ? 1 : a.savedAt > b.savedAt ? -1 : 0));
  } catch {
    return [];
  } finally {
    db.close();
  }
}

/** Saves (or updates by id) a validated practice app ZIP in IndexedDB; returns false if storage is unavailable. */
export async function savePracticeApp(app: SavedApp): Promise<boolean> {
  const db = await openDb();
  if (!db) return false;
  try {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const done = await txPromise(tx, tx.objectStore(STORE_NAME).put(app));
    return done !== undefined;
  } catch {
    return false;
  } finally {
    db.close();
  }
}

/** Loads a saved app including its original ZIP bytes. */
export async function getSavedApp(id: string): Promise<SavedApp | undefined> {
  const db = await openDb();
  if (!db) return undefined;
  try {
    const tx = db.transaction(STORE_NAME, "readonly");
    return (await txPromise(tx, tx.objectStore(STORE_NAME).get(id))) as SavedApp | undefined;
  } catch {
    return undefined;
  } finally {
    db.close();
  }
}

/** Removes a saved app from IndexedDB. */
export async function deleteSavedApp(id: string): Promise<boolean> {
  const db = await openDb();
  if (!db) return false;
  try {
    const tx = db.transaction(STORE_NAME, "readwrite");
    await txPromise(tx, tx.objectStore(STORE_NAME).delete(id));
    return true;
  } catch {
    return false;
  } finally {
    db.close();
  }
}
