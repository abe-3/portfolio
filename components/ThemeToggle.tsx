'use client';

import { ToggleButton, ToggleButtonGroup } from '@heroui/react';
import { useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

// The theme lives on <html class="dark">, set before paint by the script in app/layout.tsx.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

const current = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

function choose(theme: Theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked (private mode); the choice still applies to this page view.
  }
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, () => null);

  return (
    <ToggleButtonGroup
      aria-label="Color theme"
      size="sm"
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={theme ? [theme] : []}
      onSelectionChange={(keys) => {
        if (keys.has('light')) choose('light');
        else if (keys.has('dark')) choose('dark');
      }}
    >
      <ToggleButton id="light">Light</ToggleButton>
      <ToggleButton id="dark">
        <ToggleButtonGroup.Separator />
        Dark
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
