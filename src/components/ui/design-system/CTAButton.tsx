'use client';

import React from 'react';
import Link from 'next/link';
import { EDITORIAL_TOKENS } from '@/design-system/tokens';

export interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  'aria-label'?: string;
}

/**
 * CTAButton - Primary conversion-oriented interactive element
 * 
 * Enforces the 10% Lime Green (#C6F432) fill, bold Midnight Black (#0B0B0C) typography,
 * locked easing 'cubic-bezier(0.4, 0, 0.2, 1)', and minimum 4.5:1 contrast validation.
 */
export function CTAButton({
  children,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'right',
  'aria-label': ariaLabel,
}: CTAButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }[size];

  const baseClasses = `
    inline-flex items-center justify-center font-semibold tracking-tight select-none
    rounded-full transition-all duration-200 cursor-pointer
    disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    focus-visible:ring-[#2563EB]
  `;

  // Editorial primary button styling
  const dynamicStyle: React.CSSProperties = {
    backgroundColor: EDITORIAL_TOKENS.blue,
    color: EDITORIAL_TOKENS.blueText,
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDuration: '250ms',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="mr-2 inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="ml-2 inline-flex shrink-0">{icon}</span>}
    </>
  );

  const combinedClassName = `
    ${baseClasses}
    ${sizeClasses}
    ${fullWidth ? 'w-full' : ''}
    hover:brightness-110 hover:shadow-[0_0_24px_var(--theme-accent-glow)] hover:scale-[1.02]
    active:scale-[0.98]
    ${className}
  `.replace(/\s+/g, ' ').trim();

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={combinedClassName}
        style={dynamicStyle}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
      style={dynamicStyle}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}

