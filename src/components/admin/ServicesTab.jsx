import { useState } from 'react';
import { Plus, Trash2, ChevronDown } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { saveServices, newService } from '../../services/contentService';
import { can, PERMISSIONS } from '../../lib/permissions';
import Icon, { ICON_CHOICES } from '../ui/Icon';
import { Card, TextInput, TextArea, Toggle, SaveButton, Status, useAction, LockedNote, inputCls } from './ui';

export default function ServicesTab() {
  const { services, setServices, settings, user } = useSite();
  const [draft, setDraft] = useState(services);
  const [open, setOpen] = useState(services[0]?.id);
  const { busy, status, run } = useAction();
  const manager = can(user.role, PERMISSIONS.MANAGE_SERVICES);

  const update = (id, patch) => setDraft((d) => d.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const add = () => { const s = newService(); setDraft((d) => [...d, s]); setOpen(s.id); };
  const remove = (id) => setDraft((d) => d.filter((s) => s.id !== id));
  const save = () => run(async () => setServices(await saveServices(user, draft, services)));

  return (
    <Card title="الخدمات والمنتجات"
      actions={<div className="flex flex-wrap items-center gap-3"><Status status={status} />
        {manager && <button type="button" onClick={add} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold dark:border-slate-600 dark:text-white"><Plus className="h-4 w-4" /> خدمة جديدة</button>}
        <SaveButton busy={busy} onClick={save} /></div>}>
      {!manager && <div className="mb-4"><LockedNote text="صلاحيتك: تعديل اسم الخدمة ووصفها ومواصفاتها والسعر الاسترشادي. الإضافة والحذف وإظهار الأسعار للأدمن الأساسي." /></div>}
      {!settings.showPrices && <p className="mb-4 text-xs text-slate-500">عرض الأسعار متوقف حالياً من الإعدادات العامة؛ يظهر زر «طلب عرض سعر» فقط للزوار.</p>}
      <div className="space-y-3">
        {draft.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 dark:border-slate-700">
            <button type="button" onClick={() => setOpen(open === s.id ? null : s.id)} className="flex w-full items-center gap-3 p-4 text-right">
              <Icon name={s.icon} className="h-5 w-5 text-brand" />
              <span className="flex-1 font-bold text-navy-900 dark:text-white">{s.title}</span>
              {s.referencePrice && <span className="text-xs text-slate-500" dir="ltr">{s.referencePrice} SAR</span>}
              <ChevronDown className={`h-4 w-4 text-slate-400 transition ${open === s.id ? 'rotate-180' : ''}`} />
            </button>
            {open === s.id && (
              <div className="grid gap-4 border-t border-slate-200 p-4 dark:border-slate-700 md:grid-cols-2">
                <TextInput label="اسم الخدمة / المنتج (عربي)" value={s.title} onChange={(e) => update(s.id, { title: e.target.value })} />
                <TextInput label="الاسم بالإنجليزية" dir="ltr" value={s.titleEn} onChange={(e) => update(s.id, { titleEn: e.target.value })} />
                <TextArea className="md:col-span-2" label="الوصف المختصر" value={s.summary} onChange={(e) => update(s.id, { summary: e.target.value })} />
                <TextArea className="md:col-span-2" rows={4} label="المواصفات الفنية (سطر لكل بند)" value={s.specs.join('\n')}
                  onChange={(e) => update(s.id, { specs: e.target.value.split('\n').filter((l, i, arr) => l.trim() || i === arr.length - 1) })} />
                <TextInput label="السعر الاسترشادي (ر.س)" dir="ltr" inputMode="decimal" placeholder="مثال: 12,500" value={s.referencePrice} onChange={(e) => update(s.id, { referencePrice: e.target.value })} />
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">الأيقونة</span>
                  <select className={inputCls} value={s.icon} disabled={!manager} onChange={(e) => update(s.id, { icon: e.target.value })}>
                    {ICON_CHOICES.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
                <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-2">
                  <Toggle label="إظهار السعر الاسترشادي لهذه الخدمة" checked={Boolean(s.showPrice)} disabled={!manager} onChange={(v) => update(s.id, { showPrice: v })} />
                  {manager && <button type="button" onClick={() => remove(s.id)} className="inline-flex items-center gap-1 text-sm font-bold text-red-600 hover:underline"><Trash2 className="h-4 w-4" /> حذف الخدمة</button>}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
