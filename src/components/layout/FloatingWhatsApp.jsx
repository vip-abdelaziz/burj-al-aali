import WhatsAppIcon from '../brand/WhatsAppIcon';
import { useSite } from '../../context/SiteContext';
import { waHref, DEFAULT_WA_MESSAGE } from '../../lib/contact';

export default function FloatingWhatsApp() {
  const { settings } = useSite();
  return (
    <a href={waHref(settings.whatsapp, DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب" className="group fixed bottom-5 left-5 z-40 sm:bottom-6 sm:left-6">
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-wa-pulse" aria-hidden="true" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/30 transition group-hover:scale-110">
        <WhatsAppIcon className="h-8 w-8" />
      </span>
      <span className="pointer-events-none absolute bottom-1/2 left-full ml-3 hidden translate-y-1/2 whitespace-nowrap rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:block dark:bg-white dark:text-navy-900">
        تواصل معنا عبر واتساب
      </span>
    </a>
  );
}
