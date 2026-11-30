import { Flame, FileText, MessageCircle } from 'lucide-react';
import { LogoMark } from '../brand/Logo';
import { useSite } from '../../context/SiteContext';
import { HERO } from '../../data/extraContent';
import { asset } from '../../lib/asset';

// v3 hero (owner's choice): full-bleed pump-room photo, dark overlay, centred logo + copy.
export default function Hero() {
  const { texts, requestQuote } = useSite();
  return (
    <section id="home" className="relative overflow-hidden bg-[#0b0f1a] bg-cover bg-center text-center text-white"
      style={{ backgroundImage: `url('${asset('/images/hero.jpg')}')` }}>
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(8,11,20,.82)] to-[rgba(8,11,20,.68)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-24">
        <LogoMark className="mx-auto mb-5 h-auto w-28 drop-shadow-[0_8px_18px_rgba(0,0,0,.35)] sm:w-32 md:w-36" />
        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-bold">
          <Flame className="h-4 w-4 text-red-300" aria-hidden="true" /> {texts.heroBadge}
        </span>
        <h1 className="mt-6 text-[1.85rem] font-extrabold leading-[1.5] sm:text-4xl lg:text-5xl">
          {texts.heroTitle}
          <br />
          <span className="mt-4 inline-block whitespace-nowrap text-red-400">{texts.heroSubtitle}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">{texts.heroDescription}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => requestQuote()} className="inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-3.5 font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-700">
            <FileText className="h-5 w-5" /> {HERO.primaryCta}
          </button>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-bold text-brand transition hover:bg-red-50">
            <MessageCircle className="h-5 w-5" /> {HERO.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
