import { useMemo, useState } from 'react';
import { Search, Star, MapPin, Building2 } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { CLIENT_CATEGORIES } from '../../data/companyData';
import { useSite } from '../../context/SiteContext';

const categoryLabel = (id) => CLIENT_CATEGORIES.find((c) => c.id === id)?.label || '';

export default function Clients() {
  const { clients } = useSite();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    // Order is the company profile's order (clients list as stored) — intentionally not re-sorted.
    return clients.filter((c) => (cat === 'all' || c.category === cat) && (!term || `${c.name} ${c.city || ''}`.toLowerCase().includes(term)));
  }, [clients, cat, q]);

  const countFor = (id) => (id === 'all' ? clients.length : clients.filter((c) => c.category === id).length);

  return (
    <section id="clients" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-navy-900 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="عملاؤنا ومشاريعنا" title="ثقة كبرى الجهات والشركات في المملكة"
          subtitle={`أكثر من ${clients.length >= 70 ? 70 : clients.length} عميل وشريك نجاح من الجهات الحكومية والبنوك والمنشآت الطبية والفندقية والصناعية في مختلف مناطق المملكة.`} />

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0" role="tablist" aria-label="تصفية حسب القطاع">
            {CLIENT_CATEGORIES.map((c) => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${cat === c.id ? 'bg-brand text-white shadow-md shadow-brand/30' : 'bg-white text-slate-700 hover:text-brand dark:bg-navy-800 dark:text-slate-300'}`}>
                {c.label} <span className="opacity-70">({countFor(c.id)})</span>
              </button>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">ابحث عن عميل</span>
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم العميل أو المدينة…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-slate-700 dark:bg-navy-800 dark:text-white" />
          </label>
        </div>

        {filtered.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((c) => (
              <li key={c.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand/40 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-navy-900 dark:text-slate-400"><Building2 className="h-5 w-5" aria-hidden="true" /></span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-extrabold text-navy-900 dark:text-white">
                    <span>{c.name}</span>
                    {c.featured && <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" aria-label="عميل مميز" />}
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    {c.category && <span>{categoryLabel(c.category)}</span>}
                    {c.city && <span className="inline-flex items-center gap-0.5"><MapPin className="h-3 w-3" />{c.city}</span>}
                  </p>
                  {c.project && <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-300">{c.project}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700">لا توجد نتائج مطابقة لبحثك.</p>
        )}
      </div>
    </section>
  );
}
