'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { decodeSession, refreshSession, secondsUntilExpiry } from '@/lib/auth';

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Mounted once in the dashboard layout. Keeps the access token from going
 * stale two ways:
 *  1. Schedules a silent refresh ~60s before the current token's `exp`.
 *  2. Re-checks on tab focus, in case the token already expired while the
 *     tab was in the background (setTimeout doesn't fire reliably then).
 *
 * After a refresh actually changes the token's role/permission claims
 * (e.g. an admin changed this user's role in another tab), it calls
 * router.refresh() so server components — the sidebar, the dashboard
 * pages, all of which read the cookie via next/headers on the server —
 * re-render with the new role instead of waiting for a manual re-login.
 */
export function SessionRefresher() {
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    let cancelled = false;

    async function doRefresh() {
      const before = getCookie('access_token');
      const beforeRoles = before ? decodeSession(before)?.roles?.join(',') : null;

      const newToken = await refreshSession();
      if (cancelled || !newToken) return;

      const afterRoles = decodeSession(newToken)?.roles?.join(',') ?? null;
      if (afterRoles !== beforeRoles) {
        // Role (or hospital/scope) changed since this token was issued —
        // re-render server components so RBAC-gated content catches up.
        router.refresh();
      }

      schedule();
    }

    function schedule() {
      const token = getCookie('access_token');
      if (!token) return;
      const secondsLeft = secondsUntilExpiry(token);
      // Refresh 60s before expiry, but never wait more than 10 minutes
      // between checks and never schedule a negative delay.
      const delayMs = Math.max(5_000, Math.min(secondsLeft - 60, 600) * 1000);
      timerRef.current = setTimeout(doRefresh, delayMs);
    }

    function onVisibilityChange() {
      if (document.visibilityState !== 'visible') return;
      const token = getCookie('access_token');
      if (!token || secondsUntilExpiry(token) < 60) {
        if (timerRef.current) clearTimeout(timerRef.current);
        doRefresh();
      }
    }

    schedule();
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
