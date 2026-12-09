import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Copy,
  FilePlus2,
  FlaskConical,
  Microscope,
  Pencil,
  Printer,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { MC_PARAMETER_ROWS } from '../constants/microbiologyOptions';
import type { FormType, SubmissionRecord } from '../types/submission';

interface SubmissionsListViewProps {
  submissions: SubmissionRecord[];
  loading: boolean;
  listError?: string | null;
  selectedIds: string[];
  onToggleSelect: (recordId: string) => void;
  onToggleSelectAll: (visibleIds: string[]) => void;
  onClearSelection: () => void;
  onPrintSelected: () => void;
  onRetryLoad?: () => void;
  onCreateNew: (formType: FormType) => void;
  onEdit: (record: SubmissionRecord) => void;
  onDuplicate: (record: SubmissionRecord) => void;
  onPrint: (record: SubmissionRecord) => void;
  onDelete: (recordId: string) => Promise<void>;
}

function summarizeTests(record: SubmissionRecord): string {
  if (record.formType === 'FM-CM-001' && record.cmData) {
    const all = [
      ...(record.cmData.proximateTests ?? []),
      ...(record.cmData.totalAcidityTests ?? []),
      ...(record.cmData.mineralTests ?? []),
    ];
    if (all.length === 0) return 'ยังไม่ระบุรายการทดสอบ';
    const preview = all.slice(0, 2).join(', ');
    return all.length > 2 ? `${preview} และอีก ${all.length - 2} รายการ` : preview;
  }

  if (record.formType === 'FM-MC-001' && record.mcData) {
    const labels = (record.mcData.selectedParameters ?? []).map((no) => {
      const found = MC_PARAMETER_ROWS.find((r) => r.no === no);
      if (!found) return no;
      if (no === '18') return 'Yeast / Mold';
      if (no === '20') return record.mcData?.otherParameterText || 'อื่นๆ';
      return found.parameterLabel;
    });
    if (record.mcData.challengeTestChecked) labels.push('Challenge test');
    if (record.mcData.agarWellChecked) labels.push('Agar well');
    if (record.mcData.micMbcChecked) labels.push('MIC & MBC');

    if (labels.length === 0) return 'ยังไม่ระบุรายการทดสอบ';
    const preview = labels.slice(0, 2).join(', ');
    return labels.length > 2 ? `${preview} และอีก ${labels.length - 2} รายการ` : preview;
  }

  return '-';
}

function getSearchableBlob(record: SubmissionRecord): string {
  const parts: string[] = [
    record.docNumber,
    record.formType,
    record.sampleName,
    record.senderName,
    record.department,
    record.samplingDate,
    record.sampleCode,
    record.staffData?.sampleCode ?? '',
    record.staffData?.receiverName ?? '',
  ];

  if (record.cmData) {
    parts.push(
      record.cmData.sampleColor ?? '',
      record.cmData.additionalDetails ?? '',
      ...(record.cmData.divisions ?? []),
      record.cmData.divisionOther ?? '',
      ...(record.cmData.sections ?? []),
      record.cmData.sectionOther ?? '',
      ...(record.cmData.sampleTypes ?? []),
      record.cmData.sampleTypeOther ?? '',
      ...(record.cmData.proximateTests ?? []),
      ...(record.cmData.totalAcidityTests ?? []),
      ...(record.cmData.mineralTests ?? []),
    );
  }

  if (record.mcData) {
    parts.push(
      ...(record.mcData.sections ?? []),
      record.mcData.rdDetail ?? '',
      record.mcData.sampleColor ?? '',
      record.mcData.otherParameterText ?? '',
      ...(record.mcData.testOrganisms ?? []),
      record.mcData.testOrganismOther ?? '',
    );
    (record.mcData.selectedParameters ?? []).forEach((no) => {
      const row = MC_PARAMETER_ROWS.find((r) => r.no === no);
      if (row) parts.push(row.parameterLabel);
    });
  }

  return parts.join(' ').toLowerCase();
}

