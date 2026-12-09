import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  FORM_REVISIONS,
  createEmptyChemistryData,
  createEmptyMicrobiologyData,
  createEmptyStaffData,
} from '../constants/defaults';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  ChemistryFormData,
  MicrobiologyFormData,
  StaffSectionData,
  SubmissionDraft,
  SubmissionRecord,
} from '../types/submission';

const SUBMISSIONS_COLLECTION = 'submissions';

function clampStr(val: string | undefined | null, maxLen: number): string {
  return (val ?? '').trim().slice(0, maxLen);
}

function clampArr(arr: string[] | undefined | null, maxItems: number, maxItemLen = 120): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .slice(0, maxItems)
    .map((item) => item.trim().slice(0, maxItemLen));
}

function sanitizeStaffData(s?: Partial<StaffSectionData> | null): StaffSectionData {
  const base = createEmptyStaffData();
  const src = s ?? {};
  return {
    conditionStatus:
      src.conditionStatus === 'normal' || src.conditionStatus === 'abnormal'
        ? src.conditionStatus
        : base.conditionStatus,
    conditionNote: clampStr(src.conditionNote, 300),
    receivedDate: clampStr(src.receivedDate, 50),
    receivedTime: clampStr(src.receivedTime, 30),
    receiverName: clampStr(src.receiverName, 150),
    sampleCode: clampStr(src.sampleCode, 100),
    extraNotes: clampStr(src.extraNotes, 1000),
  };
}

function sanitizeCmData(c?: Partial<ChemistryFormData> | null): ChemistryFormData {
  const src = c ?? {};
  return {
    sampleColor: clampStr(src.sampleColor, 150),
    sampleCondition:
      src.sampleCondition === 'room' || src.sampleCondition === 'chilled' ? src.sampleCondition : '',
    appearances: clampArr(src.appearances, 10),
    appearanceOther: clampStr(src.appearanceOther, 200),
    sampleTypes: clampArr(src.sampleTypes, 15),
    sampleTypeOther: clampStr(src.sampleTypeOther, 200),
    divisions: clampArr(src.divisions, 10),
    divisionOther: clampStr(src.divisionOther, 200),
    sections: clampArr(src.sections, 10),
    sectionOther: clampStr(src.sectionOther, 200),
    proximateTests: clampArr(src.proximateTests, 30),
    viscosityDetail: clampStr(src.viscosityDetail, 200),
    totalAcidityTests: clampArr(src.totalAcidityTests, 10),
    mineralTests: clampArr(src.mineralTests, 30),
    additionalDetails: clampStr(src.additionalDetails, 1000),
    senderDivision: clampStr(src.senderDivision, 100),
  };
}

