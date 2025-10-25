'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Search, 
  Filter,
  User,
  Bed,
  Activity,
  Heart,
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { usePatientStore } from '../services/patientStore';
import { Patient } from '../types';

interface PatientListCategoriesProps {
  onPatientSelect: (patient: Patient) => void;
  onStartConsultation?: (patient: Patient) => void;
}

export function PatientListCategories({ onPatientSelect, onStartConsultation }: PatientListCategoriesProps) {
  const { patients, selectPatient } = usePatientStore();
  const [activeCategory, setActiveCategory] = useState('active');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for demonstration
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

  const categories = [
    { id: 'active', label: 'Active', count: 3, color: 'bg-green-100 text-green-800' },
    { id: 'programs', label: 'Programs', count: 4, color: 'bg-blue-100 text-blue-800' },
    { id: 'my-patients', label: 'My Patients', count: 4, color: 'bg-purple-100 text-purple-800' },
    { id: 'opd-1', label: 'OPD-1', count: 4, color: 'bg-orange-100 text-orange-800' },
    { id: 'notifications', label: 'Notifications', count: 0, color: 'bg-red-100 text-red-800' },
    { id: 'patients-by-location', label: 'PatientsByLocation', count: 2, color: 'bg-gray-100 text-gray-800' },
    { id: 'all', label: 'All', count: 4, color: 'bg-gray-100 text-gray-800' }
  ];

  const getFilteredPatients = () => {
    let filtered = mockPatients;

    // Filter by category
    switch (activeCategory) {
      case 'active':
        filtered = mockPatients.filter(p => p.status === 'active');
        break;
      case 'programs':
        filtered = mockPatients.filter(p => p.activePrograms && p.activePrograms.length > 0);
        break;
      case 'my-patients':
        filtered = mockPatients; // In real app, this would filter by current provider
        break;
      case 'opd-1':
        filtered = mockPatients; // In real app, this would filter by OPD location
        break;
      case 'notifications':
        filtered = []; // No patients for notifications category
        break;
      case 'patients-by-location':
        filtered = mockPatients.slice(0, 2); // Mock location-based filtering
        break;
      case 'all':
        filtered = mockPatients;
        break;
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(patient =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.identifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.phoneNumber?.includes(searchTerm)
      );
    }

    return filtered;
  };

  const getStatusIcon = (patient: Patient) => {
    if (patient.status === 'admitted') {
      return <Bed className="h-4 w-4 text-green-600" />;
    }
    return <User className="h-4 w-4 text-gray-600" />;
  };

  const getStatusBadge = (patient: Patient) => {
    switch (patient.status) {
      case 'active':
        return <Badge variant="outline" className="bg-green-100 text-green-800">Active</Badge>;
      case 'admitted':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800">Admitted</Badge>;
      case 'inactive':
        return <Badge variant="outline" className="bg-gray-100 text-gray-800">Inactive</Badge>;
      default:
        return <Badge variant="outline">{patient.status}</Badge>;
    }
  };

  const filteredPatients = getFilteredPatients();

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Patient List</h2>
            </div>
            <div className="hidden md:flex items-center space-x-1 text-sm text-gray-500">
              <span>Bahmni EMR</span>
              <span>•</span>
              <span>Patient Management</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
        <div className="flex space-x-1 overflow-x-auto">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className={`whitespace-nowrap ${
                activeCategory === category.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {category.label}
              {category.count > 0 && (
                <Badge 
                  variant="secondary" 
                  className={`ml-2 ${
                    activeCategory === category.id 
                      ? 'bg-white text-blue-600' 
                      : category.color
                  }`}
                >
                  {category.count}
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Patient List */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6">
          {filteredPatients.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <Card className="w-96">
                <CardContent className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="font-medium text-gray-900 mb-2">No Patients Found</h3>
                    <p className="text-sm text-gray-500">
                      {searchTerm ? 'Try adjusting your search terms' : 'No patients in this category'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredPatients.map((patient) => (
                <Card 
                  key={patient.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow border-l-4 border-l-blue-500"
                  onClick={() => {
                    selectPatient(patient);
                    onPatientSelect(patient);
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(patient)}
                        <div>
                          <h3 className="font-medium text-gray-900">{patient.name}</h3>
                          <p className="text-sm text-gray-500">{patient.identifier}</p>
                        </div>
                      </div>
                      {getStatusBadge(patient)}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar className="h-3 w-3" />
                        <span>Age: {patient.age} years</span>
                      </div>
                      
                      {patient.phoneNumber && (
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Phone className="h-3 w-3" />
                          <span>{patient.phoneNumber}</span>
                        </div>
                      )}
                      
                      {patient.lastVisit && (
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Activity className="h-3 w-3" />
                          <span>Last visit: {new Date(patient.lastVisit).toLocaleDateString()}</span>
                        </div>
                      )}
                      
                      {patient.activePrograms && patient.activePrograms.length > 0 && (
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Heart className="h-3 w-3" />
                          <span>{patient.activePrograms[0].name}</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-3 border-t">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          selectPatient(patient);
                          onPatientSelect(patient);
                        }}
                      >
                        <User className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      {onStartConsultation && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            selectPatient(patient);
                            onStartConsultation(patient);
                          }}
                        >
                          <Activity className="h-3 w-3 mr-1" />
                          Consult
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

