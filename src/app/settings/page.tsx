'use client';

import { SettingsModule } from '@/features/settings';
import { AppLayout, Header } from '@/shared';

export default function SettingsPage() {
  return (
    <AppLayout>
      <Header title="Settings & Configuration" />
      <main className="flex-1 overflow-hidden">
        <SettingsModule />
      </main>
    </AppLayout>
  );
}
