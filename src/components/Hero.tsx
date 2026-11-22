"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const featureTags = ["لمسی عمودی", "پرداخت یکپارچه", "استقرار سریع", "طراحی صنعتی"];

const heroImages = [
  {
    src: "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
    alt: "کیوسک ایستاده ارتباط اول",
    primary: true,
  },
  {
    src: "/products/0cbba622-79db-4a7b-93fa-7bef91c57ace.jpg",
    alt: "ایستگاه خدماتی ارتباط اول",
  },
  {
    src: "/products/37f7bee5-77d3-4487-b1e7-35e333c37019.jpg",
    alt: "ترمینال پرداخت ارتباط اول",
  },
];

export function Hero() {
  const primary = heroImages[0];
  const thumbs = heroImages.slice(1);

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

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-[0.9fr_1.15fr] md:gap-6 md:px-8 md:py-10">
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
          className="animate-fade relative grid grid-cols-[1fr_0.48fr] items-end gap-3 md:gap-4"
          style={{ animationDelay: "140ms" }}
        >
          <div className="relative overflow-hidden rounded-md bg-[#f4f7fb]">
            <Image
              src={primary.src}
              alt={primary.alt}
              width={1000}
              height={1280}
              priority
              className="mx-auto h-auto w-full max-h-[78vh] object-contain p-2 md:p-3"
              sizes="(max-width: 768px) 75vw, 48vw"
            />
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            {thumbs.map((image, index) => (
              <div
                key={image.src}
                className="relative overflow-hidden rounded-md bg-[#f4f7fb]"
                style={{ animationDelay: `${180 + index * 80}ms` }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={520}
                  height={640}
                  className="h-auto w-full object-contain p-1.5 md:p-2"
                  sizes="(max-width: 768px) 32vw, 18vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
