import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { ProcessOverlapStrip } from '@/components/public/home/ProcessOverlapStrip';

export const metadata: Metadata = buildMetadata({
  title: 'Process',
  description:
    'How MRM InfoTech works with clients from discovery and design to weekly staging builds, launch, and ongoing support.',
  path: '/process',
});

export const revalidate = 3600;

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    mrm: 'We map your customer flow, operational bottlenecks, and technical scope into a plain written brief.',
    client: 'You share your goals, existing tools, and examples of what works or frustrates your team.',
  },
  {
    num: '02',
    title: 'Design',
    mrm: 'We design page structure, user flows, and interface states directly around real copy and real screens.',
    client: 'You review the structure and confirm copy, brand assets, and priorities before build starts.',
  },
  {
    num: '03',
    title: 'Build',
    mrm: 'We ship clean TypeScript code and send a weekly staging link every week so you test real progress.',
    client: 'You test the staging link, leave concrete feedback, and provide domain/payment access.',
  },
  {
    num: '04',
    title: 'Launch & support',
    mrm: 'We deploy to production, verify forms, SEO, and speed, and stay available for updates and maintenance.',
    client: 'You sign off on launch checks and choose ongoing maintenance or self-managed handoff.',
  },
];

export default function ProcessPage() {
  return (
    <div className="bg-[#F7F5F0] text-[#0A1628]">
      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-20 lg:py-28 space-y-14">
        <div className="max-w-3xl space-y-5">
          <p className="editorial-label">Process</p>
          <h1 className="editorial-h1">
            Four clear stages, weekly staging links.
          </h1>
          <p className="text-lg text-[#5B6779] leading-relaxed">
            No black-box agencies. You see working software every week from Sylhet with real overlap hours for London and New York.
          </p>
        </div>

        <ProcessOverlapStrip />

        <div className="divide-y divide-[#D8DEE8] border-b border-[#D8DEE8]">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-sm text-[#2563EB]">{step.num}</span>
                <h2 className="text-2xl font-semibold tracking-tight text-[#0A1628]">
                  {step.title}
                </h2>
              </div>
              <div className="md:col-span-4 space-y-1">
                <p className="editorial-label">What MRM does</p>
                <p className="text-base text-[#0A1628] leading-relaxed">{step.mrm}</p>
              </div>
              <div className="md:col-span-4 space-y-1">
                <p className="editorial-label">What you provide</p>
                <p className="text-base text-[#5B6779] leading-relaxed">{step.client}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/start-project"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold px-7 py-3.5 min-h-[48px] transition-colors"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
