import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ArrowUp, ArrowDown, ImagePlus, Loader2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { saveCollection, uploadImage, newId } from '../../services/contentService';
import { COLLECTIONS } from '../../services/collections';
import { can } from '../../lib/permissions';
import { asset } from '../../lib/asset';
import { Card, TextInput, TextArea, Toggle, SaveButton, Status, useAction, LockedNote, ConfirmButton } from './ui';

// One generic editor for every list section (certificates, plans, MEP, team, gallery,
// accreditations). Field types: text | textarea | list (one line per item) | image | toggle.
// Editors can change only the collection's `editorFields`; add / delete / reorder / other
// fields need the manage permission — the same rules the service layer and RLS enforce.

function ImageField({ label, value, onChange, disabled, folder, perm, user }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try { onChange(await uploadImage(user, file, folder, perm)); } catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  return (
    <div className="md:col-span-2">
      <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">{label}</span>
      <div className="flex flex-wrap items-center gap-4">
        <div className="h-24 w-24 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-navy-900">
          {value && <img src={asset(value)} alt="" className="h-full w-full object-cover" />}
        </div>
        {!disabled && (
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:border-brand hover:text-brand dark:border-slate-600 dark:text-slate-200">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />} {value ? 'تغيير الصورة' : 'رفع صورة'}
            <input type="file" accept="image/*" className="sr-only" onChange={pick} disabled={busy} />
          </label>
        )}
        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
      </div>
    </div>
  );
}

export default function CollectionTab({ collectionKey, title, fields, newItem, itemLabel, imageFolder, lockedNote }) {
  const { collections, setCollection, user } = useSite();
  const cfg = COLLECTIONS[collectionKey];
  const saved = collections[collectionKey];
  const [draft, setDraft] = useState(saved);
  const [open, setOpen] = useState(saved[0]?.id);
  const { busy, status, run } = useAction();
  const manager = can(user.role, cfg.managePerm);
  const editable = (key) => manager || cfg.editorFields.includes(key);

  const update = (id, patch) => setDraft((d) => d.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const move = (idx, dir) => setDraft((d) => {
    const next = [...d];
    [next[idx], next[idx + dir]] = [next[idx + dir], next[idx]];
    return next;
  });
  const add = () => { const item = { id: newId(collectionKey), ...newItem() }; setDraft((d) => [...d, item]); setOpen(item.id); };
  const remove = (id) => setDraft((d) => d.filter((x) => x.id !== id));
  const save = () => run(async () => {
    const next = await saveCollection(user, collectionKey, draft, saved);
    setCollection(collectionKey, next);
    setDraft(next);
  });

  const renderField = (item, f) => {
    const disabled = !editable(f.key);
    const common = { label: f.label, disabled, dir: f.ltr ? 'ltr' : undefined };
    switch (f.type) {
      case 'textarea':
        return <TextArea key={f.key} {...common} className="md:col-span-2" rows={3} value={item[f.key] || ''} onChange={(e) => update(item.id, { [f.key]: e.target.value })} />;
      case 'list':
        return (
          <TextArea key={f.key} {...common} className="md:col-span-2" rows={4} label={`${f.label} (سطر لكل بند)`} value={(item[f.key] || []).join('\n')}
            onChange={(e) => update(item.id, { [f.key]: e.target.value.split('\n').filter((l, i, arr) => l.trim() || i === arr.length - 1) })} />
        );
      case 'image':
        return <ImageField key={f.key} label={f.label} value={item[f.key]} disabled={disabled} folder={imageFolder} perm={cfg.managePerm} user={user} onChange={(url) => update(item.id, { [f.key]: url })} />;
      case 'toggle':
        return <div key={f.key} className="md:col-span-2"><Toggle label={f.label} checked={Boolean(item[f.key])} disabled={disabled} onChange={(v) => update(item.id, { [f.key]: v })} /></div>;
      default:
        return <TextInput key={f.key} {...common} value={item[f.key] || ''} onChange={(e) => update(item.id, { [f.key]: e.target.value })} />;
    }
  };

  const imageKey = fields.find((f) => f.type === 'image')?.key;

  return (
    <Card title={title}
      actions={<div className="flex flex-wrap items-center gap-3"><Status status={status} />
        {manager && <button type="button" onClick={add} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold dark:border-slate-600 dark:text-white"><Plus className="h-4 w-4" /> إضافة</button>}
        <SaveButton busy={busy} onClick={save} /></div>}>
      {!manager && <div className="mb-4"><LockedNote text={lockedNote} /></div>}
      {!draft.length && <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-600">لا توجد عناصر بعد. اضغط «إضافة» لإنشاء أول عنصر.</p>}
      <ol className="space-y-3">
        {draft.map((item, idx) => (
          <li key={item.id} className="rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 p-3">
              {manager && (
                <span className="flex flex-col">
                  <button type="button" disabled={idx === 0} onClick={() => move(idx, -1)} className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-navy-900" aria-label="تحريك لأعلى"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" disabled={idx === draft.length - 1} onClick={() => move(idx, 1)} className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-navy-900" aria-label="تحريك لأسفل"><ArrowDown className="h-3.5 w-3.5" /></button>
                </span>
              )}
              {imageKey && item[imageKey] && <img src={asset(item[imageKey])} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />}
              <button type="button" onClick={() => setOpen(open === item.id ? null : item.id)} className="flex min-w-0 flex-1 items-center gap-2 text-right">
                <span className="text-xs font-bold text-slate-400" dir="ltr">{idx + 1}</span>
                <span className="truncate font-bold text-navy-900 dark:text-white">{itemLabel(item) || 'عنصر بدون عنوان'}</span>
                <ChevronDown className={`mr-auto h-4 w-4 shrink-0 text-slate-400 transition ${open === item.id ? 'rotate-180' : ''}`} />
              </button>
              {manager && (
                <ConfirmButton title="حذف" confirmText="حذف؟" onConfirm={() => remove(item.id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40">
                  <Trash2 className="h-4 w-4" />
                </ConfirmButton>
              )}
            </div>
            {open === item.id && (
              <div className="grid gap-4 border-t border-slate-200 p-4 dark:border-slate-700 md:grid-cols-2">
                {fields.map((f) => renderField(item, f))}
              </div>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-slate-500">التغييرات (بما فيها الحذف وإعادة الترتيب) لا تظهر على الموقع إلا بعد الضغط على «حفظ التغييرات».</p>
    </Card>
  );
}
