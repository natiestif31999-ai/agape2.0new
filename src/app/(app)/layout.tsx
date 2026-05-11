import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { createServerSupabase } from '@/lib/supabase-server';
import { MainShell } from '@/components/layout/main-shell';

export const metadata: Metadata = {
  title: 'Agape Ethiopia ERP',
  description: 'Secure ERP dashboard for Agape Ethiopia'
};

export default async function AppLayout({ children }: { children: ReactNode }) {
  const supabase = await createServerSupabase();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session) {
    redirect('/login');
  }

  return <MainShell>{children}</MainShell>;
}
