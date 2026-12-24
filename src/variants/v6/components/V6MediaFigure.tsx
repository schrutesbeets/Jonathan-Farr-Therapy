import type { V6MediaItem } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

interface V6MediaFigureProps {
  media: V6MediaItem;
  priority?: 'high' | 'low' | 'default';
  aspectClassName?: string;
  className?: string;
  tone?: 'light' | 'dark';
  showCaption?: boolean;
  flush?: boolean;
  editIdPrefix?: string;
  route?: string;
}

/** Static, non-clickable editorial media figure for V6 (no lightbox modal per stakeholder feedback) */
export function V6MediaFigure({
  media,
  priority = 'default',
  aspectClassName = 'aspect-[4/3]',
  className = '',
  tone = 'light',
  showCaption = true,
  flush = false,
  editIdPrefix,
  route = '/v6',
}: V6MediaFigureProps) {
  const imgPriorityProps =
    priority === 'high'
      ? ({ fetchpriority: 'high' } as Record<string, string>)
      : priority === 'low'
        ? ({ fetchpriority: 'low', loading: 'lazy' } as Record<string, string>)
        : ({ loading: 'lazy' } as Record<string, string>);

  const isDark = tone === 'dark';
  const hasFooter = showCaption && Boolean(media.caption || media.credit);
  const captionId = editIdPrefix ? `${editIdPrefix}.caption` : `v6.media.${media.id}.caption`;
  const creditId = editIdPrefix ? `${editIdPrefix}.credit` : `v6.media.${media.id}.credit`;

  return (
    <figure
      className={`${
        flush
          ? 'overflow-hidden'
          : `ds-card overflow-hidden ${
              isDark
                ? 'border-[var(--surface-dark-ink)]/20 bg-[var(--surface-dark-ink)]/5 text-[var(--surface-dark-ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)]'
            }`
      } ${className}`}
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
        className={`w-full ${aspectClassName} object-cover block`}
      />

      {hasFooter && (
        <figcaption
          className={`px-4 py-2.5 border-t text-xs flex flex-wrap items-center justify-between gap-2 ${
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
