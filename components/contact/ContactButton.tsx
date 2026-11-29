'use client';

import { Toast, toast } from '@heroui/react';
import { linkVariants } from '@heroui/styles';
import { revealEmail } from './actions';

async function requireEmail(): Promise<string> {
  const email = await revealEmail();
  if (!email) throw new Error('Email isn’t set up yet.');
  return email;
}

export function ContactButton() {
  async function copy() {
    const email = requireEmail();
    try {
      // Safari only allows clipboard writes inside the click itself, so hand it the pending address
      // instead of awaiting the server action first.
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': email })]);
      toast.success('Email copied to clipboard', { description: await email });
    } catch {
      // Clipboard refused or the address is missing: show the address (or why not) instead.
      const address = await email.catch(() => null);
      if (address) toast('Email', { description: address });
      else toast.danger('Email isn’t set up yet.');
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className={linkVariants().base()}>
        Email
      </button>
      <Toast.Provider placement="bottom end" />
    </>
  );
}
