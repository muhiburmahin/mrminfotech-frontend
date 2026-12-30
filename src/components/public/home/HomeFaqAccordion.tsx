'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqEntry {
  id?: string;
  question: string;
  answer: string;
}

export function HomeFaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const list = (items || []).slice(0, 3);

  if (list.length === 0) return null;

  return (
    <div className="divide-y divide-[#D8DEE8] border-t border-b border-[#D8DEE8]">
      {list.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.id || idx}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[48px]"
            >
              <span className="text-base sm:text-lg font-medium text-[#0A1628] leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 text-[#5B6779] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#2563EB]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-base text-[#5B6779] leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default HomeFaqAccordion;
