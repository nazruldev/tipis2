'use client';

import { FormEvent, Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { Tipis2Logo } from '@/components/storefront/Tipis2Logo';

export default function GodLoginPage() {
  return (
    <Suspense>
      <GodLoginForm />
    </Suspense>
  );
}

function GodLoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Login gagal');
      router.push(params.get('next') || '/god');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-[#161616] border border-white/10 rounded-3xl p-8 space-y-5"
      >
        <div className="text-center space-y-3">
          <Tipis2Logo size="md" showTagline={false} />
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Portal /god
          </p>
        </div>
        {error && <p className="text-xs text-rose-300 bg-rose-950/40 border border-rose-900/40 rounded-xl px-3 py-2">{error}</p>}
        <div>
          <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-[#121212] rounded-xl px-3 py-2.5 text-sm border border-white/10 focus:border-[#C5A059] outline-none"
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#121212] rounded-xl px-3 py-2.5 text-sm border border-white/10 focus:border-[#C5A059] outline-none"
          />
        </div>
        <button
          disabled={loading}
          className="w-full bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold rounded-xl py-3 text-xs uppercase tracking-widest"
        >
          {loading ? 'Masuk...' : 'Masuk Admin'}
        </button>
        <p className="text-[10px] text-white/30 text-center">Default: admin / tipis2god</p>
      </form>
    </div>
  );
}
