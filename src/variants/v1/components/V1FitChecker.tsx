import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { FIT_CRITERIA, PRACTICE_CONFIG } from '../data/siteContent';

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
              <h3 className="text-lg font-bold">I work best with clients who…</h3>
            </div>
            <span className="font-technical text-xs text-[var(--accent-signal)]">
              {bestCount}/{FIT_CRITERIA.bestWith.length}
            </span>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            {FIT_CRITERIA.bestWith.map((point) => {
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
                    <span
                      className={
                        isChecked
                          ? 'text-[var(--ink-primary)] font-medium'
                          : ''
                      }
                    >
                      {point}
                    </span>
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
              <h3 className="text-lg font-bold">
                I’m probably not the therapist for you if…
              </h3>
            </div>
            <span className="font-technical text-xs text-[var(--ink-muted)]">
              {notForCount}/{FIT_CRITERIA.notForYouIf.length}
            </span>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            {FIT_CRITERIA.notForYouIf.map((point) => {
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
                    <span
                      className={
                        isChecked
                          ? 'text-[var(--ink-primary)] font-medium'
                          : ''
                      }
                    >
                      {point}
                    </span>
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
              <span>Reset</span>
            </button>
          )}
          <a
            href={PRACTICE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="v1-btn-primary"
          >
            <span>Schedule Free 15-Min Consult</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
