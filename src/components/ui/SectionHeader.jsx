export default function SectionHeader({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-brand">
          <span className="h-0.5 w-6 rounded bg-brand" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold leading-tight text-navy-900 dark:text-white md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">{subtitle}</p>}
    </div>
  );
}
