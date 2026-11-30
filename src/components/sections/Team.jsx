import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';
import { asset } from '../../lib/asset';

export default function Team() {
  const { collections } = useSite();
  return (
    <Section id="team">
      <SectionHeader eyebrow="فريق القيادة" title="الفريق الذي يقود برج الأعالي" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5 max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 max-lg:[&>*:last-child:nth-child(odd)]:mx-auto max-lg:[&>*:last-child:nth-child(odd)]:w-1/2">
        {collections.team.map((m) => (
          <article key={m.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm dark:border-slate-700 dark:bg-navy-900">
            <div className="aspect-square bg-slate-100 dark:bg-navy-800">
              {m.photoUrl && <img src={asset(m.photoUrl)} alt={m.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
            </div>
            <div className="p-3 sm:p-5">
              <h3 className="text-base font-extrabold text-navy-900 dark:text-white sm:text-lg">{m.name}</h3>
              <p className="mt-1 text-xs font-bold text-brand dark:text-red-300 sm:text-sm">{m.role}</p>
              <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-sm sm:leading-7">{m.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
