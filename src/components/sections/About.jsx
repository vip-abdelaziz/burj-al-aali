import { Eye, Target, Rocket } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Icon from '../ui/Icon';
import { STRENGTHS, COMPLIANCE } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';

export default function About() {
  const { texts } = useSite();
  const pillars = [
    { icon: Eye, title: 'رؤيتنا', text: texts.vision },
    { icon: Rocket, title: 'رسالتنا', text: texts.mission },
    { icon: Target, title: 'أهدافنا', text: texts.goals },
  ];
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 dark:bg-navy-800 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader center={false} eyebrow={texts.aboutTitle} title="شريك سعودي موثوق في حماية المنشآت" />
            <p className="-mt-6 text-lg leading-9 text-slate-600 dark:text-slate-300">{texts.aboutBody}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {COMPLIANCE.map((c) => (
                <span key={c} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-navy-900 dark:bg-navy-900 dark:text-slate-200">{c}</span>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {pillars.map(({ icon: I, title, text }) => (
              <article key={title} className="flex gap-4 rounded-2xl border border-slate-200 p-6 transition hover:border-brand/40 hover:shadow-lg dark:border-slate-700 dark:bg-navy-900/40">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/15 dark:text-red-300"><I className="h-6 w-6" /></span>
                <div>
                  <h3 className="text-lg font-extrabold text-navy-900 dark:text-white">{title}</h3>
                  <p className="mt-1 leading-8 text-slate-600 dark:text-slate-300">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="mb-8 text-center text-2xl font-extrabold text-navy-900 dark:text-white">ما يميزنا</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => (
              <article key={s.title} className="group rounded-2xl bg-navy-900 p-6 text-white transition hover:-translate-y-1 hover:shadow-2xl dark:bg-navy-900">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand transition group-hover:scale-110"><Icon name={s.icon} /></span>
                <h4 className="mt-5 text-lg font-extrabold">{s.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-300">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
