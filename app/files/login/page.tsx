import { Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { LoginForm } from '@/components/files/LoginForm';

export const metadata: Metadata = { title: 'Files · Abraham Rock', robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4 py-12">
      <Typography.Heading level={1} className="mb-6">Files</Typography.Heading>
      <LoginForm />
    </main>
  );
}
