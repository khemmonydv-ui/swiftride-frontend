'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginForm({ role, title, subtitle, showRegister = false }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          password: form.get('password'),
          role, // tells the server which door was used
        }),
      });

      if (!res.ok) {
        setError('Invalid email or password.'); // same message for every failure
        return;
      }

      const data = await res.json();
      // go where the SERVER says, not where the page says
      const next = { CUSTOMER: '/', STAFF: '/staff', ADMIN: '/admin' }[data.role] ?? '/';
      router.push(next);
    } catch {
      setError('Cannot reach the server. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="text-4xl font-extrabold text-[#173B3A]">{title}</h1>
      <p className="mt-2 text-gray-500">{subtitle}</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input id="email" name="email" type="email" required
            className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#138780]" />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input id="password" name="password" type="password" required
            className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#138780]" />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" name="remember" /> Remember me
          </label>
          <Link href="/forgot-password" className="text-[#138780] font-medium">Forgot password?</Link>
        </div>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={loading}
          className="w-full rounded-xl bg-[#138780] py-3 font-semibold text-white disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Create an new account?{" "}
        <Link href="/register" className="font-semibold text-brand-primary hover:underline">
          Register
        </Link>
      </p>
  
    </div>
  );
}