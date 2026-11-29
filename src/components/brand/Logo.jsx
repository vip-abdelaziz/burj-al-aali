// Brand emblem: a high-rise tower rising inside a protective shield (crimson + navy).
export function LogoMark({ className = 'h-11 w-11', inverted = false }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="شعار برج الأعالي">
      <path d="M32 3 7 12v18c0 15.5 10.6 27.4 25 31 14.4-3.6 25-15.5 25-31V12L32 3Z" className={inverted ? 'fill-white' : 'fill-navy-900 dark:fill-white'} />
      <path d="M32 8.5 12 16v14c0 12.6 8.3 22.4 20 25.6V8.5Z" fill="#C8102E" />
      <path d="M32 8.5 52 16v14c0 12.6-8.3 22.4-20 25.6V8.5Z" fill="#1E293B" />
      {/* tower */}
      <path d="M26.5 50V25.5l5.5-10 5.5 10V50h-4V40h-3v10h-4Z" fill="#fff" />
      <path d="M32 9.5v6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <g fill="#C8102E">
        <rect x="29.3" y="27" width="2" height="2.4" rx=".4" />
        <rect x="32.7" y="27" width="2" height="2.4" rx=".4" />
        <rect x="29.3" y="32" width="2" height="2.4" rx=".4" />
        <rect x="32.7" y="32" width="2" height="2.4" rx=".4" />
      </g>
    </svg>
  );
}

export default function Logo({ compact = false, inverted = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark inverted={inverted} />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`text-lg font-extrabold ${inverted ? 'text-white' : 'text-navy-900 dark:text-white'}`}>برج الأعالي</span>
          <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-brand" dir="ltr">BURJ AL AAALI</span>
        </span>
      )}
    </span>
  );
}
