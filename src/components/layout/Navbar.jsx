import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, FileText } from 'lucide-react';
import Logo from '../brand/Logo';
import { NAV_LINKS } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';

export default function Navbar() {
  const { theme, toggleTheme, requestQuote } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeLabel = theme === 'dark' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن';

  return (
    <header className={`sticky top-0 z-50 border-b transition-all ${scrolled ? 'border-slate-200 bg-white/90 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-navy-900/90' : 'border-transparent bg-white dark:bg-navy-900'}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-20 lg:px-8" aria-label="التنقل الرئيسي">
        <a href="#home" aria-label="برج الأعالي — الرئيسية"><Logo /></a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button onClick={() => requestQuote()} className="hidden items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-700 sm:inline-flex">
            <FileText className="h-4 w-4" /> طلب تسعيرة
          </button>
          <button onClick={() => setOpen((o) => !o)} className="rounded-xl p-2.5 text-navy-900 hover:bg-slate-100 dark:text-white dark:hover:bg-navy-800 lg:hidden" aria-expanded={open} aria-label="القائمة">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-2 dark:border-slate-800 dark:bg-navy-900 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand dark:text-slate-200 dark:hover:bg-navy-800">{l.label}</a>
              </li>
            ))}
          </ul>
          <button onClick={() => { setOpen(false); requestQuote(); }} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 font-bold text-white">
            <FileText className="h-4 w-4" /> طلب تسعيرة
          </button>
        </div>
      )}
    </header>
  );
}
