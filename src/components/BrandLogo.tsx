import type { CSSProperties } from 'react';

// Hi Dopa Studio logo (D icon in a rounded square + "Hi Dopa Studio").
// Drawn as a CSS mask filled with `currentColor`, so it takes the text color
// of wherever it sits: black on light pages, white on dark bars, and it still
// follows a landing page's own theme colors. The PNG's D is see-through.
const SRC = '/brand/hi-dopa-studio-black.png';

export function BrandLogo({
  alt = 'Hi Dopa Studio',
  className = 'h-7',
  style,
}: {
  alt?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      role="img"
      aria-label={alt}
      className={`inline-block align-middle ${className}`}
      style={{
        aspectRatio: '720 / 190',
        backgroundColor: 'currentColor',
        WebkitMaskImage: `url(${SRC})`,
        maskImage: `url(${SRC})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'left center',
        maskPosition: 'left center',
        ...style,
      }}
    />
  );
}
