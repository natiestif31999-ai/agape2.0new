import { Bell, HeartHandshake, Package, Users } from 'lucide-react';
import { AreaChartWidget } from '@/components/dashboard/area-chart';
import { Badge } from '@/components/ui/badge';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function DashboardPage() {
  const supabase = await createServerSupabase();

  const beneficiariesCount = (await supabase.from('beneficiaries').select('id', { count: 'exact', head: true })).count ?? 0;
  const inventoryCount = (await supabase.from('inventory_items').select('id', { count: 'exact', head: true })).count ?? 0;
  const notificationsCount = (await supabase.from('notifications').select('id', { count: 'exact', head: true })).count ?? 0;

  const metrics = [
    { label: 'Beneficiaries', value: beneficiariesCount, icon: Users, highlight: 'Trusted support cases' },
    { label: 'Wheelchairs', value: inventoryCount, icon: Package, highlight: 'Inventory records' },
    { label: 'Active alerts', value: notificationsCount, icon: Bell, highlight: 'Urgent tasks' },
    { label: 'Field teams', value: 18, icon: HeartHandshake, highlight: 'Staff online' }
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{metric.value}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
                <metric.icon className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{metric.highlight}</p>
          </article>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Overview</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Beneficiary outreach</h2>
            </div>
            <Badge>Monthly</Badge>
          </div>
          <div className="mt-8">
            <AreaChartWidget />
          </div>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Recent activity</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Live operations</h2>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <p>New beneficiary registration recorded in Addis Ababa.</p>
            <p>Low inventory alert: 5 wheelchairs remaining in warehouse.</p>
            <p>Staff meeting scheduled for outreach planning next Monday.</p>
          </div>
        </article>
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Quick stats</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Operations snapshot</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4">
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Upcoming appointments</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">14</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Distribution success rate</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">98%</p>
            </div>
          </div>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Alerts</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Action required</h2>
          </div>
          <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <p>Inventory manager should confirm latest wheelchair donation stock.</p>
            <p>Follow up with regional field staff about beneficiary home visits.</p>
            <p>Review notification settings to ensure timely emergency alerts.</p>
          </div>
        </article>
      </section>
    </div>
  );
}
