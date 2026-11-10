"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#gallery", label: "گالری" },
  { href: "#products", label: "محصولات" },
  { href: "#about", label: "درباره ما" },
  { href: "#contact", label: "تماس" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <div className="relative flex min-w-0 items-center gap-6 lg:gap-10">
          <a
            href="#top"
            className="pointer-events-auto relative flex shrink-0 items-center gap-2.5"
          >
            <BrandMark />
            <span className="relative font-heading text-lg font-extrabold tracking-tight text-brand-navy">
              ارتباط <span className="text-brand-orange">اول</span>
            </span>
          </a>

          <nav className="relative hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="pointer-events-auto relative text-sm font-medium text-brand-navy/55 transition-colors hover:text-brand-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="relative flex items-center gap-3">
          <Button
            asChild
            size="lg"
            className="pointer-events-auto relative hidden h-10 rounded-full bg-brand-navy px-5 text-sm text-white hover:bg-brand-navy/90 md:inline-flex"
          >
            <a href="#contact">تماس با ما</a>
          </Button>

          <button
            type="button"
            className="pointer-events-auto relative inline-flex size-10 items-center justify-center rounded-full border border-brand-navy/10 bg-white/80 md:hidden"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="pointer-events-auto relative border-b border-border bg-background/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav className="relative flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative rounded-lg px-2 py-2 text-base font-medium text-brand-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="relative mt-2 w-full rounded-full bg-brand-orange text-white hover:bg-brand-orange/90"
            >
              <a href="#contact" onClick={() => setOpen(false)}>
                تماس با ما
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
