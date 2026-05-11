import { ArrowLeft, FileText, ShieldCheck, User } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function BeneficiaryDetailsPage(props: any) {
  const params = props.params as { id: string };
  const supabase = await createServerSupabase();
  const { data } = await (supabase.from('beneficiaries') as any)
    .select('*')
    .eq('id', params.id)
    .limit(1);
  const beneficiary = data?.[0];

  if (!beneficiary) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-lg text-slate-700 dark:text-slate-200">Beneficiary record not found.</p>
        <Link href="/beneficiaries" className="mt-4 inline-flex text-brand-600 hover:text-brand-700">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Beneficiary profile</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{beneficiary.full_name}</h1>
        </div>
        <Link href="/beneficiaries" className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700">
          <ArrowLeft className="h-4 w-4" /> Back to beneficiaries
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Primary details</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Personal & caregiver info</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Date of birth</p>
                <p className="mt-2 text-slate-900 dark:text-slate-100">{new Date(beneficiary.date_of_birth).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Gender</p>
                <p className="mt-2 text-slate-900 dark:text-slate-100">{beneficiary.gender}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Phone number</p>
                <p className="mt-2 text-slate-900 dark:text-slate-100">{beneficiary.phone_number}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Guardian name</p>
                <p className="mt-2 text-slate-900 dark:text-slate-100">{beneficiary.guardian_name}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Medical profile</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Disability & mobility details</h2>
              </div>
            </div>
            <div className="mt-5 space-y-4 text-slate-700 dark:text-slate-200">
              <p><span className="font-semibold">Disability:</span> {beneficiary.disability_type}</p>
              <p><span className="font-semibold">Wheelchair status:</span> {beneficiary.wheelchair_status}</p>
              <p><span className="font-semibold">Address:</span> {beneficiary.region}, {beneficiary.address}</p>
              <p><span className="font-semibold">Medical notes:</span> {beneficiary.medical_notes ?? 'No notes recorded yet.'}</p>
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Document center</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Uploaded support files</h2>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-brand-600" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">Medical assessment.pdf</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Uploaded 5 days ago</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-brand-600" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">Distribution consent form.pdf</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Uploaded 2 weeks ago</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Activity history</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Recent updates</h2>
              </div>
            </div>
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Wheelchair distribution completed</p>
                <p>2 days ago by Field Staff</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Follow-up appointment scheduled</p>
                <p>5 days ago by Social Worker</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
