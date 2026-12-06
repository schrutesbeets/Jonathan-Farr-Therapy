import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqEntry } from '../data/siteContent';

interface V1FaqAccordionProps {
  items: FaqEntry[];
  headingId: string;
  eyebrow?: string;
  headingText: string;
  className?: string;
}

export function V1FaqAccordion({
  items,
  headingId,
  eyebrow,
  headingText,
  className = '',
}: V1FaqAccordionProps) {
  const detailsRefs = useRef<(HTMLDetailsElement | null)[]>([]);
  const [openStates, setOpenStates] = useState<boolean[]>(() =>
    items.map((_, idx) => idx === 0),
  );

  const allExpanded = openStates.length > 0 && openStates.every(Boolean);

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
            <p className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
              {eyebrow}
            </p>
          )}
          <h2 id={headingId} className="heading-section font-bold">
            {headingText}
          </h2>
        </div>

        <button
          type="button"
          aria-expanded={allExpanded}
          onClick={handleToggleAll}
          className="font-technical text-xs uppercase tracking-widest border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-2 text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
        >
          {allExpanded ? 'Collapse All [-]' : 'Expand All [+]'}
        </button>
      </div>

      <section
        aria-labelledby={headingId}
        className="v1-faq-accordion divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
      >
        {items.map((faq, idx) => (
          <details
            key={faq.question}
            ref={(el) => {
              detailsRefs.current[idx] = el;
            }}
            open={idx === 0}
            onToggle={(e) => handleItemToggle(idx, e.currentTarget.open)}
            className="v1-faq-details group py-5"
          >
            <summary className="flex items-center gap-3.5 cursor-pointer font-semibold text-base sm:text-lg select-none text-[var(--ink-primary)]">
              <Plus
                className="w-5 h-5 shrink-0 text-[var(--accent-signal)] transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              />
              <span>{faq.question}</span>
            </summary>
            <div className="v1-faq-answer">
              <p className="pt-3 pl-8.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
