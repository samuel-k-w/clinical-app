'use client';

import { Sidebar } from './Sidebar';
import { ClinicalAlerts } from '../../features/dashboard/components/ClinicalAlerts';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
      
      {/* Clinical Alerts */}
      <ClinicalAlerts />
    </div>
  );
}
