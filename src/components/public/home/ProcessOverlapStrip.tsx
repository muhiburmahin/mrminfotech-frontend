'use client';

import React, { useState, useEffect } from 'react';

interface CityClock {
  city: string;
  zone: string;
  overlap: string;
}

const CITIES: CityClock[] = [
  { city: 'Sylhet (HQ)', zone: 'Asia/Dhaka', overlap: '09:00–21:00 BST' },
  { city: 'London', zone: 'Europe/London', overlap: '09:00–15:00 GMT/BST' },
  { city: 'New York', zone: 'America/New_York', overlap: '08:00–11:00 EST/EDT' },
];

function formatCityTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function ProcessOverlapStrip() {
  const [times, setTimes] = useState<string[]>([]);

  useEffect(() => {
    const update = () => setTimes(CITIES.map((c) => formatCityTime(c.zone)));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-t border-b border-[#D8DEE8] py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      {CITIES.map((item, idx) => (
        <div key={item.city} className="flex items-baseline justify-between sm:block">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#5B6779]">
              {item.city}
            </span>
            <span className="font-mono text-sm font-medium text-[#0A1628]">
              {times[idx] || '--:--'}
            </span>
          </div>
          <p className="font-mono text-xs text-[#5B6779] sm:mt-1">{item.overlap}</p>
        </div>
      ))}
    </div>
  );
}
