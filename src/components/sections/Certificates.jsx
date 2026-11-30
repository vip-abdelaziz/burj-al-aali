import { CheckCircle2, FileText } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';

export default function Certificates() {
  const { collections, requestQuote } = useSite();
  return (
    <Section id="certs" alt>
      <SectionHeader eyebrow="الشهادات والتقارير" title="شهادات وتقارير سلامة معتمدة" subtitle="إصدار شهادات أدوات السلامة وتقارير الفحص الفني المطلوبة للبلدية والدفاع المدني." />
      <div className="grid gap-6 md:grid-cols-3">
        {collections.certificates.map((c) => (
          <article key={c.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-navy-800">
            <span className="self-start rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand dark:bg-brand/15 dark:text-red-300">{c.tag}</span>
            <h3 className="mt-4 text-lg font-extrabold leading-8 text-navy-900 dark:text-white">{c.title}</h3>
            {c.showPrice && c.price && (
              <p className="mt-3 text-navy-900 dark:text-white">
                <span className="text-3xl font-black text-brand dark:text-red-400">{c.price}</span> <span className="text-sm text-slate-500 dark:text-slate-400">{c.unit}</span>
              </p>
            )}
            <ul className="mt-4 flex-1 space-y-2.5">
              {c.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{p}</li>
              ))}
            </ul>
            <button type="button" onClick={() => requestQuote(c.id)} className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-700">
              <FileText className="h-4 w-4" /> {c.cta || 'طلب عرض سعر'}
            </button>
          </article>
        ))}
      </div>
    </Section>
  );
}
