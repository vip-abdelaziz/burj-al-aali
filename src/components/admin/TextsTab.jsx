import { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { saveTexts } from '../../services/contentService';
import { Card, TextInput, TextArea, SaveButton, Status, useAction } from './ui';

const FIELDS = [
  { key: 'heroBadge', label: 'شارة الواجهة الرئيسية' },
  { key: 'heroTitle', label: 'العنوان الرئيسي (الشعار الأول)' },
  { key: 'heroSubtitle', label: 'العنوان الفرعي (الشعار الثاني)' },
  { key: 'heroDescription', label: 'وصف الواجهة الرئيسية', long: true },
  { key: 'aboutTitle', label: 'عنوان قسم من نحن' },
  { key: 'aboutBody', label: 'نبذة عن المؤسسة', long: true },
  { key: 'vision', label: 'الرؤية', long: true },
  { key: 'mission', label: 'الرسالة', long: true },
  { key: 'goals', label: 'الأهداف', long: true },
  { key: 'quoteIntro', label: 'مقدمة نموذج طلب التسعيرة', long: true },
  { key: 'footerAbout', label: 'نبذة التذييل', long: true },
];

export default function TextsTab() {
  const { texts, setTexts, user } = useSite();
  const [draft, setDraft] = useState(texts);
  const { busy, status, run } = useAction();
  const set = (k) => (e) => setDraft({ ...draft, [k]: e.target.value });

  return (
    <Card title="نصوص الموقع" actions={<div className="flex items-center gap-3"><Status status={status} /><SaveButton busy={busy} onClick={() => run(async () => { await saveTexts(user, draft); setTexts(draft); })} /></div>}>
      <div className="grid gap-4 md:grid-cols-2">
        {FIELDS.map((f) => (f.long
          ? <TextArea key={f.key} className="md:col-span-2" label={f.label} rows={3} value={draft[f.key] || ''} onChange={set(f.key)} />
          : <TextInput key={f.key} label={f.label} value={draft[f.key] || ''} onChange={set(f.key)} />))}
      </div>
    </Card>
  );
}
