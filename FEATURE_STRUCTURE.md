# Feature-Based Architecture

This project follows a feature-based folder organization for better maintainability and scalability.

## 📁 Directory Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── dashboard/page.tsx        # Dashboard page
│   ├── patients/
│   │   ├── page.tsx             # Patient list page
│   │   └── [id]/page.tsx        # Patient detail page
│   ├── consultation/[id]/page.tsx # Consultation page
│   ├── reports/page.tsx         # Reports page
│   └── settings/page.tsx         # Settings page
│
├── features/                     # Feature-based modules
│   ├── patients/                # Patient management feature
│   │   ├── components/          # Patient-related components
│   │   │   ├── PatientList.tsx
│   │   │   ├── PatientListCategories.tsx
│   │   │   ├── PatientDetailPage.tsx
│   │   │   ├── PatientDashboard.tsx
│   │   │   ├── PatientRegistration.tsx
│   │   │   └── VitalSignsTracker.tsx
│   │   ├── services/            # Patient business logic
│   │   │   └── patientStore.ts
│   │   ├── types/               # Patient-specific types
│   │   │   └── index.ts
│   │   └── index.ts             # Feature exports
│   │
│   ├── consultation/            # Consultation feature
│   │   ├── components/
│   │   │   ├── ConsultationModule.tsx
│   │   │   └── ConsultationTabs.tsx
│   │   ├── services/
│   │   │   └── consultationStore.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── dashboard/               # Dashboard feature
│   │   ├── components/
│   │   │   └── ClinicalAlerts.tsx
│   │   ├── services/
│   │   │   └── dashboardStore.ts
│   │   └── index.ts
│   │
│   ├── reports/                 # Reports feature
│   │   ├── components/
│   │   │   └── ReportsModule.tsx
│   │   └── index.ts
│   │
│   └── settings/                # Settings feature
│       ├── components/
│       │   └── SettingsModule.tsx
│       └── index.ts
│
├── shared/                      # Shared utilities and components
│   ├── components/              # Reusable UI components
│   │   ├── AppLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   └── Sidebar.tsx
│   ├── types/                   # Shared types
│   │   └── index.ts
│   ├── services/                # Shared services
│   ├── hooks/                   # Shared hooks
│   ├── utils/                   # Utility functions
│   └── index.ts                 # Shared exports
│
├── components/                  # Global UI components
│   ├── ui/                      # shadcn/ui components
│   └── providers/               # Context providers
│
└── lib/                        # Configuration and utilities
    ├── apollo-client.ts
    └── graphql/
```

## 🎯 Benefits of Feature-Based Architecture

### ✅ **Better Organization**
- **Logical Grouping** - Related code is co-located
- **Easy Navigation** - Find all patient-related code in one place
- **Clear Boundaries** - Each feature is self-contained

### ✅ **Improved Maintainability**
- **Isolated Changes** - Modify one feature without affecting others
- **Reduced Coupling** - Features depend on shared utilities, not each other
- **Easier Testing** - Test features in isolation

### ✅ **Better Scalability**
- **Team Development** - Different teams can work on different features
- **Code Reuse** - Shared components and utilities
- **Feature Flags** - Easy to enable/disable features

### ✅ **Cleaner Imports**
- **Feature Imports** - `import { PatientList } from '@/features/patients'`
- **Shared Imports** - `import { AppLayout } from '@/shared'`
- **No Deep Paths** - Clean, readable import statements

## 🚀 Usage Examples

### Importing Feature Components
```typescript
// Import from specific feature
import { PatientList, PatientDetailPage } from '@/features/patients';
import { ConsultationTabs } from '@/features/consultation';
import { ReportsModule } from '@/features/reports';

// Import shared components
import { AppLayout, Header, Sidebar } from '@/shared';
```

### Feature Structure
Each feature follows the same structure:
- **`components/`** - Feature-specific UI components
- **`services/`** - Business logic and state management
- **`types/`** - Feature-specific TypeScript types
- **`hooks/`** - Feature-specific React hooks
- **`index.ts`** - Feature exports

### Adding New Features
1. Create feature directory: `src/features/new-feature/`
2. Add subdirectories: `components/`, `services/`, `types/`, `hooks/`
3. Create `index.ts` for exports
4. Import in pages: `import { Component } from '@/features/new-feature'`

## 🔧 Migration Benefits

### Before (Component-Based)
```
src/components/clinical/
├── PatientList.tsx
├── PatientDetailPage.tsx
├── ConsultationModule.tsx
├── ReportsModule.tsx
└── SettingsModule.tsx
```

### After (Feature-Based)
```
src/features/
├── patients/
│   ├── components/
│   ├── services/
│   └── types/
├── consultation/
│   ├── components/
│   └── services/
└── shared/
    ├── components/
    └── types/
```

## 📋 Best Practices

### ✅ **Do**
- Keep feature boundaries clear
- Use shared components for common UI
- Export everything through feature index files
- Keep feature-specific logic within features

### ❌ **Don't**
- Cross-import between features directly
- Put business logic in shared components
- Create circular dependencies
- Mix feature concerns

## 🎉 Result

The codebase is now:
- **Better Organized** - Clear feature boundaries
- **More Maintainable** - Isolated changes
- **Easier to Scale** - Add new features easily
- **Team-Friendly** - Multiple developers can work independently
- **Cleaner Imports** - Readable and maintainable

This architecture follows modern React/Next.js best practices and makes the codebase much more professional and maintainable! 🚀
