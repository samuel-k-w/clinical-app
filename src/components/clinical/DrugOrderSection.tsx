'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Trash2, 
  Search,
  Pill,
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useConsultationStore } from '@/store/consultationStore';

export function DrugOrderSection() {
  const { 
    drugOrders, 
    addDrugOrder, 
    updateDrugOrder, 
    deleteDrugOrder 
  } = useConsultationStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newDrugOrder, setNewDrugOrder] = useState({
    drugName: '',
    dose: '',
    doseUnits: 'mg',
    route: 'oral',
    frequency: 'twice daily',
    duration: '',
    durationUnits: 'days',
    instructions: ''
  });

  // Mock drug search results
  const drugSuggestions = [
    { name: 'Metformin', genericName: 'Metformin HCl', strength: '500mg', form: 'Tablet', atcCode: 'A10BA02' },
    { name: 'Lisinopril', genericName: 'Lisinopril', strength: '10mg', form: 'Tablet', atcCode: 'C09AA03' },
    { name: 'Amlodipine', genericName: 'Amlodipine Besylate', strength: '5mg', form: 'Tablet', atcCode: 'C08CA01' },
    { name: 'Atorvastatin', genericName: 'Atorvastatin Calcium', strength: '20mg', form: 'Tablet', atcCode: 'C10AA05' },
    { name: 'Omeprazole', genericName: 'Omeprazole', strength: '20mg', form: 'Capsule', atcCode: 'A02BC01' },
    { name: 'Amlodipine', genericName: 'Amlodipine Besylate', strength: '5mg', form: 'Tablet', atcCode: 'C08CA01' }
  ];

  const filteredSuggestions = drugSuggestions.filter(drug =>
    drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    drug.genericName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddDrugOrder = () => {
    if (newDrugOrder.drugName && newDrugOrder.dose) {
      const drugOrder = {
        id: Date.now().toString(),
        drug: {
          id: Date.now().toString(),
          name: newDrugOrder.drugName,
          genericName: newDrugOrder.drugName,
          strength: newDrugOrder.dose,
          form: 'Tablet',
          manufacturer: '',
          atcCode: '',
          isControlled: false,
          isActive: true
        },
        dose: parseFloat(newDrugOrder.dose),
        doseUnits: newDrugOrder.doseUnits,
        route: newDrugOrder.route,
        frequency: newDrugOrder.frequency,
        duration: parseFloat(newDrugOrder.duration || '0'),
        durationUnits: newDrugOrder.durationUnits,
        quantity: 0,
        quantityUnits: 'tablets',
        instructions: newDrugOrder.instructions,
        startDate: new Date().toISOString(),
        status: 'active' as const,
        provider: 'Dr. Smith',
        dateTime: new Date().toISOString()
      };
      
      addDrugOrder(drugOrder);
      setNewDrugOrder({
        drugName: '',
        dose: '',
        doseUnits: 'mg',
        route: 'oral',
        frequency: 'twice daily',
        duration: '',
        durationUnits: 'days',
        instructions: ''
      });
      setIsAdding(false);
    }
  };

  const handleSuggestionSelect = (suggestion: typeof drugSuggestions[0]) => {
    setNewDrugOrder(prev => ({
      ...prev,
      drugName: suggestion.name,
      dose: suggestion.strength.replace(/[^\d.]/g, '')
    }));
    setIsAdding(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Active</Badge>;
      case 'completed':
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* Drug Search */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Prescribe Medication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search medications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Search Results */}
              {searchQuery && (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {filteredSuggestions.map((suggestion) => (
                    <div
                      key={suggestion.name}
                      className="p-3 border rounded-md cursor-pointer hover:bg-gray-50"
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{suggestion.name}</p>
                          <p className="text-sm text-gray-500">{suggestion.genericName} • {suggestion.strength}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {suggestion.form}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Drug Order Form */}
              {isAdding && (
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="drugName">Drug Name</Label>
                        <Input
                          id="drugName"
                          value={newDrugOrder.drugName}
                          onChange={(e) => setNewDrugOrder(prev => ({ ...prev, drugName: e.target.value }))}
                          placeholder="Enter drug name"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="dose">Dose</Label>
                          <Input
                            id="dose"
                            type="number"
                            value={newDrugOrder.dose}
                            onChange={(e) => setNewDrugOrder(prev => ({ ...prev, dose: e.target.value }))}
                            placeholder="Enter dose"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="doseUnits">Units</Label>
                          <Select
                            value={newDrugOrder.doseUnits}
                            onValueChange={(value) => setNewDrugOrder(prev => ({ ...prev, doseUnits: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mg">mg</SelectItem>
                              <SelectItem value="g">g</SelectItem>
                              <SelectItem value="ml">ml</SelectItem>
                              <SelectItem value="units">units</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="route">Route</Label>
                          <Select
                            value={newDrugOrder.route}
                            onValueChange={(value) => setNewDrugOrder(prev => ({ ...prev, route: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="oral">Oral</SelectItem>
                              <SelectItem value="iv">IV</SelectItem>
                              <SelectItem value="im">IM</SelectItem>
                              <SelectItem value="sc">Subcutaneous</SelectItem>
                              <SelectItem value="topical">Topical</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="frequency">Frequency</Label>
                          <Select
                            value={newDrugOrder.frequency}
                            onValueChange={(value) => setNewDrugOrder(prev => ({ ...prev, frequency: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="once daily">Once daily</SelectItem>
                              <SelectItem value="twice daily">Twice daily</SelectItem>
                              <SelectItem value="three times daily">Three times daily</SelectItem>
                              <SelectItem value="four times daily">Four times daily</SelectItem>
                              <SelectItem value="as needed">As needed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="duration">Duration</Label>
                          <Input
                            id="duration"
                            type="number"
                            value={newDrugOrder.duration}
                            onChange={(e) => setNewDrugOrder(prev => ({ ...prev, duration: e.target.value }))}
                            placeholder="Enter duration"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="durationUnits">Duration Units</Label>
                          <Select
                            value={newDrugOrder.durationUnits}
                            onValueChange={(value) => setNewDrugOrder(prev => ({ ...prev, durationUnits: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="days">Days</SelectItem>
                              <SelectItem value="weeks">Weeks</SelectItem>
                              <SelectItem value="months">Months</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="instructions">Instructions</Label>
                        <Input
                          id="instructions"
                          value={newDrugOrder.instructions}
                          onChange={(e) => setNewDrugOrder(prev => ({ ...prev, instructions: e.target.value }))}
                          placeholder="Additional instructions (optional)"
                        />
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button onClick={handleAddDrugOrder} size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Prescription
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsAdding(false)} 
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Add Custom Button */}
              {!isAdding && (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setIsAdding(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Custom Medication
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Current Prescriptions */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Current Prescriptions</CardTitle>
            </CardHeader>
            <CardContent>
              {drugOrders.length === 0 ? (
                <div className="text-center py-8">
                  <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No prescriptions added yet</p>
                  <p className="text-sm text-gray-400">Search and add medications from the left panel</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {drugOrders.map((order) => (
                    <div key={order.id} className="p-3 border rounded-md">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{order.drug.name}</h4>
                            {getStatusBadge(order.status)}
                          </div>
                          
                          <div className="text-sm text-gray-600 space-y-1">
                            <p><strong>Dose:</strong> {order.dose} {order.doseUnits}</p>
                            <p><strong>Route:</strong> {order.route} • <strong>Frequency:</strong> {order.frequency}</p>
                            {order.duration > 0 && (
                              <p><strong>Duration:</strong> {order.duration} {order.durationUnits}</p>
                            )}
                            {order.instructions && (
                              <p><strong>Instructions:</strong> {order.instructions}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteDrugOrder(order.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
