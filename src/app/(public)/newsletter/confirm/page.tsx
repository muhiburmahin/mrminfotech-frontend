'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function ConfirmContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>(!token ? 'error' : 'loading');
  const [message, setMessage] = useState(!token ? 'This confirmation link is invalid.' : '');

  useEffect(() => {
    if (!token) {
      return;
    }
    (async () => {
      try {
        const res = await fetch(`/api/v1/subscribers/confirm?token=${encodeURIComponent(token)}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || 'Confirmation failed.');
        setStatus('ok');
        setMessage(data.message || 'Subscription confirmed.');
      } catch (err) {
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Confirmation failed.');
      }
    })();
  }, [token]);

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-black text-[var(--theme-text-primary)]">
        {status === 'loading' ? 'Confirming…' : status === 'ok' ? 'Subscription confirmed' : 'Link not valid'}
      </h1>
      <p className="mt-4 text-[var(--theme-text-secondary)]">{status === 'loading' ? 'Please wait…' : message}</p>
      <Link href="/blog" className="mt-8 inline-block font-bold text-[var(--theme-accent)]">
        Back to Blog →
      </Link>
    </div>
  );
}

export default function NewsletterConfirmPage() {
  return (
    <Suspense>
      <ConfirmContent />
    </Suspense>
  );
}
