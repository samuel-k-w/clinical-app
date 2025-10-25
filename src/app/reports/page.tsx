'use client';

import { ReportsModule } from '@/features/reports';
import { AppLayout, Header } from '@/shared';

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
