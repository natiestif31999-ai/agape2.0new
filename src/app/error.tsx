'use client';

import { useEffect } from 'react';

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">An unexpected error occurred while loading the page.</p>
      </div>
    </main>
  );
}
