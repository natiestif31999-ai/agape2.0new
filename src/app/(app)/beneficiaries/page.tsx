import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function BeneficiariesPage() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.from('beneficiaries').select('*').order('registration_date', { ascending: false }).limit(10);
  const beneficiaries = (data ?? []) as unknown as Array<{
    id: string;
    full_name: string;
    region: string;
    disability_type: string;
    wheelchair_status: string;
    registration_date: string;
  }>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Beneficiary management</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Registered beneficiaries</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" className="gap-2">
            <Search className="h-4 w-4" />
            Search records
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add beneficiary
          </Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Disability</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Registered</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {beneficiaries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No beneficiary records yet.
                </TableCell>
              </TableRow>
            ) : (
              beneficiaries.map((beneficiary) => (
                <TableRow key={beneficiary.id}>
                  <TableCell>
                    <Link href={`/beneficiaries/${beneficiary.id}`} className="font-medium text-brand-700 hover:underline dark:text-brand-300">
                      {beneficiary.full_name}
                    </Link>
                  </TableCell>
                  <TableCell>{beneficiary.region}</TableCell>
                  <TableCell>{beneficiary.disability_type}</TableCell>
                  <TableCell>
                    <Badge variant={beneficiary.wheelchair_status === 'Delivered' ? 'success' : 'warning'}>{beneficiary.wheelchair_status}</Badge>
                  </TableCell>
                  <TableCell>{new Date(beneficiary.registration_date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
