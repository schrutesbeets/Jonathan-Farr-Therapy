import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { FIT_CRITERIA, PRACTICE_CONFIG } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

export function V1FitChecker() {
  const [checkedBest, setCheckedBest] = useState<Record<string, boolean>>({});
  const [checkedNotFor, setCheckedNotFor] = useState<Record<string, boolean>>({});

  const bestCount = FIT_CRITERIA.bestWith.filter((item) => checkedBest[item]).length;
  const notForCount = FIT_CRITERIA.notForYouIf.filter(
    (item) => checkedNotFor[item],
  ).length;
  const totalChecked = bestCount + notForCount;

  const toggleBest = (item: string) => {
    setCheckedBest((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const toggleNotFor = (item: string) => {
    setCheckedNotFor((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const resetAll = () => {
    setCheckedBest({});
    setCheckedNotFor({});
  };

  let statusTag = 'SIGNAL STANDBY // SELECT WHAT APPLIES';
  let statusMessage =
    'Check any items above that sound like you to get an instant read on clinical fit.';

  if (notForCount > 0) {
    statusTag = `WORTH FLAGGING UPFRONT // ${notForCount} FRICTION SIGNAL${notForCount > 1 ? 'S' : ''}`;
    statusMessage =
      notForCount === 1 &&
      checkedNotFor[FIT_CRITERIA.notForYouIf[3]]
        ? 'You flagged swearing—no offense taken. Jonathan swears occasionally in session to keep things human, though we can always clarify style on a free 15-minute call.'
        : 'Based on what you checked, a different clinician or specialized care setting may serve you much better—or we can verify cleanly during a brief intro call.';
  } else if (bestCount > 0) {
    statusTag = `STRONG FIT SIGNAL // ${bestCount}/${FIT_CRITERIA.bestWith.length} ALIGNMENTS`;
    statusMessage =
      bestCount >= 3
        ? 'High alignment. You’ll likely click with Jonathan’s direct metaphors, dad-joke candor, and practical pace—book a free 15-minute consultation to test it live.'
        : 'Promising fit. Jonathan works best with candid, metaphor-friendly clients ready for real change. A free 15-minute call is the quickest way to feel out the dynamic.';
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap ds-form">
        <article
          style={{ '--scroll-stagger': 0 } as CSSProperties}
          className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-5 reveal-on-scroll"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className="w-5 h-5 text-[var(--accent-signal)]"
                aria-hidden="true"
              />
              <EditableText
                as="h3"
                id="v1.about.fit.best.heading"
                label="Fit Checker · Best With Heading"
                route="/v1/about"
                singleLine
                className="text-lg font-bold"
                defaultText="I work best with clients who…"
              />
            </div>
            <span className="font-technical text-xs text-[var(--accent-signal)]">
              {bestCount}/{FIT_CRITERIA.bestWith.length}
            </span>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            {FIT_CRITERIA.bestWith.map((point, idx) => {
              const isChecked = Boolean(checkedBest[point]);
              return (
                <li key={point}>
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleBest(point)}
                      className="mt-1 shrink-0 w-4 h-4 accent-[var(--accent-signal)] cursor-pointer"
                    />
                    <EditableText
                      id={`v1.about.fit.best.item.${idx}`}
                      label={`Fit Checker · Best With #${idx + 1}`}
                      route="/v1/about"
                      interactive
                      className={
                        isChecked
                          ? 'text-[var(--ink-primary)] font-medium'
                          : ''
                      }
                      defaultText={point}
                    />
                  </label>
                </li>
              );
            })}
          </ul>
        </article>

        <article
          style={{ '--scroll-stagger': 1 } as CSSProperties}
          className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 space-y-5 reveal-on-scroll"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-2.5">
              <XCircle
                className="w-5 h-5 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <EditableText
                as="h3"
                id="v1.about.fit.notfor.heading"
                label="Fit Checker · Not For You Heading"
                route="/v1/about"
                className="text-lg font-bold"
                defaultText="I’m probably not the therapist for you if…"
              />
            </div>
            <span className="font-technical text-xs text-[var(--ink-muted)]">
              {notForCount}/{FIT_CRITERIA.notForYouIf.length}
            </span>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            {FIT_CRITERIA.notForYouIf.map((point, idx) => {
              const isChecked = Boolean(checkedNotFor[point]);
              return (
                <li key={point}>
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleNotFor(point)}
                      className="mt-1 shrink-0 w-4 h-4 accent-[var(--ink-primary)] cursor-pointer"
                    />
                    <EditableText
                      id={`v1.about.fit.notfor.item.${idx}`}
                      label={`Fit Checker · Not For You #${idx + 1}`}
                      route="/v1/about"
                      interactive
                      className={
                        isChecked
                          ? 'text-[var(--ink-primary)] font-medium'
                          : ''
                      }
                      defaultText={point}
                    />
                  </label>
                </li>
              );
            })}
          </ul>
        </article>
      </div>

      {/* Live Fit Signal Telemetry Readout */}
      <div
        aria-live="polite"
        className={`ds-card border p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors reveal-on-scroll ${
          bestCount > 0 && notForCount === 0
            ? 'border-[var(--accent-signal)] bg-[var(--surface-card)]'
            : 'border-[var(--border-hairline)] bg-[var(--surface-card)]'
        }`}
      >
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
            {statusTag}
          </p>
          <p className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
            {statusMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {totalChecked > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="v1-btn-secondary"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <EditableText
                id="v1.about.fit.reset"
                label="Fit Checker · Reset Button"
                route="/v1/about"
                singleLine
                interactive
                defaultText="Reset"
              />
            </button>
          )}
          <a
            href={PRACTICE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="v1-btn-primary"
          >
            <EditableText
              id="v1.about.fit.cta"
              label="Fit Checker · Consult CTA"
              route="/v1/about"
              singleLine
              interactive
              defaultText="Schedule Free 15-Min Consult"
            />
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
