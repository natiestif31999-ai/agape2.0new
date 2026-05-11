import { UserCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function ProfilePage() {
  const supabase = await createServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Profile</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Account details</h1>
      </div>
      <Card>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
              <UserCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as</p>
              <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">{user?.email ?? 'Anonymous user'}</p>
            </div>
          </div>
          <Badge>Active session</Badge>
        </div>
      </Card>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Session data</p>
          <div className="mt-4 space-y-3 text-slate-700 dark:text-slate-200">
            <p><span className="font-semibold">User ID:</span> {user?.id ?? 'N/A'}</p>
            <p><span className="font-semibold">Provider:</span> Supabase Email</p>
          </div>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Security</p>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">You can update profile information, password, and notification settings in the user management section.</p>
        </Card>
      </div>
    </div>
  );
}
