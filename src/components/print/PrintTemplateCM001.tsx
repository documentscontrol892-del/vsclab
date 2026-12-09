import {
  CM_APPEARANCE_OPTIONS,
  CM_DIVISION_OPTIONS,
  CM_MINERAL_LINES,
  CM_PROXIMATE_LINES,
  CM_SAMPLE_TYPE_OPTIONS,
  CM_SECTION_OPTIONS,
  CM_TOTAL_ACIDITY_OPTIONS,
} from '../../constants/chemistryOptions';
import { createEmptyChemistryData } from '../../constants/defaults';
import type { PrintLayoutMode, SubmissionDraft } from '../../types/submission';
import { DottedValue, PrintCheckbox } from './PrintCheckbox';

interface PrintTemplateCM001Props {
  draft: SubmissionDraft;
  secondDraft?: SubmissionDraft | null;
  layoutMode: PrintLayoutMode;
}

function SingleSlipCM001({ draft }: { draft: SubmissionDraft }) {
  const cm = draft.cmData ?? createEmptyChemistryData();
  const staff = draft.staffData;

  return (
    <div
      className="font-print-form bg-white text-black select-none box-border"
      style={{
        width: '100%',
        fontSize: '7.6pt',
        lineHeight: 1.24,
        border: '2px solid #000',
        padding: '1.5px',
      }}
    >
      <div style={{ border: '1px solid #000' }}>
        {/* Header & Sample Name */}
        <div className="px-2 pt-1 pb-1.5" style={{ borderBottom: '2px solid #000' }}>
          <div className="relative flex items-start justify-between">
            <div className="w-24" />
            <div className="text-center font-bold flex-1" style={{ fontSize: '10.5pt' }}>
              แบบฟอร์ม เรื่องใบนำส่งตัวอย่าง
            </div>
            <div className="text-right leading-tight shrink-0" style={{ fontSize: '7pt' }}>
              <div className="font-bold">FM-CM-001 Rev.06/02-01-2569</div>
              <div className="underline font-semibold">สำหรับลูกค้า</div>
            </div>
          </div>

          <div className="mt-1 flex items-baseline gap-1">
            <span className="underline font-semibold shrink-0">ชื่อตัวอย่าง:</span>
            <span className="flex-1 border-b border-dotted border-black px-1 font-medium">
              {draft.sampleName || '\u00A0'}
            </span>
          </div>
          <div className="mt-1.5 border-b border-dotted border-black w-full leading-none">
            {'\u00A0'}
          </div>
        </div>

        {/* สีของตัวอย่าง + สภาวะตัวอย่าง */}
        <div
          className="px-2 py-0.5 flex items-center justify-between gap-2"
          style={{ borderBottom: '2px solid #000' }}
        >
          <div className="flex items-baseline gap-1 flex-1 min-w-0">
            <span className="underline font-semibold shrink-0">สีของตัวอย่าง:</span>
            <span className="flex-1 border-b border-dotted border-black px-1 truncate">
              {cm.sampleColor || '\u00A0'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="underline font-semibold">สภาวะตัวอย่าง:</span>
            <span className="inline-flex items-center">
              <PrintCheckbox checked={cm.sampleCondition === 'room'} />
              อุณหภูมิห้อง
            </span>
            <span className="inline-flex items-center">
              <PrintCheckbox checked={cm.sampleCondition === 'chilled'} />
              แช่เย็น
            </span>
          </div>
        </div>

        {/* ลักษณะตัวอย่าง */}
        <div className="px-2 py-0.5" style={{ borderBottom: '2px solid #000' }}>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="underline font-semibold">ลักษณะตัวอย่าง:</span>
            {CM_APPEARANCE_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center">
                <PrintCheckbox checked={cm.appearances.includes(opt)} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.appearanceOther} minWidth="58px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ประเภทตัวอย่าง */}
        <div className="px-2 py-0.5 space-y-0.5" style={{ borderBottom: '2px solid #000' }}>
          <div className="flex flex-wrap items-center gap-x-2">
            <span className="underline font-semibold">ประเภทตัวอย่าง:</span>
            {CM_SAMPLE_TYPE_OPTIONS.slice(0, 5).map((opt) => (
              <span key={opt} className="inline-flex items-center">
                <PrintCheckbox checked={cm.sampleTypes.includes(opt)} />
                {opt}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-2">
            {CM_SAMPLE_TYPE_OPTIONS.slice(5).map((opt) => (
              <span key={opt} className="inline-flex items-center">
                <PrintCheckbox checked={cm.sampleTypes.includes(opt)} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.sampleTypeOther} minWidth="68px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ฝ่าย */}
        <div className="px-2 py-0.5" style={{ borderBottom: '2px solid #000' }}>
          <div className="flex flex-wrap items-center gap-x-3">
            <span className="underline font-semibold">ฝ่าย:</span>
            {CM_DIVISION_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center">
                <PrintCheckbox checked={cm.divisions.includes(opt)} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.divisionOther} minWidth="110px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ส่วนงาน */}
        <div className="px-2 py-0.5" style={{ borderBottom: '2px solid #000' }}>
          <div className="flex flex-wrap items-center gap-x-2.5">
            <span className="underline font-semibold">ส่วนงาน:</span>
            {CM_SECTION_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center">
                <PrintCheckbox checked={cm.sections.includes(opt)} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.sectionOther} minWidth="90px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* รายการทดสอบ Proximate */}
        <div className="px-2 py-1 space-y-0.5" style={{ borderBottom: '2px solid #000', fontSize: '6.85pt' }}>
          {CM_PROXIMATE_LINES.map((line, lineIdx) => (
            <div key={lineIdx} className="flex flex-wrap items-center gap-x-2">
              {lineIdx === 0 && (
                <span className="underline font-bold mr-0.5" style={{ fontSize: '7.2pt' }}>
                  รายการทดสอบ Proximate:
                </span>
              )}
              {line.map((item) => (
                <span key={item} className="inline-flex items-center">
                  <PrintCheckbox checked={cm.proximateTests.includes(item)} size={7.5} />
                  <span>{item}</span>
                  {item === 'Viscosity' && (
                    <DottedValue value={cm.viscosityDetail} minWidth="95px" className="ml-1" />
                  )}
                </span>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-x-1.5">
            <span className="underline font-semibold">Total acidity as:</span>
            {CM_TOTAL_ACIDITY_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center">
                <PrintCheckbox checked={cm.totalAcidityTests.includes(opt)} size={7.5} />
                <span>{opt}</span>
              </span>
            ))}
          </div>
        </div>

        {/* รายการทดสอบ Mineral & Heavy metal */}
        <div className="px-2 py-1 space-y-0.5" style={{ borderBottom: '2px solid #000', fontSize: '7.1pt' }}>
          {CM_MINERAL_LINES.map((line, lineIdx) => (
            <div key={lineIdx} className="flex flex-wrap items-center gap-x-2.5">
              {lineIdx === 0 && (
                <span className="underline font-bold mr-0.5">
                  รายการทดสอบ Mineral &amp; Heavy metal:
                </span>
              )}
              {line.map((el) => (
                <span key={el} className="inline-flex items-center">
                  <PrintCheckbox checked={cm.mineralTests.includes(el)} size={7.5} />
                  <span>{el}</span>
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* รายละเอียดเพิ่มเติม */}
        <div className="px-2 py-1" style={{ borderBottom: '2px solid #000' }}>
          <div className="flex items-baseline gap-1">
            <span className="underline font-semibold shrink-0">รายละเอียดเพิ่มเติม:</span>
            <span className="flex-1 border-b border-dotted border-black px-1">
              {cm.additionalDetails || '\u00A0'}
            </span>
          </div>
          <div className="mt-1.5 border-b border-dotted border-black w-full leading-none">
            {'\u00A0'}
          </div>
        </div>

        {/* คำรับรอง + ชื่อผู้ส่งตัวอย่าง */}
        <div className="px-2 py-1" style={{ borderBottom: '2px solid #000' }}>
          <p className="text-justify" style={{ fontSize: '6.35pt', lineHeight: 1.28 }}>
            ลูกค้า และหรือผู้ติดต่อยอมรับว่าข้อมูลใดๆ ที่ระบุไว้ในใบนำส่งตัวอย่างฉบับนี้ เป็นข้อมูลที่แท้จริง
            หากปรากฏว่าข้อมูลดังกล่าวมีความไม่ถูกต้อง ลูกค้า และหรือผู้ติดต่อที่เป็นผู้ให้ข้อมูลในใบนำส่งตัวอย่างฉบับนี้
            ยอมรับผิดในความเสียหายที่เกิดขึ้นกับห้องปฏิบัติการ (หากตรวจสอบและยืนยันรบกวนลงนามผู้ส่งตัวอย่าง)
          </p>
          <div className="mt-1.5 flex items-baseline gap-1" style={{ fontSize: '7.2pt' }}>
            <span className="shrink-0">ชื่อผู้ส่งตัวอย่าง</span>
            <span className="flex-1 border-b border-dotted border-black px-1 text-center">
              {draft.senderName || '\u00A0'}
            </span>
            <span className="shrink-0">ฝ่าย</span>
            <span className="w-20 border-b border-dotted border-black px-1 text-center">
              {cm.senderDivision || '\u00A0'}
            </span>
            <span className="shrink-0">ว/ด/ป ที่เก็บตัวอย่าง</span>
            <span className="w-20 border-b border-dotted border-black px-1 text-center">
              {draft.samplingDate || '\u00A0'}
            </span>
          </div>
        </div>

        {/* แถบหัวข้อสำหรับเจ้าหน้าที่ */}
        <div
          className="px-2 py-0.5 flex items-center justify-between font-semibold"
          style={{ borderBottom: '2px solid #000', fontSize: '7.3pt' }}
        >
          <span className="underline">ข้อมูลการรับตัวอย่าง</span>
          <span className="underline">สำหรับเจ้าหน้าที่</span>
        </div>

        {/* ข้อมูลการรับตัวอย่าง */}
        <div className="px-2 py-1 space-y-1.5" style={{ borderBottom: '2px solid #000', fontSize: '7.2pt' }}>
          <div className="flex items-baseline gap-1.5">
            <span className="shrink-0">สภาพตัวอย่าง:</span>
            <span className="inline-flex items-center shrink-0">
              <PrintCheckbox checked={staff.conditionStatus === 'normal'} size={7.5} /> ปกติ
            </span>
            <span className="inline-flex items-center shrink-0">
              <PrintCheckbox checked={staff.conditionStatus === 'abnormal'} size={7.5} /> ไม่ปกติ
            </span>
            <span className="flex-1 border-b border-dotted border-black px-1">
              {staff.conditionNote || '\u00A0'}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="shrink-0">ว/ด/ป ที่รับตัวอย่าง</span>
            <span className="w-24 border-b border-dotted border-black px-1 text-center">
              {staff.receivedDate || '\u00A0'}
            </span>
            <span className="shrink-0">เวลา (น.)</span>
            <span className="w-16 border-b border-dotted border-black px-1 text-center">
              {staff.receivedTime || '\u00A0'}
            </span>
            <span className="shrink-0">ผู้รับตัวอย่าง</span>
            <span className="flex-1 border-b border-dotted border-black px-1">
              {staff.receiverName || '\u00A0'}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="shrink-0">รหัสตัวอย่าง</span>
            <span className="flex-1 border-b border-dotted border-black px-1">
              {staff.sampleCode || '\u00A0'}
            </span>
          </div>
        </div>

        {/* บันทึกข้อมูลเพิ่มเติม */}
        <div className="px-2 py-1 space-y-1.5" style={{ fontSize: '7.2pt' }}>
          <div className="flex items-baseline gap-1">
            <span className="shrink-0">บันทึกข้อมูลเพิ่มเติม:</span>
            <span className="flex-1 border-b border-dotted border-black px-1">
              {staff.extraNotes || '\u00A0'}
            </span>
          </div>
          <div className="border-b border-dotted border-black w-full leading-none">{'\u00A0'}</div>
          <div className="border-b border-dotted border-black w-full leading-none">{'\u00A0'}</div>
        </div>
      </div>
    </div>
  );
}

export function PrintTemplateCM001({
  draft,
  secondDraft,
  layoutMode,
}: PrintTemplateCM001Props) {
  if (layoutMode === '1-up') {
    return (
      <div
        className="print-sheet-wrapper bg-white mx-auto"
        style={{ width: '146mm', padding: '4mm' }}
      >
        <SingleSlipCM001 draft={draft} />
      </div>
    );
  }

  const rightSlipDraft = secondDraft === undefined ? draft : secondDraft;

  return (
    <div
      className="print-sheet-wrapper bg-white mx-auto grid grid-cols-2"
      style={{ width: '287mm', gap: '5mm', padding: '2mm' }}
    >
      <SingleSlipCM001 draft={draft} />
      {rightSlipDraft ? <SingleSlipCM001 draft={rightSlipDraft} /> : <div />}
    </div>
  );
}
