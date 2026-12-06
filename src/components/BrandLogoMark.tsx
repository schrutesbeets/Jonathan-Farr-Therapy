import type { CSSProperties } from 'react';
import { assetUrl } from '../lib/assetUrl';

interface BrandLogoMarkProps {
  className?: string;
}

/**
 * Renders Jonathan Farr Therapy's tree logo via a theme-adaptive CSS mask so it
 * inherits the surrounding header's foreground color across all variants.
 */
export function BrandLogoMark({ className = 'w-8 h-8' }: BrandLogoMarkProps) {
  const maskUrl = `url("${assetUrl('media/jft-logo-white.png')}")`;

  const style: CSSProperties = {
    WebkitMaskImage: maskUrl,
    maskImage: maskUrl,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    forcedColorAdjust: 'none',
  };

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={style}
    />
  );
}
