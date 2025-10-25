import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Dashboard, DashboardWidget, User } from '../../shared/types';

interface DashboardState {
  // Dashboard data
  dashboards: Dashboard[];
  currentDashboard: Dashboard | null;
  widgets: DashboardWidget[];
  
  // User preferences
  user: User | null;
  userPreferences: {
    defaultDashboard: string;
    widgetLayout: 'grid' | 'list';
    showAlerts: boolean;
    autoRefresh: boolean;
    refreshInterval: number;
  };
  
  // Loading states
  isLoading: boolean;
  isSaving: boolean;
  
  // Actions
  setDashboards: (dashboards: Dashboard[]) => void;
  setCurrentDashboard: (dashboard: Dashboard | null) => void;
  addDashboard: (dashboard: Dashboard) => void;
  updateDashboard: (id: string, updates: Partial<Dashboard>) => void;
  deleteDashboard: (id: string) => void;
  
  // Widget actions
  addWidget: (widget: DashboardWidget) => void;
  updateWidget: (id: string, updates: Partial<DashboardWidget>) => void;
  deleteWidget: (id: string) => void;
  reorderWidgets: (widgets: DashboardWidget[]) => void;
  
  // User actions
  setUser: (user: User | null) => void;
  updateUserPreferences: (preferences: Partial<DashboardState['userPreferences']>) => void;
  
  // Loading actions
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
  
  // Reset
  reset: () => void;
}

const initialUserPreferences = {
  defaultDashboard: '',
  widgetLayout: 'grid' as const,
  showAlerts: true,
  autoRefresh: true,
  refreshInterval: 30000, // 30 seconds
};

const initialState = {
  dashboards: [],
  currentDashboard: null,
  widgets: [],
  user: null,
  userPreferences: initialUserPreferences,
  isLoading: false,
  isSaving: false,
};

export const useDashboardStore = create<DashboardState>()(
  devtools(
    (set, get) => ({
      ...initialState,
      
      setDashboards: (dashboards) => set({ dashboards }),
      
      setCurrentDashboard: (dashboard) => set({ 
        currentDashboard: dashboard,
        widgets: dashboard?.widgets || [],
      }),
      
      addDashboard: (dashboard) => set((state) => ({
        dashboards: [...state.dashboards, dashboard],
      })),
      
      updateDashboard: (id, updates) => set((state) => ({
        dashboards: state.dashboards.map(dashboard =>
          dashboard.id === id ? { ...dashboard, ...updates } : dashboard
        ),
        currentDashboard: state.currentDashboard?.id === id 
          ? { ...state.currentDashboard, ...updates }
          : state.currentDashboard,
      })),
      
      deleteDashboard: (id) => set((state) => ({
        dashboards: state.dashboards.filter(dashboard => dashboard.id !== id),
        currentDashboard: state.currentDashboard?.id === id ? null : state.currentDashboard,
      })),
      
      addWidget: (widget) => set((state) => ({
        widgets: [...state.widgets, widget],
        isFormDirty: true,
      })),
      
      updateWidget: (id, updates) => set((state) => ({
        widgets: state.widgets.map(widget =>
          widget.id === id ? { ...widget, ...updates } : widget
        ),
        isFormDirty: true,
      })),
      
      deleteWidget: (id) => set((state) => ({
        widgets: state.widgets.filter(widget => widget.id !== id),
        isFormDirty: true,
      })),
      
      reorderWidgets: (widgets) => set({ 
        widgets,
        isFormDirty: true,
      }),
      
      setUser: (user) => set({ user }),
      
      updateUserPreferences: (preferences) => set((state) => ({
        userPreferences: { ...state.userPreferences, ...preferences },
      })),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setSaving: (saving) => set({ isSaving: saving }),
      
      reset: () => set(initialState),
    }),
    {
      name: 'dashboard-store',
    }
  )
);
