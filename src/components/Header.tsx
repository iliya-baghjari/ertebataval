"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/summoning", label: "شرکت در فراخوان" },
  { href: "/#gallery", label: "گالری" },
  { href: "/#about", label: "درباره ما" },
  { href: "/#contact", label: "تماس با ما" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "w-full border-b border-black/[0.08] bg-white",
        scrolled && "shadow-[0_4px_18px_rgba(0,0,0,0.06)]"
      )}
    >
      <div
        className={cn(
          "overflow-hidden bg-brand-navy text-white transition-[height] duration-300",
          scrolled ? "h-0" : "h-10"
        )}
      >
        <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-3 px-4 text-[11px] font-medium sm:px-5 sm:text-[12px] md:px-8">
          <div className="flex min-w-0 items-center gap-4 overflow-hidden">
            <span className="truncate">ارتباط اول · کیوسک دیجیتال همراه اول</span>
            <a
              href="tel:+982191015656"
              className="hidden shrink-0 items-center gap-1.5 sm:inline-flex hover:opacity-90"
              dir="ltr"
            >
              <Phone className="size-3.5 text-brand-orange" />
              ۰۲۱-۹۱۰۱۵۶۵۶
            </a>
          </div>
          <a
            href="mailto:esimcorporation@gmail.com"
            className="hidden shrink-0 hover:opacity-90 md:inline"
            dir="ltr"
          >
            esimcorporation@gmail.com
          </a>
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-5 md:h-[4.75rem] md:px-8">
          <div className="flex min-w-0 items-center gap-5 lg:gap-8">
            <Link href="/" className="shrink-0" aria-label="ارتباط اول">
              <BrandMark size="lg" />
            </Link>

            <nav className="hidden items-center gap-4 xl:gap-5 lg:flex">
              {links.map((link) => {
                const isSummoning = link.href === "/summoning";
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-[13px] font-medium whitespace-nowrap transition-colors xl:text-sm",
                      isSummoning
                        ? "rounded-lg border-2 border-brand-navy px-3 py-1.5 font-bold text-brand-navy hover:bg-brand-navy hover:text-white"
                        : "text-[#3A3F47] hover:text-brand-navy"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Button
              asChild
              size="lg"
              className="hidden h-10 gap-2 rounded-lg bg-brand-navy px-4 text-sm font-bold text-white hover:bg-brand-navy/90 sm:inline-flex sm:px-5"
            >
              <a
                href="tel:+982191015656"
                dir="ltr"
                aria-label="تماس ۰۲۱-۹۱۰۱۵۶۵۶"
              >
                <Phone className="size-4 text-brand-orange" />
                ۰۲۱-۹۱۰۱۵۶۵۶
              </a>
            </Button>

            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-black/10 bg-white lg:hidden"
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-border bg-white px-4 py-4 sm:px-5 lg:hidden">
            <nav className="flex flex-col gap-2">
              {links.map((link) => {
                const isSummoning = link.href === "/summoning";
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-lg px-2 py-2 text-base font-medium",
                      isSummoning
                        ? "border-2 border-brand-navy text-center font-bold text-brand-navy"
                        : "text-[#1C1F24]"
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Button
                asChild
                className="mt-2 w-full gap-2 rounded-lg bg-brand-navy text-white hover:bg-brand-navy/90"
              >
                <a
                  href="tel:+982191015656"
                  dir="ltr"
                  onClick={() => setOpen(false)}
                  aria-label="تماس ۰۲۱-۹۱۰۱۵۶۵۶"
                >
                  <Phone className="size-4 text-brand-orange" />
                  ۰۲۱-۹۱۰۱۵۶۵۶
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
