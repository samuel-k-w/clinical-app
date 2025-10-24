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
  TestTube,
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useConsultationStore } from '@/store/consultationStore';

export function LabOrderSection() {
  const { 
    labOrders, 
    addLabOrder, 
    updateLabOrder, 
    deleteLabOrder 
  } = useConsultationStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newLabOrder, setNewLabOrder] = useState({
    testName: '',
    priority: 'routine' as const,
    instructions: ''
  });

  // Mock lab test suggestions
  const labTestSuggestions = [
    { name: 'Complete Blood Count (CBC)', code: 'CBC', category: 'Hematology', specimenType: 'Blood' },
    { name: 'Basic Metabolic Panel (BMP)', code: 'BMP', category: 'Chemistry', specimenType: 'Blood' },
    { name: 'Lipid Panel', code: 'LIPID', category: 'Chemistry', specimenType: 'Blood' },
    { name: 'HbA1c', code: 'HBA1C', category: 'Chemistry', specimenType: 'Blood' },
    { name: 'Thyroid Stimulating Hormone (TSH)', code: 'TSH', category: 'Endocrinology', specimenType: 'Blood' },
    { name: 'Urinalysis', code: 'UA', category: 'Urine', specimenType: 'Urine' },
    { name: 'Chest X-ray', code: 'CXR', category: 'Radiology', specimenType: 'N/A' },
    { name: 'Electrocardiogram (ECG)', code: 'ECG', category: 'Cardiology', specimenType: 'N/A' }
  ];

  const filteredSuggestions = labTestSuggestions.filter(test =>
    test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddLabOrder = () => {
    if (newLabOrder.testName) {
      const labOrder = {
        id: Date.now().toString(),
        test: {
          id: Date.now().toString(),
          name: newLabOrder.testName,
          code: newLabOrder.testName.split(' ')[0],
          category: 'General',
          specimenType: 'Blood',
          normalRange: { min: 0, max: 100, unit: '' },
          isActive: true
        },
        priority: newLabOrder.priority,
        instructions: newLabOrder.instructions,
        orderDate: new Date().toISOString(),
        status: 'ordered' as const,
        provider: 'Dr. Smith'
      };
      
      addLabOrder(labOrder);
      setNewLabOrder({
        testName: '',
        priority: 'routine',
        instructions: ''
      });
      setIsAdding(false);
    }
  };

  const handleSuggestionSelect = (suggestion: typeof labTestSuggestions[0]) => {
    setNewLabOrder(prev => ({
      ...prev,
      testName: suggestion.name
    }));
    setIsAdding(true);
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />STAT</Badge>;
      case 'urgent':
        return <Badge variant="outline" className="bg-orange-100 text-orange-800"><Clock className="h-3 w-3 mr-1" />Urgent</Badge>;
      case 'routine':
        return <Badge variant="secondary"><CheckCircle className="h-3 w-3 mr-1" />Routine</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ordered':
        return <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />Ordered</Badge>;
      case 'collected':
        return <Badge variant="secondary"><TestTube className="h-3 w-3 mr-1" />Collected</Badge>;
      case 'processing':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800"><Clock className="h-3 w-3 mr-1" />Processing</Badge>;
      case 'completed':
        return <Badge variant="default" className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* Lab Test Search */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Order Lab Test</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search lab tests..."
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
                      key={suggestion.code}
                      className="p-3 border rounded-md cursor-pointer hover:bg-gray-50"
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{suggestion.name}</p>
                          <p className="text-sm text-gray-500">
                            {suggestion.category} • {suggestion.specimenType}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {suggestion.code}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Lab Order Form */}
              {isAdding && (
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="testName">Test Name</Label>
                        <Input
                          id="testName"
                          value={newLabOrder.testName}
                          onChange={(e) => setNewLabOrder(prev => ({ ...prev, testName: e.target.value }))}
                          placeholder="Enter test name"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="priority">Priority</Label>
                        <Select
                          value={newLabOrder.priority}
                          onValueChange={(value) => setNewLabOrder(prev => ({ ...prev, priority: value as any }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="routine">Routine</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                            <SelectItem value="stat">STAT</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="instructions">Instructions</Label>
                        <Input
                          id="instructions"
                          value={newLabOrder.instructions}
                          onChange={(e) => setNewLabOrder(prev => ({ ...prev, instructions: e.target.value }))}
                          placeholder="Special instructions (optional)"
                        />
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button onClick={handleAddLabOrder} size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Lab Order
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
                  Add Custom Test
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Current Lab Orders */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Current Lab Orders</CardTitle>
            </CardHeader>
            <CardContent>
              {labOrders.length === 0 ? (
                <div className="text-center py-8">
                  <TestTube className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No lab orders added yet</p>
                  <p className="text-sm text-gray-400">Search and add lab tests from the left panel</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {labOrders.map((order) => (
                    <div key={order.id} className="p-3 border rounded-md">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{order.test.name}</h4>
                            {getStatusBadge(order.status)}
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                            <span>Code: {order.test.code}</span>
                            <span>Category: {order.test.category}</span>
                            <span>Specimen: {order.test.specimenType}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">Priority:</span>
                            {getPriorityBadge(order.priority)}
                          </div>
                          
                          {order.instructions && (
                            <p className="text-sm text-gray-600 mt-2">
                              <strong>Instructions:</strong> {order.instructions}
                            </p>
                          )}
                          
                          <p className="text-xs text-gray-400 mt-2">
                            Ordered: {new Date(order.orderDate).toLocaleString()}
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteLabOrder(order.id)}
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
