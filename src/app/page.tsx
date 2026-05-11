import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 sm:px-10">
        <div className="mb-10 max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200">
            <ShieldCheck className="h-4 w-4" />
            NGO ERP for disability support
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Agape Ethiopia ERP
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            A modern, secure, and responsive humanitarian dashboard for beneficiary care, inventory management, staff collaboration, and mission reports.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold">Designed for field teams</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">Track beneficiaries, assist communities, coordinate logistics, and report outcomes from one place.</p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold">Secure Supabase Auth</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">Login, role-based access, authentication flows, and protected ERP modules backed by Supabase.</p>
          </article>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/login">
            <Button size="lg" className="gap-2">
              Get started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
