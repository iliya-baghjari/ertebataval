"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { SaleCountdown } from "@/components/SaleCountdown";

/** Sticky site chrome: header always; festival timer only on /summoning. */
export function SiteChrome() {
  const pathname = usePathname();
  const showSaleTimer =
    pathname === "/summoning" || pathname.startsWith("/summoning/");

  return (
    <div className="sticky top-0 z-50 w-full bg-white">
      <Header />
      {showSaleTimer ? (
        <div className="border-b border-red-800/20">
          <SaleCountdown compact />
        </div>
      ) : null}
    </div>
  );
}
