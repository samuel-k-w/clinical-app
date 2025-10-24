// Core Clinical Types based on Bahmni EMR

export interface Patient {
  id: string;
  identifier: string;
  name: string;
  givenName: string;
  familyName: string;
  gender: 'M' | 'F' | 'O';
  birthDate: string;
  age: number;
  phoneNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  email?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phoneNumber: string;
  };
  allergies: Allergy[];
  activePrograms: Program[];
  lastVisit?: string;
  status: 'active' | 'inactive' | 'admitted' | 'deceased';
  createdAt: string;
  updatedAt: string;
}

export interface Allergy {
  id: string;
  allergen: string;
  reaction: string;
  severity: 'mild' | 'moderate' | 'severe';
  onsetDate: string;
  notes?: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  enrollmentDate: string;
  completionDate?: string;
  status: 'active' | 'completed' | 'discontinued';
  outcomes: ProgramOutcome[];
}

export interface ProgramOutcome {
  id: string;
  concept: string;
  value: string;
  date: string;
}

export interface Visit {
  id: string;
  patientId: string;
  visitType: 'OPD' | 'IPD' | 'Emergency' | 'Special';
  startDateTime: string;
  endDateTime?: string;
  location: string;
  provider: string;
  status: 'active' | 'completed' | 'cancelled';
  chiefComplaint?: string;
  consultations: Consultation[];
  admission?: Admission;
}

export interface Admission {
  id: string;
  visitId: string;
  ward: string;
  bedNumber: string;
  admissionDate: string;
  dischargeDate?: string;
  status: 'active' | 'discharged' | 'transferred';
  diagnosis: string;
  admissionNotes: string;
}

export interface Consultation {
  id: string;
  visitId: string;
  provider: string;
  startDateTime: string;
  endDateTime?: string;
  status: 'active' | 'completed' | 'cancelled';
  chiefComplaint?: string;
  historyOfPresentIllness?: string;
  physicalExamination?: string;
  assessment?: string;
  plan?: string;
  notes?: string;
  observations: Observation[];
  diagnoses: Diagnosis[];
  drugOrders: DrugOrder[];
  labOrders: LabOrder[];
  radiologyOrders: RadiologyOrder[];
  disposition?: Disposition;
  documents: Document[];
}

export interface Observation {
  id: string;
  concept: string;
  conceptName: string;
  value: string | number | boolean;
  valueType: 'text' | 'numeric' | 'coded' | 'boolean' | 'date' | 'datetime';
  codedValue?: string;
  codedValueName?: string;
  units?: string;
  dateTime: string;
  formName?: string;
  formVersion?: string;
}

export interface Diagnosis {
  id: string;
  concept: string;
  conceptName: string;
  icd10Code?: string;
  snomedCode?: string;
  certainty: 'confirmed' | 'provisional' | 'differential';
  order: number;
  status: 'active' | 'inactive';
  notes?: string;
  dateTime: string;
}

export interface DrugOrder {
  id: string;
  drug: Drug;
  dose: number;
  doseUnits: string;
  route: string;
  frequency: string;
  duration: number;
  durationUnits: string;
  quantity: number;
  quantityUnits: string;
  instructions?: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'cancelled' | 'discontinued';
  templateId?: string;
  provider: string;
  dateTime: string;
}

export interface Drug {
  id: string;
  name: string;
  genericName: string;
  strength: string;
  form: string;
  manufacturer?: string;
  atcCode?: string;
  isControlled: boolean;
  isActive: boolean;
}

export interface DrugTemplate {
  id: string;
  name: string;
  description: string;
  condition: string;
  drugs: DrugTemplateItem[];
  isActive: boolean;
}

export interface DrugTemplateItem {
  drugId: string;
  drug: Drug;
  dose: number;
  doseUnits: string;
  route: string;
  frequency: string;
  duration: number;
  durationUnits: string;
  instructions?: string;
}

export interface LabOrder {
  id: string;
  test: LabTest;
  priority: 'routine' | 'urgent' | 'stat';
  instructions?: string;
  orderDate: string;
  collectionDate?: string;
  status: 'ordered' | 'collected' | 'processing' | 'completed' | 'cancelled';
  results?: LabResult[];
  provider: string;
}

export interface LabTest {
  id: string;
  name: string;
  code: string;
  category: string;
  specimenType: string;
  normalRange?: {
    min: number;
    max: number;
    unit: string;
  };
  isActive: boolean;
}