export function SubmissionsListView({
  submissions,
  loading,
  listError,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onClearSelection,
  onPrintSelected,
  onRetryLoad,
  onCreateNew,
  onEdit,
  onDuplicate,
  onPrint,
  onDelete,
}: SubmissionsListViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [formFilter, setFormFilter] = useState<'ALL' | FormType>('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const df = dateFilter.trim().toLowerCase();

    return submissions.filter((item) => {
      if (formFilter !== 'ALL' && item.formType !== formFilter) return false;
      if (df && !item.samplingDate.toLowerCase().includes(df)) return false;
      if (q && !getSearchableBlob(item).includes(q)) return false;
      return true;
    });
  }, [submissions, formFilter, dateFilter, searchQuery]);

  const counts = useMemo(() => {
    let cm = 0;
    let mc = 0;
    submissions.forEach((s) => {
      if (s.formType === 'FM-CM-001') cm += 1;
      else mc += 1;
    });
    return { total: submissions.length, cm, mc };
  }, [submissions]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const visibleIds = useMemo(() => filtered.map((item) => item.id), [filtered]);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedSet.has(id));

  const handleConfirmDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Search & Filter Toolbar */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Segmented Form Type Filter */}
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
            <button
              type="button"
              onClick={() => setFormFilter('ALL')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                formFilter === 'ALL'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ทั้งหมด ({counts.total})
            </button>
            <button
              type="button"
              onClick={() => setFormFilter('FM-CM-001')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                formFilter === 'FM-CM-001'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FM-CM-001 เคมี ({counts.cm})
            </button>
            <button
              type="button"
              onClick={() => setFormFilter('FM-MC-001')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                formFilter === 'FM-MC-001'
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FM-MC-001 จุลชีวฯ ({counts.mc})
            </button>
          </div>

          {/* Keyword & Date Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อตัวอย่าง, เลขที่อ้างอิง, ผู้ส่ง, ส่วนงาน หรือรายการทดสอบ..."
                className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="ล้างคำค้นหา"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <input
              type="text"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              placeholder="กรอง ว/ด/ป เก็บตัวอย่าง"
              className="sm:w-44 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500 font-mono-tabular"
            />
          </div>
        </div>

        {/* Selection Print Bar */}
        {!loading && submissions.length > 0 && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-600 flex items-center gap-2">
              {selectedIds.length > 0 ? (
                <>
                  <span className="font-semibold text-slate-900">
                    เลือกแล้ว {selectedIds.length} รายการ
                  </span>
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="text-slate-500 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                  >
                    ล้างการเลือก
                  </button>
                </>
              ) : (
                <span>เลือกรายการที่บันทึกไว้ด้านล่างเพื่อพิมพ์รายงาน (เลือกได้มากกว่า 1 รายการ)</span>
              )}
            </div>

            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={onPrintSelected}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedIds.length > 0
                  ? 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Printer className="w-4 h-4" />
              {selectedIds.length > 0
                ? `พิมพ์รายการที่เลือก (${selectedIds.length})`
                : 'พิมพ์รายการที่เลือก'}
            </button>
          </div>
        )}
      </section>

      {/* Data Table / States */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="divide-y divide-slate-100">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="px-5 py-4 flex items-center justify-between gap-4 animate-pulse">
                <div className="space-y-2 flex-1">
                  <div className="h-3.5 w-48 bg-slate-200 rounded" />
                  <div className="h-3 w-72 bg-slate-100 rounded" />
                </div>
                <div className="h-8 w-36 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        ) : listError && submissions.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-3">
            <div className="mx-auto w-11 h-11 rounded-lg bg-rose-50 flex items-center justify-center text-rose-600">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-slate-900">
                ไม่สามารถโหลดประวัติใบนำส่งตัวอย่างได้
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto break-words">{listError}</p>
            </div>
            {onRetryLoad && (
              <button
                type="button"
                onClick={onRetryLoad}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                ลองโหลดใหม่อีกครั้ง
              </button>
            )}
          </div>
        ) : submissions.length === 0 ? (
          <div className="px-6 py-14 text-center space-y-4">
            <div className="mx-auto w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
              <FilePlus2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-slate-900">
                ยังไม่มีประวัติการบันทึกใบนำส่งตัวอย่างของคุณ
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                เริ่มต้นสร้างใบนำส่งตัวอย่างสำหรับห้องปฏิบัติการเคมี (FM-CM-001)
                หรือห้องปฏิบัติการจุลชีววิทยา (FM-MC-001) เพื่อบันทึกและพิมพ์รายงาน
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onCreateNew('FM-CM-001')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                สร้างใบนำส่ง FM-CM-001 (เคมี)
              </button>
              <button
                type="button"
                onClick={() => onCreateNew('FM-MC-001')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <Microscope className="w-3.5 h-3.5" />
                สร้างใบนำส่ง FM-MC-001 (จุลชีวฯ)
              </button>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              ไม่พบใบนำส่งตัวอย่างที่ตรงกับเงื่อนไขการค้นหา
            </h3>
            <p className="text-xs text-slate-500">
              ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองประเภทแบบฟอร์มและวันที่
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFormFilter('ALL');
                setDateFilter('');
              }}
              className="mt-2 inline-flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            >
              ล้างตัวกรองทั้งหมด
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 pl-4 pr-2 w-10">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={() => onToggleSelectAll(visibleIds)}
                      aria-label="เลือกรายการทั้งหมดในหน้านี้"
                      className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer align-middle"
                    />
                  </th>
                  <th className="py-3 px-4 whitespace-nowrap">แบบฟอร์ม / เลขที่</th>
                  <th className="py-3 px-4 min-w-[220px]">ชื่อตัวอย่าง &amp; รายการทดสอบ</th>
                  <th className="py-3 px-4 whitespace-nowrap">ผู้ส่ง / ส่วนงาน</th>
                  <th className="py-3 px-4 whitespace-nowrap">ว/ด/ป เก็บตัวอย่าง</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((item) => {
                  const isChem = item.formType === 'FM-CM-001';
                  const isConfirming = confirmDeleteId === item.id;
                  const isSelected = selectedSet.has(item.id);
                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        isSelected ? 'bg-blue-50/40 hover:bg-blue-50/70' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="py-3 pl-4 pr-2 align-top">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelect(item.id)}
                          aria-label={`เลือกรายการ ${item.sampleName}`}
                          className="w-4 h-4 mt-0.5 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
                        />
                      </td>
                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <div className="flex items-center gap-2 font-semibold text-slate-900">
                          {isChem ? (
                            <FlaskConical className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          ) : (
                            <Microscope className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          )}
                          <span>{item.formType}</span>
                        </div>
                        <div className="font-mono-tabular text-slate-500 mt-0.5">
                          {item.docNumber}
                          {item.sampleCode ? ` · ${item.sampleCode}` : ''}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top">
                        <div className="font-semibold text-slate-900 text-sm leading-snug">
                          {item.sampleName}
                        </div>
                        <div className="text-slate-500 mt-0.5 line-clamp-1">
                          {summarizeTests(item)}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <div className="text-slate-800">{item.senderName || '-'}</div>
                        <div className="text-slate-500 mt-0.5">{item.department || '-'}</div>
                      </td>

                      <td className="py-3 px-4 align-top whitespace-nowrap font-mono-tabular text-slate-700">
                        <div>{item.samplingDate || '-'}</div>
                        <div className="text-slate-400 mt-0.5">
                          แก้ไข{' '}
                          {new Date(item.updatedAtMs).toLocaleDateString('th-TH', {
                            day: '2-digit',
                            month: '2-digit',
                            year: '2-digit',
                          })}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top text-right whitespace-nowrap">
                        {isConfirming ? (
                          <div className="inline-flex items-center gap-1.5">
                            <span className="text-rose-700 font-medium mr-1">ยืนยันลบ?</span>
                            <button
                              type="button"
                              disabled={deletingId === item.id}
                              onClick={() => void handleConfirmDelete(item.id)}
                              className="px-2.5 py-1 bg-rose-600 text-white rounded hover:bg-rose-700 font-medium cursor-pointer"
                            >
                              {deletingId === item.id ? 'กำลังลบ...' : 'ลบ'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded hover:bg-slate-200 cursor-pointer"
                            >
                              ยกเลิก
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onPrint(item)}
                              title="ดูตัวอย่าง / พิมพ์"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md font-medium transition-colors cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              พิมพ์
                            </button>
                            <button
                              type="button"
                              onClick={() => onEdit(item)}
                              title="แก้ไขใบนำส่ง"
                              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDuplicate(item)}
                              title="ทำสำเนาเป็นใบใหม่"
                              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              title="ลบรายการ"
                              className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
