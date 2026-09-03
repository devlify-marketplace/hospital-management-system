import { HeartPulse } from 'lucide-react';

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/60 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
        <p>© {new Date().getFullYear()} Hospital Network. Demo environment.</p>
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded-md bg-clinical-gradient flex items-center justify-center">
            <HeartPulse className="w-2.5 h-2.5 text-white" strokeWidth={2.5} />
          </div>
          <span>Zamfara General Hospital</span>
        </div>
      </div>
    </footer>
  );
}
