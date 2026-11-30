import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { saveTexts } from '../../services/contentService';
import { Card, TextInput, TextArea, SaveButton, Status, useAction } from './ui';

const GROUPS = [
  { title: 'الواجهة الرئيسية', fields: [
    { key: 'heroBadge', label: 'الشارة أعلى العنوان' },
    { key: 'heroTitle', label: 'العنوان (السطر الأول)' },
    { key: 'heroSubtitle', label: 'العنوان (السطر الثاني باللون الأحمر)' },
    { key: 'heroDescription', label: 'الوصف', long: true },
  ] },
  { title: 'من نحن', fields: [
    { key: 'aboutTitle', label: 'العنوان الصغير' },
    { key: 'aboutHeading', label: 'العنوان الرئيسي' },
    { key: 'aboutLead', label: 'المقدمة', long: true },
    { key: 'aboutBody', label: 'الفقرة الأولى', long: true },
    { key: 'aboutBody2', label: 'الفقرة الثانية', long: true },
    { key: 'aboutSectors', label: 'فقرة القطاعات', long: true },
    { key: 'vision', label: 'الرؤية', long: true },
    { key: 'mission', label: 'الرسالة', long: true },
    { key: 'goals', label: 'الأهداف', long: true },
  ] },
  { title: 'طلب الفحص والملاحظات', fields: [
    { key: 'inspectionBadge', label: 'شارة طلب الفحص' },
    { key: 'inspectionTitle', label: 'عنوان طلب الفحص' },
    { key: 'inspectionIntro', label: 'مقدمة طلب الفحص', long: true },
    { key: 'inspectionNote', label: 'ملاحظة أسفل نموذج الفحص', long: true },
    { key: 'maintenanceNote', label: 'ملاحظة أسفل عقود الصيانة', long: true },
    { key: 'accreditationsNote', label: 'ملاحظة أسفل الاعتمادات', long: true },
  ] },
  { title: 'الشريط الأحمر وطلب عرض السعر والتذييل', fields: [
    { key: 'ctaTitle', label: 'عنوان الشريط الأحمر' },
    { key: 'ctaText', label: 'نص الشريط الأحمر', long: true },
    { key: 'quoteIntro', label: 'مقدمة نموذج طلب عرض السعر', long: true },
    { key: 'workingHours', label: 'أوقات العمل (قسم تواصل معنا)' },
    { key: 'footerAbout', label: 'نبذة التذييل', long: true },
  ] },
];

// Small editor for a list of {a, b} pairs (stats strip, why-us items).
function PairList({ title, items, onChange, a, b }) {
  const set = (i, patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <div className="md:col-span-2">
      <p className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">{title}</p>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex flex-wrap items-end gap-2 rounded-lg bg-slate-50 p-2 dark:bg-navy-900">
            <TextInput className="min-w-[8rem] flex-1" label={a.label} value={it[a.key] || ''} onChange={(e) => set(i, { [a.key]: e.target.value })} />
            <TextInput className="min-w-[12rem] flex-[2]" label={b.label} value={it[b.key] || ''} onChange={(e) => set(i, { [b.key]: e.target.value })} />
            <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="mb-1 rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => onChange([...items, { [a.key]: '', [b.key]: '' }])} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-brand"><Plus className="h-4 w-4" /> إضافة بند</button>
    </div>
  );
}

export default function TextsTab() {
  const { texts, setTexts, user } = useSite();
  const [draft, setDraft] = useState(texts);
  const { busy, status, run } = useAction();
  const set = (k) => (e) => setDraft({ ...draft, [k]: e.target.value });
  const save = () => run(async () => { await saveTexts(user, draft); setTexts(draft); });

  return (
    <Card title="نصوص الموقع" actions={<div className="flex items-center gap-3"><Status status={status} /><SaveButton busy={busy} onClick={save} /></div>}>
      <div className="space-y-8">
        {GROUPS.map((g) => (
          <fieldset key={g.title}>
            <legend className="mb-3 font-extrabold text-navy-900 dark:text-white">{g.title}</legend>
            <div className="grid gap-4 md:grid-cols-2">
              {g.fields.map((f) => (f.long
                ? <TextArea key={f.key} className="md:col-span-2" label={f.label} rows={3} value={draft[f.key] || ''} onChange={set(f.key)} />
                : <TextInput key={f.key} label={f.label} value={draft[f.key] || ''} onChange={set(f.key)} />))}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend className="mb-3 font-extrabold text-navy-900 dark:text-white">القوائم</legend>
          <div className="grid gap-6 md:grid-cols-2">
            <PairList title="شريط الأرقام أسفل الواجهة" items={draft.statsStrip || []} onChange={(v) => setDraft({ ...draft, statsStrip: v })}
              a={{ key: 'value', label: 'الرقم' }} b={{ key: 'label', label: 'الوصف' }} />
            <PairList title="ما الذي يميزنا" items={draft.whyUs || []} onChange={(v) => setDraft({ ...draft, whyUs: v })}
              a={{ key: 'title', label: 'العنوان' }} b={{ key: 'text', label: 'النص' }} />
          </div>
        </fieldset>
      </div>
    </Card>
  );
}
