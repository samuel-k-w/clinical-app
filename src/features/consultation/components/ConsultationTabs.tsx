'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Stethoscope,
  FileText,
  Activity,
  MessageSquare,
  ShoppingCart,
  Pill,
  TestTube,
  Save,
  Plus,
  Upload,
  User
} from 'lucide-react';
import { usePatientStore } from '../../patients/services/patientStore';

export function ConsultationTabs() {
  const { currentPatient } = usePatientStore();
  const [activeTab, setActiveTab] = useState('observations');
  const [consultationNotes, setConsultationNotes] = useState('');

  // Debug logging
  console.log('ConsultationTabs - currentPatient:', currentPatient);

  if (!currentPatient) {
    return (
      <div className="h-full flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="flex items-center justify-center h-full">
            <div className="text-center">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">No Patient Selected</h3>
              <p className="text-sm text-gray-500">
                Please select a patient to start consultation
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSave = () => {
    console.log('Saving consultation data...');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Patient Header */}
      <div className="bg-teal-600 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span className="font-semibold">{currentPatient.name}</span>
              <span className="text-teal-200">({currentPatient.identifier})</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Patient Info Bar */}
      <div className="bg-gray-100 px-6 py-2 border-b">
        <div className="flex items-center space-x-4 text-sm text-gray-700">
          <span>{currentPatient.name} ({currentPatient.identifier})</span>
          <span>|</span>
          <span>{currentPatient.gender === 'M' ? 'Male' : 'Female'}</span>
          <span>|</span>
          <span>{currentPatient.age} years</span>
        </div>
      </div>

      {/* Consultation Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
          <div className="bg-white border-b">
            <TabsList className="grid w-full grid-cols-7 h-12">
              <TabsTrigger value="observations" className="flex items-center space-x-2">
                <Activity className="h-4 w-4" />
                <span>Observations</span>
              </TabsTrigger>
              <TabsTrigger value="diagnoses" className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Diagnoses</span>
              </TabsTrigger>
              <TabsTrigger value="disposition" className="flex items-center space-x-2">
                <Stethoscope className="h-4 w-4" />
                <span>Disposition</span>
              </TabsTrigger>
              <TabsTrigger value="consultation" className="flex items-center space-x-2">
                <MessageSquare className="h-4 w-4" />
                <span>Consultation</span>
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex items-center space-x-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Orders</span>
              </TabsTrigger>
              <TabsTrigger value="medications" className="flex items-center space-x-2">
                <Pill className="h-4 w-4" />
                <span>Medications</span>
              </TabsTrigger>
              <TabsTrigger value="bacteriology" className="flex items-center space-x-2">
                <TestTube className="h-4 w-4" />
                <span>Bacteriology</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Observations Tab */}
          <TabsContent value="observations" className="h-full m-0">
            <div className="h-full p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <Card>
                  <CardHeader>
                    <CardTitle>History and Examination</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="chiefComplaint">Chief Complaint</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fever">Fever</SelectItem>
                          <SelectItem value="cough">Cough</SelectItem>
                          <SelectItem value="headache">Headache</SelectItem>
                          <SelectItem value="chest-pain">Chest Pain</SelectItem>
                          <SelectItem value="abdominal-pain">Abdominal Pain</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="duration">Sign/symptom duration</Label>
                      <div className="flex space-x-2">
                        <Input id="duration" placeholder="Enter duration" />
                        <div className="flex space-x-1">
                          {['Hours', 'Days', 'Weeks', 'Months', 'Years'].map((unit) => (
                            <Button key={unit} variant="outline" size="sm">
                              {unit}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="history">History of present illness</Label>
                      <Textarea 
                        id="history"
                        placeholder="Enter history of present illness..."
                        rows={4}
                      />
                    </div>
                    
                    <div>
                      <Label>Smoking status</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {[
                          'Unknown if ever smoked',
                          'Current every day smoker',
                          'Former smoker',
                          'Current light tobacco smoker',
                          'Current heavy tobacco smoker',
                          'Smoker',
                          'Current some day smoker',
                          'Never smoker'
                        ].map((status) => (
                          <Button
                            key={status}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                          >
                            {status}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>History and Examination</CardTitle>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Obs Form
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Chief Complaint Record</h4>
                        <div className="space-y-3">
                          <div>
                            <Label>Chief Complaint</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="fever">Fever</SelectItem>
                                <SelectItem value="cough">Cough</SelectItem>
                                <SelectItem value="headache">Headache</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Sign/symptom duration</Label>
                            <Input placeholder="Enter duration" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Consultation Images</h4>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                          <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-500">Upload consultation images</p>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Consultation Videos</h4>
                        <Button variant="outline" className="w-full">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Video
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Diagnoses Tab */}
          <TabsContent value="diagnoses" className="h-full m-0">
            <div className="h-full p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Diagnoses</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex space-x-2">
                      <Input placeholder="Enter diagnosis" />
                      <Button>Accept</Button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>Order</Label>
                        <div className="flex space-x-2 mt-2">
                          <Button variant="default" size="sm">PRIMARY</Button>
                          <Button variant="outline" size="sm">SECONDARY</Button>
                        </div>
                      </div>
                      
                      <div>
                        <Label>Certainty</Label>
                        <div className="flex space-x-2 mt-2">
                          <Button variant="default" size="sm">CONFIRMED</Button>
                          <Button variant="outline" size="sm">PRESUMED</Button>
                        </div>
                      </div>
                      
                      <div>
                        <Label>Status</Label>
                        <div className="mt-2">
                          <Badge variant="outline">Inactive</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Condition</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex space-x-2">
                      <Input placeholder="Enter condition" />
                      <Button>Accept</Button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>Status</Label>
                        <div className="flex space-x-2 mt-2">
                          <Button variant="outline" size="sm">Active</Button>
                          <Button variant="outline" size="sm">Inactive</Button>
                          <Button variant="outline" size="sm">History Of</Button>
                        </div>
                      </div>
                      
                      <div>
                        <Label>Date</Label>
                        <Input type="date" className="mt-2" />
                      </div>
                      
                      <div>
                        <Label>Action</Label>
                        <div className="mt-2">
                          <Button size="sm">
                            <Plus className="h-4 w-4 mr-2" />
                            Add
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Disposition Tab */}
          <TabsContent value="disposition" className="h-full m-0">
            <div className="h-full p-6">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Disposition</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="dispositionType">Disposition Type:</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select disposition type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="discharge">Discharge</SelectItem>
                        <SelectItem value="admit">Admit</SelectItem>
                        <SelectItem value="refer">Refer</SelectItem>
                        <SelectItem value="followup">Follow-up</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="dispositionNotes">Disposition Notes:</Label>
                    <Textarea 
                      id="dispositionNotes"
                      placeholder="Enter disposition notes..."
                      rows={6}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Consultation Tab */}
          <TabsContent value="consultation" className="h-full m-0">
            <div className="h-full p-6">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Consultation Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-full">
                    <div className="bg-teal-50 p-4 rounded-lg mb-4">
                      <p className="text-teal-800 font-medium">Consultation pad is empty</p>
                    </div>
                    <Textarea 
                      value={consultationNotes}
                      onChange={(e) => setConsultationNotes(e.target.value)}
                      placeholder="Enter Notes here"
                      className="h-64 resize-none"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="h-full m-0">
            <div className="h-full p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Laboratory</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {['Blood', 'Urine', 'Serum', 'Sputum', 'Plasma', 'CSF', 'Feces', 'Saliva', 'Pus specimen', 'Body fluid specimen', 'Tissue', 'Others'].map((specimen) => (
                          <Button key={specimen} variant="outline" className="w-full justify-start text-sm">
                            {specimen}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Radiology Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {['Head', 'Chest', 'Abdomen', 'Pelvis', 'Spine', 'CT Scan', 'Ultrasound', 'MRI', 'X-ray', 'Others'].map((order) => (
                          <Button key={order} variant="outline" className="w-full justify-start text-sm">
                            {order}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Selected Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-500 text-sm">Selected orders is empty</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-2">
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Laboratory Tests</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Input placeholder="Search..." className="w-48" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">PANELS</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              'Complete blood count',
                              'Basic metabolic panel',
                              'Comprehensive metabolic panel',
                              'Lipid panel',
                              'Thyroid function test',
                              'Liver function test',
                              'Cardiac enzyme test',
                              'Diabetes panel'
                            ].map((panel) => (
                              <Button key={panel} variant="outline" className="text-sm">
                                {panel}
                              </Button>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">LAB TESTS</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              'Hemoglobin',
                              'White blood cell count',
                              'Platelet count',
                              'Blood glucose',
                              'Creatinine',
                              'Urea',
                              'Cholesterol',
                              'Triglycerides'
                            ].map((test) => (
                              <Button key={test} variant="outline" className="text-sm">
                                {test}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="h-full m-0">
            <div className="h-full p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <Card>
                  <CardHeader>
                    <CardTitle>Order Drug</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex space-x-2">
                      <Input placeholder="Drug Name" />
                      <Button>Accept</Button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Dose</Label>
                        <Input />
                      </div>
                      <div>
                        <Label>Units</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose Unit" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mg">mg</SelectItem>
                            <SelectItem value="ml">ml</SelectItem>
                            <SelectItem value="tablet">tablet</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Frequency</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose Frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="once-daily">Once daily</SelectItem>
                            <SelectItem value="twice-daily">Twice daily</SelectItem>
                            <SelectItem value="three-times">Three times daily</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Route</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose Route" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="oral">Oral</SelectItem>
                            <SelectItem value="iv">IV</SelectItem>
                            <SelectItem value="im">IM</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Start Date</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>Duration</Label>
                        <div className="flex space-x-2">
                          <Input placeholder="Enter duration" />
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Days" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="days">Days</SelectItem>
                              <SelectItem value="weeks">Weeks</SelectItem>
                              <SelectItem value="months">Months</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button className="flex-1">Add</Button>
                      <Button variant="outline">Clear</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Patient Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Allergies</h4>
                      <p className="text-sm text-gray-500">No Allergies recorded for this patient.</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Recent Treatments</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">No Recent Treatments</span>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">Dispensed All</Button>
                          <Button variant="outline" size="sm">Refill All</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Bacteriology Tab */}
          <TabsContent value="bacteriology" className="h-full m-0">
            <div className="h-full p-6">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Sample Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="sampleDate">Date of Sample Collection *</Label>
                    <Input id="sampleDate" type="date" />
                  </div>
                  
                  <div>
                    <Label>Type of sample *</Label>
                    <div className="flex space-x-2 mt-2">
                      <Button variant="default">Blood</Button>
                      <Button variant="outline">Urine</Button>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="sampleId">Sample Id</Label>
                    <Input id="sampleId" placeholder="Enter sample ID" />
                  </div>
                  
                  <div>
                    <Label htmlFor="consultationNote">Consultation note</Label>
                    <Textarea 
                      id="consultationNote"
                      placeholder="Enter consultation notes..."
                      rows={4}
                    />
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button>+ ADD SAMPLE</Button>
                    <Button variant="outline">Clear</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}