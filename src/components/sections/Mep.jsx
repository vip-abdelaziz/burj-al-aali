import { Check, Snowflake, Zap, Droplet } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';

const ICONS = [Snowflake, Zap, Droplet];

export default function Mep() {
  const { collections } = useSite();
  return (
    <Section id="mep">
      <SectionHeader eyebrow="أعمال MEP" title="أعمال التكييف والكهرباء والسباكة" subtitle="نكمل منظومة السلامة بأعمال الخدمات الكهروميكانيكية للمنشأة بنفس الفريق ونفس معايير الجودة." />
      <div className="grid gap-5 md:grid-cols-3">
        {collections.mep.map((g, i) => {
          const I = ICONS[i % ICONS.length];
          return (
            <article key={g.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-900">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-navy-800"><I className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-extrabold text-navy-900 dark:text-white">{g.title}</h3>
              <ul className="mt-3 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Check className="h-4 w-4 shrink-0 text-brand" />{it}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
