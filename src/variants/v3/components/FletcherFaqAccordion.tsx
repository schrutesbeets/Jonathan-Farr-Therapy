import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { FaqItem, RichSegment } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

function segmentsToPlainText(segments: RichSegment[]): string {
  return segments.map((seg) => seg.text).join('');
}

function RichTextLine({
  segments,
  tone,
}: {
  segments: RichSegment[];
  tone: 'light' | 'dark';
}) {
  const strongClass =
    tone === 'light'
      ? 'font-semibold text-[var(--fletcher-pine)]'
      : 'font-semibold text-[var(--fletcher-on-pine)]';
  const linkClass =
    tone === 'light'
      ? 'underline decoration-1 underline-offset-4 font-medium text-[var(--fletcher-rust)] hover:text-[var(--fletcher-oxblood)] transition-colors'
      : 'underline decoration-1 underline-offset-4 font-medium text-[var(--fletcher-on-pine)] hover:text-[var(--fletcher-rust)] transition-colors';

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

interface FletcherFaqAccordionProps {
  items: FaqItem[];
  tone?: 'light' | 'dark';
  labelledBy?: string;
  ariaLabel?: string;
  scope: string;
  route: string;
}

export function FletcherFaqAccordion({
  items,
  tone = 'light',
  labelledBy,
  ariaLabel,
  scope,
  route,
}: FletcherFaqAccordionProps) {
  const borderClass =
    tone === 'light'
      ? 'divide-[var(--fletcher-border)] border-[var(--fletcher-border)]'
      : 'divide-[var(--fletcher-border-dark)] border-[var(--fletcher-border-dark)]';
  const questionClass =
    tone === 'light'
      ? 'text-[var(--fletcher-pine)] group-hover:text-[var(--fletcher-rust)]'
      : 'text-[var(--fletcher-on-pine)] group-hover:text-[var(--fletcher-rust)]';
  const iconClass =
    tone === 'light' ? 'text-[var(--fletcher-rust)]' : 'text-[var(--fletcher-on-pine)]';
  const answerClass =
    tone === 'light'
      ? 'text-[var(--fletcher-pine)]/90'
      : 'text-[var(--fletcher-on-pine-muted)]';
  const scopeLabel = scope === 'aviation' ? 'Aviation FAQ' : 'Home FAQ';

  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      aria-label={!labelledBy ? ariaLabel : undefined}
      className={`fletcher-accordion divide-y border-t border-b ${borderClass}`}
    >
      {items.map((item, qIdx) => (
        <details key={qIdx} className="group py-5 sm:py-6 reveal-on-scroll">
          <summary>
            <Plus
              className={`fletcher-acc-icon w-5 h-5 ${iconClass}`}
              aria-hidden="true"
            />
            <EditableText
              id={`v3.faq.${scope}.${qIdx}.question`}
              label={`${scopeLabel} #${qIdx + 1} · Question`}
              route={route}
              singleLine
              interactive
              className={`fletcher-acc-question fletcher-display text-xl sm:text-2xl ${questionClass}`}
              defaultText={item.question}
            />
          </summary>

          <div className="pt-4 pl-9">
            <div className={`space-y-3.5 text-base leading-relaxed max-w-3xl ${answerClass}`}>
              {item.paragraphs.map((para, idx) => (
                <EditableText
                  key={idx}
                  as="p"
                  id={`v3.faq.${scope}.${qIdx}.p.${idx}`}
                  label={`${scopeLabel} #${qIdx + 1} · Paragraph ${idx + 1}`}
                  route={route}
                  defaultText={segmentsToPlainText(para)}
                  richFallback={<RichTextLine segments={para} tone={tone} />}
                />
              ))}

              {item.bullets && item.bullets.length > 0 && (
                <ul className="list-disc pl-6 space-y-2">
                  {item.bullets.map((bullet, bIdx) => (
                    <EditableText
                      key={bIdx}
                      as="li"
                      id={`v3.faq.${scope}.${qIdx}.b.${bIdx}`}
                      label={`${scopeLabel} #${qIdx + 1} · Bullet ${bIdx + 1}`}
                      route={route}
                      defaultText={segmentsToPlainText(bullet)}
                      richFallback={<RichTextLine segments={bullet} tone={tone} />}
                    />
                  ))}
                </ul>
              )}

              {item.followUpParagraphs?.map((para, fIdx) => (
                <EditableText
                  key={fIdx}
                  as="p"
                  id={`v3.faq.${scope}.${qIdx}.fp.${fIdx}`}
                  label={`${scopeLabel} #${qIdx + 1} · Follow-Up ${fIdx + 1}`}
                  route={route}
                  defaultText={segmentsToPlainText(para)}
                  richFallback={<RichTextLine segments={para} tone={tone} />}
                />
              ))}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
