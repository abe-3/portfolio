import { buttonVariants, Link, Typography } from '@heroui/react';
import { ContactButton } from '@/components/contact/ContactButton';
import { ThemeToggle } from '@/components/ThemeToggle';

const links = [
  { label: 'Résumé', href: '/reports/resume.pdf' },
  { label: 'GitHub', href: 'https://github.com/abe-3' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abrahamrock/' },
];

export function Header() {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 pt-6 pb-4">
      <div>
        <Typography.Heading level={1}>Abraham Rock</Typography.Heading>
        <Typography.Paragraph color="muted">Electrical engineering, Harvey Mudd 2027</Typography.Paragraph>
      </div>
      <nav aria-label="Links" className="flex flex-wrap items-center gap-1">
        {links.map((link) => (
          <Link key={link.label} href={link.href} className={buttonVariants({ variant: 'tertiary', size: 'sm' })}>
            {link.label}
          </Link>
        ))}
        <ContactButton />
        <ThemeToggle />
      </nav>
    </header>
  );
}
