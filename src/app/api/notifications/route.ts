import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

const createServerSupabase = async () => {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Missing Supabase environment variables');
  }

  const cookieStore = await cookies();
  const cookieMethods = {
    getAll: () => cookieStore.getAll().map((cookie) => ({ name: cookie.name, value: cookie.value }))
  };

  return createServerClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      cookies: cookieMethods,
      cookieOptions: { name: 'supabase-auth-token' }
    }
  );
};

export async function GET() {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(20);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ notifications: data });
}

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabase();
  const payload = await request.json();
  const { data, error } = await supabase.from('notifications').insert([payload]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ notification: data?.[0] ?? null }, { status: 201 });
}
