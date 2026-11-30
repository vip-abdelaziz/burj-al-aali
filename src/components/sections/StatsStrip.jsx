import { useSite } from '../../context/SiteContext';

export default function StatsStrip() {
  const { texts } = useSite();
  const stats = texts.statsStrip || [];
  return (
    <section className="bg-white pt-12 dark:bg-navy-800" aria-label="أرقام المؤسسة">
      <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 sm:px-6 md:grid-cols-4 md:gap-4">
        {stats.map((s) => (
          <li key={`${s.value}-${s.label}`} className="rounded-xl border border-slate-200 bg-white px-3 py-5 text-center shadow-sm dark:border-slate-700 dark:bg-navy-900">
            <p dir="auto" className="text-2xl font-extrabold text-brand dark:text-red-400 md:text-3xl">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
