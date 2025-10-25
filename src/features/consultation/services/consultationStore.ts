import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { 
  Consultation, 
  Observation, 
  Diagnosis, 
  DrugOrder, 
  LabOrder, 
  RadiologyOrder,
  Disposition,
  ConsultationFormData,
  Form,
  ClinicalAlert
} from '../types';

interface ConsultationState {
  // Current consultation data
  currentConsultation: Consultation | null;
  consultations: Consultation[];
  currentForm: Form | null;
  forms: Form[];
  
  // Form data
  formData: ConsultationFormData;
  observations: Observation[];
  diagnoses: Diagnosis[];
  drugOrders: DrugOrder[];
  labOrders: LabOrder[];
  radiologyOrders: RadiologyOrder[];
  disposition: Disposition | null;
  
  // Clinical alerts
  alerts: ClinicalAlert[];
  unreadAlerts: number;
  
  // Loading states
  isLoading: boolean;
  isSaving: boolean;
  isSubmitting: boolean;
  
  // Form state
  isFormDirty: boolean;
  currentFormStep: number;
  totalFormSteps: number;
  
  // Actions
  setCurrentConsultation: (consultation: Consultation | null) => void;
  setConsultations: (consultations: Consultation[]) => void;
  addConsultation: (consultation: Consultation) => void;
  updateConsultation: (id: string, updates: Partial<Consultation>) => void;
  deleteConsultation: (id: string) => void;
  
  // Form actions
  setCurrentForm: (form: Form | null) => void;
  setForms: (forms: Form[]) => void;
  setFormData: (data: ConsultationFormData) => void;
  updateFormData: (updates: Partial<ConsultationFormData>) => void;
  clearFormData: () => void;
  
  // Observations
  addObservation: (observation: Observation) => void;
  updateObservation: (id: string, updates: Partial<Observation>) => void;
  deleteObservation: (id: string) => void;
  setObservations: (observations: Observation[]) => void;
  
  // Diagnoses
  addDiagnosis: (diagnosis: Diagnosis) => void;
  updateDiagnosis: (id: string, updates: Partial<Diagnosis>) => void;
  deleteDiagnosis: (id: string) => void;
  setDiagnoses: (diagnoses: Diagnosis[]) => void;
  
  // Drug orders
  addDrugOrder: (drugOrder: DrugOrder) => void;
  updateDrugOrder: (id: string, updates: Partial<DrugOrder>) => void;
  deleteDrugOrder: (id: string) => void;
  setDrugOrders: (drugOrders: DrugOrder[]) => void;
  
  // Lab orders
  addLabOrder: (labOrder: LabOrder) => void;
  updateLabOrder: (id: string, updates: Partial<LabOrder>) => void;
  deleteLabOrder: (id: string) => void;
  setLabOrders: (labOrders: LabOrder[]) => void;
  
  // Radiology orders
  addRadiologyOrder: (radiologyOrder: RadiologyOrder) => void;
  updateRadiologyOrder: (id: string, updates: Partial<RadiologyOrder>) => void;
  deleteRadiologyOrder: (id: string) => void;
  setRadiologyOrders: (radiologyOrders: RadiologyOrder[]) => void;
  
  // Disposition
  setDisposition: (disposition: Disposition | null) => void;
  updateDisposition: (updates: Partial<Disposition>) => void;
  
  // Alerts
  addAlert: (alert: ClinicalAlert) => void;
  markAlertAsRead: (id: string) => void;
  markAllAlertsAsRead: () => void;
  deleteAlert: (id: string) => void;
  setAlerts: (alerts: ClinicalAlert[]) => void;
  
  // Loading actions
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
  setSubmitting: (submitting: boolean) => void;
  
  // Form navigation
  setFormStep: (step: number) => void;
  nextFormStep: () => void;
  previousFormStep: () => void;
  setFormDirty: (dirty: boolean) => void;
  
  // Validation
  validateForm: () => boolean;
  getFormErrors: () => Record<string, string[]>;
  
