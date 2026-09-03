'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScroller } from './MarketingScrollShell';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ScrollReveal({
  children,
  className = '',
  y = 28,
  delay = 0,
  /** If set, animates each direct child as its own staggered reveal instead of the wrapper as one block. */
  stagger,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollerRef = useScroller();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect the user's motion preference — content is still fully
    // visible, it just doesn't animate in.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = stagger ? Array.from(el.children) : el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: 'power2.out',
          stagger: stagger ?? 0,
          scrollTrigger: {
            trigger: el,
            scroller: scrollerRef?.current ?? undefined,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [y, delay, stagger, scrollerRef]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
