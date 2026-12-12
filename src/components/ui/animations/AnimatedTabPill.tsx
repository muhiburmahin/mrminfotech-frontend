'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface AnimatedTabPillProps {
  isActive: boolean;
  layoutId?: string;
  className?: string;
}

export function AnimatedTabPill({
  isActive,
  layoutId = 'activeTabIndicator',
  className = 'absolute inset-0 rounded-full bg-[var(--theme-accent)] shadow-md shadow-[var(--theme-accent-glow)]',
}: AnimatedTabPillProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!isActive) return null;

  if (shouldReduceMotion) {
    return <div className={className} />;
  }

  return (
    <motion.div
      layoutId={layoutId}
      className={className}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 32,
      }}
    />
  );
}

export default AnimatedTabPill;
