import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Agape Ethiopia ERP - Login',
  description: 'Sign in to the Agape Ethiopia ERP platform'
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white/90 px-6 py-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-lg font-semibold text-brand-700 dark:text-brand-300">Agape Ethiopia ERP</Link>
          <p className="text-sm text-slate-600 dark:text-slate-400">Secure NGO operations for disability support.</p>
        </div>
      </header>
      <main className="flex min-h-[calc(100vh-84px)] items-center justify-center px-6 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
