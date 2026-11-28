import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

const sizes = {
  1: '(max-width: 880px) 100vw, 820px',
  2: '(max-width: 600px) 100vw, 410px',
  3: '(max-width: 600px) 100vw, 280px',
  4: '(max-width: 600px) 50vw, 205px',
};

// HeroUI's Typography classes, applied directly since <figcaption> isn't a Typography element.
const captionClass = 'typography typography--body-xs typography--color-muted typography--align-center';

type Props = {
  src: StaticImageData;
  alt: string;
  caption?: ReactNode;
  children?: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  // Caps the width of tall photos so they don't fill the screen.
  narrow?: boolean;
};

export function Figure({ src, alt, caption, children, cols = 1, narrow }: Props) {
  return (
    <figure className={narrow ? 'mx-auto w-full max-w-[420px]' : undefined}>
      <a href={src.src} target="_blank" rel="noopener" aria-label={`${alt}, full size`}>
        <Image src={src} alt={alt} sizes={sizes[cols]} className="h-auto w-full" />
      </a>
      {caption && <figcaption className={captionClass}>{caption}</figcaption>}
      {children}
    </figure>
  );
}

const grid = { 2: 'min-[600px]:grid-cols-2', 3: 'min-[600px]:grid-cols-3', 4: 'grid-cols-2 min-[600px]:grid-cols-4' };

export function Figures({ cols, caption, children }: { cols: 2 | 3 | 4; caption?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <div className={`grid gap-4 ${grid[cols]}`}>{children}</div>
      {caption && <p className={captionClass}>{caption}</p>}
    </div>
  );
}

// A row of same-height images that scrolls sideways, for long runs of scope captures.
export function Strip({ images }: { images: { src: StaticImageData; alt: string }[] }) {
  return (
    <div className="flex snap-x gap-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable image row">
      {images.map((image) => (
        <a key={image.src.src} href={image.src.src} target="_blank" rel="noopener" className="shrink-0 snap-start">
          <Image src={image.src} alt={image.alt} sizes="(max-width: 600px) 80vw, 460px" className="h-[200px] w-auto min-[600px]:h-[270px]" />
        </a>
      ))}
    </div>
  );
}
