import { ArrowLeft, ClipboardList, Layers, Package } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function InventoryDetailPage(props: any) {
  const params = props.params as { id: string };
  const supabase = await createServerSupabase();
  const { data } = await (supabase.from('inventory_items') as any)
    .select('*')
    .eq('id', params.id)
    .limit(1);
  const item = data?.[0];

  if (!item) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-lg text-slate-700 dark:text-slate-200">Inventory item not found.</p>
        <Link href="/inventory" className="mt-4 inline-flex text-brand-600 hover:text-brand-700">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to inventory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Inventory details</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{item.name}</h1>
        </div>
        <Link href="/inventory" className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700">
          <ArrowLeft className="h-4 w-4" /> Back to inventory
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Stock summary</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Current availability</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Quantity</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{item.quantity}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Warehouse</p>
                <p className="mt-2 text-slate-900 dark:text-slate-100">{item.warehouse_location}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Item profile</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Detailed information</h2>
              </div>
            </div>
            <div className="mt-5 space-y-4 text-slate-700 dark:text-slate-200">
              <p><span className="font-semibold">Category:</span> {item.category}</p>
              <p><span className="font-semibold">Status:</span> {item.status}</p>
              <p><span className="font-semibold">Last updated:</span> {item.updated_at ? new Date(item.updated_at).toLocaleDateString() : 'Unknown'}</p>
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Movement logs</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Last stock activity</h2>
              </div>
            </div>
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Stock received</p>
                <p>10 units received at Addis warehouse.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Distribution planned</p>
                <p>6 units reserved for upcoming clinic outreach.</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Reorder threshold</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{item.quantity <= 5 ? 'Restock recommended' : 'Stock level stable'}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
