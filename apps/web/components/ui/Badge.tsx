type Tone = 'neutral' | 'clinical' | 'signal';

const TONE_CLASSES: Record<Tone, string> = {
  neutral: 'bg-white/50 backdrop-blur-sm text-ink-muted border border-white/60',
  clinical: 'bg-clinical-light/70 backdrop-blur-sm text-clinical-dark border border-white/50',
  signal: 'bg-signal-light/70 backdrop-blur-sm text-signal border border-white/50',
};

export function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-medium text-xs px-2.5 py-1 rounded-badge ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  );
}