  // Reset
  reset: () => void;
  resetForm: () => void;
}

const initialFormData: ConsultationFormData = {
  observations: {},
  diagnoses: [],
  drugOrders: [],
  labOrders: [],
  radiologyOrders: [],
};

const initialState = {
  currentConsultation: null,
  consultations: [],
  currentForm: null,
  forms: [],
  formData: initialFormData,
  observations: [],
  diagnoses: [],
  drugOrders: [],
  labOrders: [],
  radiologyOrders: [],
  disposition: null,
  alerts: [],
  unreadAlerts: 0,
  isLoading: false,
  isSaving: false,
  isSubmitting: false,
  isFormDirty: false,
  currentFormStep: 1,
  totalFormSteps: 5,
};

export const useConsultationStore = create<ConsultationState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      
      setCurrentConsultation: (consultation) => set({ currentConsultation: consultation }),
      
      setConsultations: (consultations) => set({ consultations }),
      
      addConsultation: (consultation) => set((state) => ({
        consultations: [consultation, ...state.consultations],
      })),
      
      updateConsultation: (id, updates) => set((state) => ({
        consultations: state.consultations.map(consultation =>
          consultation.id === id ? { ...consultation, ...updates } : consultation
        ),
        currentConsultation: state.currentConsultation?.id === id 
          ? { ...state.currentConsultation, ...updates }
          : state.currentConsultation,
      })),
      
      deleteConsultation: (id) => set((state) => ({
        consultations: state.consultations.filter(consultation => consultation.id !== id),
        currentConsultation: state.currentConsultation?.id === id ? null : state.currentConsultation,
      })),
      
      setCurrentForm: (form) => set({ currentForm: form }),
      
      setForms: (forms) => set({ forms }),
      
      setFormData: (data) => set({ formData: data, isFormDirty: true }),
      
      updateFormData: (updates) => set((state) => ({
        formData: { ...state.formData, ...updates },
        isFormDirty: true,
      })),
      
      clearFormData: () => set({ 
        formData: initialFormData,
        isFormDirty: false,
        currentFormStep: 1,
      }),
      
      addObservation: (observation) => set((state) => ({
        observations: [...state.observations, observation],
        isFormDirty: true,
      })),
      
      updateObservation: (id, updates) => set((state) => ({
        observations: state.observations.map(obs =>
          obs.id === id ? { ...obs, ...updates } : obs
        ),
        isFormDirty: true,
      })),
      
      deleteObservation: (id) => set((state) => ({
        observations: state.observations.filter(obs => obs.id !== id),
        isFormDirty: true,
      })),
      
      setObservations: (observations) => set({ observations }),
      
      addDiagnosis: (diagnosis) => set((state) => ({
        diagnoses: [...state.diagnoses, diagnosis],
        isFormDirty: true,
      })),
      
      updateDiagnosis: (id, updates) => set((state) => ({
        diagnoses: state.diagnoses.map(diagnosis =>
          diagnosis.id === id ? { ...diagnosis, ...updates } : diagnosis
        ),
        isFormDirty: true,
      })),
      
      deleteDiagnosis: (id) => set((state) => ({
        diagnoses: state.diagnoses.filter(diagnosis => diagnosis.id !== id),
        isFormDirty: true,
      })),
      
      setDiagnoses: (diagnoses) => set({ diagnoses }),
      
      addDrugOrder: (drugOrder) => set((state) => ({
        drugOrders: [...state.drugOrders, drugOrder],
        isFormDirty: true,
      })),
      
      updateDrugOrder: (id, updates) => set((state) => ({
        drugOrders: state.drugOrders.map(order =>
          order.id === id ? { ...order, ...updates } : order
        ),
        isFormDirty: true,
      })),
      
      deleteDrugOrder: (id) => set((state) => ({
        drugOrders: state.drugOrders.filter(order => order.id !== id),
        isFormDirty: true,
      })),
      
      setDrugOrders: (drugOrders) => set({ drugOrders }),
      
      addLabOrder: (labOrder) => set((state) => ({
        labOrders: [...state.labOrders, labOrder],
        isFormDirty: true,
      })),
      
      updateLabOrder: (id, updates) => set((state) => ({
        labOrders: state.labOrders.map(order =>
          order.id === id ? { ...order, ...updates } : order
        ),
        isFormDirty: true,
      })),
      
      deleteLabOrder: (id) => set((state) => ({
        labOrders: state.labOrders.filter(order => order.id !== id),
        isFormDirty: true,
      })),
      
      setLabOrders: (labOrders) => set({ labOrders }),
      
      addRadiologyOrder: (radiologyOrder) => set((state) => ({
        radiologyOrders: [...state.radiologyOrders, radiologyOrder],
        isFormDirty: true,
      })),
      
      updateRadiologyOrder: (id, updates) => set((state) => ({
        radiologyOrders: state.radiologyOrders.map(order =>
          order.id === id ? { ...order, ...updates } : order
        ),
        isFormDirty: true,
      })),
      
      deleteRadiologyOrder: (id) => set((state) => ({
        radiologyOrders: state.radiologyOrders.filter(order => order.id !== id),
        isFormDirty: true,
      })),
      
      setRadiologyOrders: (radiologyOrders) => set({ radiologyOrders }),
      
      setDisposition: (disposition) => set({ disposition }),
      
      updateDisposition: (updates) => set((state) => ({
        disposition: state.disposition ? { ...state.disposition, ...updates } : null,
        isFormDirty: true,
      })),
      
      addAlert: (alert) => set((state) => ({
        alerts: [alert, ...state.alerts],
        unreadAlerts: state.unreadAlerts + 1,
      })),
      
      markAlertAsRead: (id) => set((state) => ({
        alerts: state.alerts.map(alert =>
          alert.id === id ? { ...alert, isRead: true } : alert
        ),
        unreadAlerts: Math.max(0, state.unreadAlerts - 1),
      })),
      
      markAllAlertsAsRead: () => set((state) => ({
        alerts: state.alerts.map(alert => ({ ...alert, isRead: true })),
        unreadAlerts: 0,
      })),
      
      deleteAlert: (id) => set((state) => ({
        alerts: state.alerts.filter(alert => alert.id !== id),
        unreadAlerts: Math.max(0, state.unreadAlerts - 1),
      })),
      
      setAlerts: (alerts) => set({ 
        alerts,
        unreadAlerts: alerts.filter(alert => !alert.isRead).length,
      }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setSaving: (saving) => set({ isSaving: saving }),
      
      setSubmitting: (submitting) => set({ isSubmitting: submitting }),
      
      setFormStep: (step) => set({ currentFormStep: step }),
      
      nextFormStep: () => set((state) => ({
        currentFormStep: Math.min(state.currentFormStep + 1, state.totalFormSteps),
      })),
      
      previousFormStep: () => set((state) => ({
        currentFormStep: Math.max(state.currentFormStep - 1, 1),
      })),
      
      setFormDirty: (dirty) => set({ isFormDirty: dirty }),
      
      validateForm: () => {
        const state = get();
        // Basic validation logic - can be expanded
        return state.diagnoses.length > 0 || state.drugOrders.length > 0;
      },
      
      getFormErrors: () => {
        const state = get();
        const errors: Record<string, string[]> = {};
        
        if (state.diagnoses.length === 0) {
          errors.diagnoses = ['At least one diagnosis is required'];
        }
        
        return errors;
      },
      
      reset: () => set(initialState),
      
      resetForm: () => set({
        formData: initialFormData,
        observations: [],
        diagnoses: [],
        drugOrders: [],
        labOrders: [],
        radiologyOrders: [],
        disposition: null,
        isFormDirty: false,
        currentFormStep: 1,
      }),
    }),
    {
      name: 'consultation-store',
    }
  )
);
