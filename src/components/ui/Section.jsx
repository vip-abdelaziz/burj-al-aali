// Shared section shell: alternating backgrounds, spacing and container width.
export default function Section({ id, alt = false, className = '', children }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-24 ${alt ? 'bg-slate-50 dark:bg-navy-900' : 'bg-white dark:bg-navy-800'} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
