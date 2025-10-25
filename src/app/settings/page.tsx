'use client';

import { SettingsModule } from '@/components/clinical/SettingsModule';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/layout/Header';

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
