'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface CorporateRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
}

export function CorporateReveal({
  children,
  delay = 0,
  duration = 0.45,
  direction = 'up',
  className = '',
}: CorporateRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion || direction === 'none') {
    return <div className={className}>{children}</div>;
  }

  const offset = 18;
  const initialVariants = {
    up: { opacity: 0, y: offset },
    down: { opacity: 0, y: -offset },
    left: { opacity: 0, x: offset },
    right: { opacity: 0, x: -offset },
  };

  return (
    <motion.div
      initial={initialVariants[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Corporate subtle ease-out
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default CorporateReveal;
