import Link from 'next/link';
import { HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-10 backdrop-blur-2xl bg-white/60 border-b border-white/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-clinical-gradient flex items-center justify-center">
            <HeartPulse className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-sm font-semibold text-ink tracking-tight">Hospital Network</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-ink-muted">
          <Link href="/#roles" className="hover:text-ink transition-colors">For your team</Link>
          <Link href="/#features" className="hover:text-ink transition-colors">Features</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors hidden sm:block">
            Sign in
          </Link>
          <Link href="/register">
            <Button className="!px-4 !py-2 text-sm">Get started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
