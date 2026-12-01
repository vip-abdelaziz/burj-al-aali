import { useEffect, useRef, useState } from 'react';
import useFocusTrap from '../../lib/useFocusTrap';
import { X, LogOut, Type, Layers, Briefcase, Settings, Users, Lock, ShieldCheck, Check, Minus, RotateCcw, FileBadge, Wrench, Images, UserSquare2, BadgeCheck } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { can, PERMISSIONS, ROLES } from '../../lib/permissions';
import { resetLocalData } from '../../services/contentService';
import { ConfirmButton } from './ui';
import AdminLogin from './AdminLogin';
import TextsTab from './TextsTab';
import ServicesTab from './ServicesTab';
import ClientsTab from './ClientsTab';
import SettingsTab from './SettingsTab';
import AdminsTab from './AdminsTab';
import { CertsTab, PlansTab, TeamTab, GalleryTab, AccredTab } from './collectionTabs';

const TABS = [
  { id: 'texts', label: 'النصوص', icon: Type, perm: PERMISSIONS.EDIT_TEXTS, Cmp: TextsTab },
  { id: 'services', label: 'الخدمات والأسعار', icon: Layers, perm: PERMISSIONS.EDIT_SERVICES, Cmp: ServicesTab },
  { id: 'certs', label: 'الشهادات والتقارير', icon: FileBadge, perm: PERMISSIONS.EDIT_SERVICES, Cmp: CertsTab },
  { id: 'plans', label: 'عقود الصيانة', icon: Wrench, perm: PERMISSIONS.EDIT_SERVICES, Cmp: PlansTab },
  { id: 'gallery', label: 'أعمالنا (الصور)', icon: Images, perm: PERMISSIONS.EDIT_TEXTS, Cmp: GalleryTab },
  { id: 'clients', label: 'المشاريع والعملاء', icon: Briefcase, perm: PERMISSIONS.ADD_CLIENTS, Cmp: ClientsTab },
  { id: 'accred', label: 'الاعتمادات', icon: BadgeCheck, perm: PERMISSIONS.EDIT_TEXTS, Cmp: AccredTab },
  { id: 'team', label: 'فريق القيادة', icon: UserSquare2, perm: PERMISSIONS.EDIT_TEXTS, Cmp: TeamTab },
  { id: 'settings', label: 'الإعدادات العامة', icon: Settings, perm: PERMISSIONS.EDIT_SETTINGS, Cmp: SettingsTab },
  { id: 'admins', label: 'إدارة المسؤولين', icon: Users, perm: PERMISSIONS.MANAGE_ADMINS, Cmp: AdminsTab },
];

const PERM_LABELS = [
  [PERMISSIONS.EDIT_TEXTS, 'تعديل النصوص'],
  [PERMISSIONS.EDIT_SERVICES, 'تعديل الخدمات والشهادات والعقود وأسعارها'],
  [PERMISSIONS.ADD_CLIENTS, 'إضافة مشاريع وعملاء'],
  [PERMISSIONS.MANAGE_SERVICES, 'إضافة/حذف الخدمات والشهادات والعقود وإظهار الأسعار'],
  [PERMISSIONS.MANAGE_CLIENTS, 'تعديل/حذف العملاء'],
  [PERMISSIONS.MANAGE_TEAM, 'إضافة/حذف أعضاء الفريق وصورهم'],
  [PERMISSIONS.MANAGE_GALLERY, 'إضافة/حذف صور الأعمال'],
  [PERMISSIONS.MANAGE_ACCREDITATIONS, 'إضافة/حذف الاعتمادات'],
  [PERMISSIONS.EDIT_SETTINGS, 'بيانات التواصل والإعدادات'],
  [PERMISSIONS.MANAGE_ADMINS, 'إدارة المسؤولين والصلاحيات'],
];

function Dashboard() {
  const { user, logout, dataMode } = useSite();
  const [tab, setTab] = useState('texts');
  const allowed = TABS.filter((t) => can(user.role, t.perm));
  const active = allowed.find((t) => t.id === tab) || allowed[0];
  const ActiveCmp = active.Cmp;

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-4">
        <div className="rounded-2xl bg-navy-900 p-4 text-white">
          <p className="font-extrabold">{user.name}</p>
          <p className="text-xs text-slate-400" dir="ltr">{user.email}</p>
          <span className={`mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${user.role === 'super_admin' ? 'bg-brand' : 'bg-slate-600'}`}>
            <ShieldCheck className="h-3.5 w-3.5" /> {ROLES[user.role].label}
          </span>
        </div>
        <nav className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="أقسام لوحة التحكم">
          {TABS.map((t) => {
            const ok = can(user.role, t.perm);
            const I = ok ? t.icon : Lock;
            return (
              <button key={t.id} type="button" disabled={!ok} onClick={() => setTab(t.id)} title={ok ? '' : 'متاح للأدمن الأساسي فقط'}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${active.id === t.id ? 'bg-brand text-white' : ok ? 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-navy-800 dark:text-slate-200' : 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-navy-800/50 dark:text-slate-600'}`}>
                <I className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </nav>
        <div className="hidden rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-700 lg:block">
          <p className="mb-2 font-extrabold text-navy-900 dark:text-white">صلاحياتك</p>
          <ul className="space-y-1.5">
            {PERM_LABELS.map(([p, l]) => {
              const ok = can(user.role, p);
              return <li key={p} className={`flex items-center gap-1.5 ${ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'}`}>{ok ? <Check className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}{l}</li>;
            })}
          </ul>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={logout} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 dark:border-slate-600 dark:text-slate-200"><LogOut className="h-4 w-4" /> خروج</button>
          {dataMode === 'local' && user.role === 'super_admin' && (
            <ConfirmButton confirmText="استعادة؟" onConfirm={() => { resetLocalData(); window.location.reload(); }}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-500 hover:text-brand"><RotateCcw className="h-4 w-4" /> استعادة الافتراضي</ConfirmButton>
          )}
        </div>
      </aside>
      <div className="min-w-0"><ActiveCmp key={active.id} /></div>
    </div>
  );
}

export default function AdminPortal() {
  const { adminOpen, setAdminOpen, user } = useSite();
  const panelRef = useRef(null);
  useFocusTrap(panelRef, adminOpen);

  useEffect(() => {
    if (!adminOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setAdminOpen(false);
    document.addEventListener('keydown', onKey);
    // Keep the dashboard out of search engines while it is open.
    const robots = document.querySelector('meta[name="robots"]');
    const prevRobots = robots?.getAttribute('content');
    robots?.setAttribute('content', 'noindex, nofollow');
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      if (robots && prevRobots) robots.setAttribute('content', prevRobots);
    };
  }, [adminOpen, setAdminOpen]);

  if (!adminOpen) return null;
  return (
    <div ref={panelRef} className="fixed inset-0 z-[70] overflow-y-auto bg-slate-100 dark:bg-navy-900" role="dialog" aria-modal="true" aria-label="لوحة تحكم الإدارة">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-navy-800 sm:px-6">
        <h2 className="font-extrabold text-navy-900 dark:text-white">لوحة التحكم <span className="text-sm font-semibold text-slate-500">— برج الأعالي</span></h2>
        <button type="button" onClick={() => setAdminOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-900" aria-label="إغلاق لوحة التحكم"><X className="h-5 w-5" /></button>
      </header>
      <div className="mx-auto max-w-7xl p-4 sm:p-6">{user ? <Dashboard /> : <AdminLogin />}</div>
    </div>
  );
}
