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
  AlertCircle,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';
import { useConsultationStore } from '@/store/consultationStore';

export function DiagnosisSection() {
  const { 
    diagnoses, 
    addDiagnosis, 
    updateDiagnosis, 
    deleteDiagnosis 
  } = useConsultationStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newDiagnosis, setNewDiagnosis] = useState({
    concept: '',
    conceptName: '',
    icd10Code: '',
    certainty: 'provisional' as const,
    notes: ''
  });

  // Mock diagnosis search results
  const diagnosisSuggestions = [
    { concept: 'E11', conceptName: 'Type 2 diabetes mellitus', icd10Code: 'E11' },
    { concept: 'I10', conceptName: 'Essential hypertension', icd10Code: 'I10' },
    { concept: 'J44', conceptName: 'Chronic obstructive pulmonary disease', icd10Code: 'J44' },
    { concept: 'M79', conceptName: 'Fibromyalgia', icd10Code: 'M79' },
    { concept: 'K21', conceptName: 'Gastro-esophageal reflux disease', icd10Code: 'K21' },
    { concept: 'F32', conceptName: 'Major depressive disorder', icd10Code: 'F32' },
    { concept: 'G43', conceptName: 'Migraine', icd10Code: 'G43' },
    { concept: 'N18', conceptName: 'Chronic kidney disease', icd10Code: 'N18' }
  ];

  const filteredSuggestions = diagnosisSuggestions.filter(diagnosis =>
    diagnosis.conceptName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    diagnosis.icd10Code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddDiagnosis = () => {
    if (newDiagnosis.concept && newDiagnosis.conceptName) {
      const diagnosis = {
        id: Date.now().toString(),
        concept: newDiagnosis.concept,
        conceptName: newDiagnosis.conceptName,
        icd10Code: newDiagnosis.icd10Code,
        certainty: newDiagnosis.certainty,
        order: diagnoses.length + 1,
        status: 'active' as const,
        notes: newDiagnosis.notes,
        dateTime: new Date().toISOString()
      };
      
      addDiagnosis(diagnosis);
      setNewDiagnosis({
        concept: '',
        conceptName: '',
        icd10Code: '',
        certainty: 'provisional',
        notes: ''
      });
      setIsAdding(false);
    }
  };

  const handleSuggestionSelect = (suggestion: typeof diagnosisSuggestions[0]) => {
    setNewDiagnosis({
      concept: suggestion.concept,
      conceptName: suggestion.conceptName,
      icd10Code: suggestion.icd10Code,
      certainty: 'provisional',
      notes: ''
    });
    setIsAdding(true);
  };

  const getCertaintyBadge = (certainty: string) => {
    switch (certainty) {
      case 'confirmed':
        return <Badge variant="default" className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Confirmed</Badge>;
      case 'provisional':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800"><Clock className="h-3 w-3 mr-1" />Provisional</Badge>;
      case 'differential':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800"><AlertCircle className="h-3 w-3 mr-1" />Differential</Badge>;
      default:
        return <Badge variant="outline">{certainty}</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* Diagnosis Search */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Add Diagnosis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search diagnoses..."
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
                      key={suggestion.concept}
                      className="p-3 border rounded-md cursor-pointer hover:bg-gray-50"
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{suggestion.conceptName}</p>
                          <p className="text-sm text-gray-500">ICD-10: {suggestion.icd10Code}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {suggestion.icd10Code}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Custom Diagnosis Form */}
              {isAdding && (
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="conceptName">Diagnosis Name</Label>
                        <Input
                          id="conceptName"
                          value={newDiagnosis.conceptName}
                          onChange={(e) => setNewDiagnosis(prev => ({ ...prev, conceptName: e.target.value }))}
                          placeholder="Enter diagnosis name"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="icd10Code">ICD-10 Code</Label>
                          <Input
                            id="icd10Code"
                            value={newDiagnosis.icd10Code}
                            onChange={(e) => setNewDiagnosis(prev => ({ ...prev, icd10Code: e.target.value }))}
                            placeholder="Enter ICD-10 code"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="certainty">Certainty</Label>
                          <Select
                            value={newDiagnosis.certainty}
                            onValueChange={(value) => setNewDiagnosis(prev => ({ ...prev, certainty: value as any }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="provisional">Provisional</SelectItem>
                              <SelectItem value="differential">Differential</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Input
                          id="notes"
                          value={newDiagnosis.notes}
                          onChange={(e) => setNewDiagnosis(prev => ({ ...prev, notes: e.target.value }))}
                          placeholder="Additional notes (optional)"
                        />
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button onClick={handleAddDiagnosis} size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Diagnosis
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
                  Add Custom Diagnosis
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Current Diagnoses */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Current Diagnoses</CardTitle>
            </CardHeader>
            <CardContent>
              {diagnoses.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No diagnoses added yet</p>
                  <p className="text-sm text-gray-400">Search and add diagnoses from the left panel</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {diagnoses.map((diagnosis) => (
                    <div key={diagnosis.id} className="p-3 border rounded-md">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{diagnosis.conceptName}</h4>
                            {getCertaintyBadge(diagnosis.certainty)}
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>ICD-10: {diagnosis.icd10Code}</span>
                            <span>Order: {diagnosis.order}</span>
                          </div>
                          
                          {diagnosis.notes && (
                            <p className="text-sm text-gray-600 mt-2">{diagnosis.notes}</p>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteDiagnosis(diagnosis.id)}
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
