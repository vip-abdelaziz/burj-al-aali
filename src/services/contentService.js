// Data & auth service layer.
// - With Supabase env keys → reads/writes Supabase tables (RLS enforces roles server-side).
// - Without keys → reactive local fallback persisted in localStorage (demo mode).
// Every mutation also checks RBAC client-side so the UI and data layer agree.

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { assertCan, PERMISSIONS, can } from '../lib/permissions';
import { DEFAULT_SETTINGS, DEFAULT_TEXTS, DEFAULT_CLIENTS, DEMO_ADMINS } from '../data/companyData';
import { COLLECTIONS, COLLECTION_KEYS, toRow, fromRow, editorColumns } from './collections';

export const mode = isSupabaseConfigured ? 'supabase' : 'local';

/* ----------------------------- local storage ----------------------------- */
const LS_KEY = 'burj-cms-v2';
const LS_SESSION = 'burj-cms-session';

const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || {};
  } catch {
    return {};
  }
};
const writeLocal = (patch) => {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ ...readLocal(), ...patch }));
  } catch {
    /* storage unavailable (private mode / sandbox) — state stays in memory */
  }
};
const uid = () => (globalThis.crypto?.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`);

const clientFromRow = (r) => ({ ...r, sortOrder: r.sort_order ?? 0 });
const clientToRow = ({ sortOrder, ...c }) => ({ ...c, category: c.category || null, sort_order: sortOrder ?? 0 });
const adminFromRow = (r) => ({ id: r.email, name: r.full_name, email: r.email, role: r.role });

const unwrap = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

/* --------------------------------- load --------------------------------- */
export async function loadAll() {
  if (mode === 'local') {
    const s = readLocal();
    return {
      settings: { ...DEFAULT_SETTINGS, ...s.settings },
      texts: { ...DEFAULT_TEXTS, ...s.texts },
      clients: s.clients || DEFAULT_CLIENTS,
      admins: s.admins || DEMO_ADMINS,
      ...Object.fromEntries(COLLECTION_KEYS.map((k) => [k, s[k] || COLLECTIONS[k].defaults])),
    };
  }
  const [content, clients, ...lists] = await Promise.all([
    supabase.from('site_content').select('key, value'),
    supabase.from('projects_clients').select('*').order('sort_order').order('created_at'),
    ...COLLECTION_KEYS.map((k) => supabase.from(COLLECTIONS[k].table).select('*').order('sort_order')),
  ]);
  const kv = Object.fromEntries((unwrap(content) || []).map((r) => [r.key, r.value]));
  const cl = unwrap(clients) || [];
  return {
    settings: { ...DEFAULT_SETTINGS, ...kv.settings },
    texts: { ...DEFAULT_TEXTS, ...kv.texts },
    clients: cl.length ? cl.map(clientFromRow) : DEFAULT_CLIENTS,
    admins: [],
    // A table that is still empty falls back to the built-in content.
    ...Object.fromEntries(COLLECTION_KEYS.map((k, i) => {
      const rows = unwrap(lists[i]) || [];
      return [k, rows.length ? rows.map((r) => fromRow(COLLECTIONS[k], r)) : COLLECTIONS[k].defaults];
    })),
  };
}

/* --------------------------------- auth --------------------------------- */
export async function signIn(email, password) {
  if (mode === 'local') {
    const { admins } = await loadAll();
    const user = admins.find((a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
    if (!user) throw new Error('بيانات الدخول غير صحيحة');
    const session = { id: user.id, name: user.name, email: user.email, role: user.role };
    try { sessionStorage.setItem(LS_SESSION, JSON.stringify(session)); } catch { /* ignore */ }
    return session;
  }
  unwrap(await supabase.auth.signInWithPassword({ email: email.trim(), password }));
  const profile = await fetchProfile(email.trim());
  if (!profile) {
    await supabase.auth.signOut();
    throw new Error('هذا الحساب غير مسجل كمسؤول في لوحة التحكم');
  }
  return profile;
}

async function fetchProfile(email) {
  const rows = unwrap(await supabase.from('admin_profiles').select('*').ilike('email', email).limit(1));
  return rows?.[0] ? adminFromRow(rows[0]) : null;
}

export async function restoreSession() {
  if (mode === 'local') {
    try { return JSON.parse(sessionStorage.getItem(LS_SESSION)); } catch { return null; }
  }
  const { data } = await supabase.auth.getSession();
  const email = data?.session?.user?.email;
  return email ? fetchProfile(email) : null;
}

export async function signOut() {
  if (mode === 'local') {
    try { sessionStorage.removeItem(LS_SESSION); } catch { /* ignore */ }
    return;
  }
  await supabase.auth.signOut();
}

/* ------------------------------ site content ----------------------------- */
export async function saveTexts(actor, texts) {
  assertCan(actor, PERMISSIONS.EDIT_TEXTS);
  if (mode === 'local') return writeLocal({ texts });
  unwrap(await supabase.from('site_content').upsert({ key: 'texts', value: texts, updated_by: actor.email }));
}

export async function saveSettings(actor, settings) {
  assertCan(actor, PERMISSIONS.EDIT_SETTINGS);
  if (mode === 'local') return writeLocal({ settings });
  unwrap(await supabase.from('site_content').upsert({ key: 'settings', value: settings, updated_by: actor.email }));
}

/* --------------------------- editable collections -------------------------- */
// Generic save for services, certificates, plans, team, gallery, accreditations.
// Editors may only change whitelisted fields of existing items; adding, deleting and
// reordering need the collection's manage permission. RLS mirrors this server-side.
export async function saveCollection(actor, key, items, previous) {
  const cfg = COLLECTIONS[key];
  assertCan(actor, cfg.editPerm);
  const isManager = can(actor.role, cfg.managePerm);
  const prevById = Object.fromEntries(previous.map((p) => [p.id, p]));
  const added = items.filter((i) => !prevById[i.id]);
  const removed = previous.filter((p) => !items.some((i) => i.id === p.id));
  const reordered = items.some((i, idx) => previous[idx]?.id !== i.id);
  if (!isManager && (added.length || removed.length || reordered)) assertCan(actor, cfg.managePerm);

  const safe = isManager
    ? items.map((i, idx) => ({ ...i, sortOrder: idx }))
    : items.map((i) => ({ ...prevById[i.id], ...Object.fromEntries(cfg.editorFields.map((f) => [f, i[f]])) }));

  if (mode === 'local') {
    writeLocal({ [key]: safe });
    return safe;
  }
  if (isManager) {
    if (removed.length) unwrap(await supabase.from(cfg.table).delete().in('id', removed.map((r) => r.id)));
    unwrap(await supabase.from(cfg.table).upsert(safe.map((i) => toRow(cfg, i))));
  } else {
    // Editors: plain UPDATEs of whitelisted columns (RLS forbids them INSERT/upsert).
    const cols = editorColumns(cfg);
    for (const i of safe.filter((x) => JSON.stringify(x) !== JSON.stringify(prevById[x.id]))) {
      const row = toRow(cfg, i);
      unwrap(await supabase.from(cfg.table).update(Object.fromEntries(cols.map((c) => [c, row[c] ?? null]))).eq('id', i.id));
    }
  }
  return safe;
}

export const saveServices = (actor, services, previous) => saveCollection(actor, 'services', services, previous);

export const newId = (prefix) => `${prefix}-${uid().slice(0, 8)}`;

export const newService = () => ({
  id: newId('svc'),
  icon: 'ShieldCheck',
  title: 'خدمة جديدة',
  titleEn: 'New Service',
  summary: '',
  specs: [],
  referencePrice: '',
  showPrice: false,
});

/* --------------------------------- images -------------------------------- */
// Shrinks a photo in the browser (keeps localStorage small in demo mode and uploads fast).
function compressImage(file, maxSide = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('تعذر معالجة الصورة'))), 'image/jpeg', quality);
    };
    img.onerror = () => reject(new Error('الملف ليس صورة صالحة'));
    img.src = URL.createObjectURL(file);
  });
}

const blobToDataUrl = (blob) => new Promise((resolve) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.readAsDataURL(blob);
});

// Returns a URL to store on the item. Supabase: public URL in the `site-images` bucket.
export async function uploadImage(actor, file, folder, permission) {
  assertCan(actor, permission);
  if (!file?.type?.startsWith('image/')) throw new Error('اختر ملف صورة (JPG أو PNG)');
  const blob = await compressImage(file);
  if (mode === 'local') return blobToDataUrl(blob);
  const path = `${folder}/${uid()}.jpg`;
  unwrap(await supabase.storage.from('site-images').upload(path, blob, { contentType: 'image/jpeg', upsert: false }));
  return supabase.storage.from('site-images').getPublicUrl(path).data.publicUrl;
}

/* ----------------------------- projects/clients ---------------------------- */
export async function addClient(actor, client, list) {
  assertCan(actor, PERMISSIONS.ADD_CLIENTS);
  const sortOrder = list.reduce((m, c) => Math.max(m, c.sortOrder ?? 0), -1) + 1;
  const row = { id: newId('cl'), featured: false, city: '', project: '', ...client, sortOrder };
  if (mode === 'local') {
    const next = [...list, row];
    writeLocal({ clients: next });
    return next;
  }
  const inserted = unwrap(await supabase.from('projects_clients').insert(clientToRow(row)).select().single());
  return [...list, clientFromRow(inserted)];
}

export async function updateClient(actor, client, list) {
  assertCan(actor, PERMISSIONS.MANAGE_CLIENTS);
  const next = list.map((c) => (c.id === client.id ? client : c));
  if (mode === 'local') writeLocal({ clients: next });
  else unwrap(await supabase.from('projects_clients').update(clientToRow(client)).eq('id', client.id));
  return next;
}

export async function deleteClient(actor, id, list) {
  assertCan(actor, PERMISSIONS.MANAGE_CLIENTS);
  const next = list.filter((c) => c.id !== id);
  if (mode === 'local') writeLocal({ clients: next });
  else unwrap(await supabase.from('projects_clients').delete().eq('id', id));
  return next;
}

/* --------------------------------- admins -------------------------------- */
export async function listAdmins(actor) {
  assertCan(actor, PERMISSIONS.MANAGE_ADMINS);
  if (mode === 'local') return (await loadAll()).admins;
  return (unwrap(await supabase.from('admin_profiles').select('*').order('created_at')) || []).map(adminFromRow);
}

// In Supabase mode this registers the email as an admin profile; the person then
// signs in with a Supabase Auth account for that email (invite it from the
// Supabase dashboard → Authentication → Users → Invite).
export async function addAdmin(actor, admin, list) {
  assertCan(actor, PERMISSIONS.MANAGE_ADMINS);
  if (list.some((a) => a.email.toLowerCase() === admin.email.toLowerCase())) throw new Error('هذا البريد مسجل مسبقاً');
  if (mode === 'local') {
    const next = [...list, { id: uid(), ...admin }];
    writeLocal({ admins: next });
    return next;
  }
  unwrap(await supabase.from('admin_profiles').insert({ email: admin.email, full_name: admin.name, role: admin.role }));
  return [...list, { id: admin.email, name: admin.name, email: admin.email, role: admin.role }];
}

export async function updateAdminRole(actor, id, role, list) {
  assertCan(actor, PERMISSIONS.MANAGE_ADMINS);
  const target = list.find((a) => a.id === id);
  guardLastSuper(list, target, role);
  const next = list.map((a) => (a.id === id ? { ...a, role } : a));
  if (mode === 'local') writeLocal({ admins: next });
  else unwrap(await supabase.from('admin_profiles').update({ role }).eq('email', target.email));
  return next;
}

export async function removeAdmin(actor, id, list) {
  assertCan(actor, PERMISSIONS.MANAGE_ADMINS);
  const target = list.find((a) => a.id === id);
  if (target?.email === actor.email) throw new Error('لا يمكنك حذف حسابك الحالي');
  guardLastSuper(list, target, null);
  const next = list.filter((a) => a.id !== id);
  if (mode === 'local') writeLocal({ admins: next });
  else unwrap(await supabase.from('admin_profiles').delete().eq('email', target.email));
  return next;
}

function guardLastSuper(list, target, newRole) {
  const supers = list.filter((a) => a.role === 'super_admin');
  if (target?.role === 'super_admin' && newRole !== 'super_admin' && supers.length <= 1) {
    throw new Error('يجب أن يبقى أدمن أساسي واحد على الأقل');
  }
}

/* ------------------------------ quote requests ----------------------------- */
// Stores the RFQ (best-effort) so it appears in Supabase; never blocks WhatsApp/email.
export async function logQuoteRequest(payload) {
  if (mode !== 'supabase') return;
  try {
    // supabase-js reports failures in `error` instead of throwing.
    const { error } = await supabase.from('quote_requests').insert(payload);
    if (error) console.error('[quote_requests] حفظ الطلب في Supabase فشل:', error.message, error);
  } catch (e) {
    // Network failure: still non-blocking for the visitor (WhatsApp / email already opened).
    console.error('[quote_requests] تعذر الاتصال بـ Supabase:', e);
  }
}

/* --------------------------------- reset --------------------------------- */
export function resetLocalData() {
  try { localStorage.removeItem(LS_KEY); } catch { /* ignore */ }
}
