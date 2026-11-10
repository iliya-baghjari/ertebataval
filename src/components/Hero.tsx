"use client";

import { useEffect, useState, type ComponentType } from "react";
import Image from "next/image";
import { ArrowDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type SceneProps = { onError?: () => void };

const featureTags = ["لمسی عمودی", "پرداخت یکپارچه", "استقرار سریع", "طراحی صنعتی"];

function HeroFallback() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <Image
        src="/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg"
        alt="کیوسک ایستاده ارتباط اول"
        width={640}
        height={820}
        className="h-auto max-h-[70vh] w-auto object-contain drop-shadow-2xl"
        priority
      />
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

  if (failed) return <HeroFallback />;

  if (!Scene) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-[65%] w-[38%] max-w-[200px] animate-pulse rounded-2xl bg-brand-navy/10" />
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <Scene onError={() => setFailed(true)} />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="hero-atmosphere relative min-h-[100svh] overflow-hidden pt-16 md:pt-20"
    >
      {/* Soft brand L-shape accents inspired by the reference layout */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[18%] right-[42%] hidden h-40 w-40 rounded-[1.75rem] border-[10px] border-brand-orange/80 border-b-transparent border-l-transparent lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[12%] left-[6%] hidden h-48 w-48 rounded-[2rem] border-[12px] border-brand-sky/50 border-t-transparent border-r-transparent md:block"
      />
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute top-24 left-[55%] h-72 w-72 -translate-x-1/2 rounded-full bg-brand-sky/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-6 px-5 py-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-4 md:px-8 md:py-10">
        {/* Copy — right side in RTL */}
        <div className="relative max-w-xl space-y-6 md:space-y-7">
          <p className="animate-rise font-heading text-4xl font-extrabold leading-[1.15] tracking-tight text-brand-navy sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            ارتباط
            <br />
            <span className="inline-flex items-center gap-3">
              <span className="text-brand-orange">اول</span>
              <span className="inline-flex size-10 items-center justify-center rounded-full border border-brand-navy/15 bg-white/70 text-brand-navy shadow-sm sm:size-11">
                <ArrowDownLeft className="size-5" />
              </span>
            </span>
            <br />
            <span className="text-brand-navy">برای حرکت خدمت</span>
          </p>

          <h1
            className="animate-rise max-w-md text-base font-medium leading-8 text-brand-navy/75 sm:text-lg"
            style={{ animationDelay: "120ms" }}
          >
            کیوسک‌های سلف‌سرویس با حضور طبیعی در هر فضای خدماتی — نمایشگر لمسی،
            پرداخت یکپارچه و طراحی صنعتی آرام.
          </h1>

          <div
            className="animate-rise flex flex-wrap items-center gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-brand-orange px-6 text-sm font-semibold text-white hover:bg-brand-orange/90"
            >
              <a href="#products">مشاهده محصولات</a>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="h-12 rounded-full bg-brand-navy/8 px-6 text-sm font-semibold text-brand-navy hover:bg-brand-navy/12"
            >
              <a href="#gallery">کاوش بیشتر</a>
            </Button>
          </div>

          <div
            className="animate-rise flex flex-wrap gap-2 pt-1"
            style={{ animationDelay: "320ms" }}
          >
            {featureTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-brand-navy/12 bg-white/50 px-3 py-1.5 text-xs font-medium text-brand-navy/70 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Frameless 3D — left side in RTL, floating on atmosphere */}
        <div
          className="animate-fade relative h-[52vh] min-h-[400px] w-full md:h-[min(78vh,720px)] md:min-h-[520px]"
          style={{ animationDelay: "160ms" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[8%] rounded-[2rem] bg-brand-navy/[0.04] blur-0"
          />
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
