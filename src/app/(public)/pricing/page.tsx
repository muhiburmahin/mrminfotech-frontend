import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Project-based fixed quotes and monthly maintenance retainers from MRM InfoTech. Get a scoped quote based on your exact requirements.',
  path: '/pricing',
});

export const revalidate = 3600;

export default function PricingPage() {
  return (
    <div className="bg-[#F7F5F0] text-[#0A1628]">
      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <p className="editorial-label">Pricing</p>
          <h1 className="editorial-h1">
            Scoped fixed quotes, not vague day rates.
          </h1>
          <p className="text-lg text-[#5B6779] leading-relaxed">
            Every project is quoted after a short discovery call so you know the exact deliverables, timeline, and total cost before any code is written. We never invent placeholder tiers or hidden add-ons.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-6">
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold px-7 py-3.5 min-h-[48px] transition-colors"
            >
              <span>Get a quote</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
            <Link href="/process" className="editorial-link text-base">
              <span>How we scope and build</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#D8DEE8] pt-12">
          <div className="bg-white border border-[#D8DEE8] p-8 space-y-4">
            <p className="editorial-label">Track 01</p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#0A1628]">
              Website, e-commerce &amp; booking
            </h2>
            <p className="text-base text-[#5B6779] leading-relaxed">
              Hand-built websites, online stores, and appointment booking flows. Quoted as a single fixed-scope milestone with source ownership included.
            </p>
            <p className="font-mono text-sm font-medium text-[#0A1628] pt-2">
              Get a quote
            </p>
          </div>

          <div className="bg-white border border-[#D8DEE8] p-8 space-y-4">
            <p className="editorial-label">Track 02</p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#0A1628]">
              Custom software &amp; SaaS
            </h2>
            <p className="text-base text-[#5B6779] leading-relaxed">
              Internal portals, multi-tenant SaaS products, and operational tools built with weekly staging links and structured handoff.
            </p>
            <p className="font-mono text-sm font-medium text-[#0A1628] pt-2">
              Get a quote
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
