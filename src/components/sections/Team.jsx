import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';
import { asset } from '../../lib/asset';

export default function Team() {
  const { collections } = useSite();
  return (
    <Section id="team">
      <SectionHeader eyebrow="فريق القيادة" title="الفريق الذي يقود برج الأعالي" />
      <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5 max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 max-lg:[&>*:last-child:nth-child(odd)]:mx-auto max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.375rem)] sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.625rem)]">
        {collections.team.map((m) => (
          <article key={m.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm dark:border-slate-700 dark:bg-navy-900">
            <div className="aspect-square w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-navy-800">
              {m.photoUrl && <img src={asset(m.photoUrl)} alt={m.name} loading="lazy" decoding="async" className="h-full w-full object-cover object-[center_top]" />}
            </div>
            <div className="flex flex-1 flex-col p-3 sm:p-5">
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
