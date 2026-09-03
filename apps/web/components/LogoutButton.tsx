'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { clearSessionCookies } from '@/lib/auth';

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    // Best-effort server-side revocation (invalidates the refresh token
    // row so it can't be used again); cookies are cleared regardless of
    // whether this call succeeds, so the user is never stuck signed in.
    try {
      await fetch(`${process.env.NEXT_PUBLIC_GATEWAY_URL}/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${document.cookie.match(/(?:^|; )access_token=([^;]*)/)?.[1] ?? ''}` },
      });
    } catch {
      // ignore — cookies still get cleared below
    }
    clearSessionCookies();
    router.push('/login');
  }

  return (
    <button
      onClick={handleLogout}
      aria-label="Sign out"
      className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
    >
      <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
      <span className="hidden sm:inline">Sign out</span>
    </button>
  );
}
