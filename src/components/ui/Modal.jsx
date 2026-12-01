import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import useFocusTrap from '../../lib/useFocusTrap';

export default function Modal({ open, onClose, title, children, size = 'max-w-2xl', labelledBy = 'modal-title' }) {
  const dialogRef = useRef(null);
  useFocusTrap(dialogRef, open);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    // Backdrop click closes the dialog; keyboard users close it with Escape (handled above).
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-900/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`animate-fade-up max-h-[92vh] w-full ${size} overflow-y-auto rounded-t-2xl bg-white shadow-2xl dark:bg-navy-800 sm:rounded-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur dark:border-slate-700 dark:bg-navy-800/95">
          <h3 id={labelledBy} className="text-lg font-extrabold text-navy-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-navy-900 dark:hover:bg-slate-700 dark:hover:text-white" aria-label="إغلاق">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
