// Data & auth service layer.
// - With Supabase env keys → reads/writes Supabase tables (RLS enforces roles server-side).
// - Without keys → reactive local fallback persisted in localStorage (demo mode).
// Every mutation also checks RBAC client-side so the UI and data layer agree.

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { assertCan, PERMISSIONS, EDITOR_SERVICE_FIELDS, can } from '../lib/permissions';
import { DEFAULT_SETTINGS, DEFAULT_TEXTS, DEFAULT_SERVICES, DEFAULT_CLIENTS, DEMO_ADMINS } from '../data/companyData';

export const mode = isSupabaseConfigured ? 'supabase' : 'local';

/* ----------------------------- local storage ----------------------------- */
const LS_KEY = 'burj-cms-v1';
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

const localDefaults = () => ({
  settings: DEFAULT_SETTINGS,
  texts: DEFAULT_TEXTS,
  services: DEFAULT_SERVICES,
  clients: DEFAULT_CLIENTS,
  admins: DEMO_ADMINS,
});

/* ------------------------------ row mappers ------------------------------ */
const serviceFromRow = (r) => ({
  id: r.id,
  icon: r.icon,
  title: r.title,
  titleEn: r.title_en,
  summary: r.summary,
  specs: r.specs || [],
  referencePrice: r.reference_price ?? '',
  showPrice: r.show_price,
  sortOrder: r.sort_order,
});
const serviceToRow = (s, i) => ({
  id: s.id,
  icon: s.icon,
  title: s.title,
  title_en: s.titleEn,
  summary: s.summary,
  specs: s.specs,
  reference_price: s.referencePrice === '' ? null : s.referencePrice,
  show_price: Boolean(s.showPrice),
  ...(i !== undefined ? { sort_order: i } : {}),
});
const adminFromRow = (r) => ({ id: r.email, name: r.full_name, email: r.email, role: r.role });

const unwrap = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

/* --------------------------------- load --------------------------------- */
export async function loadAll() {
  if (mode === 'local') {
    const d = localDefaults();
    const s = readLocal();
    return {
      settings: { ...d.settings, ...s.settings },
      texts: { ...d.texts, ...s.texts },
      services: s.services || d.services,
      clients: s.clients || d.clients,
      admins: s.admins || d.admins,
    };
  }
  const [content, services, clients] = await Promise.all([
    supabase.from('site_content').select('key, value'),
    supabase.from('services_products').select('*').order('sort_order'),
    supabase.from('projects_clients').select('*').order('created_at'),
  ]);
  const kv = Object.fromEntries((unwrap(content) || []).map((r) => [r.key, r.value]));
  const svc = unwrap(services) || [];
  const cl = unwrap(clients) || [];
  return {
    settings: { ...DEFAULT_SETTINGS, ...kv.settings },
    texts: { ...DEFAULT_TEXTS, ...kv.texts },
    services: svc.length ? svc.map(serviceFromRow) : DEFAULT_SERVICES,
    clients: cl.length ? cl : DEFAULT_CLIENTS,
    admins: [],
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

/* ---------------------------- services/products --------------------------- */
// Editors may only change whitelisted fields of an existing service.
export function sanitizeServiceUpdate(actor, current, next) {
  if (can(actor?.role, PERMISSIONS.MANAGE_SERVICES)) return next;
  assertCan(actor, PERMISSIONS.EDIT_SERVICES);
  const allowed = Object.fromEntries(EDITOR_SERVICE_FIELDS.map((f) => [f, next[f]]));
  return { ...current, ...allowed };
}

export async function saveServices(actor, services, previous) {
  assertCan(actor, PERMISSIONS.EDIT_SERVICES);
  const prevById = Object.fromEntries(previous.map((s) => [s.id, s]));
  const isManager = can(actor.role, PERMISSIONS.MANAGE_SERVICES);
  const added = services.filter((s) => !prevById[s.id]);
  const removed = previous.filter((p) => !services.some((s) => s.id === p.id));
  if (!isManager && (added.length || removed.length)) assertCan(actor, PERMISSIONS.MANAGE_SERVICES);
  const safe = services.map((s) => (prevById[s.id] ? sanitizeServiceUpdate(actor, prevById[s.id], s) : s));

  if (mode === 'local') {
    writeLocal({ services: safe });
    return safe;
  }
  if (isManager) {
    if (removed.length) unwrap(await supabase.from('services_products').delete().in('id', removed.map((r) => r.id)));
    unwrap(await supabase.from('services_products').upsert(safe.map(serviceToRow)));
  } else {
    // Editors: plain UPDATEs of whitelisted columns (RLS forbids them INSERT/upsert).
    const changed = safe.filter((s) => JSON.stringify(s) !== JSON.stringify(prevById[s.id]));
    for (const s of changed) {
      const { title, title_en, summary, specs, reference_price } = serviceToRow(s);
      unwrap(await supabase.from('services_products').update({ title, title_en, summary, specs, reference_price }).eq('id', s.id));
    }
  }
  return safe;
}

export const newService = () => ({
  id: uid(),
  icon: 'ShieldCheck',
  title: 'خدمة جديدة',
  titleEn: 'New Service',
  summary: '',
  specs: [],
  referencePrice: '',
  showPrice: false,
});

/* ----------------------------- projects/clients ---------------------------- */
export async function addClient(actor, client, list) {
  assertCan(actor, PERMISSIONS.ADD_CLIENTS);
  const row = { id: uid(), featured: false, city: '', ...client };
  if (mode === 'local') {
    const next = [...list, row];
    writeLocal({ clients: next });
    return next;
  }
  const inserted = unwrap(await supabase.from('projects_clients').insert(row).select().single());
  return [...list, inserted];
}

export async function updateClient(actor, client, list) {
  assertCan(actor, PERMISSIONS.MANAGE_CLIENTS);
  const next = list.map((c) => (c.id === client.id ? client : c));
  if (mode === 'local') writeLocal({ clients: next });
  else unwrap(await supabase.from('projects_clients').update(client).eq('id', client.id));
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
    await supabase.from('quote_requests').insert(payload);
  } catch {
    /* non-blocking */
  }
}

/* --------------------------------- reset --------------------------------- */
export function resetLocalData() {
  try { localStorage.removeItem(LS_KEY); } catch { /* ignore */ }
}
