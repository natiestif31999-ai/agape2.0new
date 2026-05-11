import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-600">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">The page you are looking for does not exist or has moved.</p>
        <div className="mt-6">
          <Link href="/">
            <Button>Return home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
