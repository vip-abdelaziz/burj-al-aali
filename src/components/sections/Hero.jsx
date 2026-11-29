import { ArrowLeft, FileText, MapPinned, ShieldCheck, BadgeCheck } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { LogoMark } from '../brand/Logo';

const BADGES = [
  { label: 'SBC', sub: 'الكود السعودي للبناء' },
  { label: 'NFPA', sub: 'معايير الحماية من الحريق' },
  { label: 'الدفاع المدني', sub: 'اعتمادات وتراخيص' },
];

const STATS = [
  { value: '13', label: 'منطقة إدارية نخدمها' },
  { value: '7', label: 'منظومات حماية متكاملة' },
  { value: '24/7', label: 'دعم واستجابة للطوارئ' },
];

export default function Hero() {
  const { texts, requestQuote } = useSite();
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-navy-900 dark:to-navy-800">
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(148 163 184 / .5) 1px, transparent 0)', backgroundSize: '28px 28px' }} aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
        <div className="animate-fade-up lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-50 px-4 py-1.5 text-sm font-bold text-brand dark:border-brand/40 dark:bg-brand/10 dark:text-red-300">
            <MapPinned className="h-4 w-4" /> {texts.heroBadge}
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.25] text-navy-900 dark:text-white sm:text-5xl lg:text-6xl">
            {texts.heroTitle}
          </h1>
          <p className="mt-4 text-2xl font-extrabold text-brand sm:text-3xl">{texts.heroSubtitle}</p>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 dark:text-slate-300">{texts.heroDescription}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => requestQuote()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-7 py-4 text-base font-bold text-white shadow-xl shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-700">
              <FileText className="h-5 w-5" /> طلب تسعيرة
            </button>
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-900 px-7 py-4 text-base font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white dark:border-slate-200 dark:text-white dark:hover:bg-white dark:hover:text-navy-900">
              استكشف الأنظمة <ArrowLeft className="h-5 w-5" />
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-3 gap-3 sm:max-w-lg">
            {BADGES.map((b) => (
              <li key={b.label} className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm dark:border-slate-700 dark:bg-navy-800">
                <BadgeCheck className="mx-auto mb-1 h-5 w-5 text-brand" />
                <p className="text-sm font-extrabold text-navy-900 dark:text-white">{b.label}</p>
                <p className="mt-0.5 text-[11px] leading-4 text-slate-500 dark:text-slate-400">{b.sub}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md rounded-3xl bg-navy-900 p-8 text-white shadow-2xl ring-1 ring-white/10 dark:bg-navy-800">
            <div className="absolute -top-4 left-6 rounded-xl bg-brand px-4 py-2 text-sm font-bold shadow-lg">أمانك يبدأ من هنا</div>
            <LogoMark className="mx-auto h-36 w-36" inverted />
            <p className="mt-6 text-center text-2xl font-black">برج الأعالي</p>
            <p className="text-center text-xs font-bold tracking-[0.3em] text-red-300" dir="ltr">BURJ AL AAALI</p>
            <div className="mt-8 grid grid-cols-3 divide-x divide-x-reverse divide-white/10 rounded-2xl bg-white/5 py-4">
              {STATS.map((s) => (
                <div key={s.label} className="px-2 text-center">
                  <p className="text-2xl font-black text-white" dir="ltr">{s.value}</p>
                  <p className="mt-1 text-[11px] leading-4 text-slate-300">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white/5 p-4">
              <ShieldCheck className="h-8 w-8 shrink-0 text-red-400" />
              <p className="text-sm leading-6 text-slate-300">FM200 · Novec 1230 · CO2 · Sprinklers · Addressable Fire Alarm</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
