import { Button, Form, Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { FileList } from '@/components/files/FileList';
import { isSignedIn, sessionCookie } from '@/lib/auth';

export const metadata: Metadata = { title: 'Files · Abraham Rock', robots: { index: false } };

export default async function FilesPage() {
  // Also enforced by proxy.ts; checked again so this page never renders for a signed-out request.
  if (!isSignedIn((await cookies()).get(sessionCookie)?.value)) redirect('/files/login');

  return (
    <main className="mx-auto max-w-5xl px-4 pb-12 md:px-12">
      <header className="flex items-center justify-between py-5">
        <Typography.Heading level={1}>Files</Typography.Heading>
        <Form action="/api/logout" method="post">
          <Button type="submit" size="sm" variant="tertiary">
            Sign out
          </Button>
        </Form>
      </header>
      <FileList />
    </main>
  );
}
