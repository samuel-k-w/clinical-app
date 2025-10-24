import { gql } from '@apollo/client';

// Patient Queries
export const GET_PATIENTS = gql`
  query GetPatients($filters: PatientFilters, $pagination: PaginationInput) {
    patients(filters: $filters, pagination: $pagination) {
      data {
        id
        identifier
        name
        givenName
        familyName
        gender
        birthDate
        age
        phoneNumber
        address
        city
        state
        country
        email
        emergencyContact {
          name
          relationship
          phoneNumber
        }
        allergies {
          id
          allergen
          reaction
          severity
          onsetDate
          notes
        }
        activePrograms {
          id
          name
          description
          enrollmentDate
          completionDate
          status
        }
        lastVisit
        status
        createdAt
        updatedAt
      }
      total
      page
      limit
      hasNext
      hasPrev
    }
  }
`;

export const GET_PATIENT = gql`
  query GetPatient($id: ID!) {
    patient(id: $id) {
      id
      identifier
      name
      givenName
      familyName
      gender
      birthDate
      age
      phoneNumber
      address
      city
      state
      country
      email
      emergencyContact {
        name
        relationship
        phoneNumber
      }
      allergies {
        id
        allergen
        reaction
        severity
        onsetDate
        notes
      }
      activePrograms {
        id
        name
        description
        enrollmentDate
        completionDate
        status
        outcomes {
          id
          concept
          value
          date
        }
      }
      lastVisit
      status
      createdAt
      updatedAt
    }
  }
`;

export const SEARCH_PATIENTS = gql`
  query SearchPatients($query: String!, $limit: Int) {
    searchPatients(query: $query, limit: $limit) {
      id
      identifier
      name
      givenName
      familyName
      gender
      birthDate
      age
      phoneNumber
      status
    }
  }
`;

// Visit Queries
export const GET_VISITS = gql`
  query GetVisits($patientId: ID!, $filters: VisitFilters) {
    visits(patientId: $patientId, filters: $filters) {
      id
      visitType
      startDateTime
      endDateTime
      location
      provider
      status
      chiefComplaint
      consultations {
        id
        provider
        startDateTime
        endDateTime
        status
        chiefComplaint
        historyOfPresentIllness
        physicalExamination
        assessment
        plan
        notes
        observations {
          id
          concept
          conceptName
          value
          valueType
          codedValue
          codedValueName
          units
          dateTime
          formName
        }
        diagnoses {
          id
          concept
          conceptName
          icd10Code
          snomedCode
          certainty
          order
          status
          notes
          dateTime
        }
        drugOrders {
          id
          drug {
            id
            name
            genericName
            strength
            form
            manufacturer
            atcCode
            isControlled
          }
          dose
          doseUnits
          route
          frequency
          duration
          durationUnits
          quantity
          quantityUnits
          instructions
          startDate
          endDate
          status
          provider
          dateTime
        }
        labOrders {
          id
          test {
            id
            name
            code
            category
            specimenType
            normalRange {
              min
              max
              unit
            }
          }
          priority
          instructions
          orderDate
          collectionDate
          status
          results {
            id
            testId
            value
            unit
            normalRange
            status
            resultDate
            notes
          }
          provider
        }
        radiologyOrders {
          id
          study {
            id
            name
            code
            category
            bodyPart
            modality
          }
          priority
          instructions
          orderDate
          studyDate
          status
          report {
            id
            findings
            impression
            recommendations
            reportDate
            radiologist
          }
          images {
            id
            fileName
            filePath
            fileSize
            uploadDate
          }
          provider
        }
        disposition {
          id
          type
          notes
          followUpDate
          referredTo
          ward
          bedNumber
          dateTime
        }
        documents {
          id
          name
          type
          filePath
          fileSize
          uploadDate
          uploadedBy
          tags
        }
      }
      admission {
        id
        ward
        bedNumber
        admissionDate
        dischargeDate
        status
        diagnosis
        admissionNotes
      }
    }
  }
`;

// Consultation Queries
export const GET_CONSULTATION = gql`
  query GetConsultation($id: ID!) {
    consultation(id: $id) {
      id
      visitId
      provider
      startDateTime
      endDateTime
      status
      chiefComplaint
      historyOfPresentIllness
      physicalExamination
      assessment
      plan
      notes
      observations {
        id
        concept
        conceptName
        value
        valueType
        codedValue
        codedValueName
        units
        dateTime
        formName
        formVersion
      }
      diagnoses {
        id
        concept
        conceptName
        icd10Code
        snomedCode
        certainty
        order
        status
        notes
        dateTime
      }
      drugOrders {
        id
        drug {
          id
          name
          genericName
          strength
          form
          manufacturer
          atcCode
          isControlled
        }
        dose
        doseUnits
        route
        frequency
        duration
        durationUnits
        quantity
        quantityUnits
        instructions
        startDate
        endDate
        status
        templateId
        provider
        dateTime
      }
      labOrders {
        id
        test {
          id
          name
          code
          category
          specimenType
          normalRange {
            min
            max
            unit
          }
        }
        priority
        instructions
        orderDate
        collectionDate
        status
        results {
          id
          testId
          value
          unit
          normalRange
          status
          resultDate
          notes
        }
        provider
      }
      radiologyOrders {
        id
        study {
          id
          name
          code
          category
          bodyPart
          modality
        }
        priority
        instructions
        orderDate
        studyDate
        status
        report {
          id
          findings
          impression
          recommendations
          reportDate
          radiologist
        }
        images {
          id
          fileName
          filePath
          fileSize
          uploadDate
        }
        provider
      }
      disposition {
        id
        type
        notes
        followUpDate
        referredTo
        ward
        bedNumber
        dateTime
      }
      documents {
        id
        name
        type
        filePath
        fileSize
        uploadDate
        uploadedBy
        tags
      }
    }
  }
`;

