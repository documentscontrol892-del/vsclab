import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { StaffSectionData } from '../../types/submission';

interface StaffSectionEditorProps {
  value: StaffSectionData;
  onChange: (next: StaffSectionData) => void;
}

export function StaffSectionEditor({ value, onChange }: StaffSectionEditorProps) {
  const hasAnyValue = Boolean(
    value.conditionStatus ||
      value.conditionNote ||
      value.receivedDate ||
      value.receivedTime ||
      value.receiverName ||
      value.sampleCode ||
      value.extraNotes,
  );
  const [expanded, setExpanded] = useState(hasAnyValue);

  const update = <K extends keyof StaffSectionData>(key: K, fieldVal: StaffSectionData[K]) => {
    onChange({ ...value, [key]: fieldVal });
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            ข้อมูลการรับตัวอย่าง (สำหรับเจ้าหน้าที่ห้องปฏิบัติการ)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            สามารถเว้นว่างไว้เพื่อเขียนด้วยลายมือหลังพิมพ์ หรือกรอกเพิ่มเติมในระบบได้
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
          {expanded ? (
            <>
              ซ่อนส่วนนี้ <ChevronDown className="w-4 h-4" />
            </>
          ) : (
            <>
              กรอกข้อมูลเจ้าหน้าที่ <ChevronRight className="w-4 h-4" />
            </>
          )}
        </span>
      </button>

      {expanded && (
        <div className="border-t border-slate-200 px-5 py-4 bg-slate-50/50 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                สภาพตัวอย่างเมื่อรับเข้า
              </label>
              <div className="flex items-center gap-4">
                <label className="inline-flex items-center gap-2 text-sm text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="staffConditionStatus"
                    checked={value.conditionStatus === 'normal'}
                    onChange={() => update('conditionStatus', 'normal')}
                    className="w-4 h-4 text-slate-900 border-slate-300"
                  />
                  ปกติ
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="staffConditionStatus"
                    checked={value.conditionStatus === 'abnormal'}
                    onChange={() => update('conditionStatus', 'abnormal')}
                    className="w-4 h-4 text-slate-900 border-slate-300"
                  />
                  ไม่ปกติ
                </label>
                {value.conditionStatus && (
                  <button
                    type="button"
                    onClick={() => update('conditionStatus', '')}
                    className="text-xs text-slate-500 hover:text-slate-800 underline"
                  >
                    ล้างค่า
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                หมายเหตุสภาพตัวอย่าง
              </label>
              <input
                type="text"
                maxLength={300}
                value={value.conditionNote}
                onChange={(e) => update('conditionNote', e.target.value)}
                placeholder="ระบุรายละเอียด (ถ้าไม่ปกติ)"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                ว/ด/ป ที่รับตัวอย่าง
              </label>
              <input
                type="text"
                maxLength={50}
                value={value.receivedDate}
                onChange={(e) => update('receivedDate', e.target.value)}
                placeholder="เช่น 09/12/2569"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                เวลา (น.)
              </label>
              <input
                type="text"
                maxLength={30}
                value={value.receivedTime}
                onChange={(e) => update('receivedTime', e.target.value)}
                placeholder="เช่น 10:30"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                ผู้รับตัวอย่าง
              </label>
              <input
                type="text"
                maxLength={150}
                value={value.receiverName}
                onChange={(e) => update('receiverName', e.target.value)}
                placeholder="ชื่อเจ้าหน้าที่ผู้รับ"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                รหัสตัวอย่าง
              </label>
              <input
                type="text"
                maxLength={100}
                value={value.sampleCode}
                onChange={(e) => update('sampleCode', e.target.value)}
                placeholder="รหัสตัวอย่างที่ห้องปฏิบัติการออก"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              บันทึกข้อมูลเพิ่มเติม / บันทึกการติดต่อลูกค้า
            </label>
            <textarea
              rows={2}
              maxLength={1000}
              value={value.extraNotes}
              onChange={(e) => update('extraNotes', e.target.value)}
              placeholder="บันทึกเพิ่มเติมสำหรับเจ้าหน้าที่"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
            />
          </div>
        </div>
      )}
    </section>
  );
}
