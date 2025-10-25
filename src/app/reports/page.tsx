'use client';

import { ReportsModule } from '@/components/clinical/ReportsModule';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/layout/Header';

export default function ReportsPage() {
  return (
    <AppLayout>
      <Header title="Reports & Analytics" />
      <main className="flex-1 overflow-hidden">
        <ReportsModule />
      </main>
    </AppLayout>
  );
}
