import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { DEVORA_APPROACH_TABS } from '../data/siteContent';
import { assetUrl } from '../../../lib/assetUrl';

export function DevoraApproachTabs() {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autocrossView, setAutocrossView] = useState<'car' | 'track'>('car');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const selectTab = (nextIndex: number, moveFocus = false) => {
    const bounded =
      ((nextIndex % DEVORA_APPROACH_TABS.length) + DEVORA_APPROACH_TABS.length) %
      DEVORA_APPROACH_TABS.length;
    setActiveIndex(bounded);
    const targetTab = tabRefs.current[bounded];
    if (targetTab) {
      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (moveFocus) {
        targetTab.focus();
      }
    }
  };

  // Sync tab selection when browser Find-in-Page reveals a hidden="until-found" panel
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    panelRefs.current.forEach((panelEl, idx) => {
      if (!panelEl) return;
      const onBeforeMatch = () => {
        setActiveIndex(idx);
      };
      panelEl.addEventListener('beforematch', onBeforeMatch);
      cleanups.push(() => panelEl.removeEventListener('beforematch', onBeforeMatch));
    });
    return () => {
      cleanups.forEach((fn) => fn());
    };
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
      selectTab(DEVORA_APPROACH_TABS.length - 1, true);
    }
  };

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label="How we work together"
        className="devora-tablist"
      >
        {DEVORA_APPROACH_TABS.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="devora-tab"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="devora-tabpanels">
        {DEVORA_APPROACH_TABS.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          const isAutocross = tab.id === 'autocross';
          const displayImg =
            isAutocross && autocrossView === 'track'
              ? assetUrl('media/autocross-track.jpg')
              : tab.image;
          const displayAlt =
            isAutocross && autocrossView === 'track'
              ? 'Aerial view of Moore Army Air Field autocross course in Ayer, Massachusetts'
              : tab.alt;
          const displayCaption =
            isAutocross && autocrossView === 'track'
              ? 'Moore Army Air Field, Ayer, Mass. · Green line marks the driving line'
              : tab.caption;

          return (
            <div
              key={tab.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${tab.id}`}
              tabIndex={isSelected ? 0 : undefined}
              hidden={
                isSelected
                  ? undefined
                  : ('until-found' as unknown as boolean)
              }
            >
              <div
                key={isSelected ? `active-${tab.id}` : `idle-${tab.id}`}
                className={`devora-tab-panel-inner ${
                  isSelected ? 'devora-panel-animate' : ''
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <h3 className="devora-h3 text-[var(--devora-on-navy)]">
                      {tab.headline}
                    </h3>
                    <p className="text-base sm:text-lg text-[var(--devora-on-navy-muted)] leading-relaxed">
                      {tab.description}
                    </p>
                    <ul className="space-y-2.5 list-none p-0 m-0 text-sm sm:text-base text-[var(--devora-on-navy)]">
                      {tab.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 shrink-0 mt-1 text-[var(--devora-on-navy)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <Link to={tab.ctaTo} className="devora-btn-white">
                        <span>{tab.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
                      </Link>

                      {isAutocross && (
                        <button
                          type="button"
                          onClick={() =>
                            setAutocrossView((prev) =>
                              prev === 'car' ? 'track' : 'car',
                            )
                          }
                          className="devora-btn-outline-light"
                        >
                          <span>
                            {autocrossView === 'car'
                              ? 'View Moore AAF Track Line'
                              : 'View Autocross Car #99'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <figure
                      key={displayImg}
                      className="devora-panel-animate overflow-hidden ds-media-frame border border-[var(--devora-border-dark)] bg-[var(--devora-navy-deep)]"
                    >
                      <img
                        src={displayImg}
                        alt={displayAlt}
                        loading="lazy"
                        className="w-full h-auto aspect-[4/3] object-cover object-top"
                      />
                      <figcaption className="px-4 py-2.5 text-xs text-[var(--devora-on-navy-muted)]">
                        {displayCaption}
                      </figcaption>
                    </figure>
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
