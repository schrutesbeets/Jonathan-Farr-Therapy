import { useEffect, useMemo, useRef, useState } from 'react';
import type { AnimationStyle } from '../../../design-system/schema';

interface DevoraColorFillTextProps {
  text: string;
  as?: 'h2' | 'h3' | 'p';
  id?: string;
  className?: string;
  tone?: 'light' | 'dark';
  animStyle: AnimationStyle;
}

interface WordToken {
  word: string;
  startIndex: number;
  isSpace: boolean;
}

/**
 * Devora signature scroll-scrubbed character color fill (`[data-color-fill]`).
 * Renders accessible full text for screen readers while scrubbing muted -> full ink
 * across characters between viewport 90% and 28%.
 */
export function DevoraColorFillText({
  text,
  as = 'h2',
  id,
  className = '',
  tone = 'light',
  animStyle,
}: DevoraColorFillTextProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState<number>(1);

  const { tokens, totalChars } = useMemo(() => {
    const parts = text.split(/(\s+)/);
    let cursor = 0;
    const mapped: WordToken[] = parts.map((part) => {
      const isSpace = /^\s+$/.test(part);
      const token: WordToken = {
        word: part,
        startIndex: cursor,
        isSpace,
      };
      if (!isSpace) {
        cursor += Array.from(part).length;
      }
      return token;
    });
    return { tokens: mapped, totalChars: Math.max(1, cursor) };
  }, [text]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const prefersNoMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (!prefersNoMotion || animStyle === 'none') {
      setProgress(1);
      return;
    }

    let rafId = 0;
    let isVisible = false;

    const measure = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.9;
      const endY = vh * 0.28;
      const denom = Math.max(1, startY - endY);
      const raw = (startY - rect.top) / denom;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const scheduleMeasure = () => {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(measure);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        scheduleMeasure();
      },
      { rootMargin: '12% 0px 12% 0px' },
    );
    observer.observe(el);

    const onScroll = () => {
      if (isVisible) scheduleMeasure();
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [animStyle, text]);

  const Tag = as;

  return (
    <Tag
      ref={(node) => {
        hostRef.current = node;
      }}
      id={id}
      className={`devora-color-fill ${tone === 'dark' ? 'is-dark' : ''} ${className}`.trim()}
    >
      <span className="devora-visually-hidden">{text}</span>
      <span aria-hidden="true">
        {tokens.map((token, wIdx) => {
          if (token.isSpace) {
            return <span key={`sp-${wIdx}`}>{token.word}</span>;
          }
          const chars = Array.from(token.word);
          return (
            <span key={`w-${wIdx}`} className="inline-block whitespace-nowrap">
              {chars.map((ch, cIdx) => {
                const charIndex = token.startIndex + cIdx;
                const threshold = (charIndex + 0.5) / totalChars;
                const isFilled = progress >= threshold;
                return (
                  <span
                    key={`c-${charIndex}`}
                    className={`devora-cf-char ${isFilled ? 'is-filled' : ''}`}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
