import { MarketingScrollShell } from '@/components/marketing/MarketingScrollShell';

// Shared chrome for every public marketing page (landing, and any future
// pricing/about/contact pages). Kept separate from the dashboard layout
// (sidebar + auth session) and the auth pages (login/register, which use
// their own split-screen layout) since none of them share this nav/footer.
//
// The actual scrolling happens inside MarketingScrollShell's own
// full-viewport container (not the document), which is what makes the
// per-section scroll-snap and GSAP ScrollTrigger reveals work.
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <MarketingScrollShell>{children}</MarketingScrollShell>;
}
