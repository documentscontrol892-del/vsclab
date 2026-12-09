import { useEffect, useMemo, useState } from 'react';
import { Columns2, FileText, Layers, Printer, X } from 'lucide-react';
import type { FormType, PrintLayoutMode, SubmissionDraft } from '../../types/submission';
import { PrintTemplateCM001 } from './PrintTemplateCM001';
import { PrintTemplateMC001 } from './PrintTemplateMC001';

type PrintArrangementMode = '2-up-copy' | '2-up-pair' | '1-up';

interface PrintSheet {
  key: string;
  formType: FormType;
  primary: SubmissionDraft;
  secondary?: SubmissionDraft | null;
  layoutMode: PrintLayoutMode;
  label: string;
}

interface PrintPreviewModalProps {
  items: SubmissionDraft[];
  onClose: () => void;
}

export function PrintPreviewModal({ items, onClose }: PrintPreviewModalProps) {
  const [arrangement, setArrangement] = useState<PrintArrangementMode>('2-up-copy');

  useEffect(() => {
    if (items.length <= 1 && arrangement === '2-up-pair') {
      setArrangement('2-up-copy');
    }
  }, [items.length, arrangement]);

  const sheets = useMemo<PrintSheet[]>(() => {
    if (arrangement === '1-up') {
      return items.map((item, idx) => ({
        key: `${item.id ?? item.docNumber}-1up-${idx}`,
        formType: item.formType,
        primary: item,
        layoutMode: '1-up',
        label: `${item.formType} · ${item.sampleName}`,
      }));
    }

    if (arrangement === '2-up-pair') {
      const grouped: PrintSheet[] = [];
      const cmItems = items.filter((item) => item.formType === 'FM-CM-001');
      const mcItems = items.filter((item) => item.formType === 'FM-MC-001');

      for (let i = 0; i < cmItems.length; i += 2) {
        const first = cmItems[i];
        const second = cmItems[i + 1] ?? null;
        grouped.push({
          key: `cm-pair-${first.id ?? first.docNumber}-${i}`,
          formType: 'FM-CM-001',
          primary: first,
          secondary: second,
          layoutMode: '2-up',
          label: second
            ? `FM-CM-001 · ${first.sampleName} + ${second.sampleName}`
            : `FM-CM-001 · ${first.sampleName}`,
        });
      }

      for (let i = 0; i < mcItems.length; i += 2) {
        const first = mcItems[i];
        const second = mcItems[i + 1] ?? null;
        grouped.push({
          key: `mc-pair-${first.id ?? first.docNumber}-${i}`,
          formType: 'FM-MC-001',
          primary: first,
          secondary: second,
          layoutMode: '2-up',
          label: second
            ? `FM-MC-001 · ${first.sampleName} + ${second.sampleName}`
            : `FM-MC-001 · ${first.sampleName}`,
        });
      }

      return grouped;
    }

    return items.map((item, idx) => ({
      key: `${item.id ?? item.docNumber}-2up-${idx}`,
      formType: item.formType,
      primary: item,
      layoutMode: '2-up',
      label: `${item.formType} · ${item.sampleName}`,
    }));
  }, [items, arrangement]);

  const hasLandscapeSheet = sheets.some(
    (s) => s.formType === 'FM-CM-001' && s.layoutMode === '2-up',
  );
  const hasPortraitSheet = sheets.some(
    (s) => !(s.formType === 'FM-CM-001' && s.layoutMode === '2-up'),
  );
  const isMixedOrientation = hasLandscapeSheet && hasPortraitSheet;

  useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.setAttribute('data-print-page-rule', 'true');
    if (isMixedOrientation) {
      styleEl.textContent = `
        @page cmLandscape {
          size: A4 landscape;
          margin: 4mm;
        }
        @page a4Portrait {
          size: A4 portrait;
          margin: 4mm;
        }
        .print-page-landscape {
          page: cmLandscape;
        }
        .print-page-portrait {
          page: a4Portrait;
        }
      `;
    } else {
      styleEl.textContent = `
        @page {
          size: ${hasLandscapeSheet ? 'A4 landscape' : 'A4 portrait'};
          margin: 4mm;
        }
      `;
    }
    document.head.appendChild(styleEl);
    return () => {
      styleEl.remove();
    };
  }, [hasLandscapeSheet, isMixedOrientation]);

  const handlePrint = () => {
    window.print();
  };

  const paperSummary = isMixedOrientation
    ? 'คละแนวกระดาษ (เคมี A4 แนวนอน · จุลชีวฯ A4 แนวตั้ง)'
    : hasLandscapeSheet
      ? 'A4 แนวนอน'
      : 'A4 แนวตั้ง';

  const headerSubtitle =
    items.length === 1
      ? `${items[0].formType} · ${items[0].sampleName || 'ยังไม่ได้ระบุชื่อตัวอย่าง'}`
      : `เลือกพิมพ์ ${items.length} รายการ (รวม ${sheets.length} แผ่น)`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 flex flex-col print-only-root">
      {/* Toolbar (hidden when printing) */}
      <div className="no-print bg-white border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 truncate">
              ตัวอย่างก่อนพิมพ์ใบนำส่งตัวอย่าง
            </h2>
            <p className="text-xs text-slate-500">
              {headerSubtitle} · รูปแบบกระดาษ: {paperSummary}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setArrangement('2-up-copy')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                arrangement === '2-up-copy'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              2 ชุดคู่กัน (ตรงตามต้นฉบับ)
            </button>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => setArrangement('2-up-pair')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  arrangement === '2-up-pair'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                2 รายการ/แผ่น
              </button>
            )}

            <button
              type="button"
              onClick={() => setArrangement('1-up')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                arrangement === '1-up'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              1 ชุดเดี่ยว
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            พิมพ์ / บันทึกเป็น PDF ({sheets.length} แผ่น)
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดตัวอย่างก่อนพิมพ์"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Sheet Stage */}
      <div className="flex-1 overflow-auto p-6 flex flex-col items-center gap-6 print:p-0 print:gap-0 print-only-root">
        {sheets.map((sheet, index) => {
          const isLast = index === sheets.length - 1;
          const isLandscape = sheet.formType === 'FM-CM-001' && sheet.layoutMode === '2-up';
          const pageOrientationClass = isMixedOrientation
            ? isLandscape
              ? 'print-page-landscape'
              : 'print-page-portrait'
            : '';

          return (
            <div
              key={sheet.key}
              className={`space-y-1.5 print:space-y-0 ${pageOrientationClass} ${
                isLast ? '' : 'print-page-break'
              }`}
            >
              {sheets.length > 1 && (
                <div className="no-print text-xs font-medium text-slate-200 px-1 flex items-center justify-between">
                  <span>
                    แผ่นที่ {index + 1} / {sheets.length} — {sheet.label}
                  </span>
                  <span className="text-slate-400">
                    {isLandscape ? 'A4 แนวนอน' : 'A4 แนวตั้ง'}
                  </span>
                </div>
              )}

              <div className="bg-white shadow-xl border border-slate-300 print-sheet-wrapper">
                {sheet.formType === 'FM-CM-001' ? (
                  <PrintTemplateCM001
                    draft={sheet.primary}
                    secondDraft={sheet.secondary}
                    layoutMode={sheet.layoutMode}
                  />
                ) : (
                  <PrintTemplateMC001
                    draft={sheet.primary}
                    secondDraft={sheet.secondary}
                    layoutMode={sheet.layoutMode}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
