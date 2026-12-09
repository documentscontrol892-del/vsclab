import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  ListChecks,
  LogOut,
  Menu,
  Microscope,
  Plus,
  Save,
  X,
} from 'lucide-react';
import { useAuth } from './components/AuthContext';
import { ChemistryFormBuilder } from './components/forms/ChemistryFormBuilder';
import { MicrobiologyFormBuilder } from './components/forms/MicrobiologyFormBuilder';
import { LoginScreen } from './components/LoginScreen';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrintPreviewModal } from './components/print/PrintPreviewModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SubmissionsListView } from './components/SubmissionsListView';
import { createNewDraft, generateDocNumber, getTodayThaiDate } from './constants/defaults';
import {
  deleteSubmission,
  fetchUserSubmissions,
  saveSubmission,
} from './services/submissions';
import type { FormType, SubmissionDraft, SubmissionRecord } from './types/submission';

type ActiveView = 'list' | 'editor';

function recordToDraft(record: SubmissionRecord): SubmissionDraft {
  return {
    id: record.id,
    formType: record.formType,
    docNumber: record.docNumber,
    sampleName: record.sampleName,
    senderName: record.senderName,
    department: record.department,
    samplingDate: record.samplingDate,
    cmData: record.cmData ? structuredClone(record.cmData) : undefined,
    mcData: record.mcData ? structuredClone(record.mcData) : undefined,
    staffData: structuredClone(record.staffData),
  };
}

