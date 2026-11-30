'use client';

import { Button, Card, Label, ProgressBar, toast, Typography } from '@heroui/react';
import { upload } from '@vercel/blob/client';
import { useRef, useState, type DragEvent, type ReactNode } from 'react';
import { formatSize } from './formatSize';

const multipartThreshold = 100 * 1024 * 1024;

type Progress = { name: string; percent: number };

export function UploadButton({ prefix, onUploaded, children }: { prefix: string; onUploaded: () => void; children: ReactNode }) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [dragging, setDragging] = useState(false);

  async function send(files: File[]) {
    // The upload route also caps each file to the space left, but the Blob client hides its error
    // message, so check here first to say why.
    const usage = await fetch('/api/files?usage');
    if (!usage.ok) {
      toast.danger("Couldn't check storage space", { description: `Request failed (${usage.status})` });
      return;
    }
    const { usedBytes, limitBytes } = (await usage.json()) as { usedBytes: number; limitBytes: number };
    const needed = files.reduce((sum, f) => sum + f.size, 0);
    if (needed > limitBytes - usedBytes) {
      toast.danger('Not enough storage space', {
        description: `${formatSize(Math.max(limitBytes - usedBytes, 0))} left, and ${files.length === 1 ? 'this file is' : 'these files are'} ${formatSize(needed)}.`,
      });
      return;
    }

    setProgress(files.map((f) => ({ name: f.name, percent: 0 })));
    for (const [i, file] of files.entries()) {
      try {
        await upload(prefix + file.name, file, {
          access: 'private',
          handleUploadUrl: '/api/files/upload',
          multipart: file.size > multipartThreshold,
          onUploadProgress: ({ percentage }) =>
            setProgress((all) => all.map((p, j) => (j === i ? { ...p, percent: percentage } : p))),
        });
      } catch (error) {
        toast.danger(`Couldn't upload ${file.name}`, { description: error instanceof Error ? error.message : String(error) });
        break;
      }
    }
    setProgress([]);
    onUploaded();
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const files = [...e.dataTransfer.files];
    if (files.length > 0) send(files);
  }

  return (
    <Card
      variant={dragging ? 'tertiary' : 'default'}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <Card.Content className="flex-row flex-wrap items-center gap-3">
        <Button isDisabled={progress.length > 0} onPress={() => input.current?.click()}>
          Upload files
        </Button>
        <Typography.Paragraph size="sm" color="muted" className="mr-auto">
          or drop them here, into {prefix || 'the top level'}
        </Typography.Paragraph>
        {children}
      </Card.Content>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = '';
          if (files.length > 0) send(files);
        }}
      />
      {progress.length > 0 && (
        <Card.Footer className="flex-col gap-2">
          {progress.map((p) => (
            <ProgressBar key={p.name} aria-label={`Uploading ${p.name}`} value={p.percent} size="sm">
              <Label className="truncate">{p.name}</Label>
              <ProgressBar.Output />
              <ProgressBar.Track>
                <ProgressBar.Fill />
              </ProgressBar.Track>
            </ProgressBar>
          ))}
        </Card.Footer>
      )}
    </Card>
  );
}
