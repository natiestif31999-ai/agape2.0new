import type { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import Topbar from '@/components/layout/topbar';

export function MainShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1800px] overflow-hidden">
        <Sidebar />
        <div className="flex min-h-screen flex-1 flex-col">
          <Topbar />
          <main className="flex-1 px-6 py-6 lg:px-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
