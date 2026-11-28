import { Link, Typography } from '@heroui/react';
import { ThemeToggle } from '@/components/ThemeToggle';

const links = [
  { label: 'Résumé', href: '/reports/resume.pdf' },
  { label: 'GitHub', href: 'https://github.com/abe-3' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abrahamrock/' },
  { label: 'Email', href: '#' }, // ?
];

export function Header() {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pt-6 pb-4">
      <div>
        <Typography.Heading level={1}>Abe Rock</Typography.Heading>
        <Typography.Paragraph color="muted">Electrical engineering, Harvey Mudd 2027</Typography.Paragraph>
      </div>
      <nav aria-label="Links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {links.map((link) => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
