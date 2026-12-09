import { FlaskConical, Microscope, LogIn, ShieldCheck } from 'lucide-react';
import { useAuth } from './AuthContext';
import { PWAInstallButton } from './PWAInstallButton';

export function LoginScreen() {
  const { signInWithGoogle, authError } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6">
      <div className="max-w-3xl w-full bg-white border border-slate-200 rounded-xl p-8 md:p-10 space-y-8">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <div className="text-xs font-mono-tabular text-slate-500">
            FM-CM-001 Rev.06 · FM-MC-001 Rev.05
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            ระบบบันทึกและพิมพ์ใบนำส่งตัวอย่างห้องปฏิบัติการ
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            กรอกข้อมูลใบนำส่งตัวอย่างเข้าห้องปฏิบัติการเคมีและจุลชีววิทยาแบบดิจิทัล
            ค้นหาประวัติการนำส่งตัวอย่างของคุณย้อนหลัง ทำสำเนาใบนำส่งเดิม และสั่งพิมพ์รายงานตามแบบฟอร์มมาตรฐานได้ครบถ้วน 100%
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="border border-slate-200 rounded-lg p-5 space-y-2 bg-slate-50/40">
            <div className="flex items-center gap-2.5 text-blue-700 font-semibold text-sm">
              <FlaskConical className="w-4 h-4 shrink-0" />
              <span>FM-CM-001 · ห้องปฏิบัติการเคมี</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              รองรับข้อมูลตัวอย่าง, สภาวะและลักษณะตัวอย่าง, Proximate Analysis, Total Acidity,
              และ Mineral &amp; Heavy Metal ครบ 22 ธาตุ พร้อมพิมพ์ 2 ชุดคู่กันใน A4 แนวนอน
            </p>
          </div>

          <div className="border border-slate-200 rounded-lg p-5 space-y-2 bg-slate-50/40">
            <div className="flex items-center gap-2.5 text-teal-700 font-semibold text-sm">
              <Microscope className="w-4 h-4 shrink-0" />
              <span>FM-MC-001 · ห้องปฏิบัติการจุลชีววิทยา</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              รองรับประเภทงาน (น้ำ, Swab, Air test, บรรจุภัณฑ์), ตารางพารามิเตอร์ 20 รายการพร้อม Method &amp; Concentration,
              และ Challenge / MIC &amp; MBC Test
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-slate-600 shrink-0" />
            <span>ข้อมูลใบนำส่งจะถูกจัดเก็บแยกเป็นส่วนตัวตามบัญชีผู้ใช้ของคุณ</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={signInWithGoogle}
              className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              เข้าสู่ระบบด้วย Google
            </button>
          </div>
        </div>

        {authError && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {authError}
          </div>
        )}
      </div>
    </div>
  );
}
