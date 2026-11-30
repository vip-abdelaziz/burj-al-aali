import { Mail, MapPin, Phone, Lock } from 'lucide-react';
import Logo from '../brand/Logo';
import { COMPLIANCE } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';
import { telHref } from '../../lib/contact';

const FOOTER_LINKS = [
  { href: '#about', label: 'من نحن' },
  { href: '#services', label: 'خدماتنا' },
  { href: '#certs', label: 'الشهادات والتقارير' },
  { href: '#inspection', label: 'طلب فحص مجاني' },
  { href: '#maintenance', label: 'عقود الصيانة' },
  { href: '#work', label: 'أعمالنا' },
  { href: '#clients', label: 'عملاؤنا' },
  { href: '#accred', label: 'الاعتمادات' },
  { href: '#team', label: 'فريق القيادة' },
  { href: '#quote', label: 'طلب عرض سعر' },
  { href: '#contact', label: 'تواصل معنا' },
];

export default function Footer() {
  const { settings, texts, setAdminOpen } = useSite();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-slate-300 dark:bg-[#0B1120]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Logo inverted />
          <p className="mt-5 max-w-md leading-8 text-slate-400">{texts.footerAbout}</p>
          <p className="mt-4 text-sm font-bold text-white">{texts.heroTitle}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {COMPLIANCE.map((c) => <span key={c} className="rounded-md border border-slate-700 px-2.5 py-1 text-xs font-bold text-slate-300">{c}</span>)}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-extrabold text-white">روابط سريعة</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {FOOTER_LINKS.map((l) => <li key={l.href}><a href={l.href} className="transition hover:text-brand-500">{l.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-extrabold text-white">تواصل معنا</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{settings.addressAr}</li>
            <li><a href={telHref(settings.phones[0])} className="flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4 text-brand-500" /><span dir="ltr">{settings.phones[0]}</span></a></li>
            <li><a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4 text-brand-500" />{settings.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} {settings.nameAr} — <a href={`https://${settings.domain}`} className="hover:text-slate-300" dir="ltr">{settings.domain}</a>. جميع الحقوق محفوظة.</p>
          <p className="hidden md:block">أعمالنا مطابقة لاشتراطات الدفاع المدني والكود السعودي SBC ومعايير NFPA.</p>
          <button onClick={() => setAdminOpen(true)} className="inline-flex items-center gap-1 text-slate-600 transition hover:text-slate-300">
            <Lock className="h-3 w-3" /> دخول الإدارة
          </button>
        </div>
      </div>
    </footer>
  );
}
