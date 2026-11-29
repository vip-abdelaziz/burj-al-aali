import { useState } from 'react';
import { Plus, Trash2, Star } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { addClient, updateClient, deleteClient } from '../../services/contentService';
import { can, PERMISSIONS } from '../../lib/permissions';
import { CLIENT_CATEGORIES } from '../../data/companyData';
import { Card, TextInput, Status, useAction, LockedNote, inputCls } from './ui';

const EMPTY = { name: '', category: 'gov', city: '', project: '' };
const CATS = CLIENT_CATEGORIES.filter((c) => c.id !== 'all');

export default function ClientsTab() {
  const { clients, setClients, user } = useSite();
  const [form, setForm] = useState(EMPTY);
  const { busy, status, run } = useAction();
  const manager = can(user.role, PERMISSIONS.MANAGE_CLIENTS);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    run(async () => { setClients(await addClient(user, { ...form, name: form.name.trim() }, clients)); setForm(EMPTY); }, 'تمت إضافة العميل');
  };

  return (
    <div className="space-y-5">
      <Card title="إضافة مشروع / عميل جديد" actions={<Status status={status} />}>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
          <TextInput label="اسم العميل / الجهة *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <label className="block">
            <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">القطاع</span>
            <select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <TextInput label="المدينة" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <TextInput label="المشروع / نطاق العمل" value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} />
          <div className="md:col-span-4">
            <button disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-60"><Plus className="h-4 w-4" /> إضافة</button>
          </div>
        </form>
      </Card>

      <Card title={`قائمة العملاء (${clients.length})`}>
        {!manager && <div className="mb-4"><LockedNote text="تعديل أو حذف العملاء الحاليين متاح للأدمن الأساسي فقط." /></div>}
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {clients.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-navy-900 dark:text-white">{c.name}</span>
                <span className="block text-xs text-slate-500">{CATS.find((x) => x.id === c.category)?.label} {c.city && `· ${c.city}`} {c.project && `· ${c.project}`}</span>
              </span>
              {manager && (
                <>
                  <button type="button" title="تمييز" onClick={() => run(async () => setClients(await updateClient(user, { ...c, featured: !c.featured }, clients)), 'تم التحديث')}
                    className={`rounded-lg p-2 ${c.featured ? 'text-amber-500' : 'text-slate-400'} hover:bg-slate-100 dark:hover:bg-navy-900`}><Star className={`h-4 w-4 ${c.featured ? 'fill-amber-400' : ''}`} /></button>
                  <button type="button" title="حذف" onClick={() => window.confirm(`حذف «${c.name}»؟`) && run(async () => setClients(await deleteClient(user, c.id, clients)), 'تم الحذف')}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"><Trash2 className="h-4 w-4" /></button>
                </>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
