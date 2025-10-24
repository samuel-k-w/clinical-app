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
  Save,
  Send,
  Home,
  Hospital,
  ArrowRight,
  Calendar,
  User,
  FileText
} from 'lucide-react';
import { useConsultationStore } from '@/store/consultationStore';

export function DispositionSection() {
  const { 
    disposition, 
    setDisposition, 
    updateDisposition 
  } = useConsultationStore();

  const [dispositionForm, setDispositionForm] = useState({
    type: 'discharge' as const,
    notes: '',
    followUpDate: '',
    referredTo: '',
    ward: '',
    bedNumber: ''
  });

  const handleSaveDisposition = () => {
    const dispositionData = {
      id: Date.now().toString(),
      type: dispositionForm.type,
      notes: dispositionForm.notes,
      followUpDate: dispositionForm.followUpDate,
      referredTo: dispositionForm.referredTo,
      ward: dispositionForm.ward,
      bedNumber: dispositionForm.bedNumber,
      dateTime: new Date().toISOString()
    };
    
    setDisposition(dispositionData);
  };

  const getDispositionIcon = (type: string) => {
    switch (type) {
      case 'discharge':
        return <Home className="h-4 w-4" />;
      case 'admit':
        return <Hospital className="h-4 w-4" />;
      case 'transfer':
        return <ArrowRight className="h-4 w-4" />;
      case 'refer':
        return <User className="h-4 w-4" />;
      case 'followup':
        return <Calendar className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getDispositionBadge = (type: string) => {
    switch (type) {
      case 'discharge':
        return <Badge variant="default" className="bg-green-100 text-green-800">Discharge</Badge>;
      case 'admit':
        return <Badge variant="destructive">Admit</Badge>;
      case 'transfer':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800">Transfer</Badge>;
      case 'refer':
        return <Badge variant="secondary">Refer</Badge>;
      case 'followup':
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Follow-up</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* Disposition Form */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Patient Disposition</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="type">Disposition Type</Label>
                <Select
                  value={dispositionForm.type}
                  onValueChange={(value) => setDispositionForm(prev => ({ ...prev, type: value as any }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="discharge">
                      <div className="flex items-center space-x-2">
                        <Home className="h-4 w-4" />
                        <span>Discharge</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="admit">
                      <div className="flex items-center space-x-2">
                        <Hospital className="h-4 w-4" />
                        <span>Admit to Hospital</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="transfer">
                      <div className="flex items-center space-x-2">
                        <ArrowRight className="h-4 w-4" />
                        <span>Transfer</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="refer">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Refer to Specialist</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="followup">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>Follow-up Appointment</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Conditional fields based on disposition type */}
              {dispositionForm.type === 'admit' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ward">Ward</Label>
                    <Input
                      id="ward"
                      value={dispositionForm.ward}
                      onChange={(e) => setDispositionForm(prev => ({ ...prev, ward: e.target.value }))}
                      placeholder="Enter ward"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bedNumber">Bed Number</Label>
                    <Input
                      id="bedNumber"
                      value={dispositionForm.bedNumber}
                      onChange={(e) => setDispositionForm(prev => ({ ...prev, bedNumber: e.target.value }))}
                      placeholder="Enter bed number"
                    />
                  </div>
                </div>
              )}

              {dispositionForm.type === 'refer' && (
                <div>
                  <Label htmlFor="referredTo">Referred To</Label>
                  <Input
                    id="referredTo"
                    value={dispositionForm.referredTo}
                    onChange={(e) => setDispositionForm(prev => ({ ...prev, referredTo: e.target.value }))}
                    placeholder="Enter specialist or department"
                  />
                </div>
              )}

              {(dispositionForm.type === 'followup' || dispositionForm.type === 'discharge') && (
                <div>
                  <Label htmlFor="followUpDate">Follow-up Date</Label>
                  <Input
                    id="followUpDate"
                    type="date"
                    value={dispositionForm.followUpDate}
                    onChange={(e) => setDispositionForm(prev => ({ ...prev, followUpDate: e.target.value }))}
                  />
                </div>
              )}

              <div>
                <Label htmlFor="notes">Disposition Notes</Label>
                <Textarea
                  id="notes"
                  value={dispositionForm.notes}
                  onChange={(e) => setDispositionForm(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Enter disposition notes and instructions"
                  rows={4}
                />
              </div>

              <div className="flex space-x-2">
                <Button onClick={handleSaveDisposition}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Disposition
                </Button>
                <Button variant="outline">
                  <Send className="h-4 w-4 mr-2" />
                  Complete Consultation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Disposition */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Current Disposition</CardTitle>
            </CardHeader>
            <CardContent>
              {!disposition ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No disposition set yet</p>
                  <p className="text-sm text-gray-400">Set the patient disposition to complete the consultation</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      {getDispositionIcon(disposition.type)}
                      <h3 className="font-medium">Disposition Type</h3>
                      {getDispositionBadge(disposition.type)}
                    </div>
                    
                    {disposition.notes && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Notes:</p>
                        <p className="text-sm text-gray-600">{disposition.notes}</p>
                      </div>
                    )}
                    
                    {disposition.followUpDate && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Follow-up Date:</p>
                        <p className="text-sm text-gray-600">
                          {new Date(disposition.followUpDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    
                    {disposition.referredTo && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Referred To:</p>
                        <p className="text-sm text-gray-600">{disposition.referredTo}</p>
                      </div>
                    )}
                    
                    {(disposition.ward || disposition.bedNumber) && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Admission Details:</p>
                        <p className="text-sm text-gray-600">
                          {disposition.ward && `Ward: ${disposition.ward}`}
                          {disposition.ward && disposition.bedNumber && ' • '}
                          {disposition.bedNumber && `Bed: ${disposition.bedNumber}`}
                        </p>
                      </div>
                    )}
                    
                    <div className="text-xs text-gray-400">
                      Set on: {new Date(disposition.dateTime).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Next Steps</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      {disposition.type === 'discharge' && (
                        <>
                          <li>• Provide discharge instructions to patient</li>
                          <li>• Schedule follow-up appointment if needed</li>
                          <li>• Ensure all prescriptions are ready</li>
                        </>
                      )}
                      {disposition.type === 'admit' && (
                        <>
                          <li>• Contact ward for bed assignment</li>
                          <li>• Prepare admission paperwork</li>
                          <li>• Notify admitting physician</li>
                        </>
                      )}
                      {disposition.type === 'refer' && (
                        <>
                          <li>• Contact specialist for appointment</li>
                          <li>• Prepare referral letter</li>
                          <li>• Send relevant medical records</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
