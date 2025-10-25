'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PatientDetailPage } from '@/components/clinical/PatientDetailPage';
import { Patient } from '@/types';
import { usePatientStore } from '@/store/patientStore';
import { AppLayout } from '@/components/layout/AppLayout';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PatientDetailRoute() {
  const params = useParams();
  const router = useRouter();
  const { selectPatient } = usePatientStore();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock patient data - in real app, fetch from API
  const mockPatients: Patient[] = [
    {
      id: '1',
      identifier: 'ABCABC000025',
      name: 'Kidane Berhe',
      givenName: 'Kidane',
      familyName: 'Berhe',
      gender: 'M',
      birthDate: '1985-03-15',
      age: 39,
      phoneNumber: '+251-911-234-567',
      email: 'kidane.berhe@email.com',
      address: 'Addis Ababa, Ethiopia',
      status: 'active',
      lastVisit: '2024-01-15',
      allergies: [],
      activePrograms: [{ id: '1', name: 'Diabetes Management', description: 'Diabetes care program', enrollmentDate: '2024-01-01', status: 'active' as const, outcomes: [] }],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-15'
    },
    {
      id: '2',
      identifier: 'ABC200001',
      name: 'Jumpin Jackflash',
      givenName: 'Jumpin',
      familyName: 'Jackflash',
      gender: 'M',
      birthDate: '1990-07-22',
      age: 34,
      phoneNumber: '+251-922-345-678',
      email: 'jumpin.jackflash@email.com',
      address: 'Addis Ababa, Ethiopia',
      status: 'active',
      lastVisit: '2024-01-14',
      allergies: [],
      activePrograms: [{ id: '2', name: 'Hypertension Management', description: 'Hypertension care program', enrollmentDate: '2024-01-01', status: 'active' as const, outcomes: [] }],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-14'
    },
    {
      id: '3',
      identifier: 'ABC200000',
      name: 'Dummy Test',
      givenName: 'Dummy',
      familyName: 'Test',
      gender: 'F',
      birthDate: '1995-12-10',
      age: 29,
      phoneNumber: '+251-933-456-789',
      email: 'dummy.test@email.com',
      address: 'Addis Ababa, Ethiopia',
      status: 'admitted',
      lastVisit: '2024-01-13',
      allergies: [],
      activePrograms: [{ id: '3', name: 'Maternal Health', description: 'Maternal health program', enrollmentDate: '2024-01-01', status: 'active' as const, outcomes: [] }],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-13'
    },
    {
      id: '4',
      identifier: 'ABC200002',
      name: 'Jane Olivier',
      givenName: 'Jane',
      familyName: 'Olivier',
      gender: 'F',
      birthDate: '1988-05-18',
      age: 36,
      phoneNumber: '+251-944-567-890',
      email: 'jane.olivier@email.com',
      address: 'Addis Ababa, Ethiopia',
      status: 'active',
      lastVisit: '2024-01-12',
      allergies: [],
      activePrograms: [{ id: '4', name: 'Cardiac Care', description: 'Cardiac care program', enrollmentDate: '2024-01-01', status: 'active' as const, outcomes: [] }],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-12'
    }
  ];

  useEffect(() => {
    const patientId = params.id as string;
    const foundPatient = mockPatients.find(p => p.id === patientId);
    
    if (foundPatient) {
      setPatient(foundPatient);
      selectPatient(foundPatient);
    }
  }, [params.id, selectPatient]);

  const handleBack = () => {
    router.push('/patients');
  };

  const handleStartConsultation = () => {
    if (patient) {
      router.push(`/consultation/${patient.id}`);
    }
  };

  if (!patient) {
    return (
      <AppLayout>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Patient Not Found</h2>
            <p className="text-gray-600 mb-4">The patient you're looking for doesn't exist.</p>
            <Button onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Patients
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Patients
            </Button>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
              <span className="text-gray-500">({patient.identifier})</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href={`/consultation/${patient.id}`}>
              <Button>
                Start Consultation
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <PatientDetailPage 
          patient={patient} 
          onBack={handleBack}
          onStartConsultation={handleStartConsultation}
        />
      </main>
    </AppLayout>
  );
}
