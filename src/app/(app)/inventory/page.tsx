import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function InventoryPage() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.from('inventory_items').select('*').order('quantity', { ascending: false }).limit(10);
  const inventory = (data ?? []) as unknown as Array<{
    id: string;
    name: string;
    category: string;
    quantity: number;
    warehouse_location: string;
    status: string;
  }>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Inventory management</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Equipment and stock</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" className="gap-2">
            <Search className="h-4 w-4" />
            Search inventory
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add item
          </Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Warehouse</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No inventory items found.
                </TableCell>
              </TableRow>
            ) : (
              inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Link href={`/inventory/${item.id}`} className="font-medium text-brand-700 hover:underline dark:text-brand-300">
                      {item.name}
                    </Link>
                  </TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.warehouse_location}</TableCell>
                  <TableCell>
                    <Badge variant={item.quantity <= 5 ? 'warning' : 'default'}>{item.status}</Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
