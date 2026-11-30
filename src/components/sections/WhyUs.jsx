import { Award, Zap, Cpu, ShieldCheck } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useSite } from '../../context/SiteContext';

const ICONS = [Award, Zap, Cpu, ShieldCheck];

export default function WhyUs() {
  const { texts } = useSite();
  return (
    <Section id="why">
      <SectionHeader eyebrow="لماذا برج الأعالي" title="ما الذي يميزنا" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {(texts.whyUs || []).map((w, i) => {
          const I = ICONS[i % ICONS.length];
          return (
            <article key={w.title} className="group rounded-2xl bg-navy-900 p-6 text-white transition hover:-translate-y-1 hover:shadow-2xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand transition group-hover:scale-110"><I className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-extrabold">{w.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{w.text}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
