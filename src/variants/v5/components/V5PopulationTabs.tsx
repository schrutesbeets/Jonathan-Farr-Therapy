import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CLIENT_POPULATIONS } from '../data/siteContent';
import { V5MediaFigure } from './V5MediaFigure';
import { EditableText } from '../../../copy-editor/EditableText';

export function V5PopulationTabs() {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const selectTab = (nextIndex: number, moveFocus = false) => {
    const count = CLIENT_POPULATIONS.length;
    const bounded = ((nextIndex % count) + count) % count;
    setActiveIndex(bounded);
    const targetTab = tabRefs.current[bounded];
    if (targetTab) {
      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (moveFocus) {
        targetTab.focus();
      }
    }
  };

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    panelRefs.current.forEach((panelEl, idx) => {
      if (!panelEl) return;
      const onBeforeMatch = () => {
        setActiveIndex(idx);
        const tab = tabRefs.current[idx];
        tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      };
      panelEl.addEventListener('beforematch', onBeforeMatch);
      cleanups.push(() => panelEl.removeEventListener('beforematch', onBeforeMatch));
    });
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller) return;
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')) {
      return;
    }
    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? 'more-start' : 'more-end',
            intersectionRatio < 1,
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: '1px' },
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectTab(idx + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectTab(idx - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectTab(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectTab(CLIENT_POPULATIONS.length - 1, true);
    }
  };

  return (
    <div className="space-y-4 reveal-on-scroll">
      <div
        ref={tablistRef}
        role="tablist"
        aria-label="Specialized client populations"
        className="v5-tablist"
      >
        {CLIENT_POPULATIONS.map((pop, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={pop.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${pop.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="v5-tab"
            >
              <EditableText
                id={`v5.populations.${pop.id}.tab`}
                label={`Populations Tab · ${pop.title}`}
                route="/v5"
                singleLine
                interactive
                defaultText={pop.tabLabel}
              />
            </button>
          );
        })}
      </div>

      <div className="v5-tabpanels">
        {CLIENT_POPULATIONS.map((pop, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <div
              key={pop.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${pop.id}`}
              tabIndex={isSelected ? 0 : undefined}
              hidden={
                isSelected
                  ? undefined
                  : ('until-found' as unknown as boolean)
              }
              className="v5-tabpanel"
            >
              <div
                key={isSelected ? `active-${pop.id}` : `idle-${pop.id}`}
                className={`ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 ${
                  isSelected ? 'v5-panel-animate' : ''
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <EditableText
                      as="p"
                      id={`v5.populations.${pop.id}.subtitle`}
                      label={`Populations (${pop.id}) · Subtitle`}
                      route="/v5"
                      singleLine
                      className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)] font-semibold"
                      defaultText={pop.subtitle}
                    />
                    <EditableText
                      as="h3"
                      id={`v5.populations.${pop.id}.title`}
                      label={`Populations (${pop.id}) · Title`}
                      route="/v5"
                      singleLine
                      className="text-2xl sm:text-3xl font-bold tracking-tight"
                      defaultText={pop.title}
                    />
                    <EditableText
                      as="p"
                      id={`v5.populations.${pop.id}.summary`}
                      label={`Populations (${pop.id}) · Summary`}
                      route="/v5"
                      className="text-base text-[var(--ink-secondary)] leading-relaxed"
                      defaultText={pop.summary}
                    />

                    <ul className="space-y-2.5 text-sm text-[var(--ink-primary)] border-t border-[var(--border-hairline)] pt-4">
                      {pop.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-signal)]"
                            aria-hidden="true"
                          />
                          <EditableText
                            id={`v5.populations.${pop.id}.bullet.${bulletIdx}`}
                            label={`Populations (${pop.id}) · Bullet #${bulletIdx + 1}`}
                            route="/v5"
                            defaultText={bullet}
                          />
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <Link to={pop.ctaTo} className="v5-btn-secondary">
                        <EditableText
                          id={`v5.populations.${pop.id}.cta`}
                          label={`Populations (${pop.id}) · CTA`}
                          route="/v5"
                          singleLine
                          interactive
                          defaultText={pop.ctaLabel}
                        />
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <V5MediaFigure
                      media={pop.media}
                      priority={isSelected ? 'default' : 'low'}
                      aspectClassName="aspect-[4/3]"
                      editIdPrefix={`v5.populations.${pop.id}.media`}
                      route="/v5"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
