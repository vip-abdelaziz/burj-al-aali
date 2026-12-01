import { AlertCircle, CheckCircle2 } from 'lucide-react';

// Shared pieces for the public forms (quote request + inspection request).
export const SA_PHONE = /^(?:\+?966|0)?5\d{8}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isSaudiMobile = (v) => SA_PHONE.test(String(v).replace(/[\s-]/g, ''));

export const inputCls = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:ring-2 dark:bg-navy-900 dark:text-white ${err ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-brand focus:ring-brand/20 dark:border-slate-700'}`;

export function FieldError({ children }) {
  if (!children) return null;
  return <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400"><AlertCircle className="h-3.5 w-3.5" />{children}</p>;
}

export function Field({ label, error, required, children, id, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-navy-900 dark:text-slate-200">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      {children}
      <FieldError>{error}</FieldError>
    </div>
  );
}

export function CheckChip({ checked, onChange, children }) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition ${checked ? 'border-brand bg-brand-50 text-brand dark:bg-brand/15 dark:text-red-200' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300'}`}>
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 accent-[#C8102E]" />
      {children}
    </label>
  );
}

// Shown after a form opens WhatsApp / the mail app, with a manual link in case it was blocked.
export function SentPanel({ channel, href, email, onReset, title = 'تم تجهيز طلبك بنجاح' }) {
  return (
    <div className="animate-fade-up rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
      <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
      <h3 className="mt-4 text-2xl font-extrabold text-navy-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        {channel === 'email' ? `أكمل الإرسال من برنامج البريد إلى ${email}.` : 'أكمل الإرسال من نافذة واتساب التي تم فتحها.'} سيتواصل معك فريقنا قريباً.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={href} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-brand px-6 py-3 font-bold text-white">
          {channel === 'email' ? 'لم يُفتح البريد؟ اضغط هنا' : 'اضغط هنا وافتح واتساب'}
        </a>
        <button type="button" onClick={onReset} className="rounded-xl bg-navy-900 px-6 py-3 font-bold text-white dark:bg-white dark:text-navy-900">طلب جديد</button>
      </div>
    </div>
  );
}

// Moves keyboard focus to the first field with an error. Works from the same click that
// found the errors: it uses the fresh validation result, not the (not yet re-rendered) DOM.
// `fields` lists [errorKey, elementId | selector] in on-screen order.
export function focusFirstError(errors, fields) {
  const hit = fields.find(([key]) => errors[key]);
  if (!hit) return;
  const [, target] = hit;
  const el = target.startsWith('#') || target.includes(' ') ? document.querySelector(target) : document.getElementById(target);
  el?.focus();
}

// Opens WhatsApp (new tab) or the mail app and returns the link used.
export function openChannel(channel, { whatsapp, email, subject, message, waHref }) {
  const href = channel === 'email'
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
    : waHref(whatsapp, message);
  if (channel === 'email') window.location.href = href;
  else window.open(href, '_blank', 'noopener');
  return href;
}
