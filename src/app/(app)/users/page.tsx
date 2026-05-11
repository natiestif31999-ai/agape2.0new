import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function UsersPage() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.from('users').select('*').order('created_at', { ascending: false }).limit(12);
  const users = (data ?? []) as unknown as Array<{
    id: string;
    email: string;
    full_name: string | null;
    role: string;
    created_at: string | null;
  }>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">User management</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Staff profiles and roles</h1>
        </div>
        <Button variant="secondary">Invite staff</Button>
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No users are registered yet.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.full_name ?? 'Team member'}</TableCell>
                  <TableCell>
                    <Badge variant={user.role === 'Super Admin' ? 'success' : 'default'}>{user.role}</Badge>
                  </TableCell>
                  <TableCell>{user.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
