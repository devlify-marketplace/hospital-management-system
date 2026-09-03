'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Stethoscope, HeartPulse, ClipboardList, UserCircle } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/dashboard/admin', label: 'Admin', roles: ['admin'], icon: LayoutDashboard },
  { href: '/dashboard/doctor', label: 'Doctor', roles: ['admin', 'doctor'], icon: Stethoscope },
  { href: '/dashboard/nurse', label: 'Nurse', roles: ['admin', 'nurse'], icon: HeartPulse },
  { href: '/dashboard/receptionist', label: 'Front desk', roles: ['admin', 'receptionist'], icon: ClipboardList },
  { href: '/dashboard/patient', label: 'Patient', roles: ['admin', 'patient'], icon: UserCircle },
];

export function Sidebar({ roles }: { roles: string[] }) {
  const pathname = usePathname();
  const visibleItems = NAV_ITEMS.filter((item) =>
    item.roles.some((r) => roles.includes(r)),
  );

  return (
    <>
      {/* Desktop sidebar — untouched above the lg breakpoint */}
      <nav className="hidden lg:flex lg:flex-col w-64 shrink-0 min-h-screen px-4 py-6 sticky top-0 h-screen bg-white/40 backdrop-blur-xl border-r border-white/50">
        <div className="flex items-center gap-2.5 px-2 mb-8">
          <div className="w-8 h-8 rounded-xl bg-clinical-gradient flex items-center justify-center shadow-card">
            <HeartPulse className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <p className="font-display text-sm font-semibold text-ink tracking-tight">
            Hospital Network
          </p>
        </div>
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-clinical/90 backdrop-blur-sm text-white shadow-card'
                      : 'text-ink-muted hover:text-ink hover:bg-white/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile bottom tab bar — floating glass, safe-area aware, replaces the sidebar below lg */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/70 backdrop-blur-2xl border-t border-white/60 shadow-glass pb-[env(safe-area-inset-bottom)]"
        aria-label="Primary"
      >
        <ul
          className="grid px-1.5 py-1.5"
          style={{ gridTemplateColumns: `repeat(${visibleItems.length}, minmax(0, 1fr))` }}
        >
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <li key={item.href} className="flex min-w-0">
                <Link
                  href={item.href}
                  className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[10.5px] font-medium transition-all active:scale-95"
                >
                  <span
                    className={`flex items-center justify-center w-10 h-8 rounded-full transition-all ${
                      active ? 'bg-clinical-light/90 text-clinical-dark' : 'text-ink-muted'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.5 : 2} />
                  </span>
                  <span className={`leading-none truncate max-w-[64px] ${active ? 'text-clinical-dark' : 'text-ink-muted'}`}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
