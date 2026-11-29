import { useState } from 'react';
import { Send, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import WhatsAppIcon from '../brand/WhatsAppIcon';
import { SECTORS, KSA_REGIONS, FACILITY_SIZES } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';
import { waHref } from '../../lib/contact';
import { logQuoteRequest } from '../../services/contentService';

const EMPTY = { name: '', company: '', phone: '', email: '', sector: '', region: '', city: '', size: '', notes: '' };
const SA_PHONE = /^(?:\+?966|0)?5\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f, services) {
  const e = {};
  if (f.name.trim().length < 3) e.name = 'يرجى إدخال الاسم (3 أحرف على الأقل)';
  if (!SA_PHONE.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'رقم جوال سعودي غير صحيح (مثال: 05XXXXXXXX)';
  if (f.email && !EMAIL.test(f.email)) e.email = 'البريد الإلكتروني غير صحيح';
  if (!f.sector) e.sector = 'اختر قطاع المنشأة';
  if (!f.region) e.region = 'اختر المنطقة';
  if (!f.size) e.size = 'اختر مساحة المنشأة';
  if (!services.length) e.services = 'اختر نظاماً أو خدمة واحدة على الأقل';
  return e;
}

const inputCls = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:ring-2 dark:bg-navy-900 dark:text-white ${err ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-brand focus:ring-brand/20 dark:border-slate-700'}`;

function Field({ label, error, required, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-navy-900 dark:text-slate-200">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400"><AlertCircle className="h-3.5 w-3.5" />{error}</p>}
    </div>
  );
}

export default function QuoteForm() {
  const { services, selectedServices, setSelectedServices, settings, texts } = useSite();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState('');
  const [sentHref, setSentHref] = useState('');

  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value };
    setForm(next);
    if (touched) setErrors(validate(next, selectedServices));
  };
  const toggleService = (id) => {
    const next = selectedServices.includes(id) ? selectedServices.filter((s) => s !== id) : [...selectedServices, id];
    setSelectedServices(next);
    if (touched) setErrors(validate(form, next));
  };

  const buildMessage = () => {
    const names = services.filter((s) => selectedServices.includes(s.id)).map((s) => `• ${s.title}`).join('\n');
    return [
      `طلب تسعيرة — ${settings.nameAr}`,
      '',
      `الاسم: ${form.name}`,
      form.company && `الجهة / الشركة: ${form.company}`,
      `الجوال: ${form.phone}`,
      form.email && `البريد: ${form.email}`,
      `القطاع: ${form.sector}`,
      `المنطقة: ${form.region}${form.city ? ` — ${form.city}` : ''}`,
      `مساحة المنشأة: ${form.size}`,
      '',
      'الأنظمة / الخدمات المطلوبة:',
      names,
      form.notes && `\nملاحظات: ${form.notes}`,
    ].filter(Boolean).join('\n');
  };

  const submit = (channel) => {
    setTouched(true);
    const e = validate(form, selectedServices);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById('quote-form')?.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const message = buildMessage();
    logQuoteRequest({ ...form, services: selectedServices, channel });
    const href = channel === 'whatsapp'
      ? waHref(settings.whatsapp, message)
      : `mailto:${settings.email}?subject=${encodeURIComponent(`طلب تسعيرة — ${form.company || form.name}`)}&body=${encodeURIComponent(message)}`;
    if (channel === 'whatsapp') window.open(href, '_blank', 'noopener');
    else window.location.href = href;
    setSentHref(href);
    setSent(channel);
  };

  const reset = () => { setSentHref(''); setForm(EMPTY); setSelectedServices([]); setErrors({}); setTouched(false); setSent(''); };

  return (
    <section id="quote" className="scroll-mt-20 bg-white py-20 dark:bg-navy-800 md:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="طلب تسعيرة" title="احصل على عرض سعر مخصص لمنشأتك" subtitle={texts.quoteIntro} />

        {sent ? (
          <div className="animate-fade-up rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
            <h3 className="mt-4 text-2xl font-extrabold text-navy-900 dark:text-white">تم تجهيز طلبك بنجاح</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              {sent === 'whatsapp' ? 'أكمل الإرسال من نافذة واتساب التي تم فتحها.' : `أكمل الإرسال من برنامج البريد إلى ${settings.email}.`} سيتواصل معك فريقنا قريباً.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={sentHref} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-brand px-6 py-3 font-bold text-white">
                {sent === 'whatsapp' ? 'لم تُفتح واتساب؟ اضغط هنا' : 'لم يُفتح البريد؟ اضغط هنا'}
              </a>
              <button onClick={reset} className="rounded-xl bg-navy-900 px-6 py-3 font-bold text-white dark:bg-white dark:text-navy-900">طلب جديد</button>
            </div>
          </div>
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

            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-bold text-navy-900 dark:text-slate-200">الأنظمة / الخدمات المطلوبة <span className="text-brand">*</span></legend>
              <div className="grid gap-2 sm:grid-cols-2" aria-invalid={Boolean(errors.services)} tabIndex={errors.services ? -1 : undefined}>
                {services.map((s) => {
                  const on = selectedServices.includes(s.id);
                  return (
                    <label key={s.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition ${on ? 'border-brand bg-brand-50 text-brand dark:bg-brand/15 dark:text-red-200' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300'}`}>
                      <input type="checkbox" checked={on} onChange={() => toggleService(s.id)} className="h-4 w-4 accent-[#C8102E]" />
                      {s.title}
                    </label>
                  );
                })}
              </div>
              {errors.services && <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400"><AlertCircle className="h-3.5 w-3.5" />{errors.services}</p>}
            </fieldset>

            <div className="mt-6">
              <Field id="q-notes" label="تفاصيل إضافية">
                <textarea id="q-notes" rows={4} value={form.notes} onChange={set('notes')} placeholder="عدد الطوابق، طبيعة النشاط، وجود مخططات معتمدة، موعد التنفيذ المتوقع…" className={inputCls()} />
              </Field>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg shadow-green-700/20 transition hover:brightness-95">
                <WhatsAppIcon className="h-5 w-5" /> إرسال عبر واتساب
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
