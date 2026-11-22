'use client';

import { useState } from 'react';

// Inline email form for a specific lead magnet (book, planner waitlist). Same shape as
// components/subscribe.tsx, but the source, button, and success copy are set per use.
export default function EmailCapture({
  source,
  id,
  button,
  success,
}: {
  source: 'book' | 'planner' | 'workbook';
  id: string;
  button: string;
  success: string;
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'email_capture', { source });
    }
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="w-full max-w-md">
      {status === 'done' ? (
        <p className="text-sm font-medium text-blue-400">{success}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor={id} className="sr-only">
            Email address
          </label>
          <input
            id={id}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-w-0 flex-1 border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-blue-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="shrink-0 border border-blue-400 bg-blue-400 px-4 py-2 text-xs font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400 disabled:opacity-60"
          >
            {status === 'loading' ? '…' : button}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="mt-2 text-xs text-red-400">
          Something went wrong. Try again.
        </p>
      )}
    </div>
  );
}
