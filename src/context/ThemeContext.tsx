'use client';

import React, { createContext, useContext } from 'react';
import { EDITORIAL_TOKENS } from '@/design-system/tokens';

interface ThemeContextValue {
  tokens: typeof EDITORIAL_TOKENS;
}

const ThemeContext = createContext<ThemeContextValue>({
  tokens: EDITORIAL_TOKENS,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeContext.Provider value={{ tokens: EDITORIAL_TOKENS }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
