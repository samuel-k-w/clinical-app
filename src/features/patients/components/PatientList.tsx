'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { GET_PATIENTS } from '@/lib/graphql/queries';
import { usePatientStore } from '../services/patientStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  User, 
  Phone, 
  MapPin,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Patient, PatientSearchFilters } from '../types';

// Mock data for demonstration
const mockPatients: Patient[] = [
  {
    id: '1',
    identifier: 'P001',
    name: 'John Doe',
    givenName: 'John',
    familyName: 'Doe',
    gender: 'M',
    birthDate: '1985-03-15',
    age: 38,
    phoneNumber: '+1-555-0123',
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    email: 'john.doe@email.com',
    allergies: [
      {
        id: '1',
        allergen: 'Penicillin',
        reaction: 'Rash',
        severity: 'moderate',
        onsetDate: '2020-01-15',
        notes: 'Causes skin rash'
      }
    ],
    activePrograms: [
      {
        id: '1',
        name: 'Diabetes Management',
        description: 'Ongoing diabetes care program',
        enrollmentDate: '2023-01-01',
        status: 'active',
        outcomes: []
      }
    ],
    lastVisit: '2024-01-15',
    status: 'active',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    identifier: 'P002',
    name: 'Jane Smith',
    givenName: 'Jane',
    familyName: 'Smith',
    gender: 'F',
    birthDate: '1990-07-22',
    age: 33,
    phoneNumber: '+1-555-0456',
    address: '456 Oak Ave',
    city: 'Los Angeles',
    state: 'CA',
    country: 'USA',
    email: 'jane.smith@email.com',
    allergies: [],
    activePrograms: [],
    lastVisit: '2024-01-10',
    status: 'active',
    createdAt: '2023-02-01T00:00:00Z',
    updatedAt: '2024-01-10T14:20:00Z'
  },
  {
    id: '3',
    identifier: 'P003',
    name: 'Robert Johnson',
    givenName: 'Robert',
    familyName: 'Johnson',
    gender: 'M',
    birthDate: '1975-11-08',
    age: 48,
    phoneNumber: '+1-555-0789',
    address: '789 Pine St',
    city: 'Chicago',
    state: 'IL',
    country: 'USA',
    email: 'robert.johnson@email.com',
    allergies: [
      {
        id: '2',
        allergen: 'Shellfish',
        reaction: 'Anaphylaxis',
        severity: 'severe',
        onsetDate: '2018-05-20',
        notes: 'Life-threatening reaction'
      }
    ],
    activePrograms: [
      {
        id: '2',
        name: 'Hypertension Management',
        description: 'Blood pressure monitoring program',
        enrollmentDate: '2023-06-01',
        status: 'active',
        outcomes: []
      }
    ],
    lastVisit: '2024-01-05',
    status: 'active',
    createdAt: '2023-03-01T00:00:00Z',
    updatedAt: '2024-01-05T09:15:00Z'
  }
];

