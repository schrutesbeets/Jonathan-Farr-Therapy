import { useEffect, type RefObject } from 'react';
import type { AnimationStyle } from '../../../design-system/schema';

/**
 * Orchestrates Devora's staggered hero blur-reveal, batched scroll-reveal,
 * and scroll-triggered image fade/blur reveals inside `[data-variant="v4"]`.
 */
export function useDevoraMotion(
  rootRef: RefObject<HTMLDivElement | null>,
  routeKey: string,
  animStyle: AnimationStyle,
  replayNonce: number,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const blurTargets = Array.from(
      root.querySelectorAll<HTMLElement>('[data-blur-reveal]'),
    );
    const scrollTargets = Array.from(
      root.querySelectorAll<HTMLElement>('[data-scroll-reveal]'),
    );
    const imageTargets = Array.from(
      root.querySelectorAll<HTMLElement>('[data-image-reveal]'),
    );
    const allTargets = [...blurTargets, ...scrollTargets, ...imageTargets];
    if (allTargets.length === 0) return;

    const prefersNoMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (!prefersNoMotion || animStyle === 'none') {
      for (const el of allTargets) {
        el.style.removeProperty('--devora-delay');
        el.classList.add('is-revealed');
      }
      return;
    }

    const cleanupFns: Array<() => void> = [];
    const timers: number[] = [];

    const markRevealed = (el: HTMLElement, delayMs: number) => {
      if (delayMs > 0) {
        el.style.setProperty('--devora-delay', `${delayMs}ms`);
      } else {
        el.style.removeProperty('--devora-delay');
      }
      el.classList.add('is-revealed');
    };

    const runHeroCascade = (targets: HTMLElement[]) => {
      for (const el of targets) {
        el.classList.remove('is-revealed');
        el.style.removeProperty('--devora-delay');
      }
      if (targets.length === 0) return;
      const raf = requestAnimationFrame(() => {
        void root.offsetHeight;
        targets.forEach((el, idx) => {
          markRevealed(el, idx * 140);
        });
      });
      cleanupFns.push(() => cancelAnimationFrame(raf));
    };

    const observeGroup = (
      targets: HTMLElement[],
      staggerMs: number,
      baseDelayMs: number,
      forceReplayVisible: boolean,
    ) => {
      if (targets.length === 0) return;
      const pending = new Set<HTMLElement>();
      const visibleAtStart: HTMLElement[] = [];

      const observer = new IntersectionObserver(
        (entries) => {
          const entering = entries
            .filter(
              (entry) =>
                entry.isIntersecting || entry.boundingClientRect.top < 0,
            )
            .map((entry) => entry.target as HTMLElement);

          entering.forEach((el, idx) => {
            observer.unobserve(el);
            pending.delete(el);
            markRevealed(el, baseDelayMs + idx * staggerMs);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
      );

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        // Already scrolled past above viewport (scroll restore): show immediately
        if (rect.bottom < 0) {
          el.style.removeProperty('--devora-delay');
          el.classList.add('is-revealed');
          continue;
        }
        el.classList.remove('is-revealed');
        el.style.removeProperty('--devora-delay');

        const isCurrentlyVisible =
          rect.top < window.innerHeight * 0.94 && rect.bottom > 0;

        if (isCurrentlyVisible && forceReplayVisible) {
          visibleAtStart.push(el);
        } else {
          pending.add(el);
          observer.observe(el);
        }
      }

      if (visibleAtStart.length > 0) {
        const raf = requestAnimationFrame(() => {
          void root.offsetHeight;
          visibleAtStart.forEach((el, idx) => {
            markRevealed(el, baseDelayMs + idx * staggerMs);
          });
        });
        cleanupFns.push(() => cancelAnimationFrame(raf));
      }

      cleanupFns.push(() => {
        observer.disconnect();
        pending.clear();
      });
    };

    if (replayNonce > 0) {
      for (const el of allTargets) {
        el.classList.remove('is-revealed');
        el.style.removeProperty('--devora-delay');
      }
      const t = window.setTimeout(() => {
        runHeroCascade(blurTargets);
        observeGroup(scrollTargets, 110, 0, true);
        observeGroup(imageTargets, 140, 120, true);
      }, 24);
      timers.push(t);
    } else {
      runHeroCascade(blurTargets);
      observeGroup(scrollTargets, 110, 0, false);
      observeGroup(imageTargets, 140, 120, false);
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      cleanupFns.forEach((fn) => fn());
    };
  }, [rootRef, routeKey, animStyle, replayNonce]);
}
