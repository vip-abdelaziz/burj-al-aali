import { MapPin, Phone, Mail, ExternalLink, Clock } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import WhatsAppIcon from '../brand/WhatsAppIcon';
import { useSite } from '../../context/SiteContext';
import { telHref, waHref, mapsLink, DEFAULT_WA_MESSAGE } from '../../lib/contact';

function InfoItem({ icon: I, title, children }) {
  return (
    <li className="flex gap-3 rounded-2xl bg-white/5 p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand"><I className="h-5 w-5" /></span>
      <div className="min-w-0">
        <p className="text-sm font-bold">{title}</p>
        {children}
      </div>
    </li>
  );
}

export default function Contact() {
  const { settings, texts } = useSite();
  return (
    <section id="contact" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-navy-900 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="تواصل معنا" title="مقرنا الرئيسي في جدة — وخدماتنا في كل المملكة" />
        <address className="not-italic">
          <div className="rounded-3xl bg-navy-900 p-6 text-white shadow-xl dark:bg-navy-800 sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-extrabold sm:text-2xl">{settings.nameAr}</h3>
                <p className="mt-1 text-xs font-bold text-red-300" dir="ltr">{settings.nameEn}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 md:w-auto md:shrink-0">
                <a href={waHref(settings.whatsapp, DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold"><WhatsAppIcon className="h-5 w-5" /> واتساب</a>
                <a href={settings.mapsUrl || mapsLink(settings.addressAr)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy-900 hover:bg-slate-100"><MapPin className="h-4 w-4 text-brand" /> موقعنا على خرائط جوجل <ExternalLink className="h-3.5 w-3.5" /></a>
              </div>
            </div>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              <InfoItem icon={MapPin} title="العنوان">
                <p className="mt-1 text-sm leading-7 text-slate-300">{settings.addressAr}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400" dir="ltr">{settings.addressEn}</p>
              </InfoItem>
              <InfoItem icon={Clock} title="أوقات العمل">
                <p className="mt-1 text-sm leading-7 text-slate-300">{texts.workingHours}</p>
              </InfoItem>
              <InfoItem icon={Phone} title="الهاتف / واتساب">
                <a href={telHref(settings.phones[0])} dir="ltr" className="mt-1 block whitespace-nowrap text-right text-sm text-slate-300 hover:text-white">{settings.phones[0]}</a>
              </InfoItem>
              <InfoItem icon={Mail} title="البريد الإلكتروني">
                <a href={`mailto:${settings.email}`} className="mt-1 block break-all text-sm text-slate-300 hover:text-white">{settings.email}</a>
              </InfoItem>
            </ul>
          </div>
        </address>
      </div>
    </section>
  );
}
