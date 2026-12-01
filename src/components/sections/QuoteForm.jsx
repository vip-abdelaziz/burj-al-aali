import { useState } from 'react';
import { Send, Mail } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import WhatsAppIcon from '../brand/WhatsAppIcon';
import { Field, FieldError, CheckChip, SentPanel, inputCls, isSaudiMobile, EMAIL, openChannel, focusFirstError } from '../ui/formParts';
import { SECTORS, KSA_REGIONS, FACILITY_SIZES } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';
import { waHref } from '../../lib/contact';
import { logQuoteRequest } from '../../services/contentService';

const EMPTY = { name: '', company: '', phone: '', email: '', sector: '', region: '', city: '', size: '', notes: '' };
// Error key → field, in the order the fields appear in the form.
const FIELD_ORDER = [['name', 'q-name'], ['phone', 'q-phone'], ['email', 'q-email'], ['sector', 'q-sector'], ['size', 'q-size'], ['region', 'q-region'], ['services', '#quote-form fieldset input[type=checkbox]']];

function validate(f, selected) {
  const e = {};
  if (f.name.trim().length < 3) e.name = 'يرجى إدخال الاسم (3 أحرف على الأقل)';
  if (!isSaudiMobile(f.phone)) e.phone = 'رقم جوال سعودي غير صحيح (مثال: 05XXXXXXXX)';
  if (f.email && !EMAIL.test(f.email)) e.email = 'البريد الإلكتروني غير صحيح';
  if (!f.sector) e.sector = 'اختر قطاع المنشأة';
  if (!f.region) e.region = 'اختر المنطقة';
  if (!f.size) e.size = 'اختر مساحة المنشأة';
  if (!selected.length) e.services = 'اختر خدمة أو شهادة أو عقد صيانة واحداً على الأقل';
  return e;
}

