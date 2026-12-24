import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { V1MediaItem } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

interface LightboxState {
  gallery: V1MediaItem[];
  index: number;
}

interface LightboxContextValue {
  openMedia: (media: V1MediaItem, gallery?: V1MediaItem[]) => void;
}

const V1MediaLightboxContext = createContext<LightboxContextValue | null>(null);

function useV1Lightbox() {
  const ctx = useContext(V1MediaLightboxContext);
  if (!ctx) {
    throw new Error('useV1Lightbox must be used inside V1MediaLightboxProvider');
  }
  return ctx;
}

export function V1MediaLightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LightboxState | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const openMedia = useCallback((media: V1MediaItem, gallery?: V1MediaItem[]) => {
    const items = gallery && gallery.length > 0 ? gallery : [media];
    const foundIdx = items.findIndex((item) => item.id === media.id);
    setState({
      gallery: items,
      index: foundIdx >= 0 ? foundIdx : 0,
    });
  }, []);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setState(null);
  }, []);

  const stepGallery = useCallback((delta: number) => {
    setState((prev) => {
      if (!prev || prev.gallery.length <= 1) return prev;
      const nextIndex =
        (prev.index + delta + prev.gallery.length) % prev.gallery.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (state && !dialog.open) {
      dialog.showModal();
    } else if (!state && dialog.open) {
      dialog.close();
    }
  }, [state]);

  // Keep React state in sync with native close (Esc key, backdrop click, form method=dialog)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setState(null);
    };
    dialog.addEventListener('close', handleClose);

    // Mandatory fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    const needsClosedByFallback = !('closedBy' in HTMLDialogElement.prototype);
    const handleBackdropClick = (event: MouseEvent) => {
      if (!needsClosedByFallback) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInsideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInsideContent) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, []);

  // Arrow key navigation while lightbox is open (leaving Esc to native <dialog>)
  useEffect(() => {
    if (!state || state.gallery.length <= 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepGallery(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepGallery(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state, stepGallery]);

  const activeMedia = state ? state.gallery[state.index] : null;
  const hasMultiple = Boolean(state && state.gallery.length > 1);

  return (
    <V1MediaLightboxContext.Provider value={{ openMedia }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="v1-dialog"
      >
        {activeMedia && (
          <div className="v1-dialog-panel">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--surface-card)]">
              <div className="flex items-center gap-3 min-w-0">
                <EditableText
                  as="h2"
                  htmlId={titleId}
                  id={`v1.media.${activeMedia.id}.title`}
                  label={`Media Title · ${activeMedia.title}`}
                  route="global"
                  singleLine
                  className="text-sm sm:text-base font-bold text-[var(--ink-primary)] truncate"
                  defaultText={activeMedia.title}
                />
                {hasMultiple && state && (
                  <span className="font-technical text-xs text-[var(--ink-muted)] shrink-0">
                    [{state.index + 1}/{state.gallery.length}]
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepGallery(-1)}
                      aria-label="Previous photo"
                      className="v1-dialog-icon-btn"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepGallery(1)}
                      aria-label="Next photo"
                      className="v1-dialog-icon-btn"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close photo preview"
                  className="v1-dialog-close-btn"
                >
                  <EditableText
                    id="v1.media.lightbox.close"
                    label="Lightbox · Close Button"
                    route="global"
                    singleLine
                    interactive
                    defaultText="Close"
                  />
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-[var(--surface-dark)] flex items-center justify-center p-3 sm:p-6">
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                width={activeMedia.width}
                height={activeMedia.height}
                style={
                  activeMedia.objectPosition
                    ? { objectPosition: activeMedia.objectPosition }
                    : undefined
                }
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            {(activeMedia.caption || activeMedia.credit) && (
              <div className="px-4 sm:px-6 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--surface-bg)] flex flex-wrap items-center justify-between gap-2 text-xs">
                {activeMedia.caption && (
                  <EditableText
                    as="p"
                    id={`v1.media.${activeMedia.id}.caption`}
                    label={`Caption · ${activeMedia.title}`}
                    route="global"
                    className="text-[var(--ink-secondary)] leading-relaxed"
                    defaultText={activeMedia.caption}
                  />
                )}
                {activeMedia.credit && (
                  <EditableText
                    as="p"
                    id={`v1.media.${activeMedia.id}.credit`}
                    label={`Credit · ${activeMedia.title}`}
                    route="global"
                    singleLine
                    className="font-technical text-[var(--ink-muted)] uppercase"
                    defaultText={activeMedia.credit}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </dialog>
    </V1MediaLightboxContext.Provider>
  );
}

interface V1MediaFigureProps {
  media: V1MediaItem;
  gallery?: V1MediaItem[];
  priority?: 'high' | 'low' | 'default';
  aspectClassName?: string;
  className?: string;
  tone?: 'light' | 'dark';
  showCaption?: boolean;
  editIdPrefix?: string;
  route?: string;
}

export function V1MediaFigure({
  media,
  gallery,
  priority = 'default',
  aspectClassName = 'aspect-[4/3]',
  className = '',
  tone = 'light',
  showCaption = true,
  editIdPrefix,
  route = '/v1',
}: V1MediaFigureProps) {
  const { openMedia } = useV1Lightbox();

  const imgPriorityProps =
    priority === 'high'
      ? ({ fetchpriority: 'high' } as Record<string, string>)
      : priority === 'low'
        ? ({ fetchpriority: 'low', loading: 'lazy' } as Record<string, string>)
        : ({ loading: 'lazy' } as Record<string, string>);

  const isDark = tone === 'dark';
  const hasFooter = showCaption && Boolean(media.caption || media.credit);
  const captionId = editIdPrefix ? `${editIdPrefix}.caption` : `v1.media.${media.id}.caption`;
  const creditId = editIdPrefix ? `${editIdPrefix}.credit` : `v1.media.${media.id}.credit`;

  return (
    <figure
      className={`v1-figure ds-card overflow-hidden ${
        isDark
          ? 'border-[var(--surface-dark-ink)]/20 bg-[var(--surface-dark-ink)]/5 text-[var(--surface-dark-ink)]'
          : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)]'
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => openMedia(media, gallery)}
        aria-label={`View ${media.title} larger`}
        className="v1-figure-trigger group relative block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-signal)]"
      >
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          {...imgPriorityProps}
          style={
            media.objectPosition
              ? { objectPosition: media.objectPosition }
              : undefined
          }
          className={`v1-figure-img w-full ${aspectClassName} object-cover`}
        />
      </button>

      {hasFooter && (
        <figcaption
          className={`px-3.5 py-2.5 border-t text-xs flex flex-wrap items-center justify-between gap-2 ${
            isDark
              ? 'border-[var(--surface-dark-ink)]/15 text-[var(--surface-dark-muted)]'
              : 'border-[var(--border-hairline)] text-[var(--ink-secondary)]'
          }`}
        >
          {media.caption && (
            <EditableText
              id={captionId}
              label={`Caption · ${media.title}`}
              route={route}
              defaultText={media.caption}
            />
          )}
          {media.credit && (
            <EditableText
              id={creditId}
              label={`Credit · ${media.title}`}
              route={route}
              singleLine
              className="font-technical text-[11px] opacity-80"
              defaultText={media.credit}
            />
          )}
        </figcaption>
      )}
    </figure>
  );
}