export function PatientList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<PatientSearchFilters>({});
  const [selectedPatients, setSelectedPatients] = useState<string[]>([]);
  
  const { 
    patients, 
    setPatients, 
    setCurrentPatient, 
    currentPatient,
    setSearchQuery: setStoreSearchQuery,
    setSearchFilters: setStoreFilters
  } = usePatientStore();

  // For now, use mock data. In production, this would use the GraphQL query
  useEffect(() => {
    setPatients(mockPatients);
  }, [setPatients]);

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setStoreSearchQuery(query);
    
    if (query.trim()) {
      const filtered = mockPatients.filter(patient =>
        patient.name.toLowerCase().includes(query.toLowerCase()) ||
        patient.identifier.toLowerCase().includes(query.toLowerCase()) ||
        patient.phoneNumber?.includes(query) ||
        patient.email?.toLowerCase().includes(query.toLowerCase())
      );
      setPatients(filtered);
    } else {
      setPatients(mockPatients);
    }
  };

  // Handle patient selection
  const handlePatientSelect = (patient: Patient) => {
    setCurrentPatient(patient);
  };

  // Handle patient selection for table
  const handlePatientClick = (patient: Patient) => {
    handlePatientSelect(patient);
  };

  // Get status badge variant
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Active</Badge>;
      case 'inactive':
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Inactive</Badge>;
      case 'deceased':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Deceased</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Get gender icon
  const getGenderIcon = (gender: string) => {
    return gender === 'M' ? '👨' : gender === 'F' ? '👩' : '👤';
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Patient List</h2>
            <p className="text-sm text-gray-500">
              {patients.length} patients found
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Patient
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            {/* Patient List */}
            <div className="lg:col-span-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Patients</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-auto h-[calc(100vh-200px)]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-12"></TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead>ID</TableHead>
                          <TableHead>Age/Gender</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Last Visit</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="w-12"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {patients.map((patient) => (
                          <TableRow 
                            key={patient.id}
                            className={`cursor-pointer hover:bg-gray-50 ${
                              currentPatient?.id === patient.id ? 'bg-blue-50' : ''
                            }`}
                            onClick={() => handlePatientClick(patient)}
                          >
                            <TableCell>
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  {patient.givenName[0]}{patient.familyName[0]}
                                </AvatarFallback>
                              </Avatar>
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{patient.name}</div>
                                <div className="text-sm text-gray-500">
                                  {patient.city}, {patient.state}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                                {patient.identifier}
                              </code>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <span>{getGenderIcon(patient.gender)}</span>
                                <span>{patient.age}y</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">
                                <div className="flex items-center space-x-1">
                                  <Phone className="h-3 w-3" />
                                  <span>{patient.phoneNumber}</span>
                                </div>
                                {patient.email && (
                                  <div className="text-gray-500">{patient.email}</div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">
                                {patient.lastVisit ? (
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-3 w-3" />
                                    <span>
                                      {new Date(patient.lastVisit).toLocaleDateString()}
                                    </span>
                                  </div>
                                ) : (
                                  <span className="text-gray-400">No visits</span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              {getStatusBadge(patient.status)}
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Patient Summary */}
            <div className="lg:col-span-1">
              {currentPatient ? (
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>Patient Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="text-lg">
                          {currentPatient.givenName[0]}{currentPatient.familyName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{currentPatient.name}</h3>
                        <p className="text-sm text-gray-500">
                          {currentPatient.identifier} • {currentPatient.age}y • {currentPatient.gender === 'M' ? 'Male' : 'Female'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium text-sm text-gray-700 mb-2">Contact Information</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4 text-gray-400" />
                            <span>{currentPatient.phoneNumber}</span>
                          </div>
                          {currentPatient.email && (
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">@</span>
                              <span>{currentPatient.email}</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span>{currentPatient.address}, {currentPatient.city}</span>
                          </div>
                        </div>
                      </div>

                      {currentPatient.allergies.length > 0 && (
                        <div>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">Allergies</h4>
                          <div className="space-y-1">
                            {currentPatient.allergies.map((allergy) => (
                              <Badge 
                                key={allergy.id} 
                                variant="destructive" 
                                className="text-xs"
                              >
                                {allergy.allergen}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentPatient.activePrograms.length > 0 && (
                        <div>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">Active Programs</h4>
                          <div className="space-y-1">
                            {currentPatient.activePrograms.map((program) => (
                              <Badge 
                                key={program.id} 
                                variant="outline" 
                                className="text-xs"
                              >
                                {program.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <h4 className="font-medium text-sm text-gray-700 mb-2">Last Visit</h4>
                        <p className="text-sm text-gray-600">
                          {currentPatient.lastVisit ? (
                            new Date(currentPatient.lastVisit).toLocaleDateString()
                          ) : (
                            'No visits recorded'
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <Button className="w-full" size="sm">
                        <User className="h-4 w-4 mr-2" />
                        View Full Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="h-full">
                  <CardContent className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="font-medium text-gray-900 mb-2">No Patient Selected</h3>
                      <p className="text-sm text-gray-500">
                        Select a patient from the list to view their details
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
