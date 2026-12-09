export type FormType = 'FM-CM-001' | 'FM-MC-001';

export type PrintLayoutMode = '2-up' | '1-up';

export interface StaffSectionData {
  conditionStatus: '' | 'normal' | 'abnormal';
  conditionNote: string;
  receivedDate: string;
  receivedTime: string;
  receiverName: string;
  sampleCode: string;
  extraNotes: string;
}

export interface ChemistryFormData {
  sampleColor: string;
  sampleCondition: '' | 'room' | 'chilled';
  appearances: string[];
  appearanceOther: string;
  sampleTypes: string[];
  sampleTypeOther: string;
  divisions: string[];
  divisionOther: string;
  sections: string[];
  sectionOther: string;
  proximateTests: string[];
  viscosityDetail: string;
  totalAcidityTests: string[];
  mineralTests: string[];
  additionalDetails: string;
  senderDivision: string;
}

export interface MicrobiologyFormData {
  sections: string[];
  rdDetail: string;
  jobSchedule: '' | 'planned' | 'daily';
  jobWaterChecked: boolean;
  jobWaterParams: string[];
  jobWaterCount: string;
  jobSwabMachineChecked: boolean;
  jobSwabMachineParams: string[];
  jobSwabMachineCount: string;
  jobSwabHandChecked: boolean;
  jobSwabHandParams: string[];
  jobSwabHandCount: string;
  jobAirChecked: boolean;
  jobAirCount: string;
  jobPackageChecked: boolean;
  jobPackageParams: string[];
  jobPackageCount: string;
  sampleGroup: '' | 'feeding' | 'non_feeding';
  appearances: string[];
  solidDetail: string;
  appearanceOther: string;
  sampleColor: string;
  storageTemp: '' | 'room' | 'chilled';
  sampleCategory: '' | 'raw' | 'in_process' | 'finished' | 'retest' | 'recheck';
  selectedParameters: string[];
  selectedMethods: string[];
  salmonellaIsoAmount: string;
  salmonellaRapidAmount: string;
  otherParameterText: string;
  concentrations: Record<string, string>;
  challengeTestChecked: boolean;
  agarWellChecked: boolean;
  micMbcChecked: boolean;
  micRange: string;
  micUnit: string;
  testOrganisms: string[];
  testOrganismOther: string;
  declarationAccepted: boolean;
}

export interface SubmissionRecord {
  id: string;
  ownerId: string;
  ownerEmail: string;
  formType: FormType;
  formRevision: string;
  docNumber: string;
  sampleName: string;
  senderName: string;
  department: string;
  samplingDate: string;
  sampleCode: string;
  cmData?: ChemistryFormData;
  mcData?: MicrobiologyFormData;
  staffData: StaffSectionData;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SubmissionDraft {
  id?: string;
  formType: FormType;
  docNumber: string;
  sampleName: string;
  senderName: string;
  department: string;
  samplingDate: string;
  cmData?: ChemistryFormData;
  mcData?: MicrobiologyFormData;
  staffData: StaffSectionData;
}
