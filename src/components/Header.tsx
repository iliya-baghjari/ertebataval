"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#products", label: "محصولات" },
  { href: "/#experience", label: "سه‌بعدی" },
  { href: "/#about", label: "درباره ما" },
  { href: "/farakhwan", label: "فراخوان" },
  { href: "/#contact", label: "تماس" },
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
    <header className="sticky top-0 z-50 bg-white">
      <div
        className={cn(
          "overflow-hidden border-b border-black/8 bg-[#F6F6F6] transition-[height] duration-300",
          scrolled ? "h-0 border-b-0" : "h-10"
        )}
      >
        <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-4 px-5 text-[12px] text-[#5C6270] md:px-8">
          <div className="flex min-w-0 items-center gap-4 overflow-hidden">
            <a
              href="tel:+982191000000"
              className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-brand-orange"
              dir="ltr"
            >
              <Phone className="size-3.5 text-brand-orange" />
              ۰۲۱-۹۱۰۰۰۰۰۰
            </a>
            <span className="hidden truncate sm:inline">
              تهران · شنبه تا چهارشنبه ۸–۱۷
            </span>
          </div>
          <a
            href="mailto:info@ertebataval.com"
            className="hidden shrink-0 transition-colors hover:text-brand-orange md:inline"
            dir="ltr"
          >
            info@ertebataval.com
          </a>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-black/[0.08] bg-white transition-shadow",
          scrolled && "shadow-[0_4px_18px_rgba(0,0,0,0.06)]"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[4.25rem] md:px-8">
          <div className="flex min-w-0 items-center gap-5 lg:gap-8">
            <Link href="/" className="shrink-0" aria-label="ارتباط اول">
              <BrandMark />
            </Link>

            <nav className="hidden items-center gap-5 lg:flex">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium whitespace-nowrap text-[#3A3F47] transition-colors hover:text-brand-navy"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Button
              asChild
              size="lg"
              className="hidden h-10 rounded-lg bg-brand-orange px-5 text-sm font-bold text-white hover:bg-[#c85e15] md:inline-flex"
            >
              <Link href="/farakhwan">ثبت سفارش</Link>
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
          <div className="border-t border-border bg-white px-5 py-4 lg:hidden">
            <nav className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-2 text-base font-medium text-[#1C1F24]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                asChild
                className="mt-2 w-full rounded-lg bg-brand-orange text-white hover:bg-[#c85e15]"
              >
                <Link href="/farakhwan" onClick={() => setOpen(false)}>
                  ثبت سفارش
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
