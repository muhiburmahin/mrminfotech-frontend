'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';

const PROVIDER = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || '';
const ANALYTICS_ID = process.env.NEXT_PUBLIC_ANALYTICS_ID || '';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://mrminfotech.com';

function siteHostname(): string {
  try {
    return new URL(SITE_URL).hostname;
  } catch {
    return 'mrminfotech.com';
  }
}

export function AnalyticsLoader() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        setConsented(localStorage.getItem('mrm_analytics_consent') === 'granted');
      } catch {
        setConsented(false);
      }
    };
    read();
    window.addEventListener('mrm-consent-changed', read);
    return () => window.removeEventListener('mrm-consent-changed', read);
  }, []);

  // ID না থাকলে, সম্মতি না থাকলে, বা provider চেনা না গেলে — কিছুই লোড হবে না।
  if (!consented || !ANALYTICS_ID) return null;

  if (PROVIDER === 'plausible') {
    return <Script src="https://plausible.io/js/script.js" data-domain={siteHostname()} strategy="afterInteractive" />;
  }

  if (PROVIDER === 'ga4') {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ANALYTICS_ID}', { anonymize_ip: true });`}
        </Script>
      </>
    );
  }

  return null;
}
