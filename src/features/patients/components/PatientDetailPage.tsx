'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  Activity,
  FileText,
  Pill,
  TestTube,
  Camera,
  AlertTriangle,
  Edit,
  Printer,
  Share
} from 'lucide-react';
import { Patient } from '../types';
import { usePatientStore } from '../services/patientStore';

interface PatientDetailPageProps {
  patient: Patient;
  onBack: () => void;
  onStartConsultation?: () => void;
}

export function PatientDetailPage({ patient, onBack, onStartConsultation }: PatientDetailPageProps) {
  const { selectPatient } = usePatientStore();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for demonstration
  const patientHistory = [
    {
      id: '1',
      date: '2024-01-15',
      type: 'Consultation',
      provider: 'Dr. Smith',
      diagnosis: 'Hypertension',
      status: 'Completed'
    },
    {
      id: '2',
      date: '2024-01-10',
      type: 'Lab Test',
      provider: 'Lab Tech',
      diagnosis: 'Blood Test',
      status: 'Results Available'
    },
    {
      id: '3',
      date: '2024-01-05',
      type: 'Medication',
      provider: 'Dr. Smith',
      diagnosis: 'Prescription',
      status: 'Active'
    }
  ];

  const currentMedications = [
    {
      id: '1',
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      startDate: '2024-01-01',
      status: 'Active'
    },
    {
      id: '2',
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      startDate: '2024-01-01',
      status: 'Active'
    }
  ];

  const labResults = [
    {
      id: '1',
      testName: 'HbA1c',
      value: '7.2%',
      normalRange: '< 7.0%',
      status: 'High',
      date: '2024-01-15'
    },
    {
      id: '2',
      testName: 'Blood Pressure',
      value: '140/90',
      normalRange: '< 120/80',
      status: 'High',
      date: '2024-01-15'
    }
  ];

  const handleStartConsultation = () => {
    selectPatient(patient);
    if (onStartConsultation) {
      onStartConsultation();
    } else {
      console.log('Starting consultation for:', patient.name);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge variant="outline" className="bg-green-100 text-green-800">Active</Badge>;
      case 'High':
        return <Badge variant="destructive">High</Badge>;
      case 'Normal':
        return <Badge variant="outline" className="bg-green-100 text-green-800">Normal</Badge>;
      case 'Completed':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Patients
            </Button>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{patient.name}</h1>
                <p className="text-sm text-gray-500">ID: {patient.identifier}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button size="sm" onClick={handleStartConsultation}>
              <Activity className="h-4 w-4 mr-2" />
              Start Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="medications">Medications</TabsTrigger>
              <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="h-full">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Patient Information */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5" />
                      <span>Patient Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                        <p className="text-sm text-gray-900">{patient.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Patient ID</label>
                        <p className="text-sm text-gray-900">{patient.identifier}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Age</label>
                        <p className="text-sm text-gray-900">{patient.age} years</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Gender</label>
                        <p className="text-sm text-gray-900">{patient.gender === 'M' ? 'Male' : 'Female'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                        <p className="text-sm text-gray-900">{new Date(patient.birthDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Status</label>
                        <div className="mt-1">
                          {getStatusBadge(patient.status === 'active' ? 'Active' : patient.status)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {patient.phoneNumber && (
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{patient.phoneNumber}</span>
                          </div>
                        )}
                        {patient.email && (
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{patient.email}</span>
                          </div>
                        )}
                        {patient.address && (
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{patient.address}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions & Alerts */}
                <div className="space-y-6">
                  {/* Clinical Alerts */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        <span>Clinical Alerts</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                          <p className="text-sm font-medium text-red-900">Allergy Alert</p>
                          <p className="text-xs text-red-700">Patient has penicillin allergy</p>
                        </div>
                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                          <p className="text-sm font-medium text-yellow-900">Medication Due</p>
                          <p className="text-xs text-yellow-700">Metformin refill due in 3 days</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Active Programs */}
                  {patient.activePrograms && patient.activePrograms.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <Heart className="h-5 w-5" />
                          <span>Active Programs</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {patient.activePrograms.map((program, index) => (
                            <Badge key={index} variant="outline" className="bg-blue-100 text-blue-800">
                              {program.name}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button className="w-full justify-start" variant="outline">
                        <Activity className="h-4 w-4 mr-2" />
                        Start Consultation
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <Pill className="h-4 w-4 mr-2" />
                        Prescribe Medication
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <TestTube className="h-4 w-4 mr-2" />
                        Order Lab Test
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <Camera className="h-4 w-4 mr-2" />
                        Order Radiology
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="history" className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Patient History</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patientHistory.map((entry) => (
                      <div key={entry.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="font-medium">{entry.date}</span>
                          </div>
                          {getStatusBadge(entry.status)}
                        </div>
                        <div className="space-y-1">
                          <p className="font-medium">{entry.type}</p>
                          <p className="text-sm text-gray-600">Provider: {entry.provider}</p>
                          <p className="text-sm text-gray-600">Details: {entry.diagnosis}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="medications" className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Pill className="h-5 w-5" />
                    <span>Current Medications</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentMedications.map((medication) => (
                      <div key={medication.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{medication.name}</h3>
                          {getStatusBadge(medication.status)}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Dosage:</span> {medication.dosage}
                          </div>
                          <div>
                            <span className="font-medium">Frequency:</span> {medication.frequency}
                          </div>
                          <div>
                            <span className="font-medium">Start Date:</span> {medication.startDate}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="lab-results" className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TestTube className="h-5 w-5" />
                    <span>Lab Results</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {labResults.map((result) => (
                      <div key={result.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{result.testName}</h3>
                          {getStatusBadge(result.status)}
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-500">Value:</span>
                            <p className="text-lg font-semibold">{result.value}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-500">Normal Range:</span>
                            <p className="text-sm">{result.normalRange}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-500">Date:</span>
                            <p className="text-sm">{result.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Documents</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="font-medium text-gray-900 mb-2">No Documents</h3>
                      <p className="text-sm text-gray-500">
                        Patient documents will be displayed here
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

