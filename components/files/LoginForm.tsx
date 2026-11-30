'use client';

import { Alert, Button, Form, Input, Label, TextField } from '@heroui/react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

export function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setPending(true);
    setError(null);
    const response = await fetch('/api/login', { method: 'POST', body });
    if (response.ok) {
      router.replace('/files');
      return;
    }
    setPending(false);
    setError(response.status === 401 ? 'Wrong password.' : `Sign-in failed (${response.status}).`);
  }

  return (
    <Form onSubmit={onSubmit} className="flex flex-col gap-4">
      <TextField name="password" type="password" isRequired autoFocus>
        <Label>Password</Label>
        <Input variant="secondary" autoComplete="current-password" />
      </TextField>
      {error && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{error}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}
      <Button type="submit" isPending={pending}>
        Sign in
      </Button>
    </Form>
  );
}
