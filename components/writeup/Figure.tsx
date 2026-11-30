import { ScrollShadow, Typography } from '@heroui/react';
import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

const sizes = {
  1: '(max-width: 768px) 100vw, 768px',
  2: '(max-width: 640px) 100vw, 384px',
  3: '(max-width: 640px) 100vw, 256px',
  4: '(max-width: 640px) 50vw, 192px',
};

type Props = {
  src: StaticImageData;
  alt: string;
  caption?: ReactNode;
  children?: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  // Caps the width of tall photos so they don't fill the screen.
  narrow?: boolean;
};

function Caption({ children }: { children: ReactNode }) {
  return (
    <figcaption>
      <Typography.Paragraph size="xs" color="muted" align="center">
        {children}
      </Typography.Paragraph>
    </figcaption>
  );
}

// my-0 drops the margin Prose puts on images, since the gap between blocks already spaces them.
export function Figure({ src, alt, caption, children, cols = 1, narrow }: Props) {
  return (
    <figure className={narrow ? 'mx-auto w-full max-w-md' : undefined}>
      <a href={src.src} target="_blank" rel="noopener" aria-label={`${alt}, full size`}>
        <Image src={src} alt={alt} sizes={sizes[cols]} className="my-0 h-auto w-full" />
      </a>
      {caption && <Caption>{caption}</Caption>}
      {children}
    </figure>
  );
}

const grid = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'grid-cols-2 sm:grid-cols-4' };

export function Figures({ cols, caption, children }: { cols: 2 | 3 | 4; caption?: ReactNode; children: ReactNode }) {
  return (
    <figure>
      <div className={`grid gap-4 ${grid[cols]}`}>{children}</div>
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

// A row of same-height images that scrolls sideways, for long runs of scope captures.
export function Strip({ images }: { images: { src: StaticImageData; alt: string }[] }) {
  return (
    <ScrollShadow orientation="horizontal" className="flex gap-3" tabIndex={0} role="region" aria-label="Scrollable image row">
      {images.map((image) => (
        <a key={image.src.src} href={image.src.src} target="_blank" rel="noopener" className="shrink-0">
          <Image src={image.src} alt={image.alt} sizes="(max-width: 640px) 80vw, 460px" className="my-0 h-50 w-auto sm:h-68" />
        </a>
      ))}
    </ScrollShadow>
  );
}
