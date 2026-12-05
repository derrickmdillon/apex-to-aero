/**
 * Where Journey Progress is kept. This file owns the browser's storage: no
 * other module touches `localStorage` (see `.oxlintrc.json`).
 */

/** A string key-value store for saved progress. */
export interface ProgressStorage {
  read(key: string): string | null;
  write(key: string, value: string): void;
}

/** The part of the Web Storage API the adapter uses. */
export type WebStorageLike = Pick<Storage, "getItem" | "setItem">;

/** Storage that lasts only as long as the page: the fallback, and for tests. */
export function memoryStorage(): ProgressStorage {
  const items = new Map<string, string>();
  return {
    read: (key) => items.get(key) ?? null,
    write: (key, value) => void items.set(key, value),
  };
}

/**
 * Browser storage that falls back to memory for the rest of the visit when
 * the browser blocks it (private modes, disabled site data, a full quota).
 */
export function webStorage(open: () => WebStorageLike): ProgressStorage {
  const memory = memoryStorage();
  let web: WebStorageLike | null;
  try {
    web = open();
  } catch {
    web = null;
  }

  return {
    read(key) {
      if (web === null) return memory.read(key);
      try {
        return web.getItem(key);
      } catch {
        web = null;
        return memory.read(key);
      }
    },
    write(key, value) {
      memory.write(key, value);
      if (web === null) return;
      try {
        web.setItem(key, value);
      } catch {
        web = null;
      }
    },
  };
}

/** The browser's `localStorage`, falling back to memory where it's blocked. */
export function browserProgressStorage(): ProgressStorage {
  return webStorage(() => localStorage);
}
