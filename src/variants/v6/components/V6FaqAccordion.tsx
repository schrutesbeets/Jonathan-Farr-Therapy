import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqEntry } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

interface V6FaqAccordionProps {
  items: FaqEntry[];
  headingId: string;
  eyebrow?: string;
  headingText: string;
  scope: string;
  route: string;
  className?: string;
}

export function V6FaqAccordion({
  items,
  headingId,
  eyebrow,
  headingText,
  scope,
  route,
  className = '',
}: V6FaqAccordionProps) {
  const detailsRefs = useRef<(HTMLDetailsElement | null)[]>([]);
  const [openStates, setOpenStates] = useState<boolean[]>(() =>
    items.map((_, idx) => idx === 0),
  );

  const allExpanded = openStates.length > 0 && openStates.every(Boolean);
  const scopeLabelMap: Record<string, string> = {
    home: 'Home FAQ',
    aviation: 'Aviation FAQ',
    'imposter-syndrome': 'Imposter Syndrome FAQ',
    'performers-creatives': 'Performers FAQ',
    'narcissistic-parents': 'Family Cycles FAQ',
  };
  const scopeLabel = scopeLabelMap[scope] ?? 'FAQ';

  const handleToggleAll = () => {
    const nextOpen = !allExpanded;
    detailsRefs.current.forEach((el) => {
      if (el) el.open = nextOpen;
    });
    setOpenStates(items.map(() => nextOpen));
  };

  const handleItemToggle = (idx: number, isOpen: boolean) => {
    setOpenStates((prev) => {
      if (prev[idx] === isOpen) return prev;
      const next = [...prev];
      next[idx] = isOpen;
      return next;
    });
  };

  return (
    <div className={`space-y-8 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          {eyebrow && (
            <EditableText
              as="p"
              id={`v6.faq.${scope}.eyebrow`}
              label={`${scopeLabel} · Eyebrow`}
              route={route}
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)] font-semibold"
              defaultText={eyebrow}
            />
          )}
          <EditableText
            as="h2"
            htmlId={headingId}
            id={`v6.faq.${scope}.heading`}
            label={`${scopeLabel} · Heading`}
            route={route}
            singleLine
            className="heading-section font-bold"
            defaultText={headingText}
          />
        </div>

        <button
          type="button"
          aria-expanded={allExpanded}
          onClick={handleToggleAll}
          className="v6-filter-pill"
        >
          {allExpanded ? (
            <EditableText
              id={`v6.faq.${scope}.collapse-all`}
              label={`${scopeLabel} · Collapse All`}
              route={route}
              singleLine
              interactive
              defaultText="Collapse All [-]"
            />
          ) : (
            <EditableText
              id={`v6.faq.${scope}.expand-all`}
              label={`${scopeLabel} · Expand All`}
              route={route}
              singleLine
              interactive
              defaultText="Expand All [+]"
            />
          )}
        </button>
      </div>

      <section
        aria-labelledby={headingId}
        className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
      >
        {items.map((faq, idx) => (
          <details
            key={faq.id}
            ref={(el) => {
              detailsRefs.current[idx] = el;
            }}
            open={idx === 0}
            onToggle={(e) => handleItemToggle(idx, e.currentTarget.open)}
            className="v6-faq-details group py-5"
          >
            <summary className="flex items-center gap-3.5 cursor-pointer font-semibold text-base sm:text-lg select-none text-[var(--ink-primary)]">
              <Plus
                className="w-5 h-5 shrink-0 text-[var(--accent-signal)] transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              />
              <EditableText
                id={`v6.faq.${scope}.${faq.id}.question`}
                label={`${scopeLabel} #${idx + 1} · Question`}
                route={route}
                singleLine
                interactive
                defaultText={faq.question}
              />
            </summary>
            <div>
              <EditableText
                as="p"
                id={`v6.faq.${scope}.${faq.id}.answer`}
                label={`${scopeLabel} #${idx + 1} · Answer`}
                route={route}
                className="pt-3 pl-8.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText={faq.answer}
              />
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
