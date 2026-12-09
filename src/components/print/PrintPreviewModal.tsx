import { useEffect, useState } from 'react';
import { Columns2, FileText, Printer, X } from 'lucide-react';
import type { PrintLayoutMode, SubmissionDraft } from '../../types/submission';
import { PrintTemplateCM001 } from './PrintTemplateCM001';
import { PrintTemplateMC001 } from './PrintTemplateMC001';

interface PrintPreviewModalProps {
  draft: SubmissionDraft;
  onClose: () => void;
}

export function PrintPreviewModal({ draft, onClose }: PrintPreviewModalProps) {
  const [layoutMode, setLayoutMode] = useState<PrintLayoutMode>('2-up');

  const isLandscapePage = draft.formType === 'FM-CM-001' && layoutMode === '2-up';

  useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.setAttribute('data-print-page-rule', 'true');
    styleEl.textContent = `
      @page {
        size: ${isLandscapePage ? 'A4 landscape' : 'A4 portrait'};
        margin: 4mm;
      }
    `;
    document.head.appendChild(styleEl);
    return () => {
      styleEl.remove();
    };
  }, [isLandscapePage]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 flex flex-col print-only-root">
      {/* Toolbar (hidden when printing) */}
      <div className="no-print bg-white border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 truncate">
              ตัวอย่างก่อนพิมพ์ — {draft.formType}
            </h2>
            <p className="text-xs text-slate-500">
              {draft.sampleName || 'ยังไม่ได้ระบุชื่อตัวอย่าง'} · รูปแบบกระดาษ:{' '}
              {isLandscapePage ? 'A4 แนวนอน' : 'A4 แนวตั้ง'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setLayoutMode('2-up')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === '2-up'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              2 ชุดคู่กัน (ตรงตามต้นฉบับ)
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('1-up')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === '1-up'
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
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            พิมพ์ / บันทึกเป็น PDF
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดตัวอย่างก่อนพิมพ์"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Sheet Stage */}
      <div className="flex-1 overflow-auto p-6 flex justify-center items-start print-only-root">
        <div className="bg-white shadow-xl border border-slate-300 print-sheet-wrapper">
          {draft.formType === 'FM-CM-001' ? (
            <PrintTemplateCM001 draft={draft} layoutMode={layoutMode} />
          ) : (
            <PrintTemplateMC001 draft={draft} layoutMode={layoutMode} />
          )}
        </div>
      </div>
    </div>
  );
}
