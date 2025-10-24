# Clinical EMR - Bahmni Inspired

A comprehensive Electronic Medical Record (EMR) system inspired by Bahmni EMR, built with modern web technologies including Next.js, TypeScript, shadcn/ui, Zustand, and Apollo Client.

## 🏥 Features

### Core Clinical Features

#### 1. **Patient Management**
- **Patient List**: Searchable and filterable patient directory
- **Patient Registration**: Complete demographic information capture
- **Patient Dashboard**: Comprehensive patient overview with configurable widgets
- **Patient Search**: Advanced search by name, ID, phone, email
- **Patient Summary**: Quick access to key patient information

#### 2. **Clinical Consultation Module**
- **Observation Forms**: Dynamic clinical observation capture
- **Diagnosis Management**: ICD-10 coded diagnosis with certainty levels
- **Drug Orders**: Complete prescription management with templates
- **Lab Orders**: Laboratory test ordering and result tracking
- **Radiology Orders**: Imaging study ordering and report management
- **Disposition**: Patient outcome management (discharge, admit, refer, follow-up)

#### 3. **Clinical Decision Support**
- **Drug-Drug Interactions**: Automatic interaction checking
- **Allergy Alerts**: Patient allergy warnings
- **Clinical Alerts**: System-generated clinical reminders
- **Dosage Validation**: Age and weight-based dosing recommendations

#### 4. **Dashboard & Analytics**
- **Configurable Dashboards**: Customizable patient and visit dashboards
- **Clinical Widgets**: Vitals, diagnoses, medications, lab results
- **Trend Analysis**: Graphical representation of clinical data
- **Quick Actions**: Fast access to common clinical tasks

## 🛠 Technology Stack

- **Frontend**: Next.js 14 with App Router
- **UI Components**: shadcn/ui with Tailwind CSS
- **State Management**: Zustand
- **API Integration**: Apollo Client with GraphQL
- **TypeScript**: Full type safety
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clinical-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main clinical app page
├── components/            # React components
│   ├── clinical/          # Clinical-specific components
│   │   ├── PatientList.tsx
│   │   ├── PatientDashboard.tsx
│   │   ├── ConsultationModule.tsx
│   │   ├── ObservationForm.tsx
│   │   ├── DiagnosisSection.tsx
│   │   ├── DrugOrderSection.tsx
│   │   ├── LabOrderSection.tsx
│   │   └── DispositionSection.tsx
│   ├── providers/         # Context providers
│   └── ui/                # shadcn/ui components
├── lib/                   # Utility libraries
│   ├── apollo-client.ts   # Apollo Client configuration
│   └── graphql/           # GraphQL queries and mutations
├── store/                 # Zustand state stores
│   ├── patientStore.ts
│   ├── consultationStore.ts
│   └── dashboardStore.ts
├── types/                 # TypeScript type definitions
│   └── index.ts
└── utils.ts              # Utility functions
```

## 🏗 Architecture

### State Management
The application uses Zustand for state management with three main stores:

1. **Patient Store** (`patientStore.ts`)
   - Patient data management
   - Search and filtering
   - Patient selection

2. **Consultation Store** (`consultationStore.ts`)
   - Consultation workflow
   - Form data management
   - Clinical observations, diagnoses, orders

3. **Dashboard Store** (`dashboardStore.ts`)
   - Dashboard configuration
   - Widget management
   - User preferences

### GraphQL Integration
- **Apollo Client**: Configured with authentication and error handling
- **Queries**: Patient, consultation, lab, and dashboard data
- **Mutations**: Create, update, delete operations
- **Caching**: Optimized cache policies for clinical data

### Component Architecture
- **Modular Design**: Each clinical feature is a separate component
- **Reusable Components**: Shared UI components using shadcn/ui
- **Type Safety**: Full TypeScript coverage
- **Responsive Design**: Mobile-first approach

## 🎯 Clinical Workflow

### 1. Patient Selection
- Browse patient list with search and filters
- View patient summary and recent visits
- Select patient for consultation

### 2. Patient Dashboard
- Comprehensive patient overview
- Clinical alerts and warnings
- Recent diagnoses and medications
- Quick action buttons

### 3. Consultation Process
- **Observations**: Record clinical findings using forms
- **Diagnosis**: Add diagnoses with ICD-10 codes
- **Prescriptions**: Order medications with dosing
- **Lab Orders**: Request laboratory tests
- **Radiology**: Order imaging studies
- **Disposition**: Set patient outcome

### 4. Clinical Decision Support
- Drug interaction checking
- Allergy alerts
- Dosage validation
- Clinical reminders

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:

```env
NEXT_PUBLIC_GRAPHQL_ENDPOINT=http://localhost:4000/graphql
NEXT_PUBLIC_APP_NAME=Clinical EMR
```

### GraphQL Endpoint
The application expects a GraphQL API with the following schema:

- **Patient Management**: CRUD operations for patients
- **Consultation Management**: Clinical workflow operations
- **Lab Integration**: Laboratory test ordering and results
- **Drug Database**: Medication information and interactions

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full clinical workflow with side-by-side panels
- **Tablet**: Touch-optimized interface for clinical use
- **Mobile**: Essential clinical functions on mobile devices

## 🎨 UI/UX Features

### Design System
- **shadcn/ui**: Modern, accessible component library
- **Tailwind CSS**: Utility-first styling
- **Dark/Light Mode**: Theme switching support
- **Accessibility**: WCAG compliant components

### Clinical Interface
- **Split-Screen View**: Patient history and consultation side-by-side
- **Quick Actions**: Fast access to common tasks
- **Clinical Alerts**: Prominent warning system
- **Form Validation**: Real-time validation with helpful messages

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔒 Security Features

- **Authentication**: JWT-based authentication
- **Authorization**: Role-based access control
- **Data Validation**: Input sanitization and validation
- **HTTPS**: Secure communication
- **Audit Trail**: Clinical action logging

## 📊 Reporting & Analytics

- **Clinical Reports**: Patient summaries and clinical outcomes
- **Operational Reports**: Workload and efficiency metrics
- **Public Health**: Aggregate health data reporting
- **Custom Reports**: Configurable reporting system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Bahmni EMR**: Inspiration for clinical workflow design
- **OpenMRS**: Clinical data model inspiration
- **shadcn/ui**: Modern component library
- **Next.js Team**: Excellent React framework

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation wiki

---

**Built with ❤️ for healthcare professionals**