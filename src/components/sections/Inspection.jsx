import { useState } from 'react';
import { Mail, Gift, Info } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import WhatsAppIcon from '../brand/WhatsAppIcon';
import { Field, FieldError, CheckChip, SentPanel, inputCls, isSaudiMobile, EMAIL, openChannel, focusFirstError } from '../ui/formParts';
import { INSPECTION } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';
import { waHref } from '../../lib/contact';
import { logQuoteRequest } from '../../services/contentService';

const EMPTY = { name: '', phone: '', email: '', facility: '', date: '', period: '', city: '', district: '', mapLink: '', notes: '' };
// Error key → field, in the order the fields appear in the form.
const FIELD_ORDER = [['name', 'i-name'], ['phone', 'i-phone'], ['email', 'i-email'], ['facility', 'i-facility'], ['city', 'i-city'], ['mapLink', 'i-map'], ['systems', '#inspection-form fieldset input[type=checkbox]']];

function validate(f, systems) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'اكتب اسم العميل أو الجهة';
  if (!isSaudiMobile(f.phone)) e.phone = 'رقم جوال سعودي غير صحيح (مثال: 05XXXXXXXX)';
  if (f.email && !EMAIL.test(f.email)) e.email = 'البريد الإلكتروني غير صحيح';
  if (!f.facility) e.facility = 'اختر نوع المنشأة';
  if (!f.city.trim()) e.city = 'اكتب المدينة';
  if (f.mapLink && !/^https?:\/\//.test(f.mapLink.trim())) e.mapLink = 'الرابط يجب أن يبدأ بـ https://';
  if (!systems.length) e.systems = 'اختر نظاماً واحداً على الأقل للفحص';
  return e;
}

