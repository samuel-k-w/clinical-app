'use client';

import { useState } from 'react';
import { usePatientStore } from '../services/patientStore';
import { useDashboardStore } from '../../dashboard/services/dashboardStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Weight, 
  Stethoscope,
  FileText,
  Pill,
  TestTube,
  Camera,
  AlertTriangle,
  TrendingUp,
  Calendar,
  User
} from 'lucide-react';
import { VitalSignsTracker } from './VitalSignsTracker';

export function PatientDashboard() {
  const { currentPatient } = usePatientStore();
  const [activeTab, setActiveTab] = useState('overview');

  if (!currentPatient) {
    return (
      <div className="h-full flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="flex items-center justify-center h-full">
            <div className="text-center">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">No Patient Selected</h3>
              <p className="text-sm text-gray-500">
                Please select a patient to view their dashboard
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Mock data for demonstration
  const vitalSigns = [
    { id: '1', type: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', date: '2024-01-15' },
    { id: '2', type: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', date: '2024-01-15' },
    { id: '3', type: 'Temperature', value: '98.6', unit: '°F', status: 'normal', date: '2024-01-15' },
    { id: '4', type: 'Weight', value: '70', unit: 'kg', status: 'normal', date: '2024-01-15' },
    { id: '5', type: 'BMI', value: '22.5', unit: 'kg/m²', status: 'normal', date: '2024-01-15' }
  ];

  const recentDiagnoses = [
    { id: '1', name: 'Type 2 Diabetes', code: 'E11', status: 'active', date: '2023-06-01' },
    { id: '2', name: 'Hypertension', code: 'I10', status: 'active', date: '2023-06-01' }
  ];

  const activeMedications = [
    { id: '1', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', status: 'active' },
    { id: '2', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', status: 'active' }
  ];

  const recentLabResults = [
    { id: '1', test: 'HbA1c', value: '7.2', unit: '%', status: 'abnormal', date: '2024-01-10' },
    { id: '2', test: 'Fasting Glucose', value: '140', unit: 'mg/dL', status: 'abnormal', date: '2024-01-10' },
    { id: '3', test: 'Creatinine', value: '1.1', unit: 'mg/dL', status: 'normal', date: '2024-01-10' }
  ];

  const upcomingAppointments = [
    { id: '1', date: '2024-01-20', time: '10:00 AM', type: 'Follow-up', provider: 'Dr. Smith' },
    { id: '2', date: '2024-01-25', time: '2:00 PM', type: 'Lab Review', provider: 'Dr. Johnson' }
  ];

  const clinicalAlerts = [
    { id: '1', type: 'allergy', severity: 'high', message: 'Penicillin allergy noted', date: '2024-01-15' },
    { id: '2', type: 'medication', severity: 'medium', message: 'Metformin due for refill', date: '2024-01-14' }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {currentPatient.name} - Patient Dashboard
            </h2>
            <p className="text-sm text-gray-500">
              {currentPatient.identifier} • {currentPatient.age} years • {currentPatient.gender === 'M' ? 'Male' : 'Female'}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Print Summary
            </Button>
            <Button size="sm">
              <Stethoscope className="h-4 w-4 mr-2" />
              Start Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="vitals">Vitals</TabsTrigger>
              <TabsTrigger value="medications">Medications</TabsTrigger>
              <TabsTrigger value="results">Lab Results</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="h-full">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Clinical Alerts */}
                  {clinicalAlerts.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <AlertTriangle className="h-5 w-5 text-red-500" />
                          <span>Clinical Alerts</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {clinicalAlerts.map((alert) => (
                            <div key={alert.id} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-md">
                              <div>
                                <p className="font-medium text-red-900">{alert.message}</p>
                                <p className="text-sm text-red-700">{alert.type} • {alert.severity}</p>
                              </div>
                              <Badge variant="destructive">{alert.severity}</Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Recent Diagnoses */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Diagnoses</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {recentDiagnoses.map((diagnosis) => (
                          <div key={diagnosis.id} className="flex items-center justify-between p-3 border rounded-md">
                            <div>
                              <p className="font-medium">{diagnosis.name}</p>
                              <p className="text-sm text-gray-500">ICD-10: {diagnosis.code}</p>
                            </div>
                            <div className="text-right">
                              <Badge variant={diagnosis.status === 'active' ? 'default' : 'secondary'}>
                                {diagnosis.status}
                              </Badge>
                              <p className="text-sm text-gray-500 mt-1">{diagnosis.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Upcoming Appointments */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Appointments</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {upcomingAppointments.map((appointment) => (
                          <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-md">
                            <div>
                              <p className="font-medium">{appointment.type}</p>
                              <p className="text-sm text-gray-500">with {appointment.provider}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">{appointment.date}</p>
                              <p className="text-sm text-gray-500">{appointment.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Patient Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Patient Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Age</p>
                        <p className="text-lg">{currentPatient.age} years</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Gender</p>
                        <p className="text-lg">{currentPatient.gender === 'M' ? 'Male' : 'Female'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Last Visit</p>
                        <p className="text-lg">
                          {currentPatient.lastVisit ? 
                            new Date(currentPatient.lastVisit).toLocaleDateString() : 
                            'No visits'
                          }
                        </p>
                      </div>
                      {currentPatient.allergies.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700">Allergies</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {currentPatient.allergies.map((allergy) => (
                              <Badge key={allergy.id} variant="destructive" className="text-xs">
                                {allergy.allergen}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button className="w-full justify-start" variant="outline">
                        <Stethoscope className="h-4 w-4 mr-2" />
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

            <TabsContent value="vitals" className="h-full">
              <VitalSignsTracker />
            </TabsContent>

            <TabsContent value="medications" className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Active Medications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {activeMedications.map((medication) => (
                      <div key={medication.id} className="flex items-center justify-between p-3 border rounded-md">
                        <div>
                          <p className="font-medium">{medication.name}</p>
                          <p className="text-sm text-gray-500">{medication.dosage} • {medication.frequency}</p>
                        </div>
                        <Badge variant={medication.status === 'active' ? 'default' : 'secondary'}>
                          {medication.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Lab Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentLabResults.map((result) => (
                      <div key={result.id} className="flex items-center justify-between p-3 border rounded-md">
                        <div>
                          <p className="font-medium">{result.test}</p>
                          <p className="text-sm text-gray-500">{result.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{result.value} {result.unit}</p>
                          <Badge variant={result.status === 'normal' ? 'default' : 'destructive'}>
                            {result.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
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