export default function App() {
  const { user, authReady, signOut } = useAuth();
  const [view, setView] = useState<ActiveView>('list');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [draft, setDraft] = useState<SubmissionDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );
  const [printTargets, setPrintTargets] = useState<SubmissionDraft[] | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const extractReadableError = (err: unknown, fallback: string): string => {
    const raw = err instanceof Error ? err.message : fallback;
    try {
      const parsed = JSON.parse(raw) as { error?: string };
      if (parsed?.error) {
        return parsed.error;
      }
    } catch {
      // Keep plain message
    }
    return raw || fallback;
  };

  const loadSubmissions = useCallback(async (silentOnError = false) => {
    if (!user) return;
    setLoadingList(true);
    try {
      const list = await fetchUserSubmissions();
      setSubmissions(list);
      setListError(null);
    } catch (err) {
      const msg = extractReadableError(err, 'ไม่สามารถโหลดข้อมูลรายการได้');
      setListError(msg);
      if (!silentOnError) {
        console.error('Failed to load submissions:', msg);
      }
    } finally {
      setLoadingList(false);
    }
  }, [user]);

  useEffect(() => {
    if (authReady && user) {
      setDraft(null);
      setSelectedIds([]);
      setPrintTargets(null);
      setFeedback(null);
      setView('list');
      void loadSubmissions();
    } else if (authReady && !user) {
      setSubmissions([]);
      setDraft(null);
      setSelectedIds([]);
      setPrintTargets(null);
      setFeedback(null);
      setListError(null);
      setView('list');
    }
  }, [authReady, user, loadSubmissions]);

  const showToast = (type: 'success' | 'error', text: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setFeedback({ type, text });
    toastTimerRef.current = window.setTimeout(
      () => {
        setFeedback((prev) => (prev?.text === text ? null : prev));
      },
      type === 'error' ? 7000 : 4000,
    );
  };

  const handleStartNew = (formType: FormType) => {
    const defaultName = user?.displayName ?? '';
    setDraft(createNewDraft(formType, defaultName));
    setView('editor');
    setMobileMenuOpen(false);
    setFeedback(null);
  };

  const handleEdit = (record: SubmissionRecord) => {
    setDraft(recordToDraft(record));
    setView('editor');
    setMobileMenuOpen(false);
    setFeedback(null);
  };

  const handleDuplicate = (record: SubmissionRecord) => {
    const cloned = recordToDraft(record);
    delete cloned.id;
    cloned.docNumber = generateDocNumber(record.formType);
    cloned.samplingDate = getTodayThaiDate();
    cloned.staffData = {
      conditionStatus: '',
      conditionNote: '',
      receivedDate: '',
      receivedTime: '',
      receiverName: '',
      sampleCode: '',
      extraNotes: '',
    };
    setDraft(cloned);
    setView('editor');
    showToast('success', 'สร้างสำเนาจากใบนำส่งเดิมแล้ว สามารถแก้ไขและบันทึกเป็นใบใหม่ได้');
  };

  const handleSave = async (goToPrintSelection = false) => {
    if (!draft) return;
    if (!draft.sampleName.trim()) {
      showToast('error', 'กรุณากรอกชื่อตัวอย่างก่อนบันทึก');
      return;
    }

    setSaving(true);
    try {
      const existingCreatedAtMs = draft.id
        ? submissions.find((item) => item.id === draft.id)?.createdAtMs
        : undefined;
      const savedRecord = await saveSubmission(draft, existingCreatedAtMs);
      const updatedDraft = recordToDraft(savedRecord);
      setDraft(updatedDraft);
      setSubmissions((prev) => [
        savedRecord,
        ...prev.filter((item) => item.id !== savedRecord.id),
      ]);
      setSelectedIds((prev) =>
        prev.includes(savedRecord.id) ? prev : [savedRecord.id, ...prev],
      );
      if (goToPrintSelection) {
        setView('list');
        showToast(
          'success',
          'บันทึกใบนำส่งเรียบร้อยแล้ว — เลือกรายการที่ต้องการแล้วกดพิมพ์รายการที่เลือกได้เลย',
        );
      } else {
        showToast(
          'success',
          'บันทึกใบนำส่งตัวอย่างเรียบร้อยแล้ว สามารถเลือกรายการเพื่อพิมพ์ได้ที่หน้ารายการ',
        );
      }
      void loadSubmissions(true);
    } catch (err) {
      const detail = extractReadableError(err, 'ไม่สามารถบันทึกข้อมูลได้');
      const msg =
        detail === 'ไม่สามารถบันทึกข้อมูลได้'
          ? detail
          : `ไม่สามารถบันทึกข้อมูลได้ (${detail})`;
      showToast('error', msg);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleSelectAll = (visibleIds: string[]) => {
    setSelectedIds((prev) => {
      const prevSet = new Set(prev);
      const allSelected = visibleIds.length > 0 && visibleIds.every((id) => prevSet.has(id));
      if (allSelected) {
        return prev.filter((id) => !visibleIds.includes(id));
      }
      const next = [...prev];
      visibleIds.forEach((id) => {
        if (!prevSet.has(id)) {
          next.push(id);
        }
      });
      return next;
    });
  };

  const handlePrintSelected = () => {
    const selectedSet = new Set(selectedIds);
    const chosen = submissions.filter((item) => selectedSet.has(item.id)).map(recordToDraft);
    if (chosen.length === 0) {
      showToast('error', 'กรุณาเลือกรายการที่ต้องการพิมพ์อย่างน้อย 1 รายการ');
      return;
    }
    setPrintTargets(chosen);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteSubmission(id);
      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      if (draft?.id === id) {
        setDraft((prev) => (prev ? { ...prev, id: undefined } : prev));
      }
      showToast('success', 'ลบใบนำส่งตัวอย่างเรียบร้อยแล้ว');
    } catch (err) {
      const detail = extractReadableError(err, 'ไม่สามารถลบข้อมูลได้');
      showToast('error', `ไม่สามารถลบข้อมูลได้ (${detail})`);
      throw err;
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-sm text-slate-600">กำลังตรวจสอบสถานะการเข้าสู่ระบบ...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <LoginScreen />
        <OfflineIndicator />
      </>
    );
  }

  const isChemEditor = view === 'editor' && draft?.formType === 'FM-CM-001';
  const isMicroEditor = view === 'editor' && draft?.formType === 'FM-MC-001';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Left Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-slate-200 shrink-0">
        <div className="h-16 px-5 flex items-center border-b border-slate-200">
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            ระบบใบนำส่งตัวอย่าง
          </span>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <button
            type="button"
            onClick={() => {
              setView('list');
              setFeedback(null);
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              view === 'list'
                ? 'bg-slate-900 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ClipboardList className="w-4 h-4 shrink-0" />
            <span className="truncate">คลังใบนำส่งของฉัน</span>
          </button>

          <div className="pt-4 pb-1 px-3 text-xs font-semibold text-slate-400">
            สร้างแบบฟอร์มใหม่
          </div>

          <button
            type="button"
            onClick={() => handleStartNew('FM-CM-001')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isChemEditor
                ? 'bg-blue-50 text-blue-800 border border-blue-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <FlaskConical className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="truncate">FM-CM-001 (เคมี)</span>
          </button>

          <button
            type="button"
            onClick={() => handleStartNew('FM-MC-001')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isMicroEditor
                ? 'bg-teal-50 text-teal-800 border border-teal-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Microscope className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="truncate">FM-MC-001 (จุลชีวฯ)</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-3">
          <PWAInstallButton fullWidth />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 truncate">
              {user.displayName || user.email?.split('@')[0] || 'ผู้ใช้งาน'}
            </div>
            <div className="text-xs text-slate-500 truncate">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            ออกจากระบบ
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-full bg-white h-full flex flex-col border-r border-slate-200 z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200">
              <span className="text-sm font-bold text-slate-900">ระบบใบนำส่งตัวอย่าง</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setView('list');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                <ClipboardList className="w-4 h-4" />
                คลังใบนำส่งของฉัน
              </button>
              <button
                type="button"
                onClick={() => handleStartNew('FM-CM-001')}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                <FlaskConical className="w-4 h-4 text-blue-600" />
                FM-CM-001 (เคมี)
              </button>
              <button
                type="button"
                onClick={() => handleStartNew('FM-MC-001')}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                <Microscope className="w-4 h-4 text-teal-600" />
                FM-MC-001 (จุลชีวฯ)
              </button>
            </nav>
            <div className="p-4 border-t border-slate-200 space-y-2.5">
              <PWAInstallButton fullWidth />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 truncate">
                  {user.displayName || user.email?.split('@')[0] || 'ผู้ใช้งาน'}
                </div>
                <div className="text-xs text-slate-500 truncate">{user.email}</div>
              </div>
              <button
                type="button"
                onClick={() => void signOut()}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                ออกจากระบบ
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="no-print flex-1 flex flex-col min-w-0">
        {/* 3-Zone Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between gap-8 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="เปิดเมนู"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base font-bold text-slate-900 truncate">
              {view === 'list'
                ? 'คลังใบนำส่งตัวอย่างของฉัน'
                : draft?.formType === 'FM-CM-001'
                  ? 'FM-CM-001 · ห้องปฏิบัติการเคมี'
                  : 'FM-MC-001 · ห้องปฏิบัติการจุลชีววิทยา'}
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setView('list')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'list' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              รายการของฉัน
            </button>
            <button
              type="button"
              onClick={() => handleStartNew('FM-CM-001')}
              className={`hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isChemEditor ? 'text-blue-700 underline underline-offset-4' : ''
              }`}
            >
              ฟอร์มเคมี FM-CM-001
            </button>
            <button
              type="button"
              onClick={() => handleStartNew('FM-MC-001')}
              className={`hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMicroEditor ? 'text-teal-700 underline underline-offset-4' : ''
              }`}
            >
              ฟอร์มจุลชีวฯ FM-MC-001
            </button>
          </nav>

          <div className="shrink-0">
            {view === 'list' ? (
              <button
                type="button"
                onClick={() => handleStartNew('FM-CM-001')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                สร้างใบนำส่งใหม่
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setView('list')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                กลับหน้ารายการ
              </button>
            )}
          </div>
        </header>

        {/* Feedback Banner */}
        {feedback && (
          <div className="px-4 md:px-6 pt-4">
            <div
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg border text-xs font-medium ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="text-current opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Main Viewport */}
        <main className="flex-1 p-4 md:p-6 max-w-6xl w-full mx-auto">
          {view === 'list' ? (
            <div className="space-y-5">
              {/* Quick Create Cards for both Labs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleStartNew('FM-CM-001')}
                  className="text-left bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono-tabular text-blue-700 font-semibold">
                      FM-CM-001 Rev.06/02-01-2569
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      สร้างใบนำส่งตัวอย่าง — ห้องปฏิบัติการเคมี
                    </div>
                    <div className="text-xs text-slate-500">
                      Proximate · Total Acidity · Mineral &amp; Heavy metal
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleStartNew('FM-MC-001')}
                  className="text-left bg-white border border-slate-200 hover:border-teal-400 rounded-xl p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono-tabular text-teal-700 font-semibold">
                      FM-MC-001 Rev.05 / 02-01-2569
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      สร้างใบนำส่งตัวอย่าง — ห้องปฏิบัติการจุลชีววิทยา
                    </div>
                    <div className="text-xs text-slate-500">
                      ตาราง 20 พารามิเตอร์ · Swab / Air / Water · Challenge &amp; MIC
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors shrink-0">
                    <Microscope className="w-5 h-5" />
                  </div>
                </button>
              </div>

              <SubmissionsListView
                submissions={submissions}
                loading={loadingList}
                listError={listError}
                selectedIds={selectedIds}
                onToggleSelect={handleToggleSelect}
                onToggleSelectAll={handleToggleSelectAll}
                onClearSelection={() => setSelectedIds([])}
                onPrintSelected={handlePrintSelected}
                onRetryLoad={() => void loadSubmissions()}
                onCreateNew={handleStartNew}
                onEdit={handleEdit}
                onDuplicate={handleDuplicate}
                onPrint={(record) => setPrintTargets([recordToDraft(record)])}
                onDelete={handleDelete}
              />
            </div>
          ) : (
            draft && (
              <div className="space-y-5">
                {/* Editor Sticky Action Toolbar */}
                <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-3 z-20 shadow-sm">
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">
                      {draft.id ? 'กำลังแก้ไขใบนำส่ง' : 'สร้างใบนำส่งใหม่'}
                    </span>
                    <span className="mx-2">·</span>
                    <span className="font-mono-tabular">{draft.docNumber}</span>
                    <span className="hidden sm:inline text-slate-400 ml-2">
                      (บันทึกข้อมูลก่อน แล้วเลือกรายการพิมพ์จากหน้ารายการ)
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSave(false)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      {saving ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
                    </button>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSave(true)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        draft.formType === 'FM-CM-001'
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-teal-600 hover:bg-teal-700'
                      }`}
                    >
                      <ListChecks className="w-4 h-4" />
                      บันทึกและไปเลือกรายการพิมพ์
                    </button>
                  </div>
                </div>

                {draft.formType === 'FM-CM-001' ? (
                  <ChemistryFormBuilder
                    key={`${draft.formType}-${draft.id ?? draft.docNumber}`}
                    draft={draft}
                    onChange={setDraft}
                  />
                ) : (
                  <MicrobiologyFormBuilder
                    key={`${draft.formType}-${draft.id ?? draft.docNumber}`}
                    draft={draft}
                    onChange={setDraft}
                  />
                )}
              </div>
            )
          )}
        </main>
      </div>

      {/* Print Preview Modal (mounted outside .no-print so @media print prints it cleanly) */}
      {printTargets && printTargets.length > 0 && (
        <PrintPreviewModal items={printTargets} onClose={() => setPrintTargets(null)} />
      )}

      <OfflineIndicator />
    </div>
  );
}
