'use client';

import React, { useEffect, useState } from 'react';

const KEY = 'mrm_analytics_consent';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        queueMicrotask(() => setVisible(true));
      }
    } catch {
      queueMicrotask(() => setVisible(false));
    }
  }, []);

  if (!visible) return null;

  const choose = (value: 'granted' | 'denied') => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      // storage না থাকলে শুধু ব্যানার লুকান।
    }
    setVisible(false);
    window.dispatchEvent(new Event('mrm-consent-changed'));
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-[90] rounded-2xl mrm-glass-strong p-4 shadow-2xl"
    >
      <p className="text-sm text-[var(--theme-text-primary)]">
        We use privacy-friendly analytics to understand which pages help visitors. No personal data is sold.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="rounded-full bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="rounded-full border border-[var(--theme-border)] px-4 py-2 text-xs font-bold text-[var(--theme-text-primary)]"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
