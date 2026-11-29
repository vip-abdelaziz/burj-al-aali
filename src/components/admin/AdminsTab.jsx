import { useEffect, useState } from 'react';
import { UserPlus, Trash2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { listAdmins, addAdmin, updateAdminRole, removeAdmin } from '../../services/contentService';
import { ROLES } from '../../lib/permissions';
import { Card, TextInput, Status, useAction, inputCls } from './ui';

const EMPTY = { name: '', email: '', password: '', role: 'editor' };

export default function AdminsTab() {
  const { user, dataMode } = useSite();
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const { busy, status, run } = useAction();

  useEffect(() => { run(async () => setAdmins(await listAdmins(user)), 'تم تحميل الحسابات'); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      if (dataMode === 'local' && form.password.length < 8) throw new Error('كلمة المرور 8 أحرف على الأقل');
      setAdmins(await addAdmin(user, { ...form, email: form.email.trim() }, admins));
      setForm(EMPTY);
    }, 'تمت إضافة المسؤول');
  };

  return (
    <div className="space-y-5">
      <Card title="إضافة مسؤول جديد" actions={<Status status={status} />}>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
          <TextInput label="الاسم" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <TextInput label="البريد الإلكتروني" type="email" dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          {dataMode === 'local'
            ? <TextInput label="كلمة المرور" type="password" dir="ltr" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            : <p className="self-end text-[11px] leading-5 text-slate-500">ادعُ هذا البريد من Supabase → Authentication → Invite user ليُنشئ كلمة مروره.</p>}
          <label className="block">
            <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">الصلاحية</span>
            <select className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
            </select>
          </label>
          <div className="md:col-span-4">
            <button disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-60"><UserPlus className="h-4 w-4" /> إضافة</button>
          </div>
        </form>
      </Card>
      <Card title={`المسؤولون (${admins.length})`}>
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {admins.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-navy-900 dark:text-white">{a.name} {a.email === user.email && <span className="text-xs text-brand">(أنت)</span>}</span>
                <span className="block text-xs text-slate-500" dir="ltr">{a.email}</span>
              </span>
              <select className={`${inputCls} !w-44`} value={a.role} disabled={a.email === user.email}
                onChange={(e) => run(async () => setAdmins(await updateAdminRole(user, a.id, e.target.value, admins)), 'تم تحديث الصلاحية')}>
                {Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
              </select>
              <button type="button" disabled={a.email === user.email} title="حذف"
                onClick={() => window.confirm(`حذف المسؤول «${a.name}»؟`) && run(async () => setAdmins(await removeAdmin(user, a.id, admins)), 'تم الحذف')}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-30 dark:hover:bg-red-950/40"><Trash2 className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
