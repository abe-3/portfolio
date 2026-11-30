import { Typography } from '@heroui/react';

// Sits inside Typography.Prose, which styles the <pre>. Ligatures are off so `<=` and `<-` read as typed.
export function Code({ lang, children }: { lang: string; children: string }) {
  return (
    <figure>
      <figcaption>
        <Typography.Paragraph size="xs" color="muted" className="font-mono">
          {lang}
        </Typography.Paragraph>
      </figcaption>
      <pre className="my-0 max-h-100 [font-variant-ligatures:none]" tabIndex={0}>
        <code>{children.trim()}</code>
      </pre>
    </figure>
  );
}
