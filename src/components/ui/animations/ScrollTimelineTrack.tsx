'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export interface ScrollTimelineTrackProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollTimelineTrack({ children, className = '' }: ScrollTimelineTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 50%'],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Dynamic Animated Scroll Line on Desktop */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute top-12 left-8 right-8 h-0.5 bg-[var(--theme-border)] pointer-events-none z-0"
      >
        {!shouldReduceMotion ? (
          <motion.div
            style={{ scaleX, transformOrigin: '0%' }}
            className="h-full bg-[var(--theme-bg-surface)] from-[var(--theme-accent)]/40 via-[var(--theme-accent)] to-[var(--theme-accent)]"
          />
        ) : (
          <div className="h-full w-full bg-[var(--theme-accent)]/50" />
        )}
      </div>

      {children}
    </div>
  );
}

export default ScrollTimelineTrack;
