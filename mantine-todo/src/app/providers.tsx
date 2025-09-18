'use client';

import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider defaultColorScheme="auto">
      <Notifications position="top-right" />
      {children}
    </MantineProvider>
  );
}

