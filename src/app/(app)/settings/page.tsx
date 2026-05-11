import { ShieldCheck, Settings2, UserCheck2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Organization settings</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Mission operations configuration</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
              <Settings2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Role permissions</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Access controls</h2>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Manage permissions for Super Admin, Admin, Inventory Manager, Social Worker, Field Staff, Volunteer, and Viewer roles.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>Super Admin</Badge>
            <Badge>Inventory</Badge>
            <Badge>Field Staff</Badge>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <UserCheck2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Notifications</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Alert preferences</h2>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Set up new beneficiary alerts, low stock warnings, and appointment reminders for the team.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="success">Email</Badge>
            <Badge variant="default">Mobile</Badge>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Security</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Authentication policies</h2>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Enable secure session handling, password reset workflows, and access auditing across the platform.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="danger">Secure</Badge>
            <Badge variant="success">Audited</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
