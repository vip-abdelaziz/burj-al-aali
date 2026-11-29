import { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { saveSettings } from '../../services/contentService';
import { Card, TextInput, Toggle, SaveButton, Status, useAction } from './ui';

export default function SettingsTab() {
  const { settings, setSettings, user } = useSite();
  const [d, setD] = useState(settings);
  const { busy, status, run } = useAction();
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value });

  const save = () => run(async () => {
    const clean = { ...d, phones: d.phones.map((p) => p.trim()).filter(Boolean), whatsapp: d.whatsapp.replace(/\D/g, '') };
    if (!/^\S+@\S+\.\S+$/.test(clean.email)) throw new Error('البريد الإلكتروني غير صحيح');
    if (!/^9665\d{8}$/.test(clean.whatsapp)) throw new Error('رقم واتساب يجب أن يكون بصيغة 9665XXXXXXXX');
    await saveSettings(user, clean);
    setSettings(clean);
  });

  return (
    <Card title="الإعدادات العامة وبيانات التواصل" actions={<div className="flex items-center gap-3"><Status status={status} /><SaveButton busy={busy} onClick={save} /></div>}>
      <div className="grid gap-4 md:grid-cols-2">
        <TextInput label="اسم المؤسسة (عربي)" value={d.nameAr} onChange={set('nameAr')} />
        <TextInput label="اسم المؤسسة (إنجليزي)" dir="ltr" value={d.nameEn} onChange={set('nameEn')} />
        <TextInput label="البريد الرسمي" dir="ltr" value={d.email} onChange={set('email')} />
        <TextInput label="رقم واتساب (دولي بدون +)" dir="ltr" value={d.whatsapp} onChange={set('whatsapp')} hint="مثال: 966566733400" />
        {[0, 1, 2].map((i) => (
          <TextInput key={i} label={`رقم الهاتف ${i + 1}`} dir="ltr" value={d.phones[i] || ''}
            onChange={(e) => { const phones = [...d.phones]; phones[i] = e.target.value; setD({ ...d, phones }); }} />
        ))}
        <TextInput label="النطاق" dir="ltr" value={d.domain} onChange={set('domain')} />
        <TextInput className="md:col-span-2" label="العنوان (عربي)" value={d.addressAr} onChange={set('addressAr')} />
        <TextInput className="md:col-span-2" label="العنوان (إنجليزي)" dir="ltr" value={d.addressEn} onChange={set('addressEn')} />
        <TextInput className="md:col-span-2" label="استعلام الخريطة (Google Maps)" dir="ltr" value={d.mapQuery} onChange={set('mapQuery')} />
        <div className="md:col-span-2 rounded-xl bg-slate-50 p-4 dark:bg-navy-900">
          <Toggle label="تفعيل عرض الأسعار الاسترشادية على الموقع (للخدمات المفعّل لها السعر)" checked={Boolean(d.showPrices)} onChange={(v) => setD({ ...d, showPrices: v })} />
        </div>
      </div>
    </Card>
  );
}
