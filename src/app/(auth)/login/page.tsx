'use client';

import { type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSupabase } from '@/components/supabase-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import Link from 'next/link';

export default function LoginPage() {
  const supabase = useSupabase();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.push('/dashboard');
  };

  return (
    <Card className="w-full max-w-md border border-slate-200 bg-white p-8 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-8 space-y-2 text-center">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Welcome back</p>
        <h1 className="text-3xl font-semibold">Sign in to Agape Ethiopia</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Access beneficiary records, inventory, chat, reports, and NGO operations.</p>
      </div>
      {error ? <Alert variant="destructive">{error}</Alert> : null}
      <form className="space-y-6" onSubmit={handleLogin}>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@agape.org"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
      <div className="mt-6 text-sm text-center text-slate-500 dark:text-slate-400">
        <Link href="/forgot-password" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-300">
          Forgot password?
        </Link>
      </div>
    </Card>
  );
}
