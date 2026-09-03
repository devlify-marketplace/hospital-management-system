import Link from 'next/link';
import {
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Users,
  ClipboardList,
  CalendarCheck,
  ArrowRight,
  Activity,
  MessagesSquare,
  Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PulseLine } from '@/components/PulseLine';

const ROLE_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Admin',
    copy: 'Oversee every department, manage staff access, and keep the whole network accountable from one console.',
  },
  {
    icon: Stethoscope,
    title: 'Doctors',
    copy: 'Chart notes, review histories, and order labs without hunting across systems for the full patient picture.',
  },
  {
    icon: ClipboardList,
    title: 'Nurses',
    copy: 'Track vitals, medication schedules, and handoffs in real time — built for the pace of a ward, not a desk.',
  },
  {
    icon: Users,
    title: 'Receptionists',
    copy: 'Book appointments, verify insurance, and route walk-ins without juggling phone lines and paper charts.',
  },
  {
    icon: CalendarCheck,
    title: 'Patients',
    copy: 'See upcoming visits, past records, and billing in one place — no portal maze, no phone tag.',
  },
];

const FEATURES = [
  {
    icon: Activity,
    title: 'One real-time record',
    copy: 'Every role reads from the same live chart, scoped to what they need — no stale exports, no version drift.',
  },
  {
    icon: MessagesSquare,
    title: 'Built-in coordination',
    copy: 'Front desk, clinical staff, and admin stay in sync on scheduling and handoffs without leaving the console.',
  },
  {
    icon: Wallet,
    title: 'Billing that follows care',
    copy: 'Insurance details and charges are tied to the encounter automatically, so nothing falls through at checkout.',
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-10 backdrop-blur-2xl bg-white/60 border-b border-white/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-clinical-gradient flex items-center justify-center">
              <HeartPulse className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-sm font-semibold text-ink tracking-tight">Hospital Network</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-ink-muted">
            <a href="#roles" className="hover:text-ink transition-colors">For your team</a>
            <a href="#features" className="hover:text-ink transition-colors">Features</a>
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

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge tone="clinical">Zamfara General Hospital — demo environment</Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink leading-[1.1] mt-5 mb-5">
              One console for every role in the hospital.
            </h1>
            <p className="text-base sm:text-lg text-ink-muted max-w-lg mb-8">
              Admin, clinical, front desk, and patients all work off the same
              real-time record — scoped to exactly what each person needs to
              see, nothing more.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/register">
                <Button className="!px-5 !py-3 text-sm inline-flex items-center gap-2">
                  Create an account <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="secondary" className="!px-5 !py-3 text-sm">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>

          <Card className="!p-0 overflow-hidden">
            <div className="bg-clinical-gradient p-8 text-white">
              <div className="opacity-90 mb-6">
                <PulseLine />
              </div>
              <p className="font-display text-xl font-semibold tracking-tight leading-snug">
                Every chart, appointment, and claim — updated the moment it happens.
              </p>
            </div>
            <div className="p-6 grid grid-cols-2 gap-3">
              {[
                ['24/7', 'Live record access'],
                ['5', 'Role-scoped dashboards'],
                ['1', 'Source of truth'],
                ['0', 'Paper handoffs'],
              ].map(([stat, label]) => (
                <div key={label} className="bg-white/50 rounded-xl p-4">
                  <p className="font-display text-2xl font-semibold text-clinical-dark">{stat}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-xl mb-12">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink mb-3">
            Built for every seat in the building.
          </h2>
          <p className="text-ink-muted">
            Each role gets its own dashboard — the same data underneath, a
            different view on top.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROLE_CARDS.map(({ icon: Icon, title, copy }) => (
            <Card key={title}>
              <div className="w-9 h-9 rounded-xl bg-clinical-light/80 flex items-center justify-center mb-4">
                <Icon className="w-4.5 h-4.5 text-clinical-dark" />
              </div>
              <h3 className="font-display text-base font-semibold text-ink tracking-tight mb-1.5">{title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{copy}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-xl mb-12">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink mb-3">
            Everything stays connected.
          </h2>
          <p className="text-ink-muted">
            No exports, no re-entry, no waiting for another department to catch up.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, copy }) => (
            <Card key={title}>
              <div className="w-9 h-9 rounded-xl bg-clinical-light/80 flex items-center justify-center mb-4">
                <Icon className="w-4.5 h-4.5 text-clinical-dark" />
              </div>
              <h3 className="font-display text-base font-semibold text-ink tracking-tight mb-1.5">{title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{copy}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <Card className="bg-clinical-gradient !border-0 text-white text-center py-14 px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight mb-3">
            Ready to bring your team on board?
          </h2>
          <p className="text-white/80 max-w-md mx-auto mb-8">
            Register a patient account or sign in with your staff credentials to get started.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/register">
              <Button variant="secondary" className="!bg-white !text-clinical-dark hover:!bg-white/90 !px-5 !py-3 text-sm">
                Create an account
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" className="!bg-white/10 !text-white !border-white/30 hover:!bg-white/20 !px-5 !py-3 text-sm">
                Sign in
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Footer */}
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
    </main>
  );
}
