import { gql } from '@apollo/client';

// Patient Mutations
export const CREATE_PATIENT = gql`
  mutation CreatePatient($input: CreatePatientInput!) {
    createPatient(input: $input) {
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
        status
      }
      status
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_PATIENT = gql`
  mutation UpdatePatient($id: ID!, $input: UpdatePatientInput!) {
    updatePatient(id: $id, input: $input) {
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
        status
      }
      status
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_PATIENT = gql`
  mutation DeletePatient($id: ID!) {
    deletePatient(id: $id) {
      success
      message
    }
  }
`;

// Visit Mutations
export const CREATE_VISIT = gql`
  mutation CreateVisit($input: CreateVisitInput!) {
    createVisit(input: $input) {
      id
      patientId
      visitType
      startDateTime
      location
      provider
      status
      chiefComplaint
    }
  }
`;

export const UPDATE_VISIT = gql`
  mutation UpdateVisit($id: ID!, $input: UpdateVisitInput!) {
    updateVisit(id: $id, input: $input) {
      id
      patientId
      visitType
      startDateTime
      endDateTime
      location
      provider
      status
      chiefComplaint
    }
  }
`;

export const END_VISIT = gql`
  mutation EndVisit($id: ID!) {
    endVisit(id: $id) {
      id
      endDateTime
      status
    }
  }
`;

// Consultation Mutations
export const CREATE_CONSULTATION = gql`
  mutation CreateConsultation($input: CreateConsultationInput!) {
    createConsultation(input: $input) {
      id
      visitId
      provider
      startDateTime
      status
      chiefComplaint
      historyOfPresentIllness
      physicalExamination
      assessment
      plan
      notes
    }
  }
`;

export const UPDATE_CONSULTATION = gql`
  mutation UpdateConsultation($id: ID!, $input: UpdateConsultationInput!) {
    updateConsultation(id: $id, input: $input) {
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
    }
  }
`;

export const COMPLETE_CONSULTATION = gql`
  mutation CompleteConsultation($id: ID!) {
    completeConsultation(id: $id) {
      id
      endDateTime
      status
    }
  }
`;

// Observation Mutations
export const CREATE_OBSERVATION = gql`
  mutation CreateObservation($input: CreateObservationInput!) {
    createObservation(input: $input) {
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
  }
`;

export const UPDATE_OBSERVATION = gql`
  mutation UpdateObservation($id: ID!, $input: UpdateObservationInput!) {
    updateObservation(id: $id, input: $input) {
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
  }
`;

export const DELETE_OBSERVATION = gql`
  mutation DeleteObservation($id: ID!) {
    deleteObservation(id: $id) {
      success
      message
    }
  }
`;

// Diagnosis Mutations
export const CREATE_DIAGNOSIS = gql`
  mutation CreateDiagnosis($input: CreateDiagnosisInput!) {
    createDiagnosis(input: $input) {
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
  }
`;

export const UPDATE_DIAGNOSIS = gql`
  mutation UpdateDiagnosis($id: ID!, $input: UpdateDiagnosisInput!) {
    updateDiagnosis(id: $id, input: $input) {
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
  }
`;

export const DELETE_DIAGNOSIS = gql`
  mutation DeleteDiagnosis($id: ID!) {
    deleteDiagnosis(id: $id) {
      success
      message
    }
  }
`;

// Drug Order Mutations
export const CREATE_DRUG_ORDER = gql`
  mutation CreateDrugOrder($input: CreateDrugOrderInput!) {
    createDrugOrder(input: $input) {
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
  }
`;

export const UPDATE_DRUG_ORDER = gql`
  mutation UpdateDrugOrder($id: ID!, $input: UpdateDrugOrderInput!) {
    updateDrugOrder(id: $id, input: $input) {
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
  }
`;

export const DISCONTINUE_DRUG_ORDER = gql`
  mutation DiscontinueDrugOrder($id: ID!, $reason: String) {
    discontinueDrugOrder(id: $id, reason: $reason) {
      id
      status
      endDate
    }
  }
`;

export const DELETE_DRUG_ORDER = gql`
  mutation DeleteDrugOrder($id: ID!) {
    deleteDrugOrder(id: $id) {
      success
      message
    }
  }
`;

// Lab Order Mutations
export const CREATE_LAB_ORDER = gql`
  mutation CreateLabOrder($input: CreateLabOrderInput!) {
    createLabOrder(input: $input) {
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
      provider
    }
  }
`;

export const UPDATE_LAB_ORDER = gql`
  mutation UpdateLabOrder($id: ID!, $input: UpdateLabOrderInput!) {
    updateLabOrder(id: $id, input: $input) {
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
      provider
    }
  }
`;

export const CANCEL_LAB_ORDER = gql`
  mutation CancelLabOrder($id: ID!, $reason: String) {
    cancelLabOrder(id: $id, reason: $reason) {
      id
      status
    }
  }
`;

export const DELETE_LAB_ORDER = gql`
  mutation DeleteLabOrder($id: ID!) {
    deleteLabOrder(id: $id) {
      success
      message
    }
  }
`;

// Radiology Order Mutations
export const CREATE_RADIOLOGY_ORDER = gql`
  mutation CreateRadiologyOrder($input: CreateRadiologyOrderInput!) {
    createRadiologyOrder(input: $input) {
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
      provider
    }
  }
`;

export const UPDATE_RADIOLOGY_ORDER = gql`
  mutation UpdateRadiologyOrder($id: ID!, $input: UpdateRadiologyOrderInput!) {
    updateRadiologyOrder(id: $id, input: $input) {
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
      provider
    }
  }
`;

export const CANCEL_RADIOLOGY_ORDER = gql`
  mutation CancelRadiologyOrder($id: ID!, $reason: String) {
    cancelRadiologyOrder(id: $id, reason: $reason) {
      id
      status
    }
  }
`;

export const DELETE_RADIOLOGY_ORDER = gql`
  mutation DeleteRadiologyOrder($id: ID!) {
    deleteRadiologyOrder(id: $id) {
      success
      message
    }
  }
`;

// Disposition Mutations
export const CREATE_DISPOSITION = gql`
  mutation CreateDisposition($input: CreateDispositionInput!) {
    createDisposition(input: $input) {
      id
      type
      notes
      followUpDate
      referredTo
      ward
      bedNumber
      dateTime
    }
  }
`;

export const UPDATE_DISPOSITION = gql`
  mutation UpdateDisposition($id: ID!, $input: UpdateDispositionInput!) {
    updateDisposition(id: $id, input: $input) {
      id
      type
      notes
      followUpDate
      referredTo
      ward
      bedNumber
      dateTime
    }
  }
`;

// Form Mutations
export const CREATE_FORM = gql`
  mutation CreateForm($input: CreateFormInput!) {
    createForm(input: $input) {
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

export const UPDATE_FORM = gql`
  mutation UpdateForm($id: ID!, $input: UpdateFormInput!) {
    updateForm(id: $id, input: $input) {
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

export const DELETE_FORM = gql`
  mutation DeleteForm($id: ID!) {
    deleteForm(id: $id) {
      success
      message
    }
  }
`;

// Dashboard Mutations
export const CREATE_DASHBOARD = gql`
  mutation CreateDashboard($input: CreateDashboardInput!) {
    createDashboard(input: $input) {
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

export const UPDATE_DASHBOARD = gql`
  mutation UpdateDashboard($id: ID!, $input: UpdateDashboardInput!) {
    updateDashboard(id: $id, input: $input) {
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

export const DELETE_DASHBOARD = gql`
  mutation DeleteDashboard($id: ID!) {
    deleteDashboard(id: $id) {
      success
      message
    }
  }
`;

// Clinical Alert Mutations
export const ACKNOWLEDGE_ALERT = gql`
  mutation AcknowledgeAlert($id: ID!) {
    acknowledgeAlert(id: $id) {
      id
      isRead
      acknowledgedBy
      acknowledgedAt
    }
  }
`;

export const ACKNOWLEDGE_ALL_ALERTS = gql`
  mutation AcknowledgeAllAlerts($patientId: ID!) {
    acknowledgeAllAlerts(patientId: $patientId) {
      success
      message
    }
  }
`;

export const DELETE_ALERT = gql`
  mutation DeleteAlert($id: ID!) {
    deleteAlert(id: $id) {
      success
      message
    }
  }
`;

// Vital Signs Mutations
export const CREATE_VITAL_SIGNS = gql`
  mutation CreateVitalSigns($input: CreateVitalSignsInput!) {
    createVitalSigns(input: $input) {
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

export const UPDATE_VITAL_SIGNS = gql`
  mutation UpdateVitalSigns($id: ID!, $input: UpdateVitalSignsInput!) {
    updateVitalSigns(id: $id, input: $input) {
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

export const DELETE_VITAL_SIGNS = gql`
  mutation DeleteVitalSigns($id: ID!) {
    deleteVitalSigns(id: $id) {
      success
      message
    }
  }
`;
