'use client';

import { createContext, useContext, useRef, type RefObject } from 'react';
import { MarketingHeader } from './MarketingHeader';
import { MarketingFooter } from './MarketingFooter';

// GSAP's ScrollTrigger defaults to watching window scroll. Since the
// marketing pages scroll inside their own full-viewport container (so we
// can get proper scroll-snap sections), every ScrollReveal instance needs
// a reference to *that* element instead. This context hands it down.
const ScrollerContext = createContext<RefObject<HTMLDivElement> | null>(null);

export function useScroller() {
  return useContext(ScrollerContext);
}

export function MarketingScrollShell({ children }: { children: React.ReactNode }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollerContext.Provider value={scrollerRef}>
      <div
        ref={scrollerRef}
        className="h-dvh overflow-y-auto overflow-x-hidden snap-y snap-proximity scroll-smooth"
      >
        <MarketingHeader />
        {children}
        <MarketingFooter />
      </div>
    </ScrollerContext.Provider>
  );
}
