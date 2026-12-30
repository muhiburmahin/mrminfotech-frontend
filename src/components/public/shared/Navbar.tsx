'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Work', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
];

export interface NavbarProps {
  initialProducts?: unknown[];
  initialServices?: unknown[];
  contactEmail?: string | null;
}

export function Navbar({ contactEmail }: NavbarProps = {}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = mobileOpen ? 'hidden' : '';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname?.startsWith(`${href}/`));

  const isHome = pathname === '/';

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled || !isHome
            ? 'bg-[#F7F5F0] border-b border-[#D8DEE8]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          <Logo variant="dark" size="md" onClick={() => setMobileOpen(false)} />

          {/* Desktop Navigation — clean single row, 1024px+ safe */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[15px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'text-[#0A1628]'
                      : 'text-[#5B6779] hover:text-[#0A1628]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {active && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"
                      />
                    )}
                    <span>{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/start-project"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-5 py-2.5 min-h-[44px] whitespace-nowrap transition-colors duration-150"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#D8DEE8] bg-white text-[#0A1628] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-[#F7F5F0] pt-20 pb-8 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
        >
          <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[#D8DEE8] border-t border-b border-[#D8DEE8]">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 flex items-center justify-between text-2xl font-semibold tracking-tight text-[#0A1628]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {active && <span className="w-2 h-2 rounded-full bg-[#2563EB]" />}
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#5B6779]" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 space-y-4">
            <Link
              href="/start-project"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold px-6 py-3.5 min-h-[48px]"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {contactEmail && (
              <p className="text-center text-sm text-[#5B6779]">
                Direct:{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[#0A1628] font-medium underline underline-offset-4"
                >
                  {contactEmail}
                </a>
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