function sanitizeMcData(m?: Partial<MicrobiologyFormData> | null): MicrobiologyFormData {
  const src = m ?? {};
  const safeConcentrations: Record<string, string> = {};
  if (src.concentrations && typeof src.concentrations === 'object') {
    Object.entries(src.concentrations)
      .slice(0, 25)
      .forEach(([key, value]) => {
        if (typeof value === 'string' && value.trim()) {
          safeConcentrations[key.slice(0, 10)] = value.trim().slice(0, 80);
        }
      });
  }

  return {
    sections: clampArr(src.sections, 10),
    rdDetail: clampStr(src.rdDetail, 150),
    jobSchedule: src.jobSchedule === 'planned' || src.jobSchedule === 'daily' ? src.jobSchedule : '',
    jobWaterChecked: Boolean(src.jobWaterChecked),
    jobWaterParams: clampArr(src.jobWaterParams, 5),
    jobWaterCount: clampStr(src.jobWaterCount, 30),
    jobSwabMachineChecked: Boolean(src.jobSwabMachineChecked),
    jobSwabMachineParams: clampArr(src.jobSwabMachineParams, 5),
    jobSwabMachineCount: clampStr(src.jobSwabMachineCount, 30),
    jobSwabHandChecked: Boolean(src.jobSwabHandChecked),
    jobSwabHandParams: clampArr(src.jobSwabHandParams, 5),
    jobSwabHandCount: clampStr(src.jobSwabHandCount, 30),
    jobAirChecked: Boolean(src.jobAirChecked),
    jobAirCount: clampStr(src.jobAirCount, 30),
    jobPackageChecked: Boolean(src.jobPackageChecked),
    jobPackageParams: clampArr(src.jobPackageParams, 5),
    jobPackageCount: clampStr(src.jobPackageCount, 30),
    sampleGroup:
      src.sampleGroup === 'feeding' || src.sampleGroup === 'non_feeding' ? src.sampleGroup : '',
    appearances: clampArr(src.appearances, 10),
    solidDetail: clampStr(src.solidDetail, 150),
    appearanceOther: clampStr(src.appearanceOther, 150),
    sampleColor: clampStr(src.sampleColor, 150),
    storageTemp: src.storageTemp === 'room' || src.storageTemp === 'chilled' ? src.storageTemp : '',
    sampleCategory:
      src.sampleCategory === 'raw' ||
      src.sampleCategory === 'in_process' ||
      src.sampleCategory === 'finished' ||
      src.sampleCategory === 'retest' ||
      src.sampleCategory === 'recheck'
        ? src.sampleCategory
        : '',
    selectedParameters: clampArr(src.selectedParameters, 25),
    selectedMethods: clampArr(src.selectedMethods, 35),
    salmonellaIsoAmount: clampStr(src.salmonellaIsoAmount, 40),
    salmonellaRapidAmount: clampStr(src.salmonellaRapidAmount, 40),
    otherParameterText: clampStr(src.otherParameterText, 200),
    concentrations: safeConcentrations,
    challengeTestChecked: Boolean(src.challengeTestChecked),
    agarWellChecked: Boolean(src.agarWellChecked),
    micMbcChecked: Boolean(src.micMbcChecked),
    micRange: clampStr(src.micRange, 100),
    micUnit: clampStr(src.micUnit, 50),
    testOrganisms: clampArr(src.testOrganisms, 10),
    testOrganismOther: clampStr(src.testOrganismOther, 150),
    declarationAccepted: Boolean(src.declarationAccepted),
  };
}

function deriveDepartmentSummary(draft: SubmissionDraft): string {
  if (draft.department.trim()) {
    return clampStr(draft.department, 150);
  }
  if (draft.formType === 'FM-CM-001' && draft.cmData) {
    const parts = [
      ...(draft.cmData.divisions ?? []).filter((d) => d !== 'อื่นๆ'),
      draft.cmData.divisionOther,
      ...(draft.cmData.sections ?? []).filter((s) => s !== 'อื่นๆ'),
      draft.cmData.sectionOther,
    ].filter(Boolean);
    return clampStr(parts.join(' / '), 150);
  }
  if (draft.formType === 'FM-MC-001' && draft.mcData) {
    const parts = [...(draft.mcData.sections ?? []), draft.mcData.rdDetail].filter(Boolean);
    return clampStr(parts.join(' / '), 150);
  }
  return '';
}

function toTimestampMs(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: unknown }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

export async function fetchUserSubmissions(): Promise<SubmissionRecord[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];

  try {
    const q = query(
      collection(db, SUBMISSIONS_COLLECTION),
      where('ownerId', '==', uid),
      limit(100),
    );
    const snap = await getDocs(q);
    const records = snap.docs.map((d) => {
      const data = d.data();
      const formType = (data.formType === 'FM-MC-001' ? 'FM-MC-001' : 'FM-CM-001') as
        | 'FM-CM-001'
        | 'FM-MC-001';
      return {
        id: d.id,
        ownerId: String(data.ownerId ?? ''),
        ownerEmail: String(data.ownerEmail ?? ''),
        formType,
        formRevision: String(data.formRevision ?? FORM_REVISIONS[formType]),
        docNumber: String(data.docNumber ?? ''),
        sampleName: String(data.sampleName ?? ''),
        senderName: String(data.senderName ?? ''),
        department: String(data.department ?? ''),
        samplingDate: String(data.samplingDate ?? ''),
        sampleCode: String(data.sampleCode ?? ''),
        cmData:
          formType === 'FM-CM-001'
            ? sanitizeCmData((data.cmData as Partial<ChemistryFormData> | undefined) ?? createEmptyChemistryData())
            : undefined,
        mcData:
          formType === 'FM-MC-001'
            ? sanitizeMcData((data.mcData as Partial<MicrobiologyFormData> | undefined) ?? createEmptyMicrobiologyData())
            : undefined,
        staffData: sanitizeStaffData(
          (data.staffData as Partial<StaffSectionData> | undefined) ?? createEmptyStaffData(),
        ),
        createdAtMs: toTimestampMs(data.createdAt),
        updatedAtMs: toTimestampMs(data.updatedAt),
      };
    });
    return records.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, SUBMISSIONS_COLLECTION);
  }
}

