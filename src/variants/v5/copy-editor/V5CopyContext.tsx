import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  clearCopyStore,
  fromCopyEditsBundle,
  loadCopyStore,
  saveCopyStore,
  toCopyEditsBundle,
} from './storage';
import {
  type ActiveEditSession,
  type CopyEditorPanelAdapter,
  type CopyEditorPanelEntry,
  type CopyEditsBundle,
  type CopyNodeMeta,
  type CopyNodeState,
  type CopyRevision,
  type CopyStore,
  MAX_HISTORY_ENTRIES,
} from './types';
import { V5InlineToolbar } from './V5InlineToolbar';

interface V5CopyContextValue {
  isEditMode: boolean;
  setEditMode: (next: boolean) => void;
  store: CopyStore;
  activeSession: ActiveEditSession | null;
  draftText: string | null;
  registerNode: (meta: CopyNodeMeta) => void;
  getValue: (id: string, defaultText: string) => string;
  isModified: (id: string, defaultText: string) => boolean;
  getEntry: (id: string) => CopyNodeState | undefined;
  startEditing: (session: ActiveEditSession) => void;
  updateDraft: (id: string, nextText: string) => void;
  commitEdit: (id: string, finalText: string, meta: CopyNodeMeta, instanceId?: string) => void;
  cancelActiveEdit: () => void;
  undo: (id: string) => void;
  redo: (id: string) => void;
  revertToOriginal: (id: string) => void;
  restoreRevision: (id: string, revIndex: number) => void;
  resetAllCopy: () => void;
  getCopyEditsBundle: () => CopyEditsBundle | undefined;
  importCopyEdits: (bundle: CopyEditsBundle) => number;
  jumpToEntry: (id: string, route: string) => void;
  panelAdapter: CopyEditorPanelAdapter;
}

const V5CopyContext = createContext<V5CopyContextValue | null>(null);

function moveCaretToEnd(el: HTMLElement): void {
  try {
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  } catch {
    // Ignore selection errors if detached
  }
}

function appendRevision(
  existing: CopyNodeState | undefined,
  nextText: string,
  meta: CopyNodeMeta,
): CopyNodeState {
  const now = new Date().toISOString();
  const baseHistory: CopyRevision[] =
    existing && existing.history.length > 0
      ? existing.history.slice(0, existing.historyIndex + 1)
      : [{ text: meta.defaultText, savedAt: now }];

  // Avoid duplicate consecutive identical snapshots
  if (baseHistory[baseHistory.length - 1]?.text !== nextText) {
    baseHistory.push({ text: nextText, savedAt: now });
  }

  const trimmed = baseHistory.slice(-MAX_HISTORY_ENTRIES);
  return {
    current: nextText,
    original: meta.defaultText,
    label: meta.label,
    route: meta.route,
    history: trimmed,
    historyIndex: trimmed.length - 1,
  };
}

