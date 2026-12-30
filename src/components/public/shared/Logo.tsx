'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  variant?: 'light' | 'dark';
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export function Logo({
  variant = 'dark',
  showText = true,
  size = 'md',
  className = '',
  onClick,
}: LogoProps) {
  const isReversed = variant === 'light';

  const textSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-lg sm:text-xl';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/' || window.location.pathname === '') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${className}`}
      aria-label="MRM InfoTech"
    >
      {showText && (
        <span className={`tracking-tight ${textSize} leading-none`}>
          <span className={`font-bold ${isReversed ? 'text-[#F7F5F0]' : 'text-[#0A1628]'}`}>
            MRM
          </span>{' '}
          <span className="font-medium text-[#2563EB]">InfoTech</span>
        </span>
      )}
    </Link>
  );
}