export async function saveSubmission(
  draft: SubmissionDraft,
  existingCreatedAtMs?: number,
): Promise<SubmissionRecord> {
  const user = auth.currentUser;
  if (!user?.uid) {
    throw new Error('กรุณาเข้าสู่ระบบด้วยอีเมลก่อนบันทึกข้อมูล');
  }

  const safeSampleName = clampStr(draft.sampleName, 300);
  if (!safeSampleName) {
    throw new Error('กรุณากรอกชื่อตัวอย่าง');
  }

  const safeStaff = sanitizeStaffData(draft.staffData);
  const safeDept = deriveDepartmentSummary(draft);
  const commonFields = {
    ownerEmail: clampStr(user.email, 200),
    formRevision: FORM_REVISIONS[draft.formType],
    docNumber: clampStr(draft.docNumber, 40) || `${draft.formType}-${Date.now()}`,
    sampleName: safeSampleName,
    senderName: clampStr(draft.senderName, 150),
    department: safeDept,
    samplingDate: clampStr(draft.samplingDate, 50),
    sampleCode: safeStaff.sampleCode,
    staffData: safeStaff,
  };

  const safeCm =
    draft.formType === 'FM-CM-001'
      ? sanitizeCmData(draft.cmData ?? createEmptyChemistryData())
      : undefined;
  const safeMc =
    draft.formType === 'FM-MC-001'
      ? sanitizeMcData(draft.mcData ?? createEmptyMicrobiologyData())
      : undefined;

  const formSpecificField = safeCm ? { cmData: safeCm } : { mcData: safeMc! };
  const nowMs = Date.now();

  if (draft.id) {
    const docRef = doc(db, SUBMISSIONS_COLLECTION, draft.id);
    try {
      await updateDoc(docRef, {
        ...commonFields,
        ...formSpecificField,
        updatedAt: serverTimestamp(),
      });
      return {
        id: draft.id,
        ownerId: user.uid,
        formType: draft.formType,
        ...commonFields,
        cmData: safeCm,
        mcData: safeMc,
        createdAtMs: existingCreatedAtMs ?? nowMs,
        updatedAtMs: nowMs,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${SUBMISSIONS_COLLECTION}/${draft.id}`);
    }
  } else {
    const newRef = doc(collection(db, SUBMISSIONS_COLLECTION));
    try {
      await setDoc(newRef, {
        ownerId: user.uid,
        formType: draft.formType,
        ...commonFields,
        ...formSpecificField,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return {
        id: newRef.id,
        ownerId: user.uid,
        formType: draft.formType,
        ...commonFields,
        cmData: safeCm,
        mcData: safeMc,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `${SUBMISSIONS_COLLECTION}/${newRef.id}`);
    }
  }
}

export async function deleteSubmission(submissionId: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('กรุณาเข้าสู่ระบบด้วยอีเมลก่อนลบข้อมูล');
  }
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(submissionId)) {
    throw new Error('รหัสรายการไม่ถูกต้อง');
  }
  const path = `${SUBMISSIONS_COLLECTION}/${submissionId}`;
  try {
    await deleteDoc(doc(db, SUBMISSIONS_COLLECTION, submissionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