export default function QuoteForm() {
  const { collections, selectedServices, setSelectedServices, settings, texts } = useSite();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(null);

  // Everything a visitor can ask a price for, grouped as on the page.
  const groups = [
    { title: 'الخدمات والأنظمة', items: collections.services },
    { title: 'الشهادات والتقارير', items: collections.certificates },
    { title: 'عقود الصيانة', items: collections.plans },
  ];
  const allItems = groups.flatMap((g) => g.items);

  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value };
    setForm(next);
    if (touched) setErrors(validate(next, selectedServices));
  };
  const toggle = (id) => {
    const next = selectedServices.includes(id) ? selectedServices.filter((s) => s !== id) : [...selectedServices, id];
    setSelectedServices(next);
    if (touched) setErrors(validate(form, next));
  };

  const buildMessage = () => {
    const names = allItems.filter((s) => selectedServices.includes(s.id)).map((s) => `• ${s.title}`).join('\n');
    return [
      `طلب عرض سعر — ${settings.nameAr}`,
      '',
      `الاسم: ${form.name}`,
      form.company && `الجهة / الشركة: ${form.company}`,
      `الجوال: ${form.phone}`,
      form.email && `البريد: ${form.email}`,
      `القطاع: ${form.sector}`,
      `المنطقة: ${form.region}${form.city ? ` — ${form.city}` : ''}`,
      `مساحة المنشأة: ${form.size}`,
      '',
      'المطلوب:',
      names,
      form.notes && `\nملاحظات: ${form.notes}`,
    ].filter(Boolean).join('\n');
  };

  const submit = (channel) => {
    setTouched(true);
    const e = validate(form, selectedServices);
    setErrors(e);
    if (Object.keys(e).length) {
      focusFirstError(e, FIELD_ORDER);
      return;
    }
    const message = buildMessage();
    logQuoteRequest({ ...form, services: selectedServices, channel });
    const href = openChannel(channel, { whatsapp: settings.whatsapp, email: settings.email, subject: `طلب عرض سعر — ${form.company || form.name}`, message, waHref });
    setSent({ channel, href });
  };

  const reset = () => { setForm(EMPTY); setSelectedServices([]); setErrors({}); setTouched(false); setSent(null); };

  return (
    <section id="quote" className="scroll-mt-20 bg-white py-20 dark:bg-navy-800 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="طلب عرض سعر" title="احصل على عرض سعر مخصص لمنشأتك" subtitle={texts.quoteIntro} />

        {sent ? (
          <SentPanel channel={sent.channel} href={sent.href} email={settings.email} onReset={reset} />
        ) : (
          <form id="quote-form" noValidate onSubmit={(e) => { e.preventDefault(); submit('whatsapp'); }}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm dark:border-slate-700 dark:bg-navy-900/50 sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <Field id="q-name" label="الاسم الكامل" required error={errors.name}>
                <input id="q-name" value={form.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} className={inputCls(errors.name)} autoComplete="name" />
              </Field>
              <Field id="q-company" label="اسم الجهة / الشركة">
                <input id="q-company" value={form.company} onChange={set('company')} className={inputCls()} autoComplete="organization" />
              </Field>
              <Field id="q-phone" label="رقم الجوال" required error={errors.phone}>
                <input id="q-phone" type="tel" dir="ltr" placeholder="05XXXXXXXX" value={form.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} className={`${inputCls(errors.phone)} text-right`} autoComplete="tel" />
              </Field>
              <Field id="q-email" label="البريد الإلكتروني" error={errors.email}>
                <input id="q-email" type="email" dir="ltr" value={form.email} onChange={set('email')} aria-invalid={Boolean(errors.email)} className={`${inputCls(errors.email)} text-right`} autoComplete="email" />
              </Field>
              <Field id="q-sector" label="قطاع المنشأة" required error={errors.sector}>
                <select id="q-sector" value={form.sector} onChange={set('sector')} aria-invalid={Boolean(errors.sector)} className={inputCls(errors.sector)}>
                  <option value="">اختر القطاع</option>
                  {SECTORS.map((s) => <option key={s.title}>{s.title}</option>)}
                  <option>أخرى</option>
                </select>
              </Field>
              <Field id="q-size" label="مساحة المنشأة" required error={errors.size}>
                <select id="q-size" value={form.size} onChange={set('size')} aria-invalid={Boolean(errors.size)} className={inputCls(errors.size)}>
                  <option value="">اختر المساحة</option>
                  {FACILITY_SIZES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field id="q-region" label="المنطقة" required error={errors.region}>
                <select id="q-region" value={form.region} onChange={set('region')} aria-invalid={Boolean(errors.region)} className={inputCls(errors.region)}>
                  <option value="">اختر المنطقة</option>
                  {KSA_REGIONS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </Field>
              <Field id="q-city" label="المدينة / الحي">
                <input id="q-city" value={form.city} onChange={set('city')} className={inputCls()} />
              </Field>
            </div>

            <fieldset className="mt-6" aria-invalid={Boolean(errors.services)} tabIndex={errors.services ? -1 : undefined}>
              <legend className="mb-2 text-sm font-bold text-navy-900 dark:text-slate-200">ما الذي تحتاجه؟ <span className="text-brand">*</span></legend>
              <div className="space-y-4">
                {groups.filter((g) => g.items.length).map((g) => (
                  <div key={g.title}>
                    <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">{g.title}</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {g.items.map((s) => <CheckChip key={s.id} checked={selectedServices.includes(s.id)} onChange={() => toggle(s.id)}>{s.title}</CheckChip>)}
                    </div>
                  </div>
                ))}
              </div>
              <FieldError>{errors.services}</FieldError>
            </fieldset>

            <Field id="q-notes" label="تفاصيل إضافية" className="mt-6">
              <textarea id="q-notes" rows={4} value={form.notes} onChange={set('notes')} placeholder="عدد الطوابق، طبيعة النشاط، وجود مخططات معتمدة، موعد التنفيذ المتوقع…" className={inputCls()} />
            </Field>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg shadow-green-700/20 transition hover:brightness-95">
                <WhatsAppIcon className="h-5 w-5" /> أرسل طلبك عبر واتساب
              </button>
              <button type="button" onClick={() => submit('email')} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-4 font-bold text-white transition hover:bg-navy-800 dark:bg-white dark:text-navy-900">
                <Mail className="h-5 w-5" /> إرسال عبر البريد
              </button>
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500 dark:text-slate-400">
              <Send className="h-3.5 w-3.5" /> يصل طلبك مباشرة إلى فريق المبيعات على <span dir="ltr">{settings.email}</span>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
