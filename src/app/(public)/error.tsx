'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw, Home, Mail } from 'lucide-react';

export default function PublicErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[MRM Public Route Error]:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[var(--theme-bg-canvas)] text-[var(--theme-text-primary)] transition-colors duration-150">
      <div className="max-w-lg w-full text-center bg-[var(--theme-bg-surface)] border border-[var(--theme-border)] rounded-2xl p-8 sm:p-10 shadow-xl">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center shadow-inner">
          <AlertCircle className="w-8 h-8" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] text-xs font-bold uppercase tracking-wider mb-3 border border-[var(--theme-accent)]/20">
          Page Render Notice
        </span>

        <h1 className="text-2xl sm:text-3xl font-extrabold mb-3 text-[var(--theme-text-primary)]">
          Unable to Load Section
        </h1>

        <p className="text-sm sm:text-base text-[var(--theme-text-secondary)] mb-6 leading-relaxed">
          This section experienced an issue while fetching data or rendering content. Your session and navigation remain active.
        </p>

        {error?.digest && (
          <p className="text-xs font-mono text-[var(--theme-text-muted)] mb-6 bg-[var(--theme-bg-canvas)] py-1.5 px-3 rounded-lg inline-block border border-[var(--theme-border)]">
            Digest: {error.digest}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="px-6 py-3 rounded-xl bg-[var(--theme-accent)] hover:opacity-90 text-[var(--theme-accent-text)] font-semibold text-sm inline-flex items-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry Page</span>
          </button>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[var(--theme-bg-surface)] border border-[var(--theme-border)] text-[var(--theme-text-primary)] hover:border-[var(--theme-accent)] font-semibold text-sm inline-flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Home className="w-4 h-4 text-[var(--theme-accent)]" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-[var(--theme-bg-surface)] border border-[var(--theme-border)] text-[var(--theme-text-primary)] hover:border-[var(--theme-accent)] font-semibold text-sm inline-flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Mail className="w-4 h-4 text-emerald-500" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
