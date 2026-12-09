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
import type { ChemistryFormData, SubmissionDraft } from '../../types/submission';
import { StaffSectionEditor } from './StaffSectionEditor';

interface ChemistryFormBuilderProps {
  draft: SubmissionDraft;
  onChange: (next: SubmissionDraft) => void;
}

function toggleArrayItem(arr: string[], item: string): string[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}

export function ChemistryFormBuilder({ draft, onChange }: ChemistryFormBuilderProps) {
  const cm: ChemistryFormData = draft.cmData ?? createEmptyChemistryData();

  const updateCm = <K extends keyof ChemistryFormData>(key: K, val: ChemistryFormData[K]) => {
    onChange({
      ...draft,
      cmData: {
        ...cm,
        [key]: val,
      },
    });
  };

  const selectedCount =
    cm.proximateTests.length + cm.totalAcidityTests.length + cm.mineralTests.length;

  return (
    <div className="space-y-5">
      {/* ข้อมูลทั่วไปของตัวอย่าง */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              1. ข้อมูลตัวอย่างและหน่วยงานผู้ส่ง
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              แบบฟอร์ม FM-CM-001 Rev.06/02-01-2569 (ห้องปฏิบัติการเคมี)
            </p>
          </div>
          <span className="font-mono-tabular text-xs text-slate-500">
            เลขที่อ้างอิง: {draft.docNumber}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1">
              ชื่อตัวอย่าง <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={300}
              value={draft.sampleName}
              onChange={(e) => onChange({ ...draft, sampleName: e.target.value })}
              placeholder="ระบุชื่อตัวอย่างหรือ Lot No."
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              สีของตัวอย่าง
            </label>
            <input
              type="text"
              maxLength={150}
              value={cm.sampleColor}
              onChange={(e) => updateCm('sampleColor', e.target.value)}
              placeholder="เช่น น้ำตาลอ่อน, ขาวขุ่น"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">
              สภาวะตัวอย่าง
            </label>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'room' as const, label: 'อุณหภูมิห้อง' },
                { id: 'chilled' as const, label: 'แช่เย็น' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                    cm.sampleCondition === opt.id
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={cm.sampleCondition === opt.id}
                    onChange={() =>
                      updateCm('sampleCondition', cm.sampleCondition === opt.id ? '' : opt.id)
                    }
                    className="w-4 h-4 rounded text-blue-600 border-slate-300"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">
              ลักษณะตัวอย่าง
            </label>
            <div className="flex flex-wrap gap-2">
              {CM_APPEARANCE_OPTIONS.map((opt) => {
                const checked = cm.appearances.includes(opt);
                return (
                  <label
                    key={opt}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => updateCm('appearances', toggleArrayItem(cm.appearances, opt))}
                      className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
            {cm.appearances.includes('อื่นๆ') && (
              <input
                type="text"
                maxLength={200}
                value={cm.appearanceOther}
                onChange={(e) => updateCm('appearanceOther', e.target.value)}
                placeholder="ระบุลักษณะตัวอย่างอื่นๆ..."
                className="mt-2 w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-2">
            ประเภทตัวอย่าง
          </label>
          <div className="flex flex-wrap gap-2">
            {CM_SAMPLE_TYPE_OPTIONS.map((opt) => {
              const checked = cm.sampleTypes.includes(opt);
              return (
                <label
                  key={opt}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => updateCm('sampleTypes', toggleArrayItem(cm.sampleTypes, opt))}
                    className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                  />
                  {opt}
                </label>
              );
            })}
          </div>
          {cm.sampleTypes.includes('อื่นๆ') && (
            <input
              type="text"
              maxLength={200}
              value={cm.sampleTypeOther}
              onChange={(e) => updateCm('sampleTypeOther', e.target.value)}
              placeholder="ระบุประเภทตัวอย่างอื่นๆ..."
              className="mt-2 w-full max-w-md px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">ฝ่าย</label>
            <div className="flex flex-wrap gap-2">
              {CM_DIVISION_OPTIONS.map((opt) => {
                const checked = cm.divisions.includes(opt);
                return (
                  <label
                    key={opt}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => updateCm('divisions', toggleArrayItem(cm.divisions, opt))}
                      className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
            {cm.divisions.includes('อื่นๆ') && (
              <input
                type="text"
                maxLength={200}
                value={cm.divisionOther}
                onChange={(e) => updateCm('divisionOther', e.target.value)}
                placeholder="ระบุฝ่ายอื่นๆ..."
                className="mt-2 w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">ส่วนงาน</label>
            <div className="flex flex-wrap gap-2">
              {CM_SECTION_OPTIONS.map((opt) => {
                const checked = cm.sections.includes(opt);
                return (
                  <label
                    key={opt}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => updateCm('sections', toggleArrayItem(cm.sections, opt))}
                      className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
            {cm.sections.includes('อื่นๆ') && (
              <input
                type="text"
                maxLength={200}
                value={cm.sectionOther}
                onChange={(e) => updateCm('sectionOther', e.target.value)}
                placeholder="ระบุส่วนงานอื่นๆ..."
                className="mt-2 w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            )}
          </div>
        </div>
      </section>

      {/* รายการทดสอบ Proximate */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              2. รายการทดสอบ Proximate &amp; Total Acidity
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              เลือกรายการทดสอบทางเคมี (เลือกแล้ว {selectedCount} รายการทั้งหมด)
            </p>
          </div>
          {cm.proximateTests.length + cm.totalAcidityTests.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...draft,
                  cmData: { ...cm, proximateTests: [], totalAcidityTests: [], viscosityDetail: '' },
                })
              }
              className="text-xs text-slate-500 hover:text-slate-900 underline"
            >
              ล้างรายการ Proximate
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {CM_PROXIMATE_LINES.map((line, idx) => (
            <div key={idx} className="flex flex-wrap items-center gap-2">
              {line.map((testName) => {
                const checked = cm.proximateTests.includes(testName);
                return (
                  <label
                    key={testName}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        updateCm('proximateTests', toggleArrayItem(cm.proximateTests, testName))
                      }
                      className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                    />
                    {testName}
                  </label>
                );
              })}
              {line.includes('Viscosity') && cm.proximateTests.includes('Viscosity') && (
                <input
                  type="text"
                  maxLength={200}
                  value={cm.viscosityDetail}
                  onChange={(e) => updateCm('viscosityDetail', e.target.value)}
                  placeholder="ระบุเงื่อนไข / Spindle / rpm สำหรับ Viscosity"
                  className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 min-w-[260px]"
                />
              )}
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100">
          <div className="text-xs font-medium text-slate-700 mb-2">Total acidity as:</div>
          <div className="flex flex-wrap gap-2">
            {CM_TOTAL_ACIDITY_OPTIONS.map((opt) => {
              const checked = cm.totalAcidityTests.includes(opt);
              return (
                <label
                  key={opt}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50/70 text-blue-950 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      updateCm('totalAcidityTests', toggleArrayItem(cm.totalAcidityTests, opt))
                    }
                    className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                  />
                  {opt}
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* รายการทดสอบ Mineral & Heavy metal */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              3. รายการทดสอบ Mineral &amp; Heavy metal
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              เลือกธาตุอาหารและโลหะหนักที่ต้องการวิเคราะห์ ({cm.mineralTests.length} รายการ)
            </p>
          </div>
          {cm.mineralTests.length > 0 && (
            <button
              type="button"
              onClick={() => updateCm('mineralTests', [])}
              className="text-xs text-slate-500 hover:text-slate-900 underline"
            >
              ล้างรายการ Mineral
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {CM_MINERAL_LINES.map((line, idx) => (
            <div key={idx} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {line.map((el) => {
                const checked = cm.mineralTests.includes(el);
                return (
                  <label
                    key={el}
                    className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        updateCm('mineralTests', toggleArrayItem(cm.mineralTests, el))
                      }
                      className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300"
                    />
                    <span className="truncate">{el}</span>
                  </label>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* รายละเอียดเพิ่มเติม & ผู้ส่งตัวอย่าง */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
          4. รายละเอียดเพิ่มเติมและข้อมูลผู้ส่งตัวอย่าง
        </h3>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            รายละเอียดเพิ่มเติม
          </label>
          <textarea
            rows={2}
            maxLength={1000}
            value={cm.additionalDetails}
            onChange={(e) => updateCm('additionalDetails', e.target.value)}
            placeholder="ระบุข้อมูลเพิ่มเติม ข้อกำหนดพิเศษ หรือหมายเหตุถึงห้องปฏิบัติการ"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              ชื่อผู้ส่งตัวอย่าง
            </label>
            <input
              type="text"
              maxLength={150}
              value={draft.senderName}
              onChange={(e) => onChange({ ...draft, senderName: e.target.value })}
              placeholder="ชื่อ-นามสกุลผู้ส่งตัวอย่าง"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              ฝ่าย (ท้ายแบบฟอร์ม)
            </label>
            <input
              type="text"
              maxLength={100}
              value={cm.senderDivision}
              onChange={(e) => updateCm('senderDivision', e.target.value)}
              placeholder="เช่น R&D, PT, WH"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              ว/ด/ป ที่เก็บตัวอย่าง
            </label>
            <input
              type="text"
              maxLength={50}
              value={draft.samplingDate}
              onChange={(e) => onChange({ ...draft, samplingDate: e.target.value })}
              placeholder="เช่น 09/12/2569"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      <StaffSectionEditor
        key={`${draft.formType}-${draft.id ?? draft.docNumber}`}
        value={draft.staffData}
        onChange={(nextStaff) => onChange({ ...draft, staffData: nextStaff })}
      />
    </div>
  );
}
