import { MapPin, Phone, Mail, ExternalLink, Clock } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import WhatsAppIcon from '../brand/WhatsAppIcon';
import { useSite } from '../../context/SiteContext';
import { telHref, waHref, mapsEmbed, mapsLink, DEFAULT_WA_MESSAGE } from '../../lib/contact';

export default function Contact() {
  const { settings } = useSite();
  return (
    <section id="contact" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-navy-900 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="تواصل معنا" title="مقرنا الرئيسي في جدة — وخدماتنا في كل المملكة" />
        <div className="grid gap-6 lg:grid-cols-5">
          <address className="not-italic lg:col-span-2">
            <div className="h-full rounded-3xl bg-navy-900 p-7 text-white shadow-xl dark:bg-navy-800">
              <h3 className="text-xl font-extrabold">{settings.nameAr}</h3>
              <p className="mt-1 text-xs font-bold text-red-300" dir="ltr">{settings.nameEn}</p>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand"><MapPin className="h-5 w-5" /></span>
                  <div><p className="text-sm font-bold">العنوان</p><p className="mt-1 text-sm leading-7 text-slate-300">{settings.addressAr}</p><p className="text-xs text-slate-400" dir="ltr">{settings.addressEn}</p></div>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand"><Phone className="h-5 w-5" /></span>
                  <div>
                    <p className="text-sm font-bold">الهاتف / واتساب</p>
                    {settings.phones.map((p) => <a key={p} href={telHref(p)} dir="ltr" className="mt-1 block text-right text-sm text-slate-300 hover:text-white">{p}</a>)}
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand"><Mail className="h-5 w-5" /></span>
                  <div><p className="text-sm font-bold">البريد الإلكتروني</p><a href={`mailto:${settings.email}`} className="mt-1 block text-sm text-slate-300 hover:text-white">{settings.email}</a></div>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand"><Clock className="h-5 w-5" /></span>
                  <div><p className="text-sm font-bold">أوقات العمل</p><p className="mt-1 text-sm text-slate-300">السبت – الخميس · واستجابة للطوارئ على مدار الساعة</p></div>
                </li>
              </ul>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a href={waHref(settings.whatsapp, DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold"><WhatsAppIcon className="h-5 w-5" /> واتساب</a>
                <a href={mapsLink(settings.mapQuery)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 py-3 text-sm font-bold hover:bg-white/10"><ExternalLink className="h-4 w-4" /> فتح في خرائط Google</a>
              </div>
            </div>
          </address>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 lg:col-span-3">
            <iframe title="موقع مؤسسة برج الأعالي — جدة، حي العزيزية، شارع غرناطة" src={mapsEmbed(settings.mapQuery)}
              className="h-[380px] w-full lg:h-full lg:min-h-[520px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>
    </section>
  );
}
