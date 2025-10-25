'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Thermometer, 
  Weight, 
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  Save,
  Plus
} from 'lucide-react';
import { VitalSigns } from '../types';

interface VitalSignsFormData {
  systolicBP: string;
  diastolicBP: string;
  heartRate: string;
  temperature: string;
  respiratoryRate: string;
  oxygenSaturation: string;
  weight: string;
  height: string;
}

export function VitalSignsTracker() {
  const [formData, setFormData] = useState<VitalSignsFormData>({
    systolicBP: '',
    diastolicBP: '',
    heartRate: '',
    temperature: '',
    respiratoryRate: '',
    oxygenSaturation: '',
    weight: '',
    height: ''
  });

  const [vitalSigns, setVitalSigns] = useState<VitalSigns[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock historical data
  const mockVitalSigns: VitalSigns[] = [
    {
      id: '1',
      patientId: '1',
      systolicBP: 120,
      diastolicBP: 80,
      heartRate: 72,
      temperature: 98.6,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      weight: 70,
      height: 175,
      bmi: 22.9,
      dateTime: new Date().toISOString(),
      provider: 'Dr. Smith'
    },
    {
      id: '2',
      patientId: '1',
      systolicBP: 118,
      diastolicBP: 78,
      heartRate: 75,
      temperature: 98.4,
      respiratoryRate: 15,
      oxygenSaturation: 99,
      weight: 69.5,
      height: 175,
      bmi: 22.7,
      dateTime: new Date(Date.now() - 86400000).toISOString(),
      provider: 'Dr. Smith'
    }
  ];

  const calculateBMI = (weight: number, height: number) => {
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const getVitalStatus = (value: number, type: string) => {
    switch (type) {
      case 'systolicBP':
        if (value < 90) return { status: 'low', color: 'text-blue-600' };
        if (value > 140) return { status: 'high', color: 'text-red-600' };
        return { status: 'normal', color: 'text-green-600' };
      case 'diastolicBP':
        if (value < 60) return { status: 'low', color: 'text-blue-600' };
        if (value > 90) return { status: 'high', color: 'text-red-600' };
        return { status: 'normal', color: 'text-green-600' };
      case 'heartRate':
        if (value < 60) return { status: 'low', color: 'text-blue-600' };
        if (value > 100) return { status: 'high', color: 'text-red-600' };
        return { status: 'normal', color: 'text-green-600' };
      case 'temperature':
        if (value < 97) return { status: 'low', color: 'text-blue-600' };
        if (value > 100.4) return { status: 'high', color: 'text-red-600' };
        return { status: 'normal', color: 'text-green-600' };
      case 'oxygenSaturation':
        if (value < 95) return { status: 'low', color: 'text-red-600' };
        return { status: 'normal', color: 'text-green-600' };
      default:
        return { status: 'normal', color: 'text-gray-600' };
    }
  };

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="h-4 w-4 text-red-500" />;
    if (current < previous) return <TrendingDown className="h-4 w-4 text-green-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const newVitalSigns: VitalSigns = {
        id: Date.now().toString(),
        patientId: '1',
        systolicBP: formData.systolicBP ? parseFloat(formData.systolicBP) : undefined,
        diastolicBP: formData.diastolicBP ? parseFloat(formData.diastolicBP) : undefined,
        heartRate: formData.heartRate ? parseFloat(formData.heartRate) : undefined,
        temperature: formData.temperature ? parseFloat(formData.temperature) : undefined,
        respiratoryRate: formData.respiratoryRate ? parseFloat(formData.respiratoryRate) : undefined,
        oxygenSaturation: formData.oxygenSaturation ? parseFloat(formData.oxygenSaturation) : undefined,
        weight: formData.weight ? parseFloat(formData.weight) : undefined,
        height: formData.height ? parseFloat(formData.height) : undefined,
        bmi: formData.weight && formData.height ? 
          parseFloat(calculateBMI(parseFloat(formData.weight), parseFloat(formData.height))) : undefined,
        dateTime: new Date().toISOString(),
        provider: 'Dr. Smith'
      };
      
      setVitalSigns(prev => [newVitalSigns, ...prev]);
      
      // Reset form
      setFormData({
        systolicBP: '',
        diastolicBP: '',
        heartRate: '',
        temperature: '',
        respiratoryRate: '',
        oxygenSaturation: '',
        weight: '',
        height: ''
      });
      
    } catch (error) {
      console.error('Error saving vital signs:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Vital Signs Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>Record Vital Signs</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="systolicBP">Systolic BP (mmHg)</Label>
              <Input
                id="systolicBP"
                type="number"
                value={formData.systolicBP}
                onChange={(e) => setFormData(prev => ({ ...prev, systolicBP: e.target.value }))}
                placeholder="120"
              />
            </div>
            
            <div>
              <Label htmlFor="diastolicBP">Diastolic BP (mmHg)</Label>
              <Input
                id="diastolicBP"
                type="number"
                value={formData.diastolicBP}
                onChange={(e) => setFormData(prev => ({ ...prev, diastolicBP: e.target.value }))}
                placeholder="80"
              />
            </div>
            
            <div>
              <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
              <Input
                id="heartRate"
                type="number"
                value={formData.heartRate}
                onChange={(e) => setFormData(prev => ({ ...prev, heartRate: e.target.value }))}
                placeholder="72"
              />
            </div>
            
            <div>
              <Label htmlFor="temperature">Temperature (°F)</Label>
              <Input
                id="temperature"
                type="number"
                step="0.1"
                value={formData.temperature}
                onChange={(e) => setFormData(prev => ({ ...prev, temperature: e.target.value }))}
                placeholder="98.6"
              />
            </div>
            
            <div>
              <Label htmlFor="respiratoryRate">Respiratory Rate</Label>
              <Input
                id="respiratoryRate"
                type="number"
                value={formData.respiratoryRate}
                onChange={(e) => setFormData(prev => ({ ...prev, respiratoryRate: e.target.value }))}
                placeholder="16"
              />
            </div>
            
            <div>
              <Label htmlFor="oxygenSaturation">O2 Saturation (%)</Label>
              <Input
                id="oxygenSaturation"
                type="number"
                value={formData.oxygenSaturation}
                onChange={(e) => setFormData(prev => ({ ...prev, oxygenSaturation: e.target.value }))}
                placeholder="98"
              />
            </div>
            
            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                placeholder="70"
              />
            </div>
            
            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                value={formData.height}
                onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                placeholder="175"
              />
            </div>
          </div>
          
          <div className="flex justify-end mt-4">
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Vital Signs
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Historical Vital Signs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Vital Signs History</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockVitalSigns.map((vitals, index) => (
              <div key={vitals.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">
                      {new Date(vitals.dateTime).toLocaleDateString()}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(vitals.dateTime).toLocaleTimeString()}
                    </span>
                  </div>
                  <Badge variant="outline">{vitals.provider}</Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {vitals.systolicBP && vitals.diastolicBP && (
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-red-500" />
                      <div>
                        <div className="text-sm font-medium">
                          {vitals.systolicBP}/{vitals.diastolicBP} mmHg
                        </div>
                        <div className="text-xs text-gray-500">Blood Pressure</div>
                      </div>
                    </div>
                  )}
                  
                  {vitals.heartRate && (
                    <div className="flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-blue-500" />
                      <div>
                        <div className="text-sm font-medium">{vitals.heartRate} bpm</div>
                        <div className="text-xs text-gray-500">Heart Rate</div>
                      </div>
                    </div>
                  )}
                  
                  {vitals.temperature && (
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-orange-500" />
                      <div>
                        <div className="text-sm font-medium">{vitals.temperature}°F</div>
                        <div className="text-xs text-gray-500">Temperature</div>
                      </div>
                    </div>
                  )}
                  
                  {vitals.weight && vitals.height && (
                    <div className="flex items-center space-x-2">
                      <Weight className="h-4 w-4 text-green-500" />
                      <div>
                        <div className="text-sm font-medium">
                          {vitals.weight}kg / {vitals.height}cm
                        </div>
                        <div className="text-xs text-gray-500">
                          BMI: {vitals.bmi}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
