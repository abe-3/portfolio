import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter-tight",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Abraham Rock",
  description:
    "Electrical engineering, Harvey Mudd 2027. Projects shown as a waveform viewer.",
};

// HeroUI's dark theme keys off a .dark class rather than the media query, so set it on <html> before
// first paint: the visitor's saved choice from the theme toggle, otherwise the system setting.
const themeScript = `(() => {
  const m = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  const apply = () => {
    const theme = saved() ?? (m.matches ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  };
  apply();
  m.addEventListener('change', apply);
})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
