import { createEmptyMicrobiologyData } from '../../constants/defaults';
import {
  MC_APPEARANCE_OPTIONS,
  MC_CATEGORY_OPTIONS,
  MC_ORGANISMS,
  MC_PARAMETER_ROWS,
  MC_SECTION_ROW1,
  MC_SECTION_ROW2,
} from '../../constants/microbiologyOptions';
import type { PrintLayoutMode, SubmissionDraft } from '../../types/submission';
import { DottedValue, PrintCheckbox } from './PrintCheckbox';

interface PrintTemplateMC001Props {
  draft: SubmissionDraft;
  secondDraft?: SubmissionDraft | null;
  layoutMode: PrintLayoutMode;
}

function SingleSlipMC001({ draft, compact }: { draft: SubmissionDraft; compact: boolean }) {
  const mc = draft.mcData ?? createEmptyMicrobiologyData();
  const staff = draft.staffData;
  const baseFont = compact ? '5.45pt' : '7.4pt';
  const cbSize = compact ? 6.2 : 8;

  return (
    <div
      className="font-print-form bg-white text-black select-none box-border"
      style={{
        width: '100%',
        fontSize: baseFont,
        lineHeight: compact ? 1.15 : 1.25,
      }}
    >
      {/* Top Right Form Code */}
      <div className="text-right font-bold leading-tight" style={{ fontSize: compact ? '5.6pt' : '7.4pt' }}>
        <div>FM-MC-001 Rev.05 / 02-01-2569</div>
        <div className="underline">สำหรับลูกค้า</div>
      </div>

      {/* Main Title */}
      <div
        className="text-center font-bold -mt-1"
        style={{ fontSize: compact ? '7.6pt' : '10.2pt' }}
      >
        แบบฟอร์ม เรื่อง ใบนำส่งตัวอย่าง
      </div>

      {/* ชื่อตัวอย่าง */}
      <div className="mt-0.5">
        <div className="flex items-baseline gap-1">
          <span className="font-bold shrink-0">ชื่อตัวอย่าง</span>
          <span className="flex-1 border-b border-dotted border-black px-1 font-medium">
            {draft.sampleName || '\u00A0'}
          </span>
        </div>
        <div className="text-right leading-none mt-0.5" style={{ fontSize: compact ? '5pt' : '6.8pt' }}>
          (ตัวบรรจง)
        </div>
      </div>

      {/* ส่วนงาน */}
      <div className="mt-0.5 space-y-0.5">
        <div className="flex flex-wrap items-center gap-x-1.5">
          <span className="underline font-semibold mr-0.5">ส่วนงาน:</span>
          {MC_SECTION_ROW1.map((sec) => (
            <span key={sec} className="inline-flex items-center">
              <PrintCheckbox checked={mc.sections.includes(sec)} size={cbSize} />
              {sec}
              {sec === 'R&D' && <DottedValue value={mc.rdDetail} minWidth={compact ? '38px' : '60px'} />}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-2" style={{ paddingLeft: compact ? '28px' : '42px' }}>
          {MC_SECTION_ROW2.map((sec) => (
            <span key={sec} className="inline-flex items-center">
              <PrintCheckbox checked={mc.sections.includes(sec)} size={cbSize} />
              {sec}
            </span>
          ))}
        </div>
      </div>

      {/* ประเภทงาน */}
      <div className="mt-0.5 space-y-0.5">
        <div className="flex items-center gap-x-3">
          <span className="underline font-semibold">ประเภทงาน:</span>
          <span className="inline-flex items-center">
            <PrintCheckbox checked={mc.jobSchedule === 'planned'} size={cbSize} />
            งานตามแผน
          </span>
          <span className="inline-flex items-center">
            <PrintCheckbox checked={mc.jobSchedule === 'daily'} size={cbSize} />
            งานประจำวัน
          </span>
        </div>

        <div className="space-y-0.5" style={{ paddingLeft: compact ? '28px' : '42px' }}>
          {/* น้ำ */}
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center" style={{ minWidth: compact ? '98px' : '142px' }}>
              <PrintCheckbox checked={mc.jobWaterChecked} size={cbSize} />
              น้ำ:
            </span>
            <span className="inline-flex items-center gap-1">
              {['2', '3', '6'].map((p) => (
                <span key={p} className="inline-flex items-center">
                  <PrintCheckbox checked={mc.jobWaterParams.includes(p)} size={cbSize} />
                  {p}{p !== '6' ? ',' : ''}
                </span>
              ))}
              <span className="ml-0.5">parameter</span>
            </span>
            <span className="inline-flex items-baseline gap-0.5 shrink-0">
              จำนวน
              <DottedValue value={mc.jobWaterCount} minWidth={compact ? '18px' : '26px'} className="text-center" />
              ตัวอย่าง
            </span>
          </div>

          {/* Swab test เครื่องจักร */}
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center" style={{ minWidth: compact ? '98px' : '142px' }}>
              <PrintCheckbox checked={mc.jobSwabMachineChecked} size={cbSize} />
              Swab test: เครื่องจักรและอุปกรณ์
            </span>
            <span className="inline-flex items-center gap-1">
              {['2', '3', '5'].map((p) => (
                <span key={p} className="inline-flex items-center">
                  <PrintCheckbox checked={mc.jobSwabMachineParams.includes(p)} size={cbSize} />
                  {p}{p !== '5' ? ',' : ''}
                </span>
              ))}
              <span className="ml-0.5">parameter</span>
            </span>
            <span className="inline-flex items-baseline gap-0.5 shrink-0">
              จำนวน
              <DottedValue value={mc.jobSwabMachineCount} minWidth={compact ? '18px' : '26px'} className="text-center" />
              จุด
            </span>
          </div>

          {/* Swab test มือ/ถุงมือ */}
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center" style={{ minWidth: compact ? '98px' : '142px' }}>
              <PrintCheckbox checked={mc.jobSwabHandChecked} size={cbSize} />
              Swab test: มือ/ถุงมือ
            </span>
            <span className="inline-flex items-center gap-1">
              {['2', '4'].map((p) => (
                <span key={p} className="inline-flex items-center">
                  <PrintCheckbox checked={mc.jobSwabHandParams.includes(p)} size={cbSize} />
                  {p}{p !== '4' ? ',' : ''}
                </span>
              ))}
              <span className="ml-0.5">parameter</span>
            </span>
            <span className="inline-flex items-baseline gap-0.5 shrink-0">
              จำนวน
              <DottedValue value={mc.jobSwabHandCount} minWidth={compact ? '18px' : '26px'} className="text-center" />
              คน
            </span>
          </div>

          {/* Air test */}
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center" style={{ minWidth: compact ? '98px' : '142px' }}>
              <PrintCheckbox checked={mc.jobAirChecked} size={cbSize} />
              Air test: Total viable cell counts
            </span>
            <span>parameter</span>
            <span className="inline-flex items-baseline gap-0.5 shrink-0">
              จำนวน
              <DottedValue value={mc.jobAirCount} minWidth={compact ? '18px' : '26px'} className="text-center" />
              จุด
            </span>
          </div>

          {/* บรรจุภัณฑ์ */}
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center" style={{ minWidth: compact ? '98px' : '142px' }}>
              <PrintCheckbox checked={mc.jobPackageChecked} size={cbSize} />
              บรรจุภัณฑ์
            </span>
            <span className="inline-flex items-center gap-1">
              {['1', '2', '3'].map((p) => (
                <span key={p} className="inline-flex items-center">
                  <PrintCheckbox checked={mc.jobPackageParams.includes(p)} size={cbSize} />
                  {p}{p !== '3' ? ',' : ''}
                </span>
              ))}
              <span className="ml-0.5">parameter</span>
            </span>
            <span className="inline-flex items-baseline gap-0.5 shrink-0">
              จำนวน
              <DottedValue value={mc.jobPackageCount} minWidth={compact ? '18px' : '26px'} className="text-center" />
              ชิ้น
            </span>
          </div>
        </div>
      </div>

      {/* กลุ่มตัวอย่าง */}
      <div className="mt-0.5 flex items-center gap-x-3">
        <span className="underline font-semibold">กลุ่มตัวอย่าง:</span>
        <span className="inline-flex items-center">
          <PrintCheckbox checked={mc.sampleGroup === 'feeding'} size={cbSize} />
          Feeding stuffs
        </span>
        <span className="inline-flex items-center">
          <PrintCheckbox checked={mc.sampleGroup === 'non_feeding'} size={cbSize} />
          Non-feeding stuffs
        </span>
      </div>

      {/* ลักษณะตัวอย่าง */}
      <div className="mt-0.5 space-y-0.5">
        <div className="flex items-center justify-between gap-1">
          <span className="inline-flex items-center">
            <span className="underline font-semibold mr-1">ลักษณะตัวอย่าง:</span>
            <PrintCheckbox checked={mc.appearances.includes('solid')} size={cbSize} />
            {MC_APPEARANCE_OPTIONS[0].label} โปรดระบุ:{' '}
            <DottedValue value={mc.solidDetail} minWidth={compact ? '28px' : '48px'} className="ml-0.5" />
          </span>
          <span className="inline-flex items-center shrink-0">
            <PrintCheckbox checked={mc.appearances.includes('liquid')} size={cbSize} />
            {MC_APPEARANCE_OPTIONS[1].label}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1" style={{ paddingLeft: compact ? '38px' : '54px' }}>
          <span className="inline-flex items-center">
            <PrintCheckbox checked={mc.appearances.includes('semisolid')} size={cbSize} />
            {MC_APPEARANCE_OPTIONS[2].label}
          </span>
          <span className="inline-flex items-center">
            <PrintCheckbox checked={mc.appearances.includes('absorbent')} size={cbSize} />
            {MC_APPEARANCE_OPTIONS[3].label}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1" style={{ paddingLeft: compact ? '38px' : '54px' }}>
          <span className="inline-flex items-center">
            <PrintCheckbox checked={mc.appearances.includes('other')} size={cbSize} />
            อื่นๆ <DottedValue value={mc.appearanceOther} minWidth={compact ? '42px' : '64px'} className="ml-0.5" />
          </span>
          <span className="inline-flex items-center">
            โปรดระบุ: สี (Color){' '}
            <DottedValue value={mc.sampleColor} minWidth={compact ? '36px' : '56px'} className="ml-0.5" />
          </span>
        </div>
      </div>

      {/* อุณหภูมิจัดเก็บ */}
      <div className="mt-0.5 flex items-center gap-x-3">
        <span className="underline font-semibold">อุณหภูมิจัดเก็บ:</span>
        <span className="inline-flex items-center">
          <PrintCheckbox checked={mc.storageTemp === 'room'} size={cbSize} />
          อุณหภูมิห้อง
        </span>
        <span className="inline-flex items-center">
          <PrintCheckbox checked={mc.storageTemp === 'chilled'} size={cbSize} />
          แช่เย็น (2-8ºC)
        </span>
      </div>

      {/* ประเภทตัวอย่าง */}
      <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5">
        <span className="underline font-semibold">ประเภทตัวอย่าง:</span>
        {MC_CATEGORY_OPTIONS.map((cat) => (
          <span key={cat.id} className="inline-flex items-center">
            <PrintCheckbox checked={mc.sampleCategory === cat.id} size={cbSize} />
            {cat.label}
          </span>
        ))}
      </div>

      {/* ตารางพารามิเตอร์ 1-20 */}
      <table
        className="w-full mt-1 border-collapse border border-black"
        style={{ fontSize: compact ? '5.1pt' : '6.9pt' }}
      >
        <thead>
          <tr className="border-b border-black font-semibold text-center">
            <th className="border-r border-black py-0.5 px-0.5 w-[5%]">No.</th>
            <th className="border-r border-black py-0.5 px-1 w-[33%]">Parameter</th>
            <th className="border-r border-black py-0.5 px-1 w-[46%]">Method &amp; (Unit)</th>
            <th className="py-0.5 px-0.5 w-[16%] leading-tight">
              concentration
              <br />
              (CFU/g or ml)
            </th>
          </tr>
        </thead>
        <tbody>
          {MC_PARAMETER_ROWS.map((row) => {
            const rowChecked = mc.selectedParameters.includes(row.no);
            const concVal = mc.concentrations[row.no] ?? '';
            return (
              <tr key={row.no} className="border-b border-black">
                <td className="border-r border-black text-center align-middle py-[1px] px-0.5">
                  {row.no}.
                </td>
                <td className="border-r border-black align-middle py-[1px] px-1">
                  <div className="flex flex-wrap items-center gap-x-1">
                    <span className="inline-flex items-center">
                      <PrintCheckbox checked={rowChecked} size={cbSize - 0.5} />
                      {row.parameterLabel && (
                        <span
                          className={
                            ['2', '3', '4', '6', '7', '9', '10', '11', '12', '13', '14', '15', '16', '17'].includes(
                              row.no,
                            )
                              ? 'italic'
                              : ''
                          }
                        >
                          {row.parameterLabel}
                        </span>
                      )}
                    </span>
                    {row.subCheckboxes?.map((sub) => (
                      <span key={sub.id} className="inline-flex items-center">
                        <PrintCheckbox checked={mc.selectedMethods.includes(sub.id)} size={cbSize - 0.5} />
                        {sub.label}
                      </span>
                    ))}
                    {row.isOther && (
                      <DottedValue value={mc.otherParameterText} minWidth={compact ? '55px' : '90px'} />
                    )}
                  </div>
                </td>
                <td className="border-r border-black align-middle py-[1px] px-1">
                  {row.methods.map((m, idx) => (
                    <div
                      key={m.id}
                      className={`flex items-center ${idx > 0 ? 'border-t border-black/40 pt-[1px] mt-[1px]' : ''}`}
                    >
                      <PrintCheckbox checked={mc.selectedMethods.includes(m.id)} size={cbSize - 0.5} />
                      <span>
                        {m.label}
                        {m.hasAmountInput === 'iso' && (
                          <>
                            <DottedValue value={mc.salmonellaIsoAmount} minWidth="18px" className="mx-0.5 text-center" />
                            g or ml)
                          </>
                        )}
                        {m.hasAmountInput === 'rapid' && (
                          <>
                            <DottedValue value={mc.salmonellaRapidAmount} minWidth="18px" className="mx-0.5 text-center" />
                            g or ml)
                          </>
                        )}
                      </span>
                    </div>
                  ))}
                </td>
                <td className="text-center align-middle py-[1px] px-0.5">{concVal}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* ตาราง Challenge Test / Agar Well / MIC & MBC */}
      <table
        className="w-full mt-1 border-collapse border border-black"
        style={{ fontSize: compact ? '5.1pt' : '6.9pt' }}
      >
        <tbody>
          <tr className="border-b border-black">
            <td className="border-r border-black text-center py-[1px] px-0.5 w-[5%]">1.</td>
            <td colSpan={2} className="py-[1px] px-1">
              <span className="inline-flex items-center">
                <PrintCheckbox checked={mc.challengeTestChecked} size={cbSize - 0.5} />
                Antimicrobial effectiveness testing (Challenge test)
              </span>
            </td>
          </tr>
          <tr className="border-b border-black">
            <td className="border-r border-black text-center py-[1px] px-0.5">2.</td>
            <td className="border-r border-black py-[1px] px-1 w-[36%]">
              <span className="inline-flex items-center">
                <PrintCheckbox checked={mc.agarWellChecked} size={cbSize - 0.5} />
                Agar well diffusion
              </span>
            </td>
            <td className="py-[1px] px-1">ปริมาตรที่ทดสอบ 150 µl (ปริมาตรต่อหลุม)</td>
          </tr>
          <tr className="border-b border-black">
            <td className="border-r border-black text-center py-[1px] px-0.5">3.</td>
            <td className="border-r border-black py-[1px] px-1">
              <span className="inline-flex items-center">
                <PrintCheckbox checked={mc.micMbcChecked} size={cbSize - 0.5} />
                MIC &amp; MBC (Macrodilution broth method )
              </span>
            </td>
            <td className="py-[1px] px-1">
              ระบุช่วงความเข้มข้นที่ทดสอบ
              <DottedValue value={mc.micRange} minWidth={compact ? '28px' : '45px'} className="mx-0.5" />
              หน่วย
              <DottedValue value={mc.micUnit} minWidth={compact ? '18px' : '28px'} className="ml-0.5" />
            </td>
          </tr>
          <tr>
            <td className="border-r border-black text-center align-top py-[2px] px-0.5">
              <span className="underline">เชื้อทดสอบ</span>
            </td>
            <td colSpan={2} className="py-[2px] px-1 space-y-0.5">
              <div className="grid grid-cols-3 gap-x-1">
                {MC_ORGANISMS.slice(0, 3).map((org) => (
                  <span key={org} className="inline-flex items-center italic">
                    <PrintCheckbox checked={mc.testOrganisms.includes(org)} size={cbSize - 0.5} />
                    {org}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-x-1">
                {MC_ORGANISMS.slice(3, 6).map((org) => (
                  <span key={org} className="inline-flex items-center italic">
                    <PrintCheckbox checked={mc.testOrganisms.includes(org)} size={cbSize - 0.5} />
                    {org}
                  </span>
                ))}
              </div>
              <div className="flex items-center">
                <PrintCheckbox checked={mc.testOrganisms.includes('อื่นๆ')} size={cbSize - 0.5} />
                อื่นๆ
                <DottedValue value={mc.testOrganismOther} minWidth={compact ? '60px' : '90px'} className="ml-0.5" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ชื่อผู้ส่ง + ว/ด/ป + คำรับรอง */}
      <div className="mt-1 space-y-0.5">
        <div className="flex items-baseline gap-1">
          <span className="font-semibold shrink-0">ชื่อผู้ส่งตัวอย่าง :</span>
          <span className="flex-1 border-b border-dotted border-black px-1">
            {draft.senderName || '\u00A0'}
          </span>
          <span className="shrink-0">(ตัวบรรจง)</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-semibold shrink-0">ว/ด/ป ที่เก็บตัวอย่าง :</span>
          <span className="flex-1 border-b border-dotted border-black px-1">
            {draft.samplingDate || '\u00A0'}
          </span>
        </div>
        <div className="flex items-start gap-1 leading-tight" style={{ fontSize: compact ? '5pt' : '6.6pt' }}>
          <PrintCheckbox checked={mc.declarationAccepted} size={cbSize} />
          <span>
            ลูกค้า และ/หรือผู้ติดต่อยอมรับว่าข้อมูลใดๆ ที่ระบุไว้ในใบนำส่งตัวอย่างฉบับนี้เป็นข้อมูลที่แท้จริง
            หากปรากฏว่าข้อมูลดังกล่าวมีความไม่ถูกต้อง ลูกค้า และ/หรือผู้ติดต่อที่เป็นผู้ให้ข้อมูลในใบนำส่งตัวอย่างฉบับนี้
            ยอมรับผิดในความเสียหายที่เกิดขึ้นกับห้องปฏิบัติการทั้งหมด
          </span>
        </div>
        <div className="text-right font-semibold underline">สำหรับเจ้าหน้าที่</div>
      </div>

      {/* กรอบสำหรับเจ้าหน้าที่ */}
      <table
        className="w-full border-collapse border border-black"
        style={{ fontSize: compact ? '5.2pt' : '7pt' }}
      >
        <tbody>
          <tr>
            <td className="border-r border-black p-1 w-[24%] align-top space-y-1">
              <div className="underline font-semibold text-center">สภาพตัวอย่าง</div>
              <div className="flex items-center gap-1">
                <PrintCheckbox checked={staff.conditionStatus === 'normal'} size={cbSize} /> ปกติ
              </div>
              <div className="flex items-center gap-1">
                <PrintCheckbox checked={staff.conditionStatus === 'abnormal'} size={cbSize} /> ไม่ปกติ
              </div>
            </td>
            <td className="p-1 align-top space-y-1">
              <div className="flex items-baseline gap-1">
                <span className="shrink-0">วันที่รับตัวอย่าง</span>
                <span className="flex-1 border-b border-dotted border-black px-0.5 text-center">
                  {staff.receivedDate || '\u00A0'}
                </span>
                <span className="shrink-0">เวลา(น.)</span>
                <span className="w-10 border-b border-dotted border-black px-0.5 text-center">
                  {staff.receivedTime || '\u00A0'}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="shrink-0">รหัสตัวอย่าง</span>
                <span className="flex-1 border-b border-dotted border-black px-0.5">
                  {staff.sampleCode || '\u00A0'}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="shrink-0">ผู้รับตัวอย่าง</span>
                <span className="flex-1 border-b border-dotted border-black px-0.5">
                  {staff.receiverName || '\u00A0'}
                </span>
              </div>
              <div className="border-b border-dotted border-black w-full leading-none">{'\u00A0'}</div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* บันทึกการติดต่อลูกค้า/ข้อมูลเพิ่มเติม */}
      <div className="mt-1 space-y-1" style={{ fontSize: compact ? '5.2pt' : '7pt' }}>
        <div className="underline font-semibold">บันทึกการติดต่อลูกค้า/ข้อมูลเพิ่มเติม</div>
        <div className="border-b border-dotted border-black w-full px-1">
          {staff.extraNotes || '\u00A0'}
        </div>
        <div className="border-b border-dotted border-black w-full leading-none">{'\u00A0'}</div>
      </div>
    </div>
  );
}

export function PrintTemplateMC001({
  draft,
  secondDraft,
  layoutMode,
}: PrintTemplateMC001Props) {
  if (layoutMode === '1-up') {
    return (
      <div
        className="print-sheet-wrapper bg-white mx-auto"
        style={{ width: '175mm', padding: '4mm' }}
      >
        <SingleSlipMC001 draft={draft} compact={false} />
      </div>
    );
  }

  const rightSlipDraft = secondDraft === undefined ? draft : secondDraft;

  return (
    <div
      className="print-sheet-wrapper bg-white mx-auto grid grid-cols-2"
      style={{ width: '202mm', gap: '4mm', padding: '1mm' }}
    >
      <SingleSlipMC001 draft={draft} compact={true} />
      {rightSlipDraft ? (
        <SingleSlipMC001 draft={rightSlipDraft} compact={true} />
      ) : (
        <div />
      )}
    </div>
  );
}
