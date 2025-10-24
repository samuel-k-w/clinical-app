'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Trash2, 
  Save,
  FileText,
  Heart,
  Thermometer,
  Weight,
  Activity
} from 'lucide-react';
import { useConsultationStore } from '@/store/consultationStore';

export function ObservationForm() {
  const { 
    observations, 
    addObservation, 
    updateObservation, 
    deleteObservation,
    setFormDirty 
  } = useConsultationStore();

  const [newObservation, setNewObservation] = useState({
    concept: '',
    conceptName: '',
    value: '',
    valueType: 'text' as const,
    units: '',
    formName: 'General Consultation'
  });

  const [isAdding, setIsAdding] = useState(false);

  // Common observation templates
  const observationTemplates = [
    { concept: 'systolic_bp', conceptName: 'Systolic Blood Pressure', valueType: 'numeric', units: 'mmHg', icon: Heart },
    { concept: 'diastolic_bp', conceptName: 'Diastolic Blood Pressure', valueType: 'numeric', units: 'mmHg', icon: Heart },
    { concept: 'heart_rate', conceptName: 'Heart Rate', valueType: 'numeric', units: 'bpm', icon: Heart },
    { concept: 'temperature', conceptName: 'Temperature', valueType: 'numeric', units: '°F', icon: Thermometer },
    { concept: 'weight', conceptName: 'Weight', valueType: 'numeric', units: 'kg', icon: Weight },
    { concept: 'height', conceptName: 'Height', valueType: 'numeric', units: 'cm', icon: Activity },
    { concept: 'chief_complaint', conceptName: 'Chief Complaint', valueType: 'text', units: '', icon: FileText },
    { concept: 'history_present_illness', conceptName: 'History of Present Illness', valueType: 'text', units: '', icon: FileText },
    { concept: 'physical_examination', conceptName: 'Physical Examination', valueType: 'text', units: '', icon: FileText }
  ];

  const handleAddObservation = () => {
    if (newObservation.concept && newObservation.value) {
      const observation = {
        id: Date.now().toString(),
        concept: newObservation.concept,
        conceptName: newObservation.conceptName,
        value: newObservation.value,
        valueType: newObservation.valueType,
        units: newObservation.units,
        dateTime: new Date().toISOString(),
        formName: newObservation.formName,
        formVersion: '1.0'
      };
      
      addObservation(observation);
      setNewObservation({
        concept: '',
        conceptName: '',
        value: '',
        valueType: 'text',
        units: '',
        formName: 'General Consultation'
      });
      setIsAdding(false);
    }
  };

  const handleTemplateSelect = (template: typeof observationTemplates[0]) => {
    setNewObservation({
      concept: template.concept,
      conceptName: template.conceptName,
      value: '',
      valueType: template.valueType,
      units: template.units,
      formName: 'General Consultation'
    });
    setIsAdding(true);
  };

  const handleUpdateObservation = (id: string, updates: Partial<typeof newObservation>) => {
    updateObservation(id, {
      ...updates,
      dateTime: new Date().toISOString()
    });
  };

  const getValueTypeIcon = (valueType: string) => {
    switch (valueType) {
      case 'numeric':
        return <Activity className="h-4 w-4" />;
      case 'text':
        return <FileText className="h-4 w-4" />;
      case 'coded':
        return <Badge className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Observation Templates */}
        <div className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Quick Add</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {observationTemplates.map((template) => {
                const Icon = template.icon;
                return (
                  <Button
                    key={template.concept}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleTemplateSelect(template)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {template.conceptName}
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Current Observations */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Current Observations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Add New Observation Form */}
                {isAdding && (
                  <Card className="border-blue-200 bg-blue-50">
                    <CardContent className="pt-4">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="conceptName">Observation</Label>
                          <Input
                            id="conceptName"
                            value={newObservation.conceptName}
                            onChange={(e) => setNewObservation(prev => ({ ...prev, conceptName: e.target.value }))}
                            placeholder="Enter observation name"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="value">Value</Label>
                            <Input
                              id="value"
                              value={newObservation.value}
                              onChange={(e) => setNewObservation(prev => ({ ...prev, value: e.target.value }))}
                              placeholder="Enter value"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="units">Units</Label>
                            <Input
                              id="units"
                              value={newObservation.units}
                              onChange={(e) => setNewObservation(prev => ({ ...prev, units: e.target.value }))}
                              placeholder="Enter units"
                            />
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button onClick={handleAddObservation} size="sm">
                            <Save className="h-4 w-4 mr-2" />
                            Add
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

                {/* Observations List */}
                {observations.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No observations recorded yet</p>
                    <p className="text-sm text-gray-400">Use the quick add buttons or add custom observations</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {observations.map((observation) => (
                      <div key={observation.id} className="flex items-center justify-between p-3 border rounded-md">
                        <div className="flex items-center space-x-3">
                          {getValueTypeIcon(observation.valueType)}
                          <div>
                            <p className="font-medium">{observation.conceptName}</p>
                            <p className="text-sm text-gray-500">
                              {observation.value} {observation.units}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {observation.formName}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteObservation(observation.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Custom Observation Button */}
                {!isAdding && (
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setIsAdding(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Custom Observation
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
