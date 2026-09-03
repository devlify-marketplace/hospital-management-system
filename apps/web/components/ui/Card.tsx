import { ReactNode } from 'react';

export function Card({
  children,
  className = '',
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={`bg-white/65 backdrop-blur-2xl rounded-[22px] shadow-glass border border-white/70 ring-1 ring-black/[0.02] ${padded ? 'p-4 sm:p-5' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  icon: Icon,
  action,
}: {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2 px-4 sm:px-5 pt-4 sm:pt-5 pb-4">
      <div className="flex items-center gap-2.5 min-w-0">
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-clinical-light/80 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-clinical-dark" />
          </div>
        )}
        <h3 className="font-display text-[15px] font-semibold text-ink tracking-tight truncate">{title}</h3>
      </div>
      {action}
    </div>
  );
}
