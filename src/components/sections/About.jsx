import { Eye, Target, Rocket } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { COMPLIANCE } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';
import { asset } from '../../lib/asset';

export default function About() {
  const { texts } = useSite();
  const pillars = [
    { icon: Eye, title: 'رؤيتنا', text: texts.vision },
    { icon: Rocket, title: 'رسالتنا', text: texts.mission },
    { icon: Target, title: 'أهدافنا', text: texts.goals },
  ];
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 dark:bg-navy-800 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={texts.aboutTitle} title={texts.aboutHeading} subtitle={texts.aboutLead} />
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <figure className="overflow-hidden rounded-2xl shadow-lg">
            <img src={asset('/images/about.jpg')} alt="أعمال مؤسسة برج الأعالي في أنظمة مكافحة الحريق" loading="lazy" className="h-72 w-full object-cover sm:h-96" />
          </figure>
          <div className="space-y-4 text-lg leading-9 text-slate-600 dark:text-slate-300">
            <p>{texts.aboutBody}</p>
            <p>{texts.aboutBody2}</p>
            <p>{texts.aboutSectors}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {COMPLIANCE.map((c) => (
                <span key={c} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-navy-900 dark:bg-navy-900 dark:text-slate-200">{c}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: I, title, text }) => (
            <article key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:border-brand/40 hover:shadow-lg dark:border-slate-700 dark:bg-navy-900/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/15 dark:text-red-300"><I className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-extrabold text-navy-900 dark:text-white">{title}</h3>
              <p className="mt-1 leading-8 text-slate-600 dark:text-slate-300">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
