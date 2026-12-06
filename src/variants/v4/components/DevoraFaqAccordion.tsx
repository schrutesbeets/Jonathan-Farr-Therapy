import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { FaqItem, RichSegment } from '../data/siteContent';

function RichTextLine({
  segments,
  tone,
}: {
  segments: RichSegment[];
  tone: 'light' | 'dark';
}) {
  const strongClass =
    tone === 'light'
      ? 'font-semibold text-[var(--devora-ink)]'
      : 'font-semibold text-[var(--devora-on-navy)]';
  const linkClass =
    tone === 'light'
      ? 'underline decoration-1 underline-offset-4 font-medium text-[var(--devora-umber)] hover:text-[var(--devora-ink)] transition-colors'
      : 'underline decoration-1 underline-offset-4 font-medium text-[var(--devora-on-navy)] hover:opacity-80 transition-opacity';

  return (
    <>
      {segments.map((seg, i) => {
        let content: ReactNode = seg.text;
        if (seg.bold) {
          content = <strong className={strongClass}>{content}</strong>;
        }
        if (seg.italic) {
          content = <em>{content}</em>;
        }
        if (seg.href) {
          content = seg.external ? (
            <a
              href={seg.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {content}
            </a>
          ) : (
            <Link to={seg.href} className={linkClass}>
              {content}
            </Link>
          );
        }
        return <Fragment key={i}>{content}</Fragment>;
      })}
    </>
  );
}

interface DevoraFaqAccordionProps {
  items: FaqItem[];
  tone?: 'light' | 'dark';
  labelledBy?: string;
  ariaLabel?: string;
}

export function DevoraFaqAccordion({
  items,
  tone = 'light',
  labelledBy,
  ariaLabel,
}: DevoraFaqAccordionProps) {
  const questionClass =
    tone === 'light'
      ? 'text-[var(--devora-ink)] group-hover:text-[var(--devora-umber)]'
      : 'text-[var(--devora-on-navy)] group-hover:opacity-85';
  const iconClass =
    tone === 'light' ? 'text-[var(--devora-umber)]' : 'text-[var(--devora-on-navy)]';
  const answerClass =
    tone === 'light'
      ? 'text-[var(--devora-ink-muted)]'
      : 'text-[var(--devora-on-navy-muted)]';

  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      aria-label={!labelledBy ? ariaLabel : undefined}
      className={`devora-accordion ${tone === 'dark' ? 'is-dark' : ''}`}
    >
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary>
            <span
              className={`devora-display text-lg sm:text-xl font-medium transition-colors ${questionClass}`}
            >
              {item.question}
            </span>
            <Plus
              className={`devora-acc-icon w-5 h-5 ${iconClass}`}
              aria-hidden="true"
            />
          </summary>

          <div className="pt-4">
            <div className={`space-y-3.5 text-base leading-relaxed max-w-2xl ${answerClass}`}>
              {item.paragraphs.map((para, idx) => (
                <p key={idx}>
                  <RichTextLine segments={para} tone={tone} />
                </p>
              ))}

              {item.bullets && item.bullets.length > 0 && (
                <ul className="list-disc pl-6 space-y-2">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <RichTextLine segments={bullet} tone={tone} />
                    </li>
                  ))}
                </ul>
              )}

              {item.followUpParagraphs?.map((para, fIdx) => (
                <p key={fIdx}>
                  <RichTextLine segments={para} tone={tone} />
                </p>
              ))}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
