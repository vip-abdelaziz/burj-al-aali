import { useState } from 'react';
import { LogIn, Loader2, ShieldCheck, UserCog, Database } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { DEMO_ADMINS } from '../../data/companyData';
import { ROLES } from '../../lib/permissions';
import { TextInput } from './ui';
import { LogoMark } from '../brand/Logo';

export default function AdminLogin() {
  const { login, dataMode } = useSite();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const doLogin = async (e, p) => {
    setBusy(true);
    setError('');
    try { await login(e, p); } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="mx-auto max-w-md py-4">
      <div className="text-center">
        <LogoMark className="mx-auto h-16 w-auto" />
        <h2 className="mt-3 text-xl font-extrabold text-navy-900 dark:text-white">لوحة تحكم برج الأعالي</h2>
        <p className="mt-1 text-sm text-slate-500">سجّل الدخول لإدارة محتوى الموقع</p>
      </div>
      <form className="mt-6 space-y-4" onSubmit={(ev) => { ev.preventDefault(); doLogin(email, password); }}>
        <TextInput label="البريد الإلكتروني" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
        <TextInput label="كلمة المرور" type="password" dir="ltr" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">{error}</p>}
        <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 font-bold text-white hover:bg-brand-700 disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} دخول
        </button>
      </form>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <Database className="h-3.5 w-3.5" />
        {dataMode === 'supabase' ? 'متصل بقاعدة بيانات Supabase' : 'وضع العرض التجريبي — البيانات محفوظة في هذا المتصفح'}
      </p>

      {dataMode === 'local' && (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-4 dark:border-slate-600">
          <p className="mb-3 text-xs font-bold text-slate-600 dark:text-slate-300">حسابات تجريبية لاختبار الصلاحيات:</p>
          <div className="grid gap-2">
            {DEMO_ADMINS.map((a) => {
              const Icon = a.role === 'super_admin' ? ShieldCheck : UserCog;
              return (
                <button key={a.id} type="button" disabled={busy} onClick={() => { setEmail(a.email); setPassword(a.password); doLogin(a.email, a.password); }}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 text-right transition hover:border-brand dark:border-slate-700">
                  <Icon className="h-5 w-5 shrink-0 text-brand" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-navy-900 dark:text-white">{ROLES[a.role].label}</span>
                    <span className="block truncate text-[11px] text-slate-500" dir="ltr">{a.email} · {a.password}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
