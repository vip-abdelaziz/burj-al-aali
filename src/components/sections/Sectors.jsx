import SectionHeader from '../ui/SectionHeader';
import Icon from '../ui/Icon';
import { SECTORS } from '../../data/companyData';

export default function Sectors() {
  return (
    <section id="sectors" className="scroll-mt-20 bg-white py-20 dark:bg-navy-800 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="القطاعات المستهدفة" title="حلول مصممة لطبيعة كل منشأة"
          subtitle="نخدم الشركات وأصحاب المنشآت في جميع مناطق المملكة بأنظمة تراعي مستوى الخطورة ومتطلبات كل قطاع." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((s) => (
            <article key={s.title} className="group relative overflow-hidden rounded-2xl border border-slate-200 p-7 transition hover:border-transparent hover:bg-navy-900 hover:shadow-2xl dark:border-slate-700 dark:hover:bg-navy-900">
              <span className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-brand/5 transition group-hover:bg-brand/20" aria-hidden="true" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white transition group-hover:bg-brand dark:bg-navy-900 dark:group-hover:bg-brand">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h3 className="relative mt-5 text-xl font-extrabold text-navy-900 transition group-hover:text-white dark:text-white">{s.title}</h3>
              <p className="relative mt-2 leading-7 text-slate-600 transition group-hover:text-slate-300 dark:text-slate-300">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
