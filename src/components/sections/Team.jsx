import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';
import { asset } from '../../lib/asset';

export default function Team() {
  const { collections } = useSite();
  return (
    <Section id="team">
      <SectionHeader eyebrow="فريق القيادة" title="الفريق الذي يقود برج الأعالي" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {collections.team.map((m) => (
          <article key={m.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm dark:border-slate-700 dark:bg-navy-900">
            <div className="aspect-square bg-slate-100 dark:bg-navy-800">
              {m.photoUrl && <img src={asset(m.photoUrl)} alt={m.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-extrabold text-navy-900 dark:text-white">{m.name}</h3>
              <p className="mt-1 text-sm font-bold text-brand dark:text-red-300">{m.role}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{m.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
