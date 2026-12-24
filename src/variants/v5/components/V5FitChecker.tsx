import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { FIT_CRITERIA, PRACTICE_CONFIG } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

export function V5FitChecker() {
  const [checkedBest, setCheckedBest] = useState<Record<string, boolean>>({});
  const [checkedNotFor, setCheckedNotFor] = useState<Record<string, boolean>>({});

  const bestCount = FIT_CRITERIA.bestWith.filter((item) => checkedBest[item.id]).length;
  const notForCount = FIT_CRITERIA.notForYouIf.filter(
    (item) => checkedNotFor[item.id],
  ).length;
  const totalChecked = bestCount + notForCount;

  const toggleBest = (id: string) => {
    setCheckedBest((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleNotFor = (id: string) => {
    setCheckedNotFor((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAll = () => {
    setCheckedBest({});
    setCheckedNotFor({});
  };

  let statusKey = 'idle';
  let statusTag = 'FIT CHECK // SELECT WHAT APPLIES';
  let statusMessage =
    'Check any items above that sound like you to get an instant read on clinical fit.';

  if (notForCount > 0) {
    if (notForCount === 1 && checkedNotFor.swearing) {
      statusKey = 'swearing';
      statusTag = 'WORTH FLAGGING UPFRONT // 1 FRICTION SIGNAL';
      statusMessage =
        'You flagged swearing—no offense taken. Jonathan swears occasionally in session to keep things human, though we can always clarify style on a free 15-minute call.';
    } else {
      statusKey = 'friction';
      statusTag = `WORTH FLAGGING UPFRONT // ${notForCount} FRICTION SIGNAL${notForCount > 1 ? 'S' : ''}`;
      statusMessage =
        'Based on what you checked, a different clinician or specialized care setting may serve you much better—or we can verify cleanly during a brief intro call.';
    }
  } else if (bestCount > 0) {
    if (bestCount >= 3) {
      statusKey = 'strong';
      statusTag = `STRONG FIT SIGNAL // ${bestCount}/${FIT_CRITERIA.bestWith.length} ALIGNMENTS`;
      statusMessage =
        'High alignment. You’ll likely click with Jonathan’s direct metaphors, dad-joke candor, and practical pace—book a free 15-minute consultation to test it live.';
    } else {
      statusKey = 'promising';
      statusTag = `STRONG FIT SIGNAL // ${bestCount}/${FIT_CRITERIA.bestWith.length} ALIGNMENTS`;
      statusMessage =
        'Promising fit. Jonathan works best with candid, metaphor-friendly clients ready for real change. A free 15-minute call is the quickest way to feel out the dynamic.';
    }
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
                id="v5.fit.best.heading"
                label="Fit Checker · Best With Heading"
                route="/v5/about"
                singleLine
                className="text-xl font-bold"
                defaultText="I work best with clients who…"
              />
            </div>
            <span className="font-technical text-xs font-semibold text-[var(--accent-signal)]">
              {bestCount}/{FIT_CRITERIA.bestWith.length}
            </span>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            {FIT_CRITERIA.bestWith.map((point, idx) => {
              const isChecked = Boolean(checkedBest[point.id]);
              return (
                <li key={point.id}>
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleBest(point.id)}
                      className="mt-1 shrink-0 w-4 h-4 accent-[var(--accent-signal)] cursor-pointer"
                    />
                    <EditableText
                      id={`v5.fit.best.${point.id}`}
                      label={`Fit Checker · Best With #${idx + 1}`}
                      route="/v5/about"
                      interactive
                      className={
                        isChecked
                          ? 'text-[var(--ink-primary)] font-medium'
                          : ''
                      }
                      defaultText={point.text}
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
                id="v5.fit.notfor.heading"
                label="Fit Checker · Not For You Heading"
                route="/v5/about"
                singleLine
                className="text-xl font-bold"
                defaultText="I’m probably not the therapist for you if…"
              />
            </div>
            <span className="font-technical text-xs text-[var(--ink-muted)]">
              {notForCount}/{FIT_CRITERIA.notForYouIf.length}
            </span>
          </div>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            {FIT_CRITERIA.notForYouIf.map((point, idx) => {
              const isChecked = Boolean(checkedNotFor[point.id]);
              return (
                <li key={point.id}>
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleNotFor(point.id)}
                      className="mt-1 shrink-0 w-4 h-4 accent-[var(--ink-primary)] cursor-pointer"
                    />
                    <EditableText
                      id={`v5.fit.notfor.${point.id}`}
                      label={`Fit Checker · Not For You #${idx + 1}`}
                      route="/v5/about"
                      interactive
                      className={
                        isChecked
                          ? 'text-[var(--ink-primary)] font-medium'
                          : ''
                      }
                      defaultText={point.text}
                    />
                  </label>
                </li>
              );
            })}
          </ul>
        </article>
      </div>

      <div
        aria-live="polite"
        className={`ds-card border p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors reveal-on-scroll ${
          bestCount > 0 && notForCount === 0
            ? 'border-[var(--accent-signal)] bg-[var(--surface-card)]'
            : 'border-[var(--border-hairline)] bg-[var(--surface-card)]'
        }`}
      >
        <div className="space-y-1.5 max-w-2xl">
          <EditableText
            as="p"
            id={`v5.fit.status.${statusKey}.tag`}
            label={`Fit Checker · Status Tag (${statusKey})`}
            route="/v5/about"
            singleLine
            className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
            defaultText={statusTag}
          />
          <EditableText
            as="p"
            id={`v5.fit.status.${statusKey}.message`}
            label={`Fit Checker · Status Message (${statusKey})`}
            route="/v5/about"
            className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed"
            defaultText={statusMessage}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {totalChecked > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="v5-btn-secondary"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <EditableText
                id="v5.fit.reset"
                label="Fit Checker · Reset Button"
                route="/v5/about"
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
            className="v5-btn-primary"
          >
            <EditableText
              id="v5.fit.cta"
              label="Fit Checker · Consult CTA"
              route="/v5/about"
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
