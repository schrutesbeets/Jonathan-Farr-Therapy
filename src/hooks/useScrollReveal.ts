import { useEffect } from 'react';

/**
 * Progressive-enhancement batched IntersectionObserver scroll reveal for `.reveal-on-scroll`,
 * plus optional manual replay trigger (`[data-hero-enter]` + `.reveal-on-scroll`) from the
 * Design System Panel.
 */
export function useScrollReveal(
  routeKey: string,
  animStyle: string = 'slide',
  replayNonce: number = 0,
) {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal-on-scroll'),
    );
    const heroTargets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-hero-enter]'),
    );
    if (targets.length === 0 && heroTargets.length === 0) return;

    const prefersNoMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    let heroRaf = 0;
    if (replayNonce > 0 && prefersNoMotion && animStyle !== 'none' && heroTargets.length > 0) {
      for (const el of heroTargets) {
        el.classList.add('hero-enter-reset');
      }
      heroRaf = requestAnimationFrame(() => {
        for (const el of heroTargets) {
          void el.offsetWidth;
          el.classList.remove('hero-enter-reset');
        }
      });
    } else {
      for (const el of heroTargets) {
        el.classList.remove('hero-enter-reset');
      }
    }

    if (targets.length === 0) {
      return () => {
        if (heroRaf) cancelAnimationFrame(heroRaf);
      };
    }

    if (!prefersNoMotion || animStyle === 'none') {
      for (const el of targets) {
        el.style.removeProperty('--reveal-batch-idx');
        el.classList.remove('js-reveal-pending', 'ds-replay-active');
        el.classList.add('js-reveal-visible');
      }
      return () => {
        if (heroRaf) cancelAnimationFrame(heroRaf);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)
          .map((entry) => entry.target as HTMLElement);

        entering.forEach((el, idx) => {
          observer.unobserve(el);
          if (!el.style.getPropertyValue('--scroll-stagger')) {
            el.style.setProperty('--reveal-batch-idx', String(idx));
          }
          el.classList.remove('js-reveal-pending');
          el.classList.add('js-reveal-visible');
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );

    const visibleNow: HTMLElement[] = [];

    for (const el of targets) {
      el.style.removeProperty('--reveal-batch-idx');
      el.classList.remove('ds-replay-active');
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        el.classList.remove('js-reveal-pending');
        el.classList.add('js-reveal-visible');
      } else if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.remove('js-reveal-visible');
        el.classList.add('js-reveal-pending');
        visibleNow.push(el);
      } else {
        el.classList.remove('js-reveal-visible');
        el.classList.add('js-reveal-pending');
        observer.observe(el);
      }
    }

    let raf1 = 0;
    let raf2 = 0;
    if (visibleNow.length > 0) {
      raf1 = requestAnimationFrame(() => {
        void document.documentElement.offsetHeight;
        raf2 = requestAnimationFrame(() => {
          visibleNow.forEach((el, idx) => {
            if (!el.style.getPropertyValue('--scroll-stagger')) {
              el.style.setProperty('--reveal-batch-idx', String(idx));
            }
            el.classList.remove('js-reveal-pending');
            el.classList.add('js-reveal-visible');
          });
        });
      });
    }

    return () => {
      if (heroRaf) cancelAnimationFrame(heroRaf);
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      observer.disconnect();
    };
  }, [routeKey, animStyle, replayNonce]);
}
