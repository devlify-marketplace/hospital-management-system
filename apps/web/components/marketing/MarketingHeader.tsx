'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HeartPulse, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function MarketingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 backdrop-blur-2xl bg-white/60 border-b border-white/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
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
          <Link href="/register" className="hidden sm:block">
            <Button className="!px-4 !py-2 text-sm">Get started</Button>
          </Link>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="sm:hidden w-9 h-9 rounded-lg bg-white/50 border border-white/70 flex items-center justify-center"
          >
            {open ? <X className="w-4 h-4 text-ink" /> : <Menu className="w-4 h-4 text-ink" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="sm:hidden border-t border-white/60 bg-white/70 backdrop-blur-2xl px-6 py-4 flex flex-col gap-4 text-sm font-medium">
          <Link href="/#roles" className="text-ink-muted" onClick={() => setOpen(false)}>For your team</Link>
          <Link href="/#features" className="text-ink-muted" onClick={() => setOpen(false)}>Features</Link>
          <Link href="/login" className="text-ink-muted" onClick={() => setOpen(false)}>Sign in</Link>
          <Link href="/register" onClick={() => setOpen(false)}>
            <Button className="w-full !py-2.5 text-sm">Get started</Button>
          </Link>
        </nav>
      )}
    </header>
  );
}
