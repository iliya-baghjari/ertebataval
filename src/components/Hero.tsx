"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const featureTags = ["لمسی عمودی", "پرداخت یکپارچه", "استقرار سریع", "طراحی صنعتی"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-16 md:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[22%] right-[46%] hidden h-36 w-36 rounded-md border-[9px] border-brand-orange/70 border-b-transparent border-l-transparent lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[10%] left-[4%] hidden h-44 w-44 rounded-md border-[10px] border-brand-sky/40 border-t-transparent border-r-transparent md:block"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-[0.95fr_1.05fr] md:gap-4 md:px-8 md:py-10">
        <div className="relative z-10 max-w-xl space-y-6 md:space-y-7">
          <p className="animate-rise font-heading text-4xl font-extrabold leading-[1.15] tracking-tight text-brand-navy sm:text-5xl md:text-6xl lg:text-[4.1rem]">
            ارتباط
            <br />
            <span className="inline-flex items-center gap-3">
              <span className="text-brand-orange">اول</span>
              <span className="inline-flex size-10 items-center justify-center rounded-md border border-brand-navy/10 bg-white text-brand-navy shadow-sm sm:size-11">
                <ArrowDownLeft className="size-5" />
              </span>
            </span>
            <br />
            برای حرکت خدمت
          </p>

          <h1
            className="animate-rise max-w-md text-base font-medium leading-8 text-brand-navy/70 sm:text-lg"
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
              className="h-12 rounded-md bg-brand-orange px-6 text-sm font-semibold text-white hover:bg-brand-orange/90"
            >
              <a href="#products">مشاهده محصولات</a>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="h-12 rounded-md bg-brand-navy/6 px-6 text-sm font-semibold text-brand-navy hover:bg-brand-navy/10"
            >
              <Link href="/farakhwan">شرکت در فراخوان</Link>
            </Button>
          </div>

          <div
            className="animate-rise flex flex-wrap gap-2 pt-1"
            style={{ animationDelay: "320ms" }}
          >
            {featureTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-brand-navy/10 bg-white px-3 py-1.5 text-xs font-medium text-brand-navy/65"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="animate-fade relative flex min-h-[420px] items-end justify-center md:min-h-[560px]"
          style={{ animationDelay: "140ms" }}
        >
          <div className="relative flex w-full max-w-[460px] flex-col items-center md:max-w-[520px]">
            <div className="animate-drift hero-kiosk-float relative z-10 w-full">
              <Image
                src="/products/kiosk-hero.png"
                alt="کیوسک ایستاده ارتباط اول"
                width={654}
                height={2037}
                priority
                className="mx-auto h-auto w-full max-h-[78vh] object-contain"
                sizes="(max-width: 768px) 85vw, 42vw"
              />
            </div>
            <div
              aria-hidden
              className="animate-float-shadow pointer-events-none absolute bottom-2 left-1/2 z-0 h-5 w-[58%] -translate-x-1/2 rounded-[100%] bg-brand-navy/40 blur-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
