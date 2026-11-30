import { useState } from 'react';
import { ChevronLeft, FileText, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Icon from '../ui/Icon';
import Modal from '../ui/Modal';
import { useSite } from '../../context/SiteContext';

export const priceVisible = (settings, s) => settings.showPrices && s.showPrice && String(s.referencePrice || '').trim();

function PriceTag({ service }) {
  return (
    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
      سعر استرشادي يبدأ من <span dir="ltr">{service.referencePrice}</span> ر.س
    </p>
  );
}

export default function Services() {
  const { services, settings, requestQuote } = useSite();
  const [active, setActive] = useState(null);

  const quote = (id) => { setActive(null); requestQuote(id); };

  return (
    <section id="services" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-navy-900 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="خدماتنا وأنظمتنا" title="منظومات حماية متكاملة من التصميم حتى الصيانة"
          subtitle="نوفر حلولاً هندسية مطابقة للكود السعودي SBC ومعايير NFPA، مع عروض أسعار مخصصة حسب طبيعة منشأتك ومساحتها." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.id} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl dark:border-slate-700 dark:bg-navy-800">
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white dark:bg-brand/15 dark:text-red-300">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <span className="text-4xl font-black text-slate-100 dark:text-navy-700" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold leading-8 text-navy-900 dark:text-white">{s.title}</h3>
              <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400" dir="ltr">{s.titleEn}</p>
              <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-300">{s.summary}</p>
              {priceVisible(settings, s) && <div className="mt-3"><PriceTag service={s} /></div>}
              <div className="mt-6 flex gap-2">
                <button onClick={() => quote(s.id)} className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-brand px-3 py-3 text-sm font-bold text-white transition hover:bg-brand-700">
                  <FileText className="h-4 w-4" /> طلب عرض سعر
                </button>
                <button onClick={() => setActive(s)} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 px-3 py-3 text-sm font-bold text-navy-900 transition hover:border-navy-900 dark:border-slate-600 dark:text-white dark:hover:border-white">
                  التفاصيل <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal open={Boolean(active)} onClose={() => setActive(null)} title={active?.title || ''} labelledBy="service-modal-title">
        {active && (
          <div>
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white"><Icon name={active.icon} className="h-7 w-7" /></span>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400" dir="ltr">{active.titleEn}</p>
            </div>
            <p className="mt-5 leading-8 text-slate-700 dark:text-slate-300">{active.summary}</p>
            <h4 className="mt-6 font-extrabold text-navy-900 dark:text-white">المواصفات الفنية ونطاق العمل</h4>
            <ul className="mt-3 space-y-3">
              {active.specs.map((sp) => (
                <li key={sp} className="flex gap-3 rounded-xl bg-slate-50 p-3 text-slate-700 dark:bg-navy-900 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> {sp}
                </li>
              ))}
            </ul>
            {priceVisible(settings, active) && <div className="mt-5"><PriceTag service={active} /></div>}
            <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">جميع الأعمال مطابقة لاشتراطات الدفاع المدني والكود السعودي SBC ومعايير NFPA.</p>
            <button onClick={() => quote(active.id)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 font-bold text-white hover:bg-brand-700">
              <FileText className="h-5 w-5" /> طلب عرض سعر لهذه الخدمة
            </button>
          </div>
        )}
      </Modal>
    </section>
  );
}
