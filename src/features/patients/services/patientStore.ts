import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Patient, PatientSearchFilters, PaginatedResponse } from '../types';

interface PatientState {
  // Current patient data
  currentPatient: Patient | null;
  patients: Patient[];
  selectedPatients: string[];
  
  // Search and filters
  searchFilters: PatientSearchFilters;
  searchQuery: string;
  
  // Pagination
  currentPage: number;
  totalPages: number;
  totalPatients: number;
  pageSize: number;
  
  // Loading states
  isLoading: boolean;
  isSearching: boolean;
  
  // Actions
  setCurrentPatient: (patient: Patient | null) => void;
  setPatients: (patients: Patient[]) => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  
  // Search and filter actions
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: PatientSearchFilters) => void;
  clearFilters: () => void;
  
  // Pagination actions
  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  setTotalPatients: (total: number) => void;
  setPageSize: (size: number) => void;
  
  // Selection actions
  selectPatient: (patient: Patient) => void;
  deselectPatient: (id: string) => void;
  selectAllPatients: () => void;
  clearSelection: () => void;
  
  // Loading actions
  setLoading: (loading: boolean) => void;
  setSearching: (searching: boolean) => void;
  
  // Bulk operations
  bulkUpdatePatients: (ids: string[], updates: Partial<Patient>) => void;
  bulkDeletePatients: (ids: string[]) => void;
  
  // Reset
  reset: () => void;
}

const initialState = {
  currentPatient: null,
  patients: [],
  selectedPatients: [],
  searchFilters: {},
  searchQuery: '',
  currentPage: 1,
  totalPages: 0,
  totalPatients: 0,
  pageSize: 20,
  isLoading: false,
  isSearching: false,
};

export const usePatientStore = create<PatientState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      
      setCurrentPatient: (patient) => set({ currentPatient: patient }),
      
      setPatients: (patients) => set({ patients }),
      
      addPatient: (patient) => set((state) => ({
        patients: [patient, ...state.patients],
        totalPatients: state.totalPatients + 1,
      })),
      
      updatePatient: (id, updates) => set((state) => ({
        patients: state.patients.map(patient =>
          patient.id === id ? { ...patient, ...updates } : patient
        ),
        currentPatient: state.currentPatient?.id === id 
          ? { ...state.currentPatient, ...updates }
          : state.currentPatient,
      })),
      
      deletePatient: (id) => set((state) => ({
        patients: state.patients.filter(patient => patient.id !== id),
        totalPatients: state.totalPatients - 1,
        currentPatient: state.currentPatient?.id === id ? null : state.currentPatient,
        selectedPatients: state.selectedPatients.filter(patientId => patientId !== id),
      })),
      
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      setSearchFilters: (filters) => set({ searchFilters: filters }),
      
      clearFilters: () => set({ 
        searchFilters: {},
        searchQuery: '',
        currentPage: 1,
      }),
      
      setCurrentPage: (page) => set({ currentPage: page }),
      
      setTotalPages: (total) => set({ totalPages: total }),
      
      setTotalPatients: (total) => set({ totalPatients: total }),
      
      setPageSize: (size) => set({ pageSize: size }),
      
      selectPatient: (patient) => set((state) => ({ 
        currentPatient: patient,
        selectedPatients: state.selectedPatients.includes(patient.id)
          ? state.selectedPatients
          : [...state.selectedPatients, patient.id],
      })),
      
      deselectPatient: (id) => set((state) => ({
        selectedPatients: state.selectedPatients.filter(patientId => patientId !== id),
      })),
      
      selectAllPatients: () => set((state) => ({
        selectedPatients: state.patients.map(patient => patient.id),
      })),
      
      clearSelection: () => set({ selectedPatients: [] }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setSearching: (searching) => set({ isSearching: searching }),
      
      bulkUpdatePatients: (ids, updates) => set((state) => ({
        patients: state.patients.map(patient =>
          ids.includes(patient.id) ? { ...patient, ...updates } : patient
        ),
      })),
      
      bulkDeletePatients: (ids) => set((state) => ({
        patients: state.patients.filter(patient => !ids.includes(patient.id)),
        totalPatients: state.totalPatients - ids.length,
        selectedPatients: state.selectedPatients.filter(id => !ids.includes(id)),
      })),
      
      reset: () => set(initialState),
    }),
    {
      name: 'patient-store',
    }
  )
);
