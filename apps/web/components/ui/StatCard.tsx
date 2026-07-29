export function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
}) {
  return (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-card border border-white/60 ring-1 ring-black/[0.02] px-5 py-4 flex items-start justify-between hover:shadow-elevated hover:bg-white/70 transition-all">
      <div>
        <p className="font-display text-2xl font-semibold text-ink tabular-nums tracking-tight">{value}</p>
        <p className="text-xs text-ink-muted mt-1 font-medium">{label}</p>
      </div>
      <div className="w-9 h-9 rounded-xl bg-clinical-light/80 backdrop-blur-sm flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-clinical-dark" />
      </div>
    </div>
  );
}
