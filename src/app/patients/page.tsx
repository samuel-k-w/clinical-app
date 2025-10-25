'use client';

import { PatientListCategories } from '@/components/clinical/PatientListCategories';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/layout/Header';

export default function PatientsPage() {
  const handlePatientSelect = (patient: any) => {
    // Navigate to patient detail page
    window.location.href = `/patients/${patient.id}`;
  };

  const handleStartConsultation = (patient: any) => {
    // Navigate to consultation page
    window.location.href = `/consultation/${patient.id}`;
  };

  return (
    <AppLayout>
      <Header title="Patient Management" />
      <main className="flex-1 overflow-hidden">
        <PatientListCategories 
          onPatientSelect={handlePatientSelect}
          onStartConsultation={handleStartConsultation}
        />
      </main>
    </AppLayout>
  );
}
