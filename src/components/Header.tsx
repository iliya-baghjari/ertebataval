"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#products", label: "محصولات" },
  { href: "#about", label: "درباره ما" },
  { href: "#contact", label: "تماس با ما" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        // pointer-events-none so the bar doesn't block the 3D kiosk;
        // interactive children re-enable clicks.
        "pointer-events-none fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border/70 bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-background/70 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <a
          href="#top"
          className="pointer-events-auto group flex items-center gap-2.5"
        >
          <BrandMark />
          <span className="font-heading text-lg font-extrabold tracking-tight text-brand-navy">
            ارتباط <span className="text-brand-orange">اول</span>
          </span>
        </a>

        <nav className="pointer-events-auto hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand-navy"
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            size="lg"
            className="rounded-xl bg-brand-navy px-4 text-white hover:bg-brand-navy/90"
          >
            <a href="#contact">درخواست مشاوره</a>
          </Button>
        </nav>

        <button
          type="button"
          className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-xl border border-border bg-white/70 md:hidden"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="pointer-events-auto border-t border-border bg-background/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2 text-base font-medium text-brand-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="mt-1 w-full rounded-xl bg-brand-orange text-white hover:bg-brand-orange/90"
            >
              <a href="#contact" onClick={() => setOpen(false)}>
                درخواست مشاوره
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
