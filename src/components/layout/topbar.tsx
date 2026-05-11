import { Bell, LogOut, UserCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function Topbar() {
  const supabase = await createServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  const email = session?.user?.email ?? 'anonymous@agape.org';

  return (
    <div className="flex flex-col gap-4 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-950 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">Good day,</p>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Welcome back, {email}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" className="gap-2">
          <Bell className="h-4 w-4" />
          Alerts
        </Button>
        <Button variant="ghost" className="gap-2">
          <UserCircle2 className="h-4 w-4" />
          Profile
        </Button>
        <Button variant="ghost" className="gap-2">
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
