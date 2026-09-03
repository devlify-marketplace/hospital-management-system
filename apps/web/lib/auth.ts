import { Role } from '@hospital/shared-types';

export interface DecodedSession {
  userId: string;
  hospitalId: string;
  roles: Role[];
  email: string;
}

/**
 * Access tokens are short-lived (15 min) and only carry non-sensitive
 * routing info (roles, hospitalId) — safe to decode client-side for UI
 * branching. The gateway re-validates the signature on every real request,
 * so this decode is for navigation/display only, never an authorization
 * decision by itself.
 */
export function decodeSession(accessToken: string): DecodedSession | null {
  try {
    const payload = JSON.parse(atob(accessToken.split('.')[1]));
    return {
      userId: payload.sub,
      hospitalId: payload.hospitalId,
      roles: payload.roles,
      email: payload.email,
    };
  } catch {
    return null;
  }
}

export function primaryDashboardPath(roles: Role[]): string {
  if (roles.includes(Role.ADMIN)) return '/dashboard/admin';
  if (roles.includes(Role.DOCTOR)) return '/dashboard/doctor';
  if (roles.includes(Role.NURSE)) return '/dashboard/nurse';
  if (roles.includes(Role.RECEPTIONIST)) return '/dashboard/receptionist';
  return '/dashboard/patient';
}

/** Seconds until an access token's `exp` claim — negative/NaN if already expired or undecodable. */
export function secondsUntilExpiry(accessToken: string): number {
  try {
    const payload = JSON.parse(atob(accessToken.split('.')[1]));
    return payload.exp - Math.floor(Date.now() / 1000);
  } catch {
    return -1;
  }
}

// access_token is short-lived (15 min) and readable client-side by design —
// it only carries routing info (see decodeSession above). refresh_token is
// longer-lived (7 days) and is what actually lets us silently mint a new
// access_token; it's still a plain cookie (not httpOnly) because the whole
// auth flow here is client-driven fetches straight to the gateway, not
// Next.js API routes — matches the existing access_token pattern rather
// than mixing auth models.
export function setSessionCookies(accessToken: string, refreshToken: string) {
  document.cookie = `access_token=${accessToken}; path=/; max-age=900; samesite=strict`;
  document.cookie = `refresh_token=${refreshToken}; path=/; max-age=604800; samesite=strict`;
}

export function clearSessionCookies() {
  document.cookie = 'access_token=; path=/; max-age=0';
  document.cookie = 'refresh_token=; path=/; max-age=0';
}

export function getRefreshToken(): string | null {
  const match = document.cookie.match(/(?:^|; )refresh_token=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Exchanges the refresh_token cookie for a new access/refresh pair and
 * writes both back as cookies. Returns the new access token, or null if
 * there's no refresh token or it's been rejected (expired/revoked) — in
 * that case the caller should treat the session as logged out.
 */
export async function refreshSession(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_GATEWAY_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
    if (!res.ok) {
      clearSessionCookies();
      return null;
    }
    const { accessToken, refreshToken: newRefreshToken } = await res.json();
    setSessionCookies(accessToken, newRefreshToken);
    return accessToken;
  } catch {
    // Network hiccup — leave existing cookies alone so a stale-but-valid
    // token can keep working rather than force-logging the person out.
    return null;
  }
}
