import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '@/components/ui/card';

const statistics = [
  { category: 'Beneficiaries', value: 68 },
  { category: 'Wheelchairs', value: 42 },
  { category: 'Appointments', value: 24 },
  { category: 'Donations', value: 54 }
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Reports</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Regional and distribution analytics</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Monthly chart</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Distribution summary</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statistics} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="category" tick={{ fill: '#64748b' }} />
                <YAxis tick={{ fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Report summary</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Key performance insights</h2>
          <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
            <p>Beneficiary outreach increased by 24% over the previous quarter.</p>
            <p>Volunteer support hours have grown steadily with coordinated field in-takes.</p>
            <p>Inventory replenishment cycles are optimized for priority regions.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
