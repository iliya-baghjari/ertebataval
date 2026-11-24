import { Header } from "@/components/Header";
import { SaleCountdown } from "@/components/SaleCountdown";

/** Sticky top chrome: navbar + festival timer stay pinned together on scroll. */
export function SiteChrome() {
  return (
    <div className="sticky top-0 z-50 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.06)]">
      <Header />
      <SaleCountdown compact />
    </div>
  );
}
