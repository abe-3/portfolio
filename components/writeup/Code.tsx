// Sits inside Typography.Prose, which styles the <pre>. Ligatures are off so `<=` and `<-` read as typed.
export function Code({ lang, children }: { lang: string; children: string }) {
  return (
    <figure>
      <figcaption className="typography typography--body-xs typography--color-muted font-mono">{lang}</figcaption>
      <pre className="max-h-100 overflow-auto [font-variant-ligatures:none]" tabIndex={0}>
        <code>{children.trim()}</code>
      </pre>
    </figure>
  );
}
