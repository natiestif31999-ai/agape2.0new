export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-20 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-xl space-y-4 rounded-3xl border border-slate-200 bg-white p-10 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="h-4 w-48 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="space-y-3">
          <div className="h-4 w-full animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
      </div>
    </div>
  );
}
