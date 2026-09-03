import { InputHTMLAttributes } from 'react';

export function Field({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-ink-muted mb-1.5">{label}</label>
      <input
        {...props}
        className="w-full bg-white/50 backdrop-blur-sm border border-white/70 px-3.5 py-2.5 rounded-xl text-base sm:text-sm text-ink placeholder:text-ink-muted/50 focus-visible:outline-clinical focus-visible:bg-white/80 transition-colors"
      />
    </div>
  );
}
