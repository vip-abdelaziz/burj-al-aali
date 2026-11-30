import { BadgeCheck } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';

export default function Accreditations() {
  const { collections, texts } = useSite();
  return (
    <Section id="accred" alt>
      <SectionHeader eyebrow="الشهادات والاعتمادات" title="مؤسسة نظامية معتمدة" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {collections.accreditations.map((a) => (
          <article key={a.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-800">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/15 dark:text-red-300"><BadgeCheck className="h-6 w-6" /></span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">{a.status}</span>
            </div>
            <h3 className="mt-4 font-extrabold text-navy-900 dark:text-white">{a.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{a.text}</p>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-500 dark:text-slate-400">{texts.accreditationsNote}</p>
    </Section>
  );
}