// Form Queries
export const GET_FORMS = gql`
  query GetForms($filters: FormFilters) {
    forms(filters: $filters) {
      id
      name
      description
      version
      isActive
      sections {
        id
        name
        description
        order
        fields {
          id
          concept
          conceptName
          label
          type
          required
          order
          options {
            value
            label
            order
          }
          validation {
            min
            max
            pattern
            message
          }
          calculation
          conditional {
            field
            operator
            value
          }
        }
      }
      createdBy
      createdAt
      updatedAt
    }
  }
`;

export const GET_FORM = gql`
  query GetForm($id: ID!) {
    form(id: $id) {
      id
      name
      description
      version
      isActive
      sections {
        id
        name
        description
        order
        fields {
          id
          concept
          conceptName
          label
          type
          required
          order
          options {
            value
            label
            order
          }
          validation {
            min
            max
            pattern
            message
          }
          calculation
          conditional {
            field
            operator
            value
          }
        }
      }
      createdBy
      createdAt
      updatedAt
    }
  }
`;

// Drug Queries
export const GET_DRUGS = gql`
  query GetDrugs($filters: DrugFilters) {
    drugs(filters: $filters) {
      id
      name
      genericName
      strength
      form
      manufacturer
      atcCode
      isControlled
      isActive
    }
  }
`;

export const GET_DRUG_TEMPLATES = gql`
  query GetDrugTemplates($filters: DrugTemplateFilters) {
    drugTemplates(filters: $filters) {
      id
      name
      description
      condition
      drugs {
        drugId
        drug {
          id
          name
          genericName
          strength
          form
          manufacturer
          atcCode
        }
        dose
        doseUnits
        route
        frequency
        duration
        durationUnits
        instructions
      }
      isActive
    }
  }
`;

// Lab Queries
export const GET_LAB_TESTS = gql`
  query GetLabTests($filters: LabTestFilters) {
    labTests(filters: $filters) {
      id
      name
      code
      category
      specimenType
      normalRange {
        min
        max
        unit
      }
      isActive
    }
  }
`;

export const GET_LAB_RESULTS = gql`
  query GetLabResults($patientId: ID!, $filters: LabResultFilters) {
    labResults(patientId: $patientId, filters: $filters) {
      id
      testId
      test {
        id
        name
        code
        category
        specimenType
        normalRange {
          min
          max
          unit
        }
      }
      value
      unit
      normalRange
      status
      resultDate
      notes
    }
  }
`;

// Radiology Queries
export const GET_RADIOLOGY_STUDIES = gql`
  query GetRadiologyStudies($filters: RadiologyStudyFilters) {
    radiologyStudies(filters: $filters) {
      id
      name
      code
      category
      bodyPart
      modality
      isActive
    }
  }
`;

// Dashboard Queries
export const GET_DASHBOARDS = gql`
  query GetDashboards($filters: DashboardFilters) {
    dashboards(filters: $filters) {
      id
      name
      description
      isDefault
      widgets {
        id
        type
        title
        order
        size
        config
      }
      createdBy
      createdAt
      updatedAt
    }
  }
`;

export const GET_DASHBOARD = gql`
  query GetDashboard($id: ID!) {
    dashboard(id: $id) {
      id
      name
      description
      isDefault
      widgets {
        id
        type
        title
        order
        size
        config
      }
      createdBy
      createdAt
      updatedAt
    }
  }
`;

// Clinical Alerts
export const GET_CLINICAL_ALERTS = gql`
  query GetClinicalAlerts($patientId: ID!) {
    clinicalAlerts(patientId: $patientId) {
      id
      patientId
      type
      severity
      message
      isRead
      createdAt
      acknowledgedBy
      acknowledgedAt
    }
  }
`;

// Vital Signs
export const GET_VITAL_SIGNS = gql`
  query GetVitalSigns($patientId: ID!, $filters: VitalSignsFilters) {
    vitalSigns(patientId: $patientId, filters: $filters) {
      id
      patientId
      systolicBP
      diastolicBP
      heartRate
      temperature
      respiratoryRate
      oxygenSaturation
      weight
      height
      bmi
      dateTime
      provider
    }
  }
`;
