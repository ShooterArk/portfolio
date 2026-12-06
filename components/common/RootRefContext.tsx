"use client"
import React, { createContext, useRef, type RefObject } from 'react';

export const RootRefContext = createContext<RefObject<HTMLDivElement | null>>({
  current: null,
});

export const RootRefProvider = ({ children }: { children: React.ReactNode }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <RootRefContext.Provider value={rootRef}>
      {children}
    </RootRefContext.Provider>
  );
};
