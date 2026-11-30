// The company's real logo (public/logo.png) — used in the navbar, hero and footer.
import { asset } from '../../lib/asset';

export const LOGO_SRC = '/logo.png';

export function LogoMark({ className = 'h-11 w-auto' }) {
  return <img src={asset(LOGO_SRC)} alt="شعار مؤسسة برج الأعالي للأمن والسلامة" className={className} width="360" height="269" decoding="async" />;
}

export default function Logo({ compact = false, inverted = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-11 w-auto md:h-12" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`text-lg font-extrabold ${inverted ? 'text-white' : 'text-navy-900 dark:text-white'}`}>برج الأعالي</span>
          <span className={`mt-1 text-[11px] font-bold ${inverted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>للأمن والسلامة</span>
        </span>
      )}
    </span>
  );
}
