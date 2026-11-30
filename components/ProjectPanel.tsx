'use client';

import { Button, buttonVariants, Card, Chip, Link, Typography } from '@heroui/react';
import { linkVariants } from '@heroui/styles';
import Image from 'next/image';
import NextLink from 'next/link';
import { graduation } from '@/data/rows';
import { dateRange, monthIndex, monthLabel } from '@/lib/time';
import type { LinkKind, Project, Selection, Span } from '@/types';

const linkLabels: Record<LinkKind, string> = {
  writeup: 'Write-up',
  pdf: 'Report (PDF)',
  code: 'Code',
  video: 'Video',
  site: 'Website',
};

type Props = {
  selection: Selection;
  cursor: number;
  spans: Span[];
  onPick: (id: string) => void;
};

export function ProjectPanel({ selection, cursor, spans, onPick }: Props) {
  const project = selection?.kind === 'project' ? spans.find((s) => s.project.id === selection.id)?.project : undefined;

  return (
    <Card className="mt-5 max-w-[780px]">
      {project ? (
        <ProjectDetail project={project} />
      ) : selection?.kind === 'grad' ? (
        <Card.Header>
          <Card.Description>
            {graduation.school} · {monthLabel(monthIndex(graduation.month))}
          </Card.Description>
          <Typography.Heading level={2}>Graduation</Typography.Heading>
          <Typography.Paragraph>{graduation.degree}.</Typography.Paragraph>
        </Card.Header>
      ) : (
        <ActiveAt cursor={cursor} spans={spans} onPick={onPick} />
      )}
    </Card>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <Card.Header>
        <Card.Description>
          {project.teaching && 'Teaching · '}
          {project.org} · {dateRange(project)}
        </Card.Description>
        <Typography.Heading level={2}>{project.title}</Typography.Heading>
      </Card.Header>
      <Card.Content className="flex flex-col gap-4">
        {project.blurb && <Typography.Paragraph color={project.result ? 'muted' : 'default'}>{project.blurb}</Typography.Paragraph>}
        {project.parts && (
          <div className="flex flex-col gap-2">
            {project.parts.some((part) => part.href) && (
              <Typography.Paragraph color="muted" weight="medium">
                Write-ups
              </Typography.Paragraph>
            )}
            <ol className="flex flex-col gap-1.5">
              {project.parts.map((part) => (
                <li key={part.title}>
                  {part.href ? (
                    // Underlined at rest, since HeroUI links otherwise only underline on hover and read as plain text here.
                    <NextLink href={part.href} className={`${linkVariants().base()} underline`}>
                      {part.title}
                    </NextLink>
                  ) : (
                    <Typography.Paragraph>{part.title}</Typography.Paragraph>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
        {project.result && (
          // pre-line so a result covering two projects can break into paragraphs.
          <Typography.Paragraph weight="medium" className="whitespace-pre-line">
            {project.result}
          </Typography.Paragraph>
        )}
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={750}
            sizes="(max-width: 820px) 100vw, 736px"
            className="h-auto w-full rounded-xl"
          />
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Chip key={tag} size="sm">
              {tag}
            </Chip>
          ))}
        </div>
      </Card.Content>
      {project.links && project.links.length > 0 && (
        <Card.Footer className="flex flex-wrap gap-2">
          {project.links.map((link) =>
            // PDFs aren't routes, so they skip the router (and its prefetch) and open in a new tab.
            link.href.startsWith('/') && link.kind !== 'pdf' ? (
              <NextLink key={link.href} href={link.href} className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
                {link.label ?? linkLabels[link.kind]}
              </NextLink>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                {link.label ?? linkLabels[link.kind]}
              </Link>
            ),
          )}
        </Card.Footer>
      )}
    </>
  );
}

function ActiveAt({ cursor, spans, onPick }: { cursor: number; spans: Span[]; onPick: (id: string) => void }) {
  const active = spans.filter((s) => s.start <= cursor && cursor < s.end);
  return (
    <>
      <Card.Header>
        <Card.Description>Cursor at {monthLabel(cursor)}</Card.Description>
        <Typography.Heading level={2}>{active.length > 0 ? `${active.length} active` : 'Nothing active'}</Typography.Heading>
      </Card.Header>
      <Card.Content>
        {active.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {active.map((s) => (
              <Button key={s.project.id} variant="secondary" onPress={() => onPick(s.project.id)}>
                {s.project.title}
              </Button>
            ))}
          </div>
        ) : (
          <Typography.Paragraph>Click a segment to open a project.</Typography.Paragraph>
        )}
      </Card.Content>
    </>
  );
}
