import { FileText } from 'lucide-react';
import WhatsAppIcon from '../brand/WhatsAppIcon';
import { useSite } from '../../context/SiteContext';
import { CTA_BAND } from '../../data/companyData';
import { waHref, DEFAULT_WA_MESSAGE } from '../../lib/contact';

export default function CtaBand() {
  const { texts, settings, requestQuote } = useSite();
  return (
    <section className="bg-gradient-to-l from-brand-700 to-brand-500 py-16 text-center text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold md:text-3xl">{texts.ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/90">{texts.ctaText}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => requestQuote()} className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-bold text-brand hover:bg-red-50">
            <FileText className="h-5 w-5" /> {CTA_BAND.primary}
          </button>
          <a href={waHref(settings.whatsapp, DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-7 py-3.5 font-bold text-white hover:bg-navy-800">
            <WhatsAppIcon className="h-5 w-5" /> {CTA_BAND.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
