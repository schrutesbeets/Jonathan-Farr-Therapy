import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  History,
  Pencil,
  Redo2,
  RotateCcw,
  Undo2,
  X,
} from 'lucide-react';
import { useV5Copy } from './V5CopyContext';

function formatRevisionTime(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return '';
  }
}

function truncatePreview(text: string, max = 90): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat || '(empty)';
  return `${flat.slice(0, max - 1)}…`;
}

export function V5InlineToolbar() {
  const {
    isEditMode,
    setEditMode,
    activeSession,
    draftText,
    store,
    undo,
    redo,
    revertToOriginal,
    restoreRevision,
  } = useV5Copy();

  const toolbarRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number; placeBelow: boolean; isMobile: boolean } | null>(null);

  // Close history dropdown whenever active session changes
  useEffect(() => {
    setHistoryOpen(false);
  }, [activeSession?.id]);

  // Show/hide top-layer popovers so toolbar & mode pill stay cleanly above drawers & headers
  useLayoutEffect(() => {
    const pill = pillRef.current as (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void }) | null;
    if (!pill) return;
    if (isEditMode) {
      pill.setAttribute('popover', 'manual');
      try {
        pill.showPopover?.();
      } catch {
        // Ignore if already open
      }
    } else {
      try {
        pill.hidePopover?.();
      } catch {
        // Ignore if closed
      }
    }
  }, [isEditMode]);

  useLayoutEffect(() => {
    const toolbar = toolbarRef.current as (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void }) | null;
    if (!toolbar) return;
    if (activeSession) {
      toolbar.setAttribute('popover', 'manual');
      try {
        toolbar.showPopover?.();
      } catch {
        // Ignore if already open
      }
    } else {
      try {
        toolbar.hidePopover?.();
      } catch {
        // Ignore if closed
      }
    }
  }, [activeSession]);

  const updatePosition = useCallback(() => {
    if (!activeSession) {
      setPosition(null);
      return;
    }
    const rect = activeSession.element.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;
    if (isMobile) {
      setPosition({ top: 0, left: 0, placeBelow: false, isMobile: true });
      return;
    }

    const toolbarWidth = toolbarRef.current?.offsetWidth || 410;
    const toolbarHeight = toolbarRef.current?.offsetHeight || 44;
    const margin = 12;
    const gap = 10;

    let placeBelow = false;
    let top = rect.top - toolbarHeight - gap;
    if (top < 64) {
      placeBelow = true;
      top = Math.min(window.innerHeight - toolbarHeight - margin, rect.bottom + gap);
    }

    const left = Math.max(
      margin,
      Math.min(window.innerWidth - toolbarWidth - margin, rect.left),
    );

    setPosition({ top, left, placeBelow, isMobile: false });
  }, [activeSession]);

  useLayoutEffect(() => {
    updatePosition();
  }, [updatePosition, draftText, historyOpen]);

  useEffect(() => {
    if (!activeSession) return;
    const onScrollOrResize = () => updatePosition();
    window.addEventListener('scroll', onScrollOrResize, { capture: true, passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, { capture: true });
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [activeSession, updatePosition]);

  const modifiedCount = Object.values(store).filter(
    (entry) => entry.current !== entry.original,
  ).length;

  if (!isEditMode || typeof document === 'undefined') {
    return null;
  }

  const entry = activeSession ? store[activeSession.id] : undefined;
  const currentLiveText =
    activeSession && draftText !== null
      ? draftText
      : activeSession
        ? entry?.current ?? activeSession.original
        : '';
  const hasUnsavedTyping = Boolean(
    activeSession && draftText !== null && draftText !== activeSession.valueAtFocus,
  );
  const canUndo = Boolean(hasUnsavedTyping || (entry && entry.historyIndex > 0));
  const canRedo = Boolean(entry && entry.historyIndex < entry.history.length - 1);
  const canRevert = Boolean(activeSession && currentLiveText !== activeSession.original);
  const history = entry?.history ?? [];

  const handlePreventMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return createPortal(
    <>
      {/* Persistent Bottom-Left Edit Mode Indicator Pill */}
      <div
        ref={pillRef}
        {...({ popover: 'manual' } as Record<string, string>)}
        className="v5-copy-mode-pill"
        role="status"
        aria-live="polite"
      >
        <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="v5-copy-mode-label">Edit Mode</span>
        <span className="v5-copy-mode-count">{modifiedCount} edited</span>
        <button
          type="button"
          className="v5-copy-mode-exit"
          onClick={() => setEditMode(false)}
        >
          <X className="w-3 h-3" aria-hidden="true" />
          <span>Exit</span>
        </button>
      </div>

      {/* Contextual Floating Inline Action Bar */}
      {activeSession && (
        <div
          ref={toolbarRef}
          {...({ popover: 'manual' } as Record<string, string>)}
          data-v5-copy-toolbar=""
          className={`v5-copy-toolbar ${position?.isMobile ? 'is-mobile' : ''}`}
          style={
            position && !position.isMobile
              ? { top: `${position.top}px`, left: `${position.left}px` }
              : undefined
          }
          role="toolbar"
          aria-label={`Editing controls for ${activeSession.label}`}
        >
          <div className="v5-copy-toolbar-row">
            <span className="v5-copy-toolbar-title" title={activeSession.label}>
              {activeSession.label}
              {currentLiveText !== activeSession.original && (
                <span className="v5-copy-toolbar-dot" title="Modified from original" />
              )}
            </span>

            <div className="v5-copy-toolbar-actions">
              <button
                type="button"
                className="v5-copy-tb-btn"
                disabled={!canUndo}
                title="Undo (Cmd/Ctrl+Z)"
                aria-label="Undo"
                onMouseDown={handlePreventMouseDown}
                onClick={() => undo(activeSession.id)}
              >
                <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="v5-copy-tb-btn"
                disabled={!canRedo}
                title="Redo (Cmd/Ctrl+Shift+Z)"
                aria-label="Redo"
                onMouseDown={handlePreventMouseDown}
                onClick={() => redo(activeSession.id)}
              >
                <Redo2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="v5-copy-tb-btn"
                disabled={!canRevert}
                title="Revert to original copy"
                onMouseDown={handlePreventMouseDown}
                onClick={() => revertToOriginal(activeSession.id)}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Revert</span>
              </button>

              <button
                type="button"
                className={`v5-copy-tb-btn ${historyOpen ? 'is-active' : ''}`}
                aria-expanded={historyOpen}
                title="Revision history"
                onMouseDown={handlePreventMouseDown}
                onClick={() => setHistoryOpen((prev) => !prev)}
              >
                <History className="w-3.5 h-3.5" aria-hidden="true" />
                {history.length > 1 && (
                  <span className="v5-copy-tb-count">{history.length}</span>
                )}
              </button>

              <button
                type="button"
                className="v5-copy-tb-btn is-done"
                title="Finish editing (blur saves history)"
                onMouseDown={handlePreventMouseDown}
                onClick={() => activeSession.element.blur()}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Done</span>
              </button>
            </div>
          </div>

          {historyOpen && (
            <div
              className={`v5-copy-history-popover ${position?.placeBelow ? 'is-below' : ''}`}
            >
              <div className="v5-copy-history-head">
                <span>Element History</span>
                <span className="v5-copy-history-hint">
                  {history.length > 0 ? `${history.length} snapshot${history.length === 1 ? '' : 's'}` : 'Original only'}
                </span>
              </div>

              <div className="v5-copy-history-list">
                {history.length === 0 ? (
                  <div className="v5-copy-history-item is-current">
                    <div className="v5-copy-history-meta">
                      <span className="v5-copy-history-tag">Original</span>
                    </div>
                    <p className="v5-copy-history-preview">
                      {truncatePreview(activeSession.original)}
                    </p>
                  </div>
                ) : (
                  [...history]
                    .map((rev, idx) => ({ rev, idx }))
                    .reverse()
                    .map(({ rev, idx }) => {
                      const isActive = idx === entry?.historyIndex && !hasUnsavedTyping;
                      const isOriginal = idx === 0 && rev.text === activeSession.original;
                      return (
                        <div
                          key={`${idx}-${rev.savedAt}`}
                          className={`v5-copy-history-item ${isActive ? 'is-current' : ''}`}
                        >
                          <div className="v5-copy-history-meta">
                            <span className="v5-copy-history-tag">
                              {isOriginal ? 'Original' : `v${idx}`}
                              {isActive ? ' · Active' : ''}
                            </span>
                            <span className="v5-copy-history-time">
                              {formatRevisionTime(rev.savedAt)}
                            </span>
                          </div>
                          <p className="v5-copy-history-preview">
                            {truncatePreview(rev.text)}
                          </p>
                          {!isActive && (
                            <button
                              type="button"
                              className="v5-copy-history-restore"
                              onMouseDown={handlePreventMouseDown}
                              onClick={() => {
                                restoreRevision(activeSession.id, idx);
                                setHistoryOpen(false);
                              }}
                            >
                              Restore
                            </button>
                          )}
                        </div>
                      );
                    })
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </>,
    document.body,
  );
}
