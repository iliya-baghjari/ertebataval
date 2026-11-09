"use client";

import { useEffect, useState, type ComponentType } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type SceneProps = { onError?: () => void };

function HeroFallback({ label }: { label: string }) {
  return (
    <div className="relative flex h-full min-h-[360px] items-center justify-center">
      <Image
        src="/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg"
        alt="کیوسک ایستاده ارتباط اول"
        width={640}
        height={820}
        className="h-auto max-h-[62vh] w-auto object-contain drop-shadow-xl"
        priority
      />
      <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/80 px-3 py-1 text-xs text-brand-navy/70 backdrop-blur-sm">
        {label}
      </p>
    </div>
  );
}

function HeroCanvas() {
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    import("@/components/kiosk/KioskScene")
      .then((mod) => {
        if (!cancelled) setScene(() => mod.KioskScene);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) {
    return <HeroFallback label="نمای محصول" />;
  }

  if (!Scene) {
    return (
      <div className="flex h-full min-h-[360px] items-center justify-center">
        <div className="h-[70%] w-[42%] max-w-[220px] animate-pulse rounded-2xl bg-brand-navy/10" />
      </div>
    );
  }

  return (
    <div className="h-full min-h-[360px] w-full animate-drift">
      <Scene onError={() => setFailed(true)} />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="hero-atmosphere relative min-h-[100svh] overflow-hidden pt-20 md:pt-24"
    >
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-sky/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-10 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl"
      />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-10 md:px-8 md:py-6">
        {/* Copy column — keep below header, never over the canvas */}
        <div className="relative z-10 max-w-xl space-y-6 md:self-center">
          <p className="animate-rise font-heading text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl md:text-6xl">
            ارتباط <span className="text-brand-orange">اول</span>
          </p>
          <h1
            className="animate-rise text-xl font-semibold leading-snug text-brand-navy/90 sm:text-2xl md:text-3xl"
            style={{ animationDelay: "120ms" }}
          >
            کیوسک‌هایی که حضورشان در هر فضای خدماتی طبیعی به‌نظر می‌رسد.
          </h1>
          <p
            className="animate-rise max-w-md text-base leading-8 text-muted-foreground sm:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            نمایشگر لمسی عمودی، سخت‌افزار پرداخت و طراحی صنعتی آرام — آماده
            استقرار در مراکز مخابراتی، فروشگاهی و بانکی.
          </p>
          <div
            className="animate-rise flex flex-wrap items-center gap-3 pt-1"
            style={{ animationDelay: "320ms" }}
          >
            <Button
              asChild
              size="lg"
              className="h-11 rounded-xl bg-brand-orange px-5 text-sm text-white hover:bg-brand-orange/90"
            >
              <a href="#products">مشاهده محصولات</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 rounded-xl border-brand-sky/50 bg-white/60 px-5 text-sm text-brand-navy backdrop-blur-sm hover:bg-brand-sky/15"
            >
              <a href="#contact">دریافت پیشنهاد قیمت</a>
            </Button>
          </div>
        </div>

        {/* 3D column — clear of header, own stacking context */}
        <div
          className="animate-fade relative z-0 isolate h-[48vh] min-h-[340px] w-full md:h-[min(68vh,640px)] md:min-h-[420px]"
          style={{ animationDelay: "180ms" }}
        >
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
