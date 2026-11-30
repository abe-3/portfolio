import { Card, Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { LoginForm } from '@/components/files/LoginForm';

export const metadata: Metadata = { title: 'Files · Abraham Rock', robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4">
      <Card>
        <Card.Header>
          <Typography.Heading level={1}>Files</Typography.Heading>
        </Card.Header>
        <Card.Content>
          <LoginForm />
        </Card.Content>
      </Card>
    </main>
  );
}
