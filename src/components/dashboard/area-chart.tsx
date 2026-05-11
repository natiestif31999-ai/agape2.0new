'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { month: 'Jan', beneficiaries: 24, inventory: 38 },
  { month: 'Feb', beneficiaries: 28, inventory: 34 },
  { month: 'Mar', beneficiaries: 35, inventory: 30 },
  { month: 'Apr', beneficiaries: 40, inventory: 25 },
  { month: 'May', beneficiaries: 48, inventory: 22 },
  { month: 'Jun', beneficiaries: 52, inventory: 18 }
];

export function AreaChartWidget() {
  return (
    <div className="h-72 rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Performance</p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Monthly service growth</h2>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="beneficiaries" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 16, borderColor: '#e2e8f0' }} />
          <Area type="monotone" dataKey="beneficiaries" stroke="#2563eb" fillOpacity={1} fill="url(#beneficiaries)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
