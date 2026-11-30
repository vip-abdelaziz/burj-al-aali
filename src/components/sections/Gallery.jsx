import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';
import { asset } from '../../lib/asset';

export default function Gallery() {
  const { collections } = useSite();
  return (
    <Section id="work">
      <SectionHeader eyebrow="أعمالنا" title="من مشاريعنا المنفذة" subtitle="صور حقيقية من مواقع عملائنا: مضخات الحريق وشبكات الإطفاء والإنذار وأنظمة الغاز." />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {collections.gallery.map((g) => (
          <li key={g.id}>
            <figure className="group overflow-hidden rounded-xl bg-slate-100 shadow-sm dark:bg-navy-900">
              <div className="aspect-square overflow-hidden">
                <img src={asset(g.imageUrl)} alt={g.caption} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="px-3 py-2.5 text-xs font-semibold leading-5 text-slate-700 dark:text-slate-300 sm:text-sm">{g.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
