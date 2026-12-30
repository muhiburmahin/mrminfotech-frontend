'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';

export function MobileStickyCta() {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past the hero fold
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (dismissed || !visible) return null;

  return (
    <div
      role="region"
      aria-label="Quick project action"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F7F5F0] border-t border-[#D8DEE8] px-4 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center justify-between gap-2 max-w-[430px] mx-auto">
        <Link
          href="/start-project"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-4 min-h-[44px]"
        >
          <span>Start a project</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss quick action bar"
          className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#D8DEE8] bg-white text-[#5B6779] hover:text-[#0A1628] shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
