import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import { HeartPulse } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { RoleBadge } from '@/components/RoleBadge';
import { LogoutButton } from '@/components/LogoutButton';
import { InstallAppButton } from '@/components/InstallAppButton';
import { SessionRefresher } from '@/components/SessionRefresher';

async function getSession() {
  const token = cookies().get('access_token')?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_ACCESS_SECRET),
    );
    return {
      email: payload.email as string,
      roles: (payload.roles as string[]) ?? [],
    };
  } catch {
    return null;
  }
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const roles = session?.roles ?? ['patient'];

  return (
    <div className="flex min-h-screen">
      <SessionRefresher />
      <Sidebar roles={roles} />
      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-4 lg:py-5 sticky top-0 z-30 bg-white/50 backdrop-blur-2xl border-b border-white/40 pt-[calc(env(safe-area-inset-top)+1rem)] lg:pt-5">
          {/* Compact brand mark shown only below lg, since the sidebar (and its logo) is hidden there */}
          <div className="flex items-center gap-2 min-w-0 lg:hidden">
            <div className="w-7 h-7 rounded-lg bg-clinical-gradient flex items-center justify-center shrink-0">
              <HeartPulse className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <p className="font-display text-sm font-semibold text-ink tracking-tight truncate">
              Hospital Network
            </p>
          </div>

          <p className="hidden lg:block text-sm text-ink-muted truncate">{session?.email ?? 'Not signed in'}</p>

          <div className="flex items-center gap-2.5 sm:gap-4 lg:gap-5 shrink-0">
            <div className="hidden sm:block">
              <InstallAppButton />
            </div>
            <RoleBadge role={roles[0]} />
            <LogoutButton />
          </div>
        </header>
        <main className="px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-10">{children}</main>
      </div>
    </div>
  );
}
