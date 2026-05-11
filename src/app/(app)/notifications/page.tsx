import { Bell, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function NotificationsPage() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(10);
  const notifications = (data ?? []) as unknown as Array<{
    id: string;
    title: string;
    message: string;
    category: string;
    read: boolean;
    created_at: string;
  }>;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Notifications</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Alerts and system updates</h1>
      </div>
      <div className="grid gap-4">
        {notifications.length === 0 ? (
          <Card className="text-slate-600 dark:text-slate-300">No notifications available.</Card>
        ) : (
          notifications.map((notification) => (
            <Card key={notification.id} className="flex items-start gap-4">
              <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-900">
                {notification.category === 'warning' ? (
                  <AlertTriangle className="h-5 w-5 text-warning-600" />
                ) : notification.category === 'success' ? (
                  <CheckCircle2 className="h-5 w-5 text-success-600" />
                ) : (
                  <Bell className="h-5 w-5 text-brand-600" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">{notification.title}</h2>
                  <Badge variant={notification.category === 'warning' ? 'warning' : notification.category === 'success' ? 'success' : 'default'}>{notification.category}</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{notification.message}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{new Date(notification.created_at).toLocaleString()}</p>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
