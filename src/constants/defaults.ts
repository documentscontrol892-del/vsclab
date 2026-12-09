import type {
  ChemistryFormData,
  FormType,
  MicrobiologyFormData,
  StaffSectionData,
  SubmissionDraft,
} from '../types/submission';

export const FORM_REVISIONS: Record<FormType, string> = {
  'FM-CM-001': 'Rev.06/02-01-2569',
  'FM-MC-001': 'Rev.05 / 02-01-2569',
};

export function createEmptyStaffData(): StaffSectionData {
  return {
    conditionStatus: '',
    conditionNote: '',
    receivedDate: '',
    receivedTime: '',
    receiverName: '',
    sampleCode: '',
    extraNotes: '',
  };
}

export function createEmptyChemistryData(): ChemistryFormData {
  return {
    sampleColor: '',
    sampleCondition: '',
    appearances: [],
    appearanceOther: '',
    sampleTypes: [],
    sampleTypeOther: '',
    divisions: [],
    divisionOther: '',
    sections: [],
    sectionOther: '',
    proximateTests: [],
    viscosityDetail: '',
    totalAcidityTests: [],
    mineralTests: [],
    additionalDetails: '',
    senderDivision: '',
  };
}

export function createEmptyMicrobiologyData(): MicrobiologyFormData {
  return {
    sections: [],
    rdDetail: '',
    jobSchedule: '',
    jobWaterChecked: false,
    jobWaterParams: [],
    jobWaterCount: '',
    jobSwabMachineChecked: false,
    jobSwabMachineParams: [],
    jobSwabMachineCount: '',
    jobSwabHandChecked: false,
    jobSwabHandParams: [],
    jobSwabHandCount: '',
    jobAirChecked: false,
    jobAirCount: '',
    jobPackageChecked: false,
    jobPackageParams: [],
    jobPackageCount: '',
    sampleGroup: '',
    appearances: [],
    solidDetail: '',
    appearanceOther: '',
    sampleColor: '',
    storageTemp: '',
    sampleCategory: '',
    selectedParameters: [],
    selectedMethods: [],
    salmonellaIsoAmount: '',
    salmonellaRapidAmount: '',
    otherParameterText: '',
    concentrations: {},
    challengeTestChecked: false,
    agarWellChecked: false,
    micMbcChecked: false,
    micRange: '',
    micUnit: '',
    testOrganisms: [],
    testOrganismOther: '',
    declarationAccepted: true,
  };
}

export function generateDocNumber(formType: FormType): string {
  const now = new Date();
  const thaiYear = (now.getFullYear() + 543).toString().slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  const prefix = formType === 'FM-CM-001' ? 'CM' : 'MC';
  return `${prefix}-${thaiYear}${mm}${dd}-${rand}`;
}

export function getTodayThaiDate(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear() + 543;
  return `${dd}/${mm}/${yyyy}`;
}

export function createNewDraft(formType: FormType, defaultSenderName = ''): SubmissionDraft {
  return {
    formType,
    docNumber: generateDocNumber(formType),
    sampleName: '',
    senderName: defaultSenderName,
    department: '',
    samplingDate: getTodayThaiDate(),
    cmData: formType === 'FM-CM-001' ? createEmptyChemistryData() : undefined,
    mcData: formType === 'FM-MC-001' ? createEmptyMicrobiologyData() : undefined,
    staffData: createEmptyStaffData(),
  };
}
