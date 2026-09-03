'use client';

import { useEffect, useState } from 'react';
import { UserPlus, Users } from 'lucide-react';
import { authFetch } from '@/lib/api';
import { StatusBanner } from '@/components/StatusBanner';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

type Status = { kind: 'success' | 'error'; message: string } | null;

type StaffMember = {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  roles: string[];
  createdAt: string;
};

const ROLE_OPTIONS = [
  { value: 'doctor', label: 'Doctor' },
  { value: 'nurse', label: 'Nurse' },
  { value: 'receptionist', label: 'Front desk' },
  { value: 'admin', label: 'Admin' },
];

const ROLE_TONE: Record<string, 'clinical' | 'signal' | 'neutral'> = {
  admin: 'signal',
  doctor: 'clinical',
  nurse: 'clinical',
  receptionist: 'neutral',
};

export function StaffManager() {
  const [staff, setStaff] = useState<StaffMember[] | null>(null);
  const [listError, setListError] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('doctor');
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);

  async function loadStaff() {
    try {
      const data = await authFetch('/users');
      setStaff(data.staff ?? []);
      setListError(null);
    } catch (err: any) {
      setListError(err.message);
    }
  }

  useEffect(() => {
    loadStaff();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setLoading(true);
    try {
      await authFetch('/users', {
        method: 'POST',
        body: JSON.stringify({ email, password, fullName, phone: phone || undefined, role }),
      });
      setStatus({ kind: 'success', message: `${fullName || email} added as ${role}.` });
      setEmail('');
      setPassword('');
      setFullName('');
      setPhone('');
      await loadStaff();
    } catch (err: any) {
      setStatus({ kind: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <Card padded={false} className="lg:col-span-2 lg:sticky lg:top-8 h-fit">
        <CardHeader title="Add staff" icon={UserPlus} />
        <form onSubmit={submit} className="p-5 space-y-3">
          <StatusBanner status={status} />
          <Field label="Full name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <Field label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field
            label="Temporary password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Field label="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1.5">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-white/50 backdrop-blur-sm border border-white/70 px-3.5 py-2.5 rounded-xl text-base sm:text-sm text-ink focus-visible:outline-clinical focus-visible:bg-white/80 transition-colors"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? 'Adding…' : 'Add staff member'}
          </Button>
        </form>
      </Card>

      <Card padded={false} className="lg:col-span-3">
        <CardHeader title="Staff directory" icon={Users} />
        {listError ? (
          <EmptyState icon={Users} title="Couldn't load staff" description={listError} />
        ) : staff === null ? (
          <p className="px-5 pb-5 text-sm text-ink-muted">Loading…</p>
        ) : staff.length === 0 ? (
          <EmptyState icon={Users} title="No staff yet" description="Staff added on the left will show up here." />
        ) : (
          <ul className="divide-y divide-hairline">
            {staff.map((s) => (
              <li key={s.id} className="px-5 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{s.fullName}</p>
                  <p className="text-xs text-ink-muted truncate">{s.email}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  {s.roles.map((r) => (
                    <Badge key={r} tone={ROLE_TONE[r] ?? 'neutral'}>
                      {r}
                    </Badge>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
