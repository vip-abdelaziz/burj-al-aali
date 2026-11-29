import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Loader2, Save, Lock } from 'lucide-react';

export const inputCls = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-navy-900 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:border-slate-700 dark:bg-navy-900 dark:text-white dark:disabled:bg-navy-800';

export function TextInput({ label, hint, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">{label}</span>
      <input className={inputCls} {...props} />
      {hint && <span className="mt-1 block text-[11px] text-slate-500">{hint}</span>}
    </label>
  );
}

export function TextArea({ label, rows = 3, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">{label}</span>
      <textarea rows={rows} className={inputCls} {...props} />
    </label>
  );
}

export function Toggle({ label, checked, onChange, disabled }) {
  return (
    <label className={`inline-flex items-center gap-2 text-sm font-semibold ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} text-slate-700 dark:text-slate-200`}>
      <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-brand' : 'bg-slate-300 dark:bg-slate-600'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'right-[22px]' : 'right-0.5'}`} />
      </button>
      {label}
    </label>
  );
}

export function Status({ status }) {
  if (!status) return null;
  const ok = status.type === 'ok';
  const Icon = ok ? CheckCircle2 : AlertTriangle;
  return (
    <p role="status" className={`flex items-center gap-1.5 text-sm font-semibold ${ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
      <Icon className="h-4 w-4" /> {status.text}
    </p>
  );
}

// Wraps an async action with busy + success/error status reporting.
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const run = async (fn, okText = 'تم الحفظ بنجاح') => {
    setBusy(true);
    setStatus(null);
    try {
      await fn();
      setStatus({ type: 'ok', text: okText });
      setTimeout(() => setStatus(null), 3000);
    } catch (e) {
      setStatus({ type: 'error', text: e.message });
    } finally {
      setBusy(false);
    }
  };
  return { busy, status, run };
}

export function SaveButton({ busy, children = 'حفظ التغييرات', ...props }) {
  return (
    <button type="button" disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-60" {...props}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {children}
    </button>
  );
}

export function Card({ title, children, actions }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-navy-800">
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h3 className="font-extrabold text-navy-900 dark:text-white">{title}</h3>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function LockedNote({ text = 'هذا القسم متاح للأدمن الأساسي فقط.' }) {
  return (
    <p className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
      <Lock className="h-3.5 w-3.5" /> {text}
    </p>
  );
}

// Two-step inline confirmation (native confirm() is blocked in sandboxed previews).
export function ConfirmButton({ onConfirm, confirmText = 'تأكيد؟', className = '', children, disabled, title }) {
  const [armed, setArmed] = useState(false);
  if (armed) {
    return (
      <span className="inline-flex items-center gap-1">
        <button type="button" onClick={() => { setArmed(false); onConfirm(); }} className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white">{confirmText}</button>
        <button type="button" onClick={() => setArmed(false)} className="rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500">إلغاء</button>
      </span>
    );
  }
  return <button type="button" disabled={disabled} title={title} onClick={() => setArmed(true)} className={className}>{children}</button>;
}
