import Link from 'next/link';
import { CalendarDays, FileText, HeartHandshake, Home, MessageSquare, ShieldCheck, Users, Warehouse } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Beneficiaries', href: '/beneficiaries', icon: Users },
  { label: 'Inventory', href: '/inventory', icon: Warehouse },
  { label: 'Chat', href: '/chat', icon: MessageSquare },
  { label: 'Reports', href: '/reports', icon: FileText },
  { label: 'Notifications', href: '/notifications', icon: ShieldCheck },
  { label: 'Users', href: '/users', icon: HeartHandshake },
  { label: 'Settings', href: '/settings', icon: CalendarDays }
];

export function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white px-6 py-8 dark:border-slate-800 dark:bg-slate-950 lg:block">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Agape Ethiopia</p>
        <p className="mt-3 text-xl font-semibold text-slate-900 dark:text-slate-100">ERP Control Center</p>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-[3rem] items-center gap-3 rounded-2xl px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
