import { MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { createServerSupabase } from '@/lib/supabase-server';

export default async function ChatPage() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.from('chat_rooms').select('*').order('created_at', { ascending: false }).limit(6);
  const rooms = (data ?? []) as unknown as Array<{
    id: string;
    name: string;
    is_group: boolean;
  }>;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Internal chat</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Team and channel communications</h1>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rooms.length === 0 ? (
            <Card className="bg-slate-50 dark:bg-slate-900">
              <p className="text-slate-600 dark:text-slate-300">No active chat rooms yet.</p>
            </Card>
          ) : (
            rooms.map((room) => (
              <Card key={room.id} className="space-y-3 bg-slate-50 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{room.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{room.is_group ? 'Group channel' : 'Direct message'}</p>
                  </div>
                  <Badge>{room.is_group ? 'Group' : 'Direct'}</Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <MessageSquare className="h-4 w-4" />
                  <span>Last active just now</span>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
