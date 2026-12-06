import { useEffect, useRef, useState } from 'react';
import type { AnimationStyle } from '../../../design-system/schema';

export interface MilestoneItem {
  year: string;
  credential: string;
  institution: string;
}

interface DevoraMilestoneTrackProps {
  items: readonly MilestoneItem[];
  animStyle: AnimationStyle;
}

/**
 * Scroll-scrubbed progressive work/education milestone track modeled on Devora's
 * `v2-work-process` / `v3-work-process` Burnt Umber progress line & step dots.
 */
export function DevoraMilestoneTrack({
  items,
  animStyle,
}: DevoraMilestoneTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersNoMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (!prefersNoMotion || animStyle === 'none') {
      setProgress(1);
      return;
    }

    let rafId = 0;
    let inView = false;

    const measure = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.85;
      const endY = vh * 0.35;
      const denom = Math.max(1, startY - endY);
      const raw = (startY - rect.top) / denom;
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(measure);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        schedule();
      },
      { rootMargin: '15% 0px 15% 0px' },
    );
    observer.observe(el);

    const onScroll = () => {
      if (inView) schedule();
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [animStyle]);

  return (
    <div ref={containerRef} className="devora-milestone-track space-y-6">
      {/* Desktop Horizontal Progress Track */}
      <div className="hidden lg:block relative pt-1">
        <div
          className="devora-milestone-rail"
          aria-hidden="true"
        >
          <div
            className="devora-milestone-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <div className="grid grid-cols-4 gap-6 relative z-10">
          {items.map((edu, idx) => {
            const stepThreshold = items.length > 1 ? idx / (items.length - 1) : 0;
            const active = progress >= stepThreshold * 0.92;
            return (
              <div key={edu.year} className="flex items-center gap-3">
                <span
                  className={`devora-milestone-dot ${active ? 'is-active' : ''}`}
                  aria-hidden="true"
                >
                  0{idx + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Milestone Credential Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ds-grid-gap">
        {items.map((edu, idx) => {
          const stepThreshold = items.length > 1 ? idx / (items.length - 1) : 0;
          const active = progress >= stepThreshold * 0.92;
          return (
            <div
              key={edu.year}
              className={`devora-milestone-card ds-card bg-[var(--devora-linen)] p-6 space-y-2 ${
                active ? 'is-active' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="devora-meta text-xs font-semibold text-[var(--devora-umber)]">
                  {edu.year}
                </p>
                <span className="lg:hidden devora-meta text-xs text-[var(--devora-ink-muted)]">
                  0{idx + 1}
                </span>
              </div>
              <p className="devora-h5 text-[var(--devora-ink)]">
                {edu.credential}
              </p>
              <p className="text-sm text-[var(--devora-ink-muted)]">
                {edu.institution}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
