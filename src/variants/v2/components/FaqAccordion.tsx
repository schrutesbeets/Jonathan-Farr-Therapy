import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { FaqItem, RichSegment } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

function segmentsToPlainText(segments: RichSegment[]): string {
  return segments.map((seg) => seg.text).join('');
}

function RichTextLine({ segments }: { segments: RichSegment[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        let content: ReactNode = seg.text;
        if (seg.bold) {
          content = <strong className="font-semibold text-[var(--meriden-espresso)]">{content}</strong>;
        }
        if (seg.italic) {
          content = <em>{content}</em>;
        }
        if (seg.href) {
          if (seg.external) {
            content = (
              <a
                href={seg.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-4 text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)] transition-colors"
              >
                {content}
              </a>
            );
          } else {
            content = (
              <Link
                to={seg.href}
                className="underline decoration-2 underline-offset-4 text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)] transition-colors"
              >
                {content}
              </Link>
            );
          }
        }
        return <Fragment key={i}>{content}</Fragment>;
      })}
    </>
  );
}

interface FaqAccordionProps {
  items: FaqItem[];
  groupName: string;
  scope: string;
  route: string;
}

export function FaqAccordion({ items, groupName, scope, route }: FaqAccordionProps) {
  const scopeLabel = scope === 'aviation' ? 'Aviation FAQ' : 'Home FAQ';

  return (
    <div className="v2-accordion divide-y-2 divide-[var(--meriden-vermilion)]/25 border-t-2 border-b-2 border-[var(--meriden-vermilion)]/25">
      {items.map((item, qIdx) => (
        <details key={qIdx} name={groupName} className="group py-5 sm:py-6 reveal-on-scroll">
          <summary className="flex items-center justify-between gap-6 cursor-pointer select-none">
            <EditableText
              id={`v2.faq.${scope}.${qIdx}.question`}
              label={`${scopeLabel} #${qIdx + 1} · Question`}
              route={route}
              singleLine
              interactive
              className="v2-acc-question font-display-quote text-xl sm:text-2xl text-[var(--meriden-terracotta)] group-hover:text-[var(--meriden-vermilion)]"
              defaultText={item.question}
            />
            <Plus
              className="v2-acc-icon w-6 h-6 shrink-0 text-[var(--meriden-vermilion)]"
              aria-hidden="true"
            />
          </summary>

          <div className="pt-4">
            <div className="space-y-3.5 text-base text-[var(--meriden-espresso)] leading-relaxed max-w-3xl font-prose">
              {item.paragraphs.map((para, idx) => (
                <EditableText
                  key={idx}
                  as="p"
                  id={`v2.faq.${scope}.${qIdx}.p.${idx}`}
                  label={`${scopeLabel} #${qIdx + 1} · Paragraph ${idx + 1}`}
                  route={route}
                  defaultText={segmentsToPlainText(para)}
                  richFallback={<RichTextLine segments={para} />}
                />
              ))}

              {item.bullets && item.bullets.length > 0 && (
                <ul className="list-disc pl-6 space-y-2">
                  {item.bullets.map((bullet, bIdx) => (
                    <EditableText
                      key={bIdx}
                      as="li"
                      id={`v2.faq.${scope}.${qIdx}.b.${bIdx}`}
                      label={`${scopeLabel} #${qIdx + 1} · Bullet ${bIdx + 1}`}
                      route={route}
                      defaultText={segmentsToPlainText(bullet)}
                      richFallback={<RichTextLine segments={bullet} />}
                    />
                  ))}
                </ul>
              )}

              {item.followUpParagraphs?.map((para, fIdx) => (
                <EditableText
                  key={fIdx}
                  as="p"
                  id={`v2.faq.${scope}.${qIdx}.fp.${fIdx}`}
                  label={`${scopeLabel} #${qIdx + 1} · Follow-Up ${fIdx + 1}`}
                  route={route}
                  defaultText={segmentsToPlainText(para)}
                  richFallback={<RichTextLine segments={para} />}
                />
              ))}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