export default function Inspection() {
  const { texts, settings } = useSite();
  const [form, setForm] = useState(EMPTY);
  const [systems, setSystems] = useState([]);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(null);

  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value };
    setForm(next);
    if (touched) setErrors(validate(next, systems));
  };
  const toggle = (s) => {
    const next = systems.includes(s) ? systems.filter((x) => x !== s) : [...systems, s];
    setSystems(next);
    if (touched) setErrors(validate(form, next));
  };

  const message = () => [
    `طلب فحص وزيارة ميدانية — ${settings.nameAr}`,
    '',
    `العميل / الجهة: ${form.name}`,
    `الجوال: ${form.phone}`,
    form.email && `البريد: ${form.email}`,
    `نوع المنشأة: ${form.facility}`,
    (form.date || form.period) && `الموعد المفضل: ${[form.date, form.period].filter(Boolean).join(' — ')}`,
    `الموقع: ${[form.city, form.district].filter(Boolean).join(' — ')}`,
    form.mapLink && `رابط الموقع: ${form.mapLink}`,
    '',
    'الأنظمة المطلوب فحصها:',
    ...systems.map((s) => `• ${s}`),
    form.notes && `\nملاحظات: ${form.notes}`,
  ].filter(Boolean).join('\n');

  const submit = (channel) => {
    setTouched(true);
    const e = validate(form, systems);
    setErrors(e);
    if (Object.keys(e).length) {
      focusFirstError(e, FIELD_ORDER);
      return;
    }
    const msg = message();
    logQuoteRequest({
      name: form.name, phone: form.phone, email: form.email || null, sector: form.facility, city: form.city,
      services: systems, channel: 'inspection', notes: `[طلب فحص] ${msg}`,
    });
    const href = openChannel(channel, { whatsapp: settings.whatsapp, email: settings.email, subject: `طلب فحص وزيارة — ${form.name}`, message: msg, waHref });
    setSent({ channel, href });
  };

  const reset = () => { setForm(EMPTY); setSystems([]); setErrors({}); setTouched(false); setSent(null); };

  return (
    <Section id="inspection">
      <div className="mb-4 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          <Gift className="h-4 w-4" /> {texts.inspectionBadge}
        </span>
      </div>
      <SectionHeader title={texts.inspectionTitle} subtitle={texts.inspectionIntro} />
      <div className="mx-auto max-w-5xl">
        {sent ? (
          <SentPanel channel={sent.channel} href={sent.href} email={settings.email} onReset={reset} title="تم تجهيز طلب الفحص" />
        ) : (
          <form id="inspection-form" noValidate onSubmit={(ev) => { ev.preventDefault(); submit('whatsapp'); }}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm dark:border-slate-700 dark:bg-navy-900/50 sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <Field id="i-name" label="اسم العميل / الجهة" required error={errors.name}>
                <input id="i-name" value={form.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} className={inputCls(errors.name)} autoComplete="organization" />
              </Field>
              <Field id="i-phone" label="رقم الجوال" required error={errors.phone}>
                <input id="i-phone" type="tel" dir="ltr" placeholder="05XXXXXXXX" value={form.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} className={`${inputCls(errors.phone)} text-right`} autoComplete="tel" />
              </Field>
              <Field id="i-email" label="البريد الإلكتروني (اختياري)" error={errors.email}>
                <input id="i-email" type="email" dir="ltr" value={form.email} onChange={set('email')} aria-invalid={Boolean(errors.email)} className={`${inputCls(errors.email)} text-right`} autoComplete="email" />
              </Field>
              <Field id="i-facility" label="نوع المنشأة" required error={errors.facility}>
                <select id="i-facility" value={form.facility} onChange={set('facility')} aria-invalid={Boolean(errors.facility)} className={inputCls(errors.facility)}>
                  <option value="">اختر نوع المنشأة</option>
                  {INSPECTION.facilityTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field id="i-date" label="التاريخ المفضل للزيارة">
                <input id="i-date" type="date" value={form.date} onChange={set('date')} className={inputCls()} />
              </Field>
              <Field id="i-period" label="الفترة المفضلة">
                <select id="i-period" value={form.period} onChange={set('period')} className={inputCls()}>
                  <option value="">أي وقت</option>
                  {INSPECTION.periods.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <Field id="i-city" label="المدينة" required error={errors.city}>
                <input id="i-city" value={form.city} onChange={set('city')} aria-invalid={Boolean(errors.city)} className={inputCls(errors.city)} placeholder="جدة" />
              </Field>
              <Field id="i-district" label="الحي / الشارع">
                <input id="i-district" value={form.district} onChange={set('district')} className={inputCls()} />
              </Field>
              <Field id="i-map" label="رابط الموقع على خرائط جوجل (اختياري)" error={errors.mapLink} className="md:col-span-2">
                <input id="i-map" type="url" dir="ltr" value={form.mapLink} onChange={set('mapLink')} aria-invalid={Boolean(errors.mapLink)} className={`${inputCls(errors.mapLink)} text-right`} placeholder="https://maps.app.goo.gl/..." />
              </Field>
            </div>

            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-bold text-navy-900 dark:text-slate-200">الأنظمة المطلوب فحصها <span className="text-brand">*</span></legend>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-invalid={Boolean(errors.systems)} tabIndex={errors.systems ? -1 : undefined}>
                {INSPECTION.systems.map((s) => <CheckChip key={s} checked={systems.includes(s)} onChange={() => toggle(s)}>{s}</CheckChip>)}
              </div>
              <FieldError>{errors.systems}</FieldError>
            </fieldset>

            <Field id="i-notes" label="ملاحظات" className="mt-6">
              <textarea id="i-notes" rows={3} value={form.notes} onChange={set('notes')} className={inputCls()} placeholder="مساحة المنشأة، عدد الطوابق، مشكلة محددة في النظام…" />
            </Field>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg shadow-green-700/20 hover:brightness-95">
                <WhatsAppIcon className="h-5 w-5" /> أرسل طلب الفحص عبر واتساب
              </button>
              <button type="button" onClick={() => submit('email')} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-4 font-bold text-white hover:bg-navy-800 dark:bg-white dark:text-navy-900">
                <Mail className="h-5 w-5" /> إرسال عبر البريد
              </button>
            </div>
            <p className="mt-4 flex items-start justify-center gap-1.5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />{texts.inspectionNote}</p>
          </form>
        )}
      </div>
    </Section>
  );
}
