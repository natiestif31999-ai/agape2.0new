import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export const createServerSupabase = async () => {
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
      cookieOptions: {
        name: 'supabase-auth-token'
      }
    }
  );
};
