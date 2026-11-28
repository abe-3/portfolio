import katex from 'katex';

// Rendered on the server to MathML, which browsers draw natively, so no KaTeX CSS, fonts or JS
// reach the client. throwOnError makes a typo in the TeX fail the build instead of shipping red text.
export function Tex({ t }: { t: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(t, { output: 'mathml', throwOnError: true }) }} />;
}
