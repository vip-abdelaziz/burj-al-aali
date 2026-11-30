import { CheckCircle2, FileText, Star } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';

export default function Maintenance() {
  const { collections, texts, requestQuote } = useSite();
  return (
    <Section id="maintenance" alt>
      <SectionHeader eyebrow="عقود الصيانة" title="عقود صيانة دورية (AMC)" subtitle="صيانة وقائية منتظمة تحافظ على جاهزية أنظمتك وتسهّل تجديد تراخيص الدفاع المدني." />
      <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
        {collections.plans.map((p) => (
          <article key={p.id} className={`relative flex flex-col rounded-2xl p-6 shadow-sm transition hover:shadow-xl ${p.featured ? 'bg-navy-900 text-white ring-2 ring-brand md:-my-3 md:py-9' : 'border border-slate-200 bg-white dark:border-slate-700 dark:bg-navy-800'}`}>
            {p.featured && (
              <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white"><Star className="h-3.5 w-3.5 fill-white" /> الأكثر طلباً</span>
            )}
            <span className={`text-xs font-bold ${p.featured ? 'text-red-300' : 'text-brand dark:text-red-300'}`}>{p.tag}</span>
            <h3 className={`mt-2 text-xl font-extrabold ${p.featured ? 'text-white' : 'text-navy-900 dark:text-white'}`}>{p.title}</h3>
            <p className={`mt-2 text-lg font-bold ${p.featured ? 'text-white' : 'text-navy-900 dark:text-white'}`}>{p.price}</p>
            <ul className="mt-4 flex-1 space-y-2.5">
              {p.points.map((pt) => (
                <li key={pt} className={`flex gap-2 text-sm leading-6 ${p.featured ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{pt}</li>
              ))}
            </ul>
            <button type="button" onClick={() => requestQuote(p.id)} className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${p.featured ? 'bg-brand text-white hover:bg-brand-700' : 'border-2 border-brand text-brand hover:bg-brand hover:text-white dark:text-red-300'}`}>
              <FileText className="h-4 w-4" /> {p.cta || 'طلب عرض سعر'}
            </button>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-500 dark:text-slate-400">{texts.maintenanceNote}</p>
    </Section>
  );
}
