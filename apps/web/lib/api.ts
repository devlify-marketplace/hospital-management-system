'use client';

import { refreshSession } from './auth';

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

async function doFetch(path: string, options: RequestInit) {
  const token = getCookie('access_token');
  const res = await fetch(`${process.env.NEXT_PUBLIC_GATEWAY_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  return res;
}

export async function authFetch(path: string, options: RequestInit = {}) {
  let res = await doFetch(path, options);

  // Access tokens are short-lived (15 min); a 401 here usually just means
  // it expired mid-session (or a role change minted a new one server-side
  // that this tab doesn't have yet) rather than a real auth failure — so
  // silently refresh once and retry before giving up.
  if (res.status === 401) {
    const newToken = await refreshSession();
    if (newToken) {
      res = await doFetch(path, options);
    }
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message ?? `Request failed (${res.status})`);
  }
  return data;
}
