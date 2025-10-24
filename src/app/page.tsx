'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Stethoscope, 
  FileText, 
  Activity, 
  Settings,
  Search,
  Filter,
  Plus
} from 'lucide-react';
import { PatientList } from '@/components/clinical/PatientList';
import { PatientListCategories } from '@/components/clinical/PatientListCategories';
import { PatientDetailPage } from '@/components/clinical/PatientDetailPage';
import { PatientDashboard } from '@/components/clinical/PatientDashboard';
import { ConsultationModule } from '@/components/clinical/ConsultationModule';
import { ReportsModule } from '@/components/clinical/ReportsModule';
import { SettingsModule } from '@/components/clinical/SettingsModule';
import { PatientRegistration } from '@/components/clinical/PatientRegistration';
import { ClinicalAlerts } from '@/components/clinical/ClinicalAlerts';
import { usePatientStore } from '@/store/patientStore';
import { Patient } from '@/types';

export default function ClinicalApp() {
  const [activeTab, setActiveTab] = useState('patients');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showPatientDetail, setShowPatientDetail] = useState(false);
  const { currentPatient, selectPatient } = usePatientStore();

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowPatientDetail(true);
  };

  const handleBackToPatients = () => {
    setShowPatientDetail(false);
    setSelectedPatient(null);
  };

  const handleStartConsultation = (patient?: Patient) => {
    if (patient) {
      selectPatient(patient);
    }
    setActiveTab('consultation');
    setShowPatientDetail(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Clinical EMR</h1>
            </div>
            <div className="hidden md:flex items-center space-x-1 text-sm text-gray-500">
              <span>Bahmni Inspired</span>
              <span>•</span>
              <span>Open Source EMR</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients..."
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <PatientRegistration />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-73px)] overflow-y-auto">
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <nav className="flex-1 px-4 py-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-1 mb-6">
                <TabsTrigger value="patients" className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Patients</span>
                </TabsTrigger>
              </TabsList>
              
              <div className="space-y-2">
                <Button
                  variant={activeTab === 'patients' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('patients')}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Patient List
                </Button>
                
                {currentPatient && (
                  <>
                    <Button
                      variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
                      className="w-full justify-start"
                      onClick={() => setActiveTab('dashboard')}
                    >
                      <Activity className="h-4 w-4 mr-2" />
                      Patient Dashboard
                    </Button>
                    
                    <Button
                      variant={activeTab === 'consultation' ? 'default' : 'ghost'}
                      className="w-full justify-start"
                      onClick={() => setActiveTab('consultation')}
                    >
                      <Stethoscope className="h-4 w-4 mr-2" />
                      Consultation
                    </Button>
                  </>
                )}
                
                <Button
                  variant={activeTab === 'reports' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('reports')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Reports
                </Button>
                
                <Button
                  variant={activeTab === 'settings' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('settings')}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </Tabs>
          </nav>
          
          {/* User Info */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">DR</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  Dr. John Smith
                </p>
                <p className="text-xs text-gray-500 truncate">
                  General Medicine
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden">
          <Tabs value={activeTab} className="h-full">
            <TabsContent value="patients" className="h-full m-0">
              {showPatientDetail && selectedPatient ? (
                <PatientDetailPage 
                  patient={selectedPatient} 
                  onBack={handleBackToPatients}
                  onStartConsultation={handleStartConsultation}
                />
              ) : (
                <PatientListCategories 
                  onPatientSelect={handlePatientSelect} 
                  onStartConsultation={handleStartConsultation}
                />
              )}
            </TabsContent>
            
            <TabsContent value="dashboard" className="h-full m-0">
              {currentPatient ? (
                <PatientDashboard />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <Card className="w-96">
                    <CardHeader>
                      <CardTitle>No Patient Selected</CardTitle>
                      <CardDescription>
                        Please select a patient from the patient list to view their dashboard.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="consultation" className="h-full m-0">
              {currentPatient ? (
                <ConsultationModule />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <Card className="w-96">
                    <CardHeader>
                      <CardTitle>No Patient Selected</CardTitle>
                      <CardDescription>
                        Please select a patient from the patient list to start a consultation.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="reports" className="h-full m-0">
              <ReportsModule />
            </TabsContent>
            
            <TabsContent value="settings" className="h-full m-0">
              <SettingsModule />
            </TabsContent>
          </Tabs>
        </main>
      </div>
      
      {/* Clinical Alerts */}
      <ClinicalAlerts />
    </div>
  );
}