export function V5CopyProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [isEditMode, setIsEditModeState] = useState(false);
  const [store, setStore] = useState<CopyStore>(() => loadCopyStore());
  const [activeSession, setActiveSession] = useState<ActiveEditSession | null>(null);
  const [draftText, setDraftText] = useState<string | null>(null);
  const [pendingJumpId, setPendingJumpId] = useState<string | null>(null);

  const registryRef = useRef<Map<string, CopyNodeMeta>>(new Map());
  const storeRef = useRef<CopyStore>(store);
  storeRef.current = store;

  const activeSessionRef = useRef<ActiveEditSession | null>(activeSession);
  activeSessionRef.current = activeSession;

  const draftTextRef = useRef<string | null>(draftText);
  draftTextRef.current = draftText;

  // Persist store changes to localStorage
  useEffect(() => {
    saveCopyStore(store);
  }, [store]);

  const registerNode = useCallback((meta: CopyNodeMeta) => {
    registryRef.current.set(meta.id, meta);
  }, []);

  const getMeta = useCallback((id: string, fallbackOriginal?: string): CopyNodeMeta => {
    const registered = registryRef.current.get(id);
    if (registered) return registered;
    const stored = storeRef.current[id];
    return {
      id,
      label: stored?.label ?? id,
      route: stored?.route ?? '/v5',
      defaultText: stored?.original ?? fallbackOriginal ?? stored?.current ?? '',
    };
  }, []);

  const getValue = useCallback(
    (id: string, defaultText: string): string => {
      if (activeSession?.id === id && draftText !== null) {
        return draftText;
      }
      const entry = store[id];
      return entry ? entry.current : defaultText;
    },
    [activeSession?.id, draftText, store],
  );

  const isModified = useCallback(
    (id: string, defaultText: string): boolean => {
      return getValue(id, defaultText) !== defaultText;
    },
    [getValue],
  );

  const getEntry = useCallback(
    (id: string): CopyNodeState | undefined => store[id],
    [store],
  );

  const syncFocusedElementText = useCallback(
    (id: string, nextText: string, updateValueAtFocus = true) => {
      const session = activeSessionRef.current;
      if (session && session.id === id) {
        if (session.element.textContent !== nextText) {
          session.element.textContent = nextText;
          if (document.activeElement === session.element) {
            moveCaretToEnd(session.element);
          }
        }
        setDraftText(nextText);
        if (updateValueAtFocus) {
          setActiveSession((prev) =>
            prev && prev.id === id ? { ...prev, valueAtFocus: nextText } : prev,
          );
        }
      }
    },
    [],
  );

  const commitEdit = useCallback(
    (id: string, finalText: string, meta: CopyNodeMeta, instanceId?: string) => {
      const session = activeSessionRef.current;
      const valueAtFocus =
        session && session.id === id
          ? session.valueAtFocus
          : storeRef.current[id]?.current ?? meta.defaultText;

      if (finalText !== valueAtFocus) {
        setStore((prev) => {
          const existing = prev[id];
          const updated = appendRevision(existing, finalText, meta);
          return { ...prev, [id]: updated };
        });
      }

      if (
        activeSessionRef.current?.id === id &&
        (!instanceId || activeSessionRef.current.instanceId === instanceId)
      ) {
        activeSessionRef.current = null;
        draftTextRef.current = null;
        setActiveSession(null);
        setDraftText(null);
      }
    },
    [],
  );

  const setEditMode = useCallback((next: boolean) => {
    if (!next && activeSessionRef.current) {
      const session = activeSessionRef.current;
      const currentText =
        draftTextRef.current ?? session.element.textContent ?? session.valueAtFocus;
      const meta = getMeta(session.id, session.original);
      if (currentText !== session.valueAtFocus) {
        setStore((prev) => ({
          ...prev,
          [session.id]: appendRevision(prev[session.id], currentText, meta),
        }));
      }
      activeSessionRef.current = null;
      draftTextRef.current = null;
      session.element.blur();
      setActiveSession(null);
      setDraftText(null);
    }
    setIsEditModeState(next);
  }, [getMeta]);

  const startEditing = useCallback((session: ActiveEditSession) => {
    // Commit any previous active session if switching straight to another node instance
    const prev = activeSessionRef.current;
    if (prev && prev.instanceId !== session.instanceId) {
      const prevText =
        draftTextRef.current ?? prev.element.textContent ?? prev.valueAtFocus;
      if (prevText !== prev.valueAtFocus) {
        const prevMeta = getMeta(prev.id, prev.original);
        setStore((s) => ({
          ...s,
          [prev.id]: appendRevision(s[prev.id], prevText, prevMeta),
        }));
      }
    }
    activeSessionRef.current = session;
    draftTextRef.current = session.valueAtFocus;
    setActiveSession(session);
    setDraftText(session.valueAtFocus);
  }, [getMeta]);

  const updateDraft = useCallback((id: string, nextText: string) => {
    if (activeSessionRef.current?.id === id) {
      setDraftText(nextText);
    }
  }, []);

  const cancelActiveEdit = useCallback(() => {
    const session = activeSessionRef.current;
    if (!session) return;
    session.element.textContent = session.valueAtFocus;
    activeSessionRef.current = null;
    draftTextRef.current = null;
    setDraftText(null);
    setActiveSession(null);
    session.element.blur();
  }, []);

  const undo = useCallback(
    (id: string) => {
      const session = activeSessionRef.current;
      const currentDraft = draftTextRef.current;
      // First undo any un-committed live typing in the active element
      if (
        session &&
        session.id === id &&
        currentDraft !== null &&
        currentDraft !== session.valueAtFocus
      ) {
        syncFocusedElementText(id, session.valueAtFocus, true);
        return;
      }

      const entry = storeRef.current[id];
      if (!entry || entry.historyIndex <= 0) return;
      const nextIndex = entry.historyIndex - 1;
      const nextText = entry.history[nextIndex].text;

      setStore((prev) => {
        const cur = prev[id];
        if (!cur || cur.historyIndex <= 0) return prev;
        return {
          ...prev,
          [id]: {
            ...cur,
            current: cur.history[nextIndex].text,
            historyIndex: nextIndex,
          },
        };
      });
      syncFocusedElementText(id, nextText, true);
    },
    [syncFocusedElementText],
  );

  const redo = useCallback(
    (id: string) => {
      const entry = storeRef.current[id];
      if (!entry || entry.historyIndex >= entry.history.length - 1) return;
      const nextIndex = entry.historyIndex + 1;
      const nextText = entry.history[nextIndex].text;

      setStore((prev) => {
        const cur = prev[id];
        if (!cur || cur.historyIndex >= cur.history.length - 1) return prev;
        return {
          ...prev,
          [id]: {
            ...cur,
            current: cur.history[nextIndex].text,
            historyIndex: nextIndex,
          },
        };
      });
      syncFocusedElementText(id, nextText, true);
    },
    [syncFocusedElementText],
  );

  const revertToOriginal = useCallback(
    (id: string) => {
      const meta = getMeta(id);
      const entry = storeRef.current[id];
      const session = activeSessionRef.current;
      const currentText =
        session?.id === id && draftTextRef.current !== null
          ? draftTextRef.current
          : entry?.current ?? meta.defaultText;

      if (currentText === meta.defaultText && (!entry || entry.current === meta.defaultText)) {
        return;
      }

      setStore((prev) => {
        const cur = prev[id];
        return {
          ...prev,
          [id]: appendRevision(cur, meta.defaultText, meta),
        };
      });
      syncFocusedElementText(id, meta.defaultText, true);
    },
    [getMeta, syncFocusedElementText],
  );

  const restoreRevision = useCallback(
    (id: string, revIndex: number) => {
      const entry = storeRef.current[id];
      if (!entry || revIndex < 0 || revIndex >= entry.history.length) return;
      const nextText = entry.history[revIndex].text;

      setStore((prev) => {
        const cur = prev[id];
        if (!cur || revIndex < 0 || revIndex >= cur.history.length) return prev;
        return {
          ...prev,
          [id]: {
            ...cur,
            current: cur.history[revIndex].text,
            historyIndex: revIndex,
          },
        };
      });
      syncFocusedElementText(id, nextText, true);
    },
    [syncFocusedElementText],
  );

  const resetAllCopy = useCallback(() => {
    const session = activeSessionRef.current;
    if (session) {
      session.element.blur();
    }
    clearCopyStore();
    setStore({});
    setActiveSession(null);
    setDraftText(null);
  }, []);

  const getCopyEditsBundle = useCallback(() => {
    return toCopyEditsBundle(storeRef.current);
  }, []);

  const importCopyEdits = useCallback((bundle: CopyEditsBundle): number => {
    const count = Object.keys(bundle).length;
    if (count === 0) return 0;
    setStore((prev) =>
      fromCopyEditsBundle(bundle, prev, (id) => {
        const meta = registryRef.current.get(id);
        return meta
          ? { defaultText: meta.defaultText, label: meta.label, route: meta.route }
          : undefined;
      }),
    );
    return count;
  }, []);

  const focusAndFlashNode = useCallback((id: string) => {
    const escapedId =
      typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
        ? CSS.escape(id)
        : id.replace(/"/g, '\\"');
    const target = document.querySelector<HTMLElement>(
      `[data-copy-id="${escapedId}"]`,
    );
    if (!target) return false;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.remove('v5-copy-jump-flash');
    void target.offsetWidth;
    target.classList.add('v5-copy-jump-flash');
    window.setTimeout(() => {
      target.classList.remove('v5-copy-jump-flash');
    }, 1800);
    return true;
  }, []);

  const jumpToEntry = useCallback(
    (id: string, route: string) => {
      // Ensure edit mode is enabled so the user can see and edit the highlighted node
      setIsEditModeState(true);
      const isGlobal = route === 'global';
      const normalizedCurrent = location.pathname.replace(/\/+$/, '') || '/';
      const normalizedTarget = route.replace(/\/+$/, '') || '/';

      if (!isGlobal && normalizedTarget.startsWith('/v5') && normalizedCurrent !== normalizedTarget) {
        setPendingJumpId(id);
        navigate(normalizedTarget);
        return;
      }

      requestAnimationFrame(() => {
        if (!focusAndFlashNode(id)) {
          setPendingJumpId(id);
        }
      });
    },
    [location.pathname, navigate, focusAndFlashNode],
  );

  // Execute pending jump after route navigation or Edit Mode mount
  useEffect(() => {
    if (!pendingJumpId) return;
    let attempts = 0;
    let timer = 0;

    const tryJump = () => {
      attempts += 1;
      if (focusAndFlashNode(pendingJumpId) || attempts >= 10) {
        setPendingJumpId(null);
        return;
      }
      timer = window.setTimeout(tryJump, 80);
    };

    timer = window.setTimeout(tryJump, 60);
    return () => window.clearTimeout(timer);
  }, [pendingJumpId, location.pathname, isEditMode, focusAndFlashNode]);

  const modifiedEntries = useMemo<CopyEditorPanelEntry[]>(() => {
    const list: CopyEditorPanelEntry[] = [];
    for (const [id, entry] of Object.entries(store)) {
      const registered = registryRef.current.get(id);
      const original = registered?.defaultText ?? entry.original;
      if (entry.current === original) continue;
      list.push({
        id,
        label: registered?.label ?? entry.label,
        route: registered?.route ?? entry.route,
        current: entry.current,
        original,
        historyCount: entry.history.length,
      });
    }
    return list.sort((a, b) => a.label.localeCompare(b.label));
  }, [store]);

  const panelAdapter = useMemo<CopyEditorPanelAdapter>(
    () => ({
      isEditMode,
      onToggleEditMode: setEditMode,
      modifiedEntries,
      onJumpToEntry: jumpToEntry,
      onRevertEntry: revertToOriginal,
      onResetAllCopy: resetAllCopy,
    }),
    [
      isEditMode,
      setEditMode,
      modifiedEntries,
      jumpToEntry,
      revertToOriginal,
      resetAllCopy,
    ],
  );

  const value = useMemo<V5CopyContextValue>(
    () => ({
      isEditMode,
      setEditMode,
      store,
      activeSession,
      draftText,
      registerNode,
      getValue,
      isModified,
      getEntry,
      startEditing,
      updateDraft,
      commitEdit,
      cancelActiveEdit,
      undo,
      redo,
      revertToOriginal,
      restoreRevision,
      resetAllCopy,
      getCopyEditsBundle,
      importCopyEdits,
      jumpToEntry,
      panelAdapter,
    }),
    [
      isEditMode,
      setEditMode,
      store,
      activeSession,
      draftText,
      registerNode,
      getValue,
      isModified,
      getEntry,
      startEditing,
      updateDraft,
      commitEdit,
      cancelActiveEdit,
      undo,
      redo,
      revertToOriginal,
      restoreRevision,
      resetAllCopy,
      getCopyEditsBundle,
      importCopyEdits,
      jumpToEntry,
      panelAdapter,
    ],
  );

  return (
    <V5CopyContext.Provider value={value}>
      {children}
      <V5InlineToolbar />
    </V5CopyContext.Provider>
  );
}

export function useV5Copy(): V5CopyContextValue {
  const ctx = useContext(V5CopyContext);
  if (!ctx) {
    throw new Error('useV5Copy must be used inside <V5CopyProvider>');
  }
  return ctx;
}
