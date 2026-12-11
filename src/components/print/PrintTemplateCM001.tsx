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

const ALL_MINERALS = CM_MINERAL_LINES.flat();

function SingleSlipCM001({ draft }: { draft: SubmissionDraft }) {
  const cm = draft.cmData ?? createEmptyChemistryData();
  const staff = draft.staffData;
  const compactProximateRows = [
    ...CM_PROXIMATE_LINES.slice(0, 6),
    [...CM_PROXIMATE_LINES[6], ...CM_PROXIMATE_LINES[7]],
  ];

  return (
    <div
      className="font-print-angsana bg-white text-black select-none box-border"
      style={{
        width: '15.6cm',
        minHeight: '9.9cm',
        fontSize: '13pt',
        lineHeight: 0.94,
        border: '1.5px solid #000',
        padding: '1px',
      }}
    >
      <div
        className="w-full h-full flex flex-col justify-between"
        style={{ border: '1px solid #000', minHeight: 'calc(9.9cm - 5px)' }}
      >
        {/* Header & Sample Name */}
        <div style={{ borderBottom: '1px solid #000', padding: '1.5px 5px 2px' }}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-bold whitespace-nowrap" style={{ fontSize: '13pt' }}>
              แบบฟอร์ม เรื่องใบนำส่งตัวอย่าง
            </span>
            <span className="whitespace-nowrap text-right" style={{ fontSize: '13pt' }}>
              <span className="font-bold">FM-CM-001 Rev.06/02-01-2569</span>{' '}
              <span className="underline font-semibold">สำหรับลูกค้า</span>
            </span>
          </div>

          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="underline font-semibold shrink-0">ชื่อตัวอย่าง:</span>
            <span className="flex-1 border-b border-dotted border-black px-1 font-medium break-words">
              {draft.sampleName || '\u00A0'}
            </span>
          </div>
        </div>

        {/* สีของตัวอย่าง + สภาวะตัวอย่าง */}
        <div
          className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5"
          style={{ borderBottom: '1px solid #000', padding: '1px 5px' }}
        >
          <div className="flex items-baseline gap-1 flex-1 min-w-[5.5cm]">
            <span className="underline font-semibold shrink-0">สีของตัวอย่าง:</span>
            <span className="flex-1 border-b border-dotted border-black px-1 break-words">
              {cm.sampleColor || '\u00A0'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="underline font-semibold">สภาวะตัวอย่าง:</span>
            <span className="inline-flex items-center whitespace-nowrap">
              <PrintCheckbox checked={cm.sampleCondition === 'room'} size={9} />
              อุณหภูมิห้อง
            </span>
            <span className="inline-flex items-center whitespace-nowrap">
              <PrintCheckbox checked={cm.sampleCondition === 'chilled'} size={9} />
              แช่เย็น
            </span>
          </div>
        </div>

        {/* ลักษณะตัวอย่าง */}
        <div style={{ borderBottom: '1px solid #000', padding: '1px 5px' }}>
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="underline font-semibold shrink-0">ลักษณะตัวอย่าง:</span>
            {CM_APPEARANCE_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center whitespace-nowrap">
                <PrintCheckbox checked={cm.appearances.includes(opt)} size={9} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.appearanceOther} minWidth="42px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ประเภทตัวอย่าง */}
        <div style={{ borderBottom: '1px solid #000', padding: '1px 5px' }}>
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
            <span className="underline font-semibold shrink-0">ประเภทตัวอย่าง:</span>
            {CM_SAMPLE_TYPE_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center whitespace-nowrap">
                <PrintCheckbox checked={cm.sampleTypes.includes(opt)} size={9} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.sampleTypeOther} minWidth="48px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ฝ่าย + ส่วนงาน */}
        <div
          className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0"
          style={{ borderBottom: '1px solid #000', padding: '1px 5px' }}
        >
          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="underline font-semibold shrink-0">ฝ่าย:</span>
            {CM_DIVISION_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center whitespace-nowrap">
                <PrintCheckbox checked={cm.divisions.includes(opt)} size={9} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.divisionOther} minWidth="40px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="underline font-semibold shrink-0">ส่วนงาน:</span>
            {CM_SECTION_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center whitespace-nowrap">
                <PrintCheckbox checked={cm.sections.includes(opt)} size={9} />
                {opt}
                {opt === 'อื่นๆ' && (
                  <DottedValue value={cm.sectionOther} minWidth="40px" className="ml-0.5" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* รายการทดสอบ Proximate */}
        <div style={{ borderBottom: '1px solid #000', padding: '1.5px 5px' }}>
          {compactProximateRows.map((line, lineIdx) => (
            <div key={lineIdx} className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
              {lineIdx === 0 && (
                <span className="underline font-bold shrink-0">รายการทดสอบ Proximate:</span>
              )}
              {line.map((item) => (
                <span key={item} className="inline-flex items-center whitespace-nowrap">
                  <PrintCheckbox checked={cm.proximateTests.includes(item)} size={9} />
                  <span>{item}</span>
                  {item === 'Viscosity' && (
                    <DottedValue value={cm.viscosityDetail} minWidth="48px" className="ml-0.5" />
                  )}
                </span>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
            <span className="underline font-semibold shrink-0">Total acidity as:</span>
            {CM_TOTAL_ACIDITY_OPTIONS.map((opt) => (
              <span key={opt} className="inline-flex items-center whitespace-nowrap">
                <PrintCheckbox checked={cm.totalAcidityTests.includes(opt)} size={9} />
                <span>{opt}</span>
              </span>
            ))}
          </div>
        </div>

        {/* รายการทดสอบ Mineral & Heavy metal */}
        <div style={{ borderBottom: '1px solid #000', padding: '1.5px 5px' }}>
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
            <span className="underline font-bold shrink-0">
              รายการทดสอบ Mineral &amp; Heavy metal:
            </span>
            {ALL_MINERALS.map((el) => (
              <span key={el} className="inline-flex items-center whitespace-nowrap">
                <PrintCheckbox checked={cm.mineralTests.includes(el)} size={9} />
                <span>{el}</span>
              </span>
            ))}
          </div>
        </div>

        {/* รายละเอียดเพิ่มเติม */}
        <div style={{ borderBottom: '1px solid #000', padding: '1px 5px' }}>
          <div className="flex items-baseline gap-1">
            <span className="underline font-semibold shrink-0">รายละเอียดเพิ่มเติม:</span>
            <span className="flex-1 border-b border-dotted border-black px-1 break-words">
              {cm.additionalDetails || '\u00A0'}
            </span>
          </div>
        </div>

        {/* คำรับรอง + ชื่อผู้ส่งตัวอย่าง */}
        <div style={{ borderBottom: '1px solid #000', padding: '1.5px 5px' }}>
          <p className="text-justify" style={{ lineHeight: 0.92 }}>
            ลูกค้า และหรือผู้ติดต่อยอมรับว่าข้อมูลใดๆ ที่ระบุไว้ในใบนำส่งตัวอย่างฉบับนี้ เป็นข้อมูลที่แท้จริง
            หากปรากฏว่าข้อมูลดังกล่าวมีความไม่ถูกต้อง ลูกค้า และหรือผู้ติดต่อที่เป็นผู้ให้ข้อมูลในใบนำส่งตัวอย่างฉบับนี้
            ยอมรับผิดในความเสียหายที่เกิดขึ้นกับห้องปฏิบัติการ (หากตรวจสอบและยืนยันรบกวนลงนามผู้ส่งตัวอย่าง)
          </p>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="shrink-0">ชื่อผู้ส่งตัวอย่าง</span>
            <span className="flex-1 border-b border-dotted border-black px-1 text-center break-words">
              {draft.senderName || '\u00A0'}
            </span>
            <span className="shrink-0">ฝ่าย</span>
            <span className="w-16 border-b border-dotted border-black px-1 text-center">
              {cm.senderDivision || '\u00A0'}
            </span>
            <span className="shrink-0">ว/ด/ป ที่เก็บตัวอย่าง</span>
            <span className="w-20 border-b border-dotted border-black px-1 text-center">
              {draft.samplingDate || '\u00A0'}
            </span>
          </div>
        </div>

        {/* แถบหัวข้อสำหรับเจ้าหน้าที่ + ข้อมูลการรับตัวอย่าง */}
        <div style={{ padding: '1px 5px 2px' }}>
          <div className="flex items-baseline justify-between font-semibold">
            <span className="underline">ข้อมูลการรับตัวอย่าง</span>
            <span className="underline">สำหรับเจ้าหน้าที่</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
            <span className="shrink-0">สภาพตัวอย่าง:</span>
            <span className="inline-flex items-center shrink-0 whitespace-nowrap">
              <PrintCheckbox checked={staff.conditionStatus === 'normal'} size={9} /> ปกติ
            </span>
            <span className="inline-flex items-center shrink-0 whitespace-nowrap">
              <PrintCheckbox checked={staff.conditionStatus === 'abnormal'} size={9} /> ไม่ปกติ
            </span>
            <span className="flex-1 min-w-[2.5cm] border-b border-dotted border-black px-1 break-words">
              {staff.conditionNote || '\u00A0'}
            </span>
            <span className="shrink-0">ว/ด/ป ที่รับ</span>
            <span className="w-16 border-b border-dotted border-black px-1 text-center">
              {staff.receivedDate || '\u00A0'}
            </span>
            <span className="shrink-0">เวลา (น.)</span>
            <span className="w-12 border-b border-dotted border-black px-1 text-center">
              {staff.receivedTime || '\u00A0'}
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0 mt-0.5">
            <span className="shrink-0">ผู้รับตัวอย่าง</span>
            <span className="w-28 border-b border-dotted border-black px-1 break-words">
              {staff.receiverName || '\u00A0'}
            </span>
            <span className="shrink-0">รหัสตัวอย่าง</span>
            <span className="w-24 border-b border-dotted border-black px-1 break-words">
              {staff.sampleCode || '\u00A0'}
            </span>
            <span className="shrink-0">บันทึกข้อมูลเพิ่มเติม:</span>
            <span className="flex-1 min-w-[3cm] border-b border-dotted border-black px-1 break-words">
              {staff.extraNotes || '\u00A0'}
            </span>
          </div>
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
        style={{ width: 'fit-content', padding: '2mm' }}
      >
        <SingleSlipCM001 draft={draft} />
      </div>
    );
  }

  const secondSlipDraft = secondDraft === undefined ? draft : secondDraft;

  return (
    <div
      className="print-sheet-wrapper bg-white mx-auto flex flex-col items-center"
      style={{ width: 'fit-content', gap: '4mm', padding: '2mm' }}
    >
      <SingleSlipCM001 draft={draft} />
      {secondSlipDraft && <SingleSlipCM001 draft={secondSlipDraft} />}
    </div>
  );
}
