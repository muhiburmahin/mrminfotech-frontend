'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FALLBACK_COMPANY_PROFILE, type CompanyProfile } from '@/lib/api/public';

interface FooterLinkItem {
  slug?: string;
  title?: string;
  name?: string;
}

interface FooterProps {
  initialCompany?: CompanyProfile | null;
  initialProducts?: FooterLinkItem[] | null;
  initialServices?: FooterLinkItem[] | null;
}

function getSylhetTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Footer({ initialCompany, initialProducts, initialServices }: FooterProps = {}) {
  const currentYear = new Date().getFullYear();
  const [company, setCompany] = useState<CompanyProfile>(initialCompany || FALLBACK_COMPANY_PROFILE);
  const [sylhetTime, setSylhetTime] = useState<string>('');

  useEffect(() => {
    if (initialCompany) {
      queueMicrotask(() => setCompany(initialCompany));
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const _sync = (data: CompanyProfile) => setCompany(data);
  }, [initialCompany]);

  useEffect(() => {
    queueMicrotask(() => setSylhetTime(getSylhetTime()));
    const timer = setInterval(() => setSylhetTime(getSylhetTime()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const validEmail =
    company.email && company.email !== 'contact@mrminfotech.com'
      ? company.email
      : null;

  const validPhone =
    company.phone && !/880170{7}/.test(company.phone)
      ? company.phone
      : null;

  const validWhatsapp =
    company.whatsapp && !/880170{7}/.test(company.whatsapp)
      ? company.whatsapp
      : null;

  return (
    <footer className="bg-[#071426] text-[#F7F5F0] border-t border-[#1B2B44]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 pt-16 pb-12">
        {/* Top Row: Oversized Wordmark + Sylhet Live Time */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#1B2B44]">
          <div>
            <Link href="/" className="inline-block tracking-tight text-3xl sm:text-5xl font-bold leading-none">
              <span className="text-[#F7F5F0]">MRM</span>{' '}
              <span className="text-[#2563EB] font-medium">InfoTech</span>
            </Link>
            <p className="mt-3 text-sm text-[#94A3B8] max-w-md">
              {company.description || 'Engineering studio in Sylhet, Bangladesh building websites, booking systems, and custom software.'}
            </p>
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.08em] text-[#94A3B8]">
            <span>Sylhet, Bangladesh</span>
            {sylhetTime && (
              <span className="ml-3 text-[#F7F5F0]">{sylhetTime} BST</span>
            )}
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-12 border-b border-[#1B2B44] text-sm">
          {/* Studio */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#94A3B8]">
              Studio
            </h3>
            <ul className="space-y-2.5 text-[#CBD5E1]">
              <li><Link href="/projects" className="hover:text-white transition-colors">Work</Link></li>
              <li><Link href="/process" className="hover:text-white transition-colors">Process</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#94A3B8]">
              Services
            </h3>
            <ul className="space-y-2.5 text-[#CBD5E1]">
              {Array.isArray(initialServices) && initialServices.length > 0 ? (
                initialServices.slice(0, 4).map((s, idx) =>
                  s.slug ? (
                    <li key={s.slug || idx}>
                      <Link href={`/services/${s.slug}`} className="hover:text-white transition-colors">
                        {s.title || s.name || s.slug}
                      </Link>
                    </li>
                  ) : null,
                )
              ) : (
                <>
                  <li><Link href="/services" className="hover:text-white transition-colors">Websites</Link></li>
                  <li><Link href="/services" className="hover:text-white transition-colors">E-commerce</Link></li>
                  <li><Link href="/services" className="hover:text-white transition-colors">Booking systems</Link></li>
                  <li><Link href="/services" className="hover:text-white transition-colors">Custom software</Link></li>
                </>
              )}
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#94A3B8]">
              Products
            </h3>
            <ul className="space-y-2.5 text-[#CBD5E1]">
              {Array.isArray(initialProducts) && initialProducts.length > 0 ? (
                initialProducts.slice(0, 3).map((p, idx) =>
                  p.slug ? (
                    <li key={p.slug || idx}>
                      <Link href={`/products/${p.slug}`} className="hover:text-white transition-colors">
                        {p.title || p.name || p.slug}
                      </Link>
                    </li>
                  ) : null,
                )
              ) : (
                <>
                  <li><Link href="/products/edumanage-bd" className="hover:text-white transition-colors">EduManage BD</Link></li>
                  <li><Link href="/products/medisheba-bd" className="hover:text-white transition-colors">MediSheba BD</Link></li>
                </>
              )}
              <li><Link href="/products" className="text-[#60A5FA] hover:underline">All products</Link></li>
            </ul>
          </div>

          {/* Direct Contact (Owner-confirmed only) */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#94A3B8]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-[#CBD5E1]">
              {validEmail && (
                <li>
                  <a href={`mailto:${validEmail}`} className="hover:text-white transition-colors break-all">
                    {validEmail}
                  </a>
                </li>
              )}
              {validPhone && (
                <li>
                  <a href={`tel:${validPhone}`} className="hover:text-white transition-colors">
                    {validPhone}
                  </a>
                </li>
              )}
              {validWhatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${validWhatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {company.linkedinUrl && (
                <li>
                  <a href={company.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    LinkedIn
                  </a>
                </li>
              )}
              {company.githubUrl && (
                <li>
                  <a href={company.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    GitHub
                  </a>
                </li>
              )}
              <li>
                <Link href="/start-project" className="text-[#60A5FA] hover:underline">
                  Start a project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            {company.copyrightText?.startsWith('©')
              ? company.copyrightText
              : `© ${currentYear} ${company.legalName || 'MRM InfoTech'}. All rights reserved.`}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