export interface LabResult {
  id: string;
  testId: string;
  test: LabTest;
  value: string | number;
  unit?: string;
  normalRange?: string;
  status: 'normal' | 'abnormal' | 'critical';
  resultDate: string;
  notes?: string;
}

export interface RadiologyOrder {
  id: string;
  study: RadiologyStudy;
  priority: 'routine' | 'urgent' | 'stat';
  instructions?: string;
  orderDate: string;
  studyDate?: string;
  status: 'ordered' | 'scheduled' | 'completed' | 'cancelled';
  report?: RadiologyReport;
  images?: RadiologyImage[];
  provider: string;
}

export interface RadiologyStudy {
  id: string;
  name: string;
  code: string;
  category: string;
  bodyPart: string;
  modality: string;
  isActive: boolean;
}

export interface RadiologyReport {
  id: string;
  studyId: string;
  findings: string;
  impression: string;
  recommendations?: string;
  reportDate: string;
  radiologist: string;
}

export interface RadiologyImage {
  id: string;
  studyId: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  uploadDate: string;
}

export interface Disposition {
  id: string;
  type: 'discharge' | 'admit' | 'transfer' | 'refer' | 'followup' | 'death';
  notes?: string;
  followUpDate?: string;
  referredTo?: string;
  ward?: string;
  bedNumber?: string;
  dateTime: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  filePath: string;
  fileSize: number;
  uploadDate: string;
  uploadedBy: string;
  tags?: string[];
}

export interface Form {
  id: string;
  name: string;
  description: string;
  version: string;
  isActive: boolean;
  sections: FormSection[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface FormSection {
  id: string;
  name: string;
  description?: string;
  order: number;
  fields: FormField[];
}

export interface FormField {
  id: string;
  concept: string;
  conceptName: string;
  label: string;
  type: 'text' | 'numeric' | 'coded' | 'boolean' | 'date' | 'datetime' | 'duration';
  required: boolean;
  order: number;
  options?: FormFieldOption[];
  validation?: FormFieldValidation;
  calculation?: string;
  conditional?: FormFieldCondition;
}

export interface FormFieldOption {
  value: string;
  label: string;
  order: number;
}

export interface FormFieldValidation {
  min?: number;
  max?: number;
  pattern?: string;
  message?: string;
}

export interface FormFieldCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
  value: string | number;
}

export interface Dashboard {
  id: string;
  name: string;
  description: string;
  isDefault: boolean;
  widgets: DashboardWidget[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardWidget {
  id: string;
  type: 'patient_summary' | 'diagnoses' | 'observations' | 'drug_orders' | 'lab_results' | 'vitals' | 'visits' | 'documents';
  title: string;
  order: number;
  size: 'small' | 'medium' | 'large';
  config: Record<string, any>;
}

export interface VitalSigns {
  id: string;
  patientId: string;
  systolicBP?: number;
  diastolicBP?: number;
  heartRate?: number;
  temperature?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  weight?: number;
  height?: number;
  bmi?: number;
  dateTime: string;
  provider: string;
}

export interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'doctor' | 'nurse' | 'admin' | 'lab_tech' | 'pharmacist';
  permissions: string[];
  isActive: boolean;
  lastLogin?: string;
}

export interface ClinicalAlert {
  id: string;
  patientId: string;
  type: 'allergy' | 'drug_interaction' | 'critical_lab' | 'overdue_visit' | 'medication_due';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  isRead: boolean;
  createdAt: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Search and Filter Types
export interface PatientSearchFilters {
  query?: string;
  gender?: string;
  ageMin?: number;
  ageMax?: number;
  program?: string;
  lastVisitFrom?: string;
  lastVisitTo?: string;
  status?: string;
}

export interface ConsultationFilters {
  patientId?: string;
  provider?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: string;
  visitType?: string;
}

// Form Data Types
export interface ConsultationFormData {
  chiefComplaint?: string;
  historyOfPresentIllness?: string;
  physicalExamination?: string;
  assessment?: string;
  plan?: string;
  notes?: string;
  observations: Record<string, any>;
  diagnoses: string[];
  drugOrders: Partial<DrugOrder>[];
  labOrders: string[];
  radiologyOrders: string[];
  disposition?: Partial<Disposition>;
}

export interface PatientFormData {
  identifier: string;
  givenName: string;
  familyName: string;
  gender: string;
  birthDate: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  email?: string;
  emergencyContact?: {
    name?: string;
    relationship?: string;
    phoneNumber?: string;
  };
}
