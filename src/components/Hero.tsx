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
        className="h-auto max-h-[78vh] w-auto object-contain drop-shadow-2xl"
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
      className="hero-atmosphere relative min-h-[100svh] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-[18%] right-[42%] z-[5] hidden h-40 w-40 rounded-[1.75rem] border-[10px] border-brand-orange/80 border-b-transparent border-l-transparent lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[12%] left-[6%] z-[5] hidden h-48 w-48 rounded-[2rem] border-[12px] border-brand-sky/50 border-t-transparent border-r-transparent md:block"
      />
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute top-24 left-[55%] z-[5] h-72 w-72 -translate-x-1/2 rounded-full bg-brand-sky/20 blur-3xl"
      />

      {/* 3D layer under text — left side so copy can sit on top of it */}
      <div className="absolute inset-0 z-0 md:inset-y-0 md:left-0 md:right-auto md:w-[62%]">
        <HeroCanvas />
      </div>

      {/* Text layer on top of the model */}
      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pt-20 pb-12 md:px-8 md:pt-24 md:pb-16">
        <div className="pointer-events-none relative ms-auto w-full max-w-xl space-y-6 md:space-y-7">
          <p className="animate-rise relative font-heading text-4xl font-extrabold leading-[1.15] tracking-tight text-brand-navy sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            ارتباط
            <br />
            <span className="inline-flex items-center gap-3">
              <span className="relative text-brand-orange">اول</span>
              <span className="pointer-events-none relative inline-flex size-10 items-center justify-center rounded-full border border-brand-navy/15 bg-white/80 text-brand-navy shadow-sm sm:size-11">
                <ArrowDownLeft className="size-5" />
              </span>
            </span>
            <br />
            <span className="relative text-brand-navy">برای حرکت خدمت</span>
          </p>

          <h1
            className="animate-rise relative max-w-md text-base font-medium leading-8 text-brand-navy/80 sm:text-lg"
            style={{ animationDelay: "120ms" }}
          >
            کیوسک‌های سلف‌سرویس با حضور طبیعی در هر فضای خدماتی — نمایشگر لمسی،
            پرداخت یکپارچه و طراحی صنعتی آرام.
          </h1>

          <div
            className="animate-rise relative flex flex-wrap items-center gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <Button
              asChild
              size="lg"
              className="pointer-events-auto h-12 rounded-full bg-brand-orange px-6 text-sm font-semibold text-white hover:bg-brand-orange/90"
            >
              <a href="#products">مشاهده محصولات</a>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="pointer-events-auto h-12 rounded-full bg-white/80 px-6 text-sm font-semibold text-brand-navy shadow-sm hover:bg-white"
            >
              <a href="#gallery">کاوش بیشتر</a>
            </Button>
          </div>

          <div
            className="animate-rise relative flex flex-wrap gap-2 pt-1"
            style={{ animationDelay: "320ms" }}
          >
            {featureTags.map((tag) => (
              <span
                key={tag}
                className="relative rounded-full border border-brand-navy/12 bg-white/70 px-3 py-1.5 text-xs font-medium text-brand-navy/70 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
