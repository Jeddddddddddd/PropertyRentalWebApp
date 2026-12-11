import { useId } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { initials } from '../format';

export const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500 ' +
  'focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600';

const TONES = {
  green: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  red: 'bg-rose-50 text-rose-800 border-rose-200',
  gray: 'bg-slate-100 text-slate-700 border-slate-200',
  indigo: 'bg-indigo-50 text-indigo-800 border-indigo-200',
};

export function Badge({ tone = 'gray', children, className = '' }) {
  return (
    <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full border ${TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}

export const paymentTone = { Paid: 'green', Partial: 'amber', Overdue: 'red', Unpaid: 'gray' };

export function Avatar({ name, size = 'md' }) {
  const sizes = { md: 'w-10 h-10 text-sm rounded-2xl', lg: 'w-12 h-12 text-base rounded-2xl' };
  return (
    <span
      aria-hidden="true"
      className={`${sizes[size]} bg-gradient-to-br from-indigo-600 to-blue-700 text-white font-bold flex items-center justify-center shrink-0`}
    >
      {initials(name)}
    </span>
  );
}

export function PageLoader({ label = 'Loading…' }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-2 py-16 text-slate-600">
      <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert" className="bg-white rounded-2xl border border-rose-200 p-8 text-center">
      <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center mx-auto mb-2">
        <AlertTriangle className="w-6 h-6" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-slate-800">Something went wrong</p>
      <p className="text-sm text-slate-600 mt-1">{error?.message || 'Please try again.'}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 col-span-full">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-2">
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
      )}
      <p className="text-sm font-semibold text-slate-800">{title}</p>
      {text && <p className="text-sm text-slate-600 mt-1">{text}</p>}
    </div>
  );
}

/** Row of filter buttons. Each button announces whether it is pressed. */
export function Chips({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
      {options.map((o) => {
        const opt = typeof o === 'string' ? { value: o, label: o } : o;
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${
              active ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- form fields (labels are programmatically tied to inputs) ---------- */
function FieldShell({ id, label, required, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-800 mb-1">
        {label}
        {required && (
          <span aria-hidden="true" className="text-rose-700">
            {' '}*
          </span>
        )}
      </label>
      {children}
      {hint && <p className="text-xs text-slate-600 mt-1">{hint}</p>}
    </div>
  );
}

export function TextField({ label, required, hint, ...props }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} required={required} hint={hint}>
      <input id={id} required={required} className={inputClass} {...props} />
    </FieldShell>
  );
}

export function SelectField({ label, required, hint, children, ...props }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} required={required} hint={hint}>
      <select id={id} required={required} className={inputClass} {...props}>
        {children}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({ label, required, hint, ...props }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} required={required} hint={hint}>
      <textarea id={id} required={required} className={inputClass} {...props} />
    </FieldShell>
  );
}

export function FormError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-sm font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
      {message}
    </p>
  );
}

export function FormActions({ onCancel, submitLabel, saving, tone = 'indigo' }) {
  const tones = {
    indigo: 'bg-indigo-600 hover:bg-indigo-700',
    green: 'bg-emerald-700 hover:bg-emerald-800',
    red: 'bg-rose-600 hover:bg-rose-700',
  };
  return (
    <div className="pt-2 flex gap-2">
      <button
        type="button"
        onClick={onCancel}
        className="flex-1 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={saving}
        className={`flex-1 py-3 rounded-xl text-white text-sm font-semibold shadow-sm disabled:opacity-60 ${tones[tone]}`}
      >
        {saving ? 'Saving…' : submitLabel}
      </button>
    </div>
  );
}
