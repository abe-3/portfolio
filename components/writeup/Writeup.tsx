import { Breadcrumbs, Card, Typography } from '@heroui/react';
import { linkVariants } from '@heroui/styles';
import type { Metadata } from 'next';
import NextLink from 'next/link';
import type { ReactNode } from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { projects } from '@/data/projects';

function findWriteup(href: string) {
  for (const project of projects) {
    const parts = project.parts ?? [];
    const index = parts.findIndex((p) => p.href === href);
    const part = parts[index];
    if (part) return { project, part, prev: parts[index - 1], next: parts[index + 1] };
  }
  throw new Error(`No project part links to ${href}`);
}

export function writeupMetadata(href: string): Metadata {
  const { part } = findWriteup(href);
  return { title: `${part.title} · Abraham Rock` };
}

type Props = { href: string; meta?: ReactNode; children: ReactNode };

export function Writeup({ href, meta, children }: Props) {
  const { project, part, prev, next } = findWriteup(href);
  const slug = href.split('/').pop();

  return (
    <main className="mx-auto max-w-[1240px] px-[max(4vw,16px)] pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <Breadcrumbs className="min-w-0 flex-wrap">
          <Breadcrumbs.Item href="/">portfolio</Breadcrumbs.Item>
          <Breadcrumbs.Item href={`/#${project.id}`}>{project.short}</Breadcrumbs.Item>
          <Breadcrumbs.Item>{slug}</Breadcrumbs.Item>
        </Breadcrumbs>
        <ThemeToggle />
      </div>

      <article className="mx-auto mt-10 max-w-[820px]">
        <Typography.Paragraph color="muted" size="sm">
          {project.org}
        </Typography.Paragraph>
        <Typography.Heading level={1}>{part.title}</Typography.Heading>
        {meta && <Typography.Prose className="mt-2 text-muted">{meta}</Typography.Prose>}
        <Typography.Prose className="mt-8 flex flex-col gap-4 wrap-break-word">{children}</Typography.Prose>
      </article>

      <nav aria-label="Other write-ups" className="mx-auto mt-14 grid max-w-[820px] gap-3 min-[600px]:grid-cols-2">
        {prev?.href ? <PartLink title={prev.title} href={prev.href} label="Previous" /> : <span />}
        {next?.href && <PartLink title={next.title} href={next.href} label="Next" />}
      </nav>
    </main>
  );
}

function PartLink({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <Card>
      <Card.Header>
        <Card.Description>{label}</Card.Description>
        <Card.Title>
          <NextLink href={href} className={linkVariants().base()}>
            {title}
          </NextLink>
        </Card.Title>
      </Card.Header>
    </Card>
  );
}
