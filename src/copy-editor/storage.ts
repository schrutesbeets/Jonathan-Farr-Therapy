import type { VariantId } from '../design-system/schema';
import {
  type CopyEditsBundle,
  type CopyRevision,
  type CopyStore,
  MAX_HISTORY_ENTRIES,
} from './types';

export function getCopyStorageKey(variantId: VariantId): string {
  return `jft-${variantId}-copy-edits`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeHistory(raw: unknown): CopyRevision[] {
  if (!Array.isArray(raw)) return [];
  const out: CopyRevision[] = [];
  for (const item of raw.slice(-MAX_HISTORY_ENTRIES)) {
    if (
      isRecord(item) &&
      typeof item.text === 'string' &&
      typeof item.savedAt === 'string'
    ) {
      out.push({
        text: item.text,
        savedAt: item.savedAt,
      });
    }
  }
  return out;
}

export function loadCopyStore(variantId: VariantId): CopyStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getCopyStorageKey(variantId));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};

    const store: CopyStore = {};
    for (const [id, entry] of Object.entries(parsed)) {
      if (!isRecord(entry) || typeof entry.current !== 'string') continue;
      const original =
        typeof entry.original === 'string' ? entry.original : entry.current;
      const history = sanitizeHistory(entry.history);
      const effectiveHistory =
        history.length > 0
          ? history
          : [{ text: original, savedAt: new Date().toISOString() }];
      const rawIdx =
        typeof entry.historyIndex === 'number' &&
        Number.isInteger(entry.historyIndex)
          ? entry.historyIndex
          : effectiveHistory.length - 1;
      const historyIndex = Math.max(
        0,
        Math.min(effectiveHistory.length - 1, rawIdx),
      );

      store[id] = {
        current: entry.current,
        original,
        label: typeof entry.label === 'string' ? entry.label : id,
        route: typeof entry.route === 'string' ? entry.route : `/${variantId}`,
        history: effectiveHistory,
        historyIndex,
      };
    }
    return store;
  } catch {
    return {};
  }
}

export function saveCopyStore(variantId: VariantId, store: CopyStore): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getCopyStorageKey(variantId);
    const keys = Object.keys(store);
    if (keys.length === 0) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(store));
    }
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function clearCopyStore(variantId: VariantId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(getCopyStorageKey(variantId));
  } catch {
    // Ignore storage errors
  }
}

export function toCopyEditsBundle(store: CopyStore): CopyEditsBundle | undefined {
  const bundle: CopyEditsBundle = {};
  for (const [id, entry] of Object.entries(store)) {
    const isModified = entry.current !== entry.original;
    const hasHistory = entry.history.length > 1;
    if (!isModified && !hasHistory) continue;

    bundle[id] = {
      text: entry.current,
      label: entry.label,
      route: entry.route,
      history: entry.history.slice(-MAX_HISTORY_ENTRIES),
    };
  }
  return Object.keys(bundle).length > 0 ? bundle : undefined;
}

export function fromCopyEditsBundle(
  bundle: CopyEditsBundle,
  existingStore: CopyStore,
  variantId: VariantId,
  getKnownDefault?: (id: string) => { defaultText: string; label: string; route: string } | undefined,
): CopyStore {
  const next: CopyStore = { ...existingStore };
  const now = new Date().toISOString();

  for (const [id, imported] of Object.entries(bundle)) {
    const known = getKnownDefault?.(id);
    const existing = existingStore[id];
    const history = sanitizeHistory(imported.history);

    const original =
      known?.defaultText ??
      existing?.original ??
      history[0]?.text ??
      imported.text;

    const effectiveHistory: CopyRevision[] =
      history.length > 0
        ? history
        : original !== imported.text
          ? [
              { text: original, savedAt: now },
              { text: imported.text, savedAt: now },
            ]
          : [{ text: imported.text, savedAt: now }];

    // Align historyIndex with imported current text if present
    let matchIdx = -1;
    for (let i = effectiveHistory.length - 1; i >= 0; i--) {
      if (effectiveHistory[i].text === imported.text) {
        matchIdx = i;
        break;
      }
    }
    if (matchIdx === -1) {
      effectiveHistory.push({ text: imported.text, savedAt: now });
      matchIdx = effectiveHistory.length - 1;
    }

    const trimmedHistory = effectiveHistory.slice(-MAX_HISTORY_ENTRIES);
    const offset = effectiveHistory.length - trimmedHistory.length;
    const historyIndex = Math.max(0, Math.min(trimmedHistory.length - 1, matchIdx - offset));

    next[id] = {
      current: imported.text,
      original,
      label: imported.label ?? known?.label ?? existing?.label ?? id,
      route: imported.route ?? known?.route ?? existing?.route ?? `/${variantId}`,
      history: trimmedHistory,
      historyIndex,
    };
  }

  return next;
}
