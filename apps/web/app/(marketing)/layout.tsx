import { MarketingHeader } from '@/components/marketing/MarketingHeader';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';

// Shared chrome for every public marketing page (landing, and any future
// pricing/about/contact pages). Kept separate from the dashboard layout
// (sidebar + auth session) and the auth pages (login/register, which use
// their own split-screen layout) since none of them share this nav/footer.
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <MarketingHeader />
      <div className="flex-1">{children}</div>
      <MarketingFooter />
    </div>
  );
}
