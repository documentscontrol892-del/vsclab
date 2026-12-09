import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FlaskConical,
  Lock,
  LogIn,
  Mail,
  Microscope,
  ShieldCheck,
  User as UserIcon,
  UserPlus,
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { PWAInstallButton } from './PWAInstallButton';

type AuthMode = 'signin' | 'signup';

export function LoginScreen() {
  const {
    authLoading,
    authError,
    clearAuthError,
    signInWithEmail,
    signUpWithEmail,
    sendPasswordReset,
    signInWithGoogle,
  } = useAuth();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetSentMsg, setResetSentMsg] = useState<string | null>(null);

  const handleSwitchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    clearAuthError();
    setResetSentMsg(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResetSentMsg(null);
    if (mode === 'signin') {
      await signInWithEmail(email, password);
    } else {
      await signUpWithEmail(email, password, displayName);
    }
  };

  const handleResetPassword = async () => {
    setResetSentMsg(null);
    const ok = await sendPasswordReset(email);
    if (ok) {
      setResetSentMsg(`ส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่ ${email.trim()} เรียบร้อยแล้ว`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 md:p-6">
      <div className="max-w-4xl w-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
        {/* Left Info Column */}
        <div className="lg:col-span-6 p-6 md:p-8 bg-slate-50/60 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-mono-tabular text-slate-500">
              FM-CM-001 Rev.06 · FM-MC-001 Rev.05
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 leading-snug">
              ระบบบันทึกและพิมพ์ใบนำส่งตัวอย่างห้องปฏิบัติการ
            </h1>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              เข้าสู่ระบบด้วยอีเมลเพื่อแยกพื้นที่ทำงานและประวัติใบนำส่งตัวอย่างเป็นส่วนตัวตามบัญชีผู้ใช้แต่ละคน
              พร้อมเลือกพิมพ์รายการที่บันทึกไว้ได้ทันที
            </p>

            <div className="space-y-3 pt-2">
              <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="flex items-center gap-2 text-blue-700 font-semibold text-xs">
                  <FlaskConical className="w-4 h-4 shrink-0" />
                  <span>FM-CM-001 · ห้องปฏิบัติการเคมี</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Proximate Analysis, Total Acidity และ Mineral &amp; Heavy Metal ครบ 22 ธาตุ
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="flex items-center gap-2 text-teal-700 font-semibold text-xs">
                  <Microscope className="w-4 h-4 shrink-0" />
                  <span>FM-MC-001 · ห้องปฏิบัติการจุลชีววิทยา</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  งานน้ำ, Swab, Air test, บรรจุภัณฑ์, ตาราง 20 พารามิเตอร์ และ Challenge / MIC &amp; MBC
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200/80">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
              <span>ข้อมูลและประวัติการบันทึกจะถูกแยกตามบัญชีอีเมลของคุณเท่านั้น</span>
            </div>
            <PWAInstallButton fullWidth />
          </div>
        </div>

        {/* Right Email Auth Column */}
        <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-center space-y-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => handleSwitchMode('signin')}
              className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              เข้าสู่ระบบด้วยอีเมล
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('signup')}
              className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              สมัครบัญชีใหม่
            </button>
          </div>

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  ชื่อผู้ใช้งาน / ชื่อผู้ส่งตัวอย่าง
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="เช่น สมชาย ใจดี (ใช้กรอกชื่อผู้ส่งอัตโนมัติ)"
                    maxLength={100}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                อีเมล <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-700">
                  รหัสผ่าน <span className="text-rose-500">*</span>
                </label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    disabled={authLoading}
                    onClick={() => void handleResetPassword()}
                    className="text-xs text-blue-700 hover:underline cursor-pointer"
                  >
                    ลืมรหัสผ่าน?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="อย่างน้อย 6 ตัวอักษร"
                  className="w-full pl-9 pr-10 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {resetSentMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{resetSentMsg}</span>
              </div>
            )}

            {authError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 leading-relaxed">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {mode === 'signin' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  {authLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบด้วยอีเมล'}
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  {authLoading ? 'กำลังสร้างบัญชี...' : 'สมัครใช้งานและเข้าสู่ระบบ'}
                </>
              )}
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink mx-3 text-xs text-slate-400">หรือ</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <button
            type="button"
            disabled={authLoading}
            onClick={() => void signInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            เข้าสู่ระบบด้วยบัญชี Google
          </button>
        </div>
      </div>
    </div>
  );
}
