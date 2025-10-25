'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  Save,
  X,
  Plus,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { usePatientStore } from '../services/patientStore';
import { Patient, PatientFormData } from '../types';

export function PatientRegistration() {
  const { addPatient } = usePatientStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState<PatientFormData>({
    identifier: '',
    givenName: '',
    familyName: '',
    gender: '',
    birthDate: '',
    phoneNumber: '',
    address: '',
    city: '',
    state: '',
    country: 'USA',
    email: '',
    emergencyContact: {
      name: '',
      relationship: '',
      phoneNumber: ''
    }
  });

  const [allergies, setAllergies] = useState<Array<{id: string, allergen: string, reaction: string, severity: string}>>([]);
  const [newAllergy, setNewAllergy] = useState({ allergen: '', reaction: '', severity: 'mild' });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.identifier.trim()) {
      newErrors.identifier = 'Patient ID is required';
    }
    
    if (!formData.givenName.trim()) {
      newErrors.givenName = 'First name is required';
    }
    
    if (!formData.familyName.trim()) {
      newErrors.familyName = 'Last name is required';
    }
    
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }
    
    if (!formData.birthDate) {
      newErrors.birthDate = 'Birth date is required';
    } else {
      const birthDate = new Date(formData.birthDate);
      const today = new Date();
      if (birthDate >= today) {
        newErrors.birthDate = 'Birth date must be in the past';
      }
    }
    
    if (formData.phoneNumber && !/^\+?[\d\s\-\(\)]+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Invalid phone number format';
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const patient: Patient = {
        id: Date.now().toString(),
        identifier: formData.identifier,
        name: `${formData.givenName} ${formData.familyName}`,
        givenName: formData.givenName,
        familyName: formData.familyName,
        gender: formData.gender as 'M' | 'F' | 'O',
        birthDate: formData.birthDate,
        age: calculateAge(formData.birthDate),
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        email: formData.email,
        emergencyContact: formData.emergencyContact.name ? formData.emergencyContact : undefined,
        allergies: allergies.map(allergy => ({
          id: allergy.id,
          allergen: allergy.allergen,
          reaction: allergy.reaction,
          severity: allergy.severity as 'mild' | 'moderate' | 'severe',
          onsetDate: new Date().toISOString().split('T')[0],
          notes: ''
        })),
        activePrograms: [],
        lastVisit: undefined,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      addPatient(patient);
      
      // Reset form
      setFormData({
        identifier: '',
        givenName: '',
        familyName: '',
        gender: '',
        birthDate: '',
        phoneNumber: '',
        address: '',
        city: '',
        state: '',
        country: 'USA',
        email: '',
        emergencyContact: {
          name: '',
          relationship: '',
          phoneNumber: ''
        }
      });
      setAllergies([]);
      setErrors({});
      setIsOpen(false);
      
    } catch (error) {
      console.error('Error creating patient:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addAllergy = () => {
    if (newAllergy.allergen.trim()) {
      setAllergies(prev => [...prev, {
        id: Date.now().toString(),
        ...newAllergy
      }]);
      setNewAllergy({ allergen: '', reaction: '', severity: 'mild' });
    }
  };

  const removeAllergy = (id: string) => {
    setAllergies(prev => prev.filter(allergy => allergy.id !== id));
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'mild':
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Mild</Badge>;
      case 'moderate':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Moderate</Badge>;
      case 'severe':
        return <Badge variant="destructive">Severe</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  if (!isOpen) {
    return (
      <Button onClick={() => setIsOpen(true)}>
        <Plus className="h-4 w-4 mr-2" />
        New Patient
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Register New Patient</span>
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="identifier">Patient ID *</Label>
                    <Input
                      id="identifier"
                      value={formData.identifier}
                      onChange={(e) => setFormData(prev => ({ ...prev, identifier: e.target.value }))}
                      placeholder="Enter patient ID"
                    />
                    {errors.identifier && (
                      <p className="text-sm text-red-500 flex items-center mt-1">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.identifier}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="gender">Gender *</Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Male</SelectItem>
                        <SelectItem value="F">Female</SelectItem>
                        <SelectItem value="O">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.gender && (
                      <p className="text-sm text-red-500 flex items-center mt-1">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.gender}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="givenName">First Name *</Label>
                    <Input
                      id="givenName"
                      value={formData.givenName}
                      onChange={(e) => setFormData(prev => ({ ...prev, givenName: e.target.value }))}
                      placeholder="Enter first name"
                    />
                    {errors.givenName && (
                      <p className="text-sm text-red-500 flex items-center mt-1">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.givenName}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="familyName">Last Name *</Label>
                    <Input
                      id="familyName"
                      value={formData.familyName}
                      onChange={(e) => setFormData(prev => ({ ...prev, familyName: e.target.value }))}
                      placeholder="Enter last name"
                    />
                    {errors.familyName && (
                      <p className="text-sm text-red-500 flex items-center mt-1">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.familyName}
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="birthDate">Birth Date *</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, birthDate: e.target.value }))}
                  />
                  {errors.birthDate && (
                    <p className="text-sm text-red-500 flex items-center mt-1">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.birthDate}
                    </p>
                  )}
                  {formData.birthDate && (
                    <p className="text-sm text-gray-500 mt-1">
                      Age: {calculateAge(formData.birthDate)} years
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    placeholder="Enter phone number"
                  />
                  {errors.phoneNumber && (
                    <p className="text-sm text-red-500 flex items-center mt-1">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter email address"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 flex items-center mt-1">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Enter address"
                    rows={3}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      placeholder="Enter city"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                      placeholder="Enter state"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="emergencyName">Contact Name</Label>
                  <Input
                    id="emergencyName"
                    value={formData.emergencyContact.name}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                    }))}
                    placeholder="Enter contact name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="emergencyRelationship">Relationship</Label>
                  <Select
                    value={formData.emergencyContact.relationship}
                    onValueChange={(value) => setFormData(prev => ({ 
                      ...prev, 
                      emergencyContact: { ...prev.emergencyContact, relationship: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spouse">Spouse</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="child">Child</SelectItem>
                      <SelectItem value="sibling">Sibling</SelectItem>
                      <SelectItem value="friend">Friend</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="emergencyPhone">Phone Number</Label>
                  <Input
                    id="emergencyPhone"
                    value={formData.emergencyContact.phoneNumber}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      emergencyContact: { ...prev.emergencyContact, phoneNumber: e.target.value }
                    }))}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Allergies */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Allergies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="allergen">Allergen</Label>
                  <Input
                    id="allergen"
                    value={newAllergy.allergen}
                    onChange={(e) => setNewAllergy(prev => ({ ...prev, allergen: e.target.value }))}
                    placeholder="Enter allergen"
                  />
                </div>
                
                <div>
                  <Label htmlFor="reaction">Reaction</Label>
                  <Input
                    id="reaction"
                    value={newAllergy.reaction}
                    onChange={(e) => setNewAllergy(prev => ({ ...prev, reaction: e.target.value }))}
                    placeholder="Enter reaction"
                  />
                </div>
                
                <div>
                  <Label htmlFor="severity">Severity</Label>
                  <Select
                    value={newAllergy.severity}
                    onValueChange={(value) => setNewAllergy(prev => ({ ...prev, severity: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mild">Mild</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="severe">Severe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-end">
                  <Button onClick={addAllergy} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Allergy
                  </Button>
                </div>
              </div>
              
              {allergies.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium">Current Allergies:</h4>
                  {allergies.map((allergy) => (
                    <div key={allergy.id} className="flex items-center justify-between p-2 border rounded-md">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{allergy.allergen}</span>
                        <span className="text-gray-500">- {allergy.reaction}</span>
                        {getSeverityBadge(allergy.severity)}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeAllergy(allergy.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Create Patient
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
