import { createEmptyMicrobiologyData } from '../../constants/defaults';
import {
  MC_APPEARANCE_OPTIONS,
  MC_CATEGORY_OPTIONS,
  MC_ORGANISMS,
  MC_PARAMETER_ROWS,
  MC_SECTION_ROW1,
  MC_SECTION_ROW2,
} from '../../constants/microbiologyOptions';
import type { MicrobiologyFormData, SubmissionDraft } from '../../types/submission';
import { StaffSectionEditor } from './StaffSectionEditor';

interface MicrobiologyFormBuilderProps {
  draft: SubmissionDraft;
  onChange: (next: SubmissionDraft) => void;
}

function toggleItem(arr: string[], val: string): string[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export function MicrobiologyFormBuilder({ draft, onChange }: MicrobiologyFormBuilderProps) {
  const mc: MicrobiologyFormData = draft.mcData ?? createEmptyMicrobiologyData();

  const updateMc = <K extends keyof MicrobiologyFormData>(
    key: K,
    val: MicrobiologyFormData[K],
  ) => {
    onChange({
      ...draft,
      mcData: {
        ...mc,
        [key]: val,
      },
    });
  };

  const toggleParameterRow = (rowNo: string) => {
    const nextParams = toggleItem(mc.selectedParameters, rowNo);
    updateMc('selectedParameters', nextParams);
  };

  const toggleMethod = (rowNo: string, methodId: string) => {
    const nextMethods = toggleItem(mc.selectedMethods, methodId);
    const nextParams =
      !mc.selectedParameters.includes(rowNo) && nextMethods.includes(methodId)
        ? [...mc.selectedParameters, rowNo]
        : mc.selectedParameters;
    onChange({
      ...draft,
      mcData: {
        ...mc,
        selectedMethods: nextMethods,
        selectedParameters: nextParams,
      },
    });
  };

  const updateConcentration = (rowNo: string, val: string) => {
    const nextConc = { ...mc.concentrations };
    if (val) {
      nextConc[rowNo] = val;
    } else {
      delete nextConc[rowNo];
    }
    updateMc('concentrations', nextConc);
  };

  return (
    <div className="space-y-5">
      {/* 1. ข้อมูลตัวอย่าง ส่วนงาน และประเภทงาน */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              1. ข้อมูลตัวอย่าง ส่วนงาน และประเภทงาน
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              แบบฟอร์ม FM-MC-001 Rev.05 / 02-01-2569 (ห้องปฏิบัติการจุลชีววิทยา)
            </p>
          </div>
          <span className="font-mono-tabular text-xs text-slate-500">
            เลขที่อ้างอิง: {draft.docNumber}
          </span>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            ชื่อตัวอย่าง (ตัวบรรจง) <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            required
            maxLength={300}
            value={draft.sampleName}
            onChange={(e) => onChange({ ...draft, sampleName: e.target.value })}
            placeholder="ระบุชื่อตัวอย่าง / Lot No."
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600"
          />
        </div>

        {/* ส่วนงาน */}
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-2">ส่วนงาน</label>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {MC_SECTION_ROW1.map((sec) => {
                const checked = mc.sections.includes(sec);
                return (
                  <label
                    key={sec}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => updateMc('sections', toggleItem(mc.sections, sec))}
                      className="w-3.5 h-3.5 rounded text-teal-600 border-slate-300"
                    />
                    {sec}
                  </label>
                );
              })}
              {mc.sections.includes('R&D') && (
                <input
                  type="text"
                  maxLength={150}
                  value={mc.rdDetail}
                  onChange={(e) => updateMc('rdDetail', e.target.value)}
                  placeholder="ระบุรายละเอียด R&D..."
                  className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 min-w-[200px]"
                />
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {MC_SECTION_ROW2.map((sec) => {
                const checked = mc.sections.includes(sec);
                return (
                  <label
                    key={sec}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => updateMc('sections', toggleItem(mc.sections, sec))}
                      className="w-3.5 h-3.5 rounded text-teal-600 border-slate-300"
                    />
                    {sec}
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* ประเภทงาน */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-700">ประเภทงาน:</span>
            {[
              { id: 'planned' as const, label: 'งานตามแผน' },
              { id: 'daily' as const, label: 'งานประจำวัน' },
            ].map((opt) => (
              <label key={opt.id} className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.jobSchedule === opt.id}
                  onChange={() => updateMc('jobSchedule', mc.jobSchedule === opt.id ? '' : opt.id)}
                  className="w-3.5 h-3.5 rounded text-teal-600 border-slate-300"
                />
                {opt.label}
              </label>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2 bg-slate-50/70 border border-slate-200 rounded-lg p-3 text-xs">
            {/* น้ำ */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-800 min-w-[205px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.jobWaterChecked}
                  onChange={(e) => updateMc('jobWaterChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                น้ำ:
              </label>
              <div className="flex items-center gap-2">
                {['2', '3', '6'].map((p) => (
                  <label key={p} className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mc.jobWaterParams.includes(p)}
                      onChange={() =>
                        updateMc('jobWaterParams', toggleItem(mc.jobWaterParams, p))
                      }
                      className="w-3.5 h-3.5 rounded text-teal-600"
                    />
                    {p}
                  </label>
                ))}
                <span className="text-slate-600">parameter</span>
              </div>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-slate-600">จำนวน</span>
                <input
                  type="text"
                  maxLength={30}
                  value={mc.jobWaterCount}
                  onChange={(e) => updateMc('jobWaterCount', e.target.value)}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                />
                <span className="text-slate-600">ตัวอย่าง</span>
              </div>
            </div>

            {/* Swab test: เครื่องจักร */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-800 min-w-[205px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.jobSwabMachineChecked}
                  onChange={(e) => updateMc('jobSwabMachineChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                Swab test: เครื่องจักรและอุปกรณ์
              </label>
              <div className="flex items-center gap-2">
                {['2', '3', '5'].map((p) => (
                  <label key={p} className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mc.jobSwabMachineParams.includes(p)}
                      onChange={() =>
                        updateMc('jobSwabMachineParams', toggleItem(mc.jobSwabMachineParams, p))
                      }
                      className="w-3.5 h-3.5 rounded text-teal-600"
                    />
                    {p}
                  </label>
                ))}
                <span className="text-slate-600">parameter</span>
              </div>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-slate-600">จำนวน</span>
                <input
                  type="text"
                  maxLength={30}
                  value={mc.jobSwabMachineCount}
                  onChange={(e) => updateMc('jobSwabMachineCount', e.target.value)}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                />
                <span className="text-slate-600 w-9">จุด</span>
              </div>
            </div>

            {/* Swab test: มือ/ถุงมือ */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-800 min-w-[205px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.jobSwabHandChecked}
                  onChange={(e) => updateMc('jobSwabHandChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                Swab test: มือ/ถุงมือ
              </label>
              <div className="flex items-center gap-2">
                {['2', '4'].map((p) => (
                  <label key={p} className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mc.jobSwabHandParams.includes(p)}
                      onChange={() =>
                        updateMc('jobSwabHandParams', toggleItem(mc.jobSwabHandParams, p))
                      }
                      className="w-3.5 h-3.5 rounded text-teal-600"
                    />
                    {p}
                  </label>
                ))}
                <span className="text-slate-600">parameter</span>
              </div>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-slate-600">จำนวน</span>
                <input
                  type="text"
                  maxLength={30}
                  value={mc.jobSwabHandCount}
                  onChange={(e) => updateMc('jobSwabHandCount', e.target.value)}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                />
                <span className="text-slate-600 w-9">คน</span>
              </div>
            </div>

            {/* Air test */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-800 min-w-[205px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.jobAirChecked}
                  onChange={(e) => updateMc('jobAirChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                Air test: Total viable cell counts
              </label>
              <span className="text-slate-600">parameter</span>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-slate-600">จำนวน</span>
                <input
                  type="text"
                  maxLength={30}
                  value={mc.jobAirCount}
                  onChange={(e) => updateMc('jobAirCount', e.target.value)}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                />
                <span className="text-slate-600 w-9">จุด</span>
              </div>
            </div>

            {/* บรรจุภัณฑ์ */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-800 min-w-[205px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.jobPackageChecked}
                  onChange={(e) => updateMc('jobPackageChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                บรรจุภัณฑ์
              </label>
              <div className="flex items-center gap-2">
                {['1', '2', '3'].map((p) => (
                  <label key={p} className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mc.jobPackageParams.includes(p)}
                      onChange={() =>
                        updateMc('jobPackageParams', toggleItem(mc.jobPackageParams, p))
                      }
                      className="w-3.5 h-3.5 rounded text-teal-600"
                    />
                    {p}
                  </label>
                ))}
                <span className="text-slate-600">parameter</span>
              </div>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-slate-600">จำนวน</span>
                <input
                  type="text"
                  maxLength={30}
                  value={mc.jobPackageCount}
                  onChange={(e) => updateMc('jobPackageCount', e.target.value)}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                />
                <span className="text-slate-600 w-9">ชิ้น</span>
              </div>
            </div>
          </div>
        </div>

        {/* กลุ่มตัวอย่าง ลักษณะ อุณหภูมิ ประเภทตัวอย่าง */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">กลุ่มตัวอย่าง</label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'feeding' as const, label: 'Feeding stuffs' },
                { id: 'non_feeding' as const, label: 'Non-feeding stuffs' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer ${
                    mc.sampleGroup === opt.id
                      ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={mc.sampleGroup === opt.id}
                    onChange={() =>
                      updateMc('sampleGroup', mc.sampleGroup === opt.id ? '' : opt.id)
                    }
                    className="w-3.5 h-3.5 rounded text-teal-600"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">อุณหภูมิจัดเก็บ</label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'room' as const, label: 'อุณหภูมิห้อง' },
                { id: 'chilled' as const, label: 'แช่เย็น (2-8ºC)' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer ${
                    mc.storageTemp === opt.id
                      ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={mc.storageTemp === opt.id}
                    onChange={() =>
                      updateMc('storageTemp', mc.storageTemp === opt.id ? '' : opt.id)
                    }
                    className="w-3.5 h-3.5 rounded text-teal-600"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <label className="block text-xs font-medium text-slate-700">ลักษณะตัวอย่างและสี</label>
          <div className="flex flex-wrap gap-2">
            {MC_APPEARANCE_OPTIONS.map((opt) => {
              const checked = mc.appearances.includes(opt.id);
              return (
                <label
                  key={opt.id}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer ${
                    checked
                      ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => updateMc('appearances', toggleItem(mc.appearances, opt.id))}
                    className="w-3.5 h-3.5 rounded text-teal-600"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {mc.appearances.includes('solid') && (
              <input
                type="text"
                maxLength={150}
                value={mc.solidDetail}
                onChange={(e) => updateMc('solidDetail', e.target.value)}
                placeholder="ของแข็ง โปรดระบุ (เช่น ผง, เม็ด, น้ำหนัก g)"
                className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600"
              />
            )}
            {mc.appearances.includes('other') && (
              <input
                type="text"
                maxLength={150}
                value={mc.appearanceOther}
                onChange={(e) => updateMc('appearanceOther', e.target.value)}
                placeholder="ระบุลักษณะตัวอย่างอื่นๆ..."
                className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600"
              />
            )}
            <input
              type="text"
              maxLength={150}
              value={mc.sampleColor}
              onChange={(e) => updateMc('sampleColor', e.target.value)}
              placeholder="โปรดระบุ: สี (Color)"
              className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-2">ประเภทตัวอย่าง</label>
          <div className="flex flex-wrap gap-2">
            {MC_CATEGORY_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer ${
                  mc.sampleCategory === opt.id
                    ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={mc.sampleCategory === opt.id}
                  onChange={() =>
                    updateMc('sampleCategory', mc.sampleCategory === opt.id ? '' : opt.id)
                  }
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ตารางพารามิเตอร์จุลชีววิทยา (1-20) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              2. ตารางรายการทดสอบจุลชีววิทยา (ข้อ 1–20)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              เลือกรายการทดสอบ Method &amp; Unit และระบุ concentration (CFU/g or ml) ถ้ามี (เลือกแล้ว{' '}
              {mc.selectedParameters.length} รายการ)
            </p>
          </div>
          {mc.selectedParameters.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...draft,
                  mcData: {
                    ...mc,
                    selectedParameters: [],
                    selectedMethods: [],
                    concentrations: {},
                    salmonellaIsoAmount: '',
                    salmonellaRapidAmount: '',
                    otherParameterText: '',
                  },
                })
              }
              className="text-xs text-slate-500 hover:text-slate-900 underline"
            >
              ล้างตาราง
            </button>
          )}
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <th className="py-2 px-3 text-center font-semibold w-12 border-r border-slate-200">
                  No.
                </th>
                <th className="py-2 px-3 text-left font-semibold min-w-[230px] border-r border-slate-200">
                  Parameter
                </th>
                <th className="py-2 px-3 text-left font-semibold min-w-[290px] border-r border-slate-200">
                  Method &amp; (Unit)
                </th>
                <th className="py-2 px-3 text-center font-semibold w-44">
                  concentration (CFU/g or ml)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {MC_PARAMETER_ROWS.map((row) => {
                const rowChecked = mc.selectedParameters.includes(row.no);
                return (
                  <tr
                    key={row.no}
                    className={rowChecked ? 'bg-teal-50/35' : 'hover:bg-slate-50/70'}
                  >
                    <td className="py-2 px-3 text-center font-mono-tabular text-slate-600 border-r border-slate-200 align-top">
                      {row.no}.
                    </td>
                    <td className="py-2 px-3 border-r border-slate-200 align-top">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-900">
                          <input
                            type="checkbox"
                            checked={rowChecked}
                            onChange={() => toggleParameterRow(row.no)}
                            className="w-3.5 h-3.5 rounded text-teal-600 border-slate-300"
                          />
                          {row.parameterLabel && <span>{row.parameterLabel}</span>}
                        </label>
                        {row.subCheckboxes && (
                          <div className="flex flex-wrap items-center gap-2">
                            {row.subCheckboxes.map((sub) => (
                              <label
                                key={sub.id}
                                className="inline-flex items-center gap-1 cursor-pointer text-slate-800"
                              >
                                <input
                                  type="checkbox"
                                  checked={mc.selectedMethods.includes(sub.id)}
                                  onChange={() => toggleMethod(row.no, sub.id)}
                                  className="w-3.5 h-3.5 rounded text-teal-600 border-slate-300"
                                />
                                <span>{sub.label}</span>
                              </label>
                            ))}
                          </div>
                        )}
                        {row.isOther && (
                          <input
                            type="text"
                            maxLength={200}
                            value={mc.otherParameterText}
                            onChange={(e) => updateMc('otherParameterText', e.target.value)}
                            placeholder="ระบุรายการอื่นๆ..."
                            className="flex-1 min-w-[140px] px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                          />
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-200 align-top space-y-1.5">
                      {row.methods.map((m) => (
                        <div key={m.id} className="flex flex-wrap items-center gap-1.5">
                          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-800">
                            <input
                              type="checkbox"
                              checked={mc.selectedMethods.includes(m.id)}
                              onChange={() => toggleMethod(row.no, m.id)}
                              className="w-3.5 h-3.5 rounded text-teal-600 border-slate-300"
                            />
                            <span>{m.label}</span>
                          </label>
                          {m.hasAmountInput === 'iso' && (
                            <span className="inline-flex items-center gap-1">
                              <input
                                type="text"
                                maxLength={40}
                                value={mc.salmonellaIsoAmount}
                                onChange={(e) => updateMc('salmonellaIsoAmount', e.target.value)}
                                placeholder="..."
                                className="w-16 px-1.5 py-0.5 bg-white border border-slate-300 rounded text-xs"
                              />
                              <span>g or ml)</span>
                            </span>
                          )}
                          {m.hasAmountInput === 'rapid' && (
                            <span className="inline-flex items-center gap-1">
                              <input
                                type="text"
                                maxLength={40}
                                value={mc.salmonellaRapidAmount}
                                onChange={(e) => updateMc('salmonellaRapidAmount', e.target.value)}
                                placeholder="..."
                                className="w-16 px-1.5 py-0.5 bg-white border border-slate-300 rounded text-xs"
                              />
                              <span>g or ml)</span>
                            </span>
                          )}
                        </div>
                      ))}
                    </td>
                    <td className="py-1.5 px-2 align-top">
                      <input
                        type="text"
                        maxLength={80}
                        value={mc.concentrations[row.no] ?? ''}
                        onChange={(e) => updateConcentration(row.no, e.target.value)}
                        placeholder="-"
                        className="w-full px-2 py-1 text-center bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-teal-600"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. การทดสอบฤทธิ์ต้านจุลชีพ (Challenge test / Agar well / MIC & MBC) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
          3. การทดสอบประสิทธิภาพการยับยั้งเชื้อและเชื้อทดสอบ
        </h3>

        <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 text-xs">
          <div className="flex items-center gap-3 p-3">
            <span className="font-mono-tabular text-slate-600 w-6">1.</span>
            <label className="inline-flex items-center gap-2 font-medium text-slate-900 cursor-pointer">
              <input
                type="checkbox"
                checked={mc.challengeTestChecked}
                onChange={(e) => updateMc('challengeTestChecked', e.target.checked)}
                className="w-3.5 h-3.5 rounded text-teal-600"
              />
              Antimicrobial effectiveness testing (Challenge test)
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-slate-600 w-6">2.</span>
              <label className="inline-flex items-center gap-2 font-medium text-slate-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.agarWellChecked}
                  onChange={(e) => updateMc('agarWellChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                Agar well diffusion
              </label>
            </div>
            <span className="text-slate-600">ปริมาตรที่ทดสอบ 150 µl (ปริมาตรต่อหลุม)</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-slate-600 w-6">3.</span>
              <label className="inline-flex items-center gap-2 font-medium text-slate-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.micMbcChecked}
                  onChange={(e) => updateMc('micMbcChecked', e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                MIC &amp; MBC (Macrodilution broth method )
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-600">ระบุช่วงความเข้มข้นที่ทดสอบ</span>
              <input
                type="text"
                maxLength={100}
                value={mc.micRange}
                onChange={(e) => updateMc('micRange', e.target.value)}
                placeholder="เช่น 0.5 - 128"
                className="w-32 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
              />
              <span className="text-slate-600">หน่วย</span>
              <input
                type="text"
                maxLength={50}
                value={mc.micUnit}
                onChange={(e) => updateMc('micUnit', e.target.value)}
                placeholder="เช่น ppm, mg/ml"
                className="w-24 px-2 py-1 bg-white border border-slate-300 rounded text-xs"
              />
            </div>
          </div>

          <div className="p-3 space-y-2">
            <div className="font-medium text-slate-800">เชื้อทดสอบ:</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {MC_ORGANISMS.map((org) => {
                const checked = mc.testOrganisms.includes(org);
                return (
                  <label
                    key={org}
                    className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                      checked
                        ? 'border-teal-600 bg-teal-50/70 text-teal-950 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        updateMc('testOrganisms', toggleItem(mc.testOrganisms, org))
                      }
                      className="w-3.5 h-3.5 rounded text-teal-600"
                    />
                    <span className="italic">{org}</span>
                  </label>
                );
              })}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <label className="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mc.testOrganisms.includes('อื่นๆ')}
                  onChange={() =>
                    updateMc('testOrganisms', toggleItem(mc.testOrganisms, 'อื่นๆ'))
                  }
                  className="w-3.5 h-3.5 rounded text-teal-600"
                />
                อื่นๆ
              </label>
              <input
                type="text"
                maxLength={150}
                value={mc.testOrganismOther}
                onChange={(e) => updateMc('testOrganismOther', e.target.value)}
                placeholder="ระบุชื่อเชื้อทดสอบอื่นๆ..."
                className="flex-1 max-w-sm px-2.5 py-1 bg-white border border-slate-300 rounded text-xs"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. ผู้ส่งตัวอย่างและคำรับรอง */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
          4. ข้อมูลผู้ส่งตัวอย่างและคำรับรอง
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              ชื่อผู้ส่งตัวอย่าง (ตัวบรรจง)
            </label>
            <input
              type="text"
              maxLength={150}
              value={draft.senderName}
              onChange={(e) => onChange({ ...draft, senderName: e.target.value })}
              placeholder="ชื่อ-นามสกุลผู้ส่งตัวอย่าง"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600"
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
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600"
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={mc.declarationAccepted}
            onChange={(e) => updateMc('declarationAccepted', e.target.checked)}
            className="w-4 h-4 mt-0.5 rounded text-teal-600 shrink-0"
          />
          <span className="leading-relaxed">
            ลูกค้า และ/หรือผู้ติดต่อยอมรับว่าข้อมูลใดๆ ที่ระบุไว้ในใบนำส่งตัวอย่างฉบับนี้เป็นข้อมูลที่แท้จริง
            หากปรากฏว่าข้อมูลดังกล่าวมีความไม่ถูกต้อง ลูกค้า และ/หรือผู้ติดต่อที่เป็นผู้ให้ข้อมูลในใบนำส่งตัวอย่างฉบับนี้
            ยอมรับผิดในความเสียหายที่เกิดขึ้นกับห้องปฏิบัติการทั้งหมด
          </span>
        </label>
      </section>

      <StaffSectionEditor
        key={`${draft.formType}-${draft.id ?? draft.docNumber}`}
        value={draft.staffData}
        onChange={(nextStaff) => onChange({ ...draft, staffData: nextStaff })}
      />
    </div>
  );
}
