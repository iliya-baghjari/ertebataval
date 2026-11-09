"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const slides = [
  {
    name: "کیوسک ایستاده ارتباط اول",
    summary: "نمایشگر عمودی، سکوی پرداخت و پرینتر رسید در یک بدنه ایستاده.",
    image: "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
  },
  {
    name: "ایستگاه خدماتی ارتباط اول",
    summary: "طراحی مات برای لابی‌های پرتردد و شوروم اپراتورها.",
    image: "/products/0cbba622-79db-4a7b-93fa-7bef91c57ace.jpg",
  },
  {
    name: "ترمینال پرداخت ارتباط اول",
    summary: "ماژول POS نارنجی و پرداخت بدون تماس برای سلف‌سرویس.",
    image: "/products/37f7bee5-77d3-4487-b1e7-35e333c37019.jpg",
  },
];

export function KioskCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const sync = () => setCurrent(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    api.on("reInit", sync);

    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  return (
    <section
      id="gallery"
      className="border-t border-border/60 bg-white/50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-sky">
            گالری
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            نگاهی نزدیک‌تر به کیوسک‌ها
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            بین تصاویر محصولات جابه‌جا شوید و جزئیات بدنه، نمایشگر و سخت‌افزار
            پرداخت را ببینید.
          </p>
        </div>

        <Carousel
          setApi={setApi}
          opts={{ align: "center", loop: true, direction: "rtl" }}
          className="w-full"
        >
          <CarouselContent className="-mr-4 ml-0">
            {slides.map((slide) => (
              <CarouselItem
                key={slide.image}
                className="basis-full pr-4 pl-0 md:basis-[70%] lg:basis-[55%]"
              >
                <article className="overflow-hidden rounded-2xl bg-[linear-gradient(165deg,#f8fbff,#d7eaf7)] ring-1 ring-brand-sky/25">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-md">
                    <Image
                      src={slide.image}
                      alt={slide.name}
                      fill
                      className="object-contain p-6 md:p-8"
                      sizes="(max-width: 768px) 100vw, 55vw"
                    />
                  </div>
                  <div className="space-y-2 border-t border-brand-sky/20 bg-white/70 px-5 py-4 text-center backdrop-blur-sm">
                    <h3 className="font-heading text-lg font-bold text-brand-navy">
                      {slide.name}
                    </h3>
                    <p className="text-sm leading-7 text-muted-foreground">
                      {slide.summary}
                    </p>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <CarouselNext
                aria-label="اسلاید بعدی"
                className="static size-10 translate-y-0 rounded-xl border-brand-sky/40 bg-white text-brand-navy hover:bg-brand-sky/15 disabled:opacity-40"
              />
              <CarouselPrevious
                aria-label="اسلاید قبلی"
                className="static size-10 translate-y-0 rounded-xl border-brand-sky/40 bg-white text-brand-navy hover:bg-brand-sky/15 disabled:opacity-40"
              />
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="اسلایدهای گالری">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  role="tab"
                  aria-selected={current === index}
                  aria-label={`نمایش ${slide.name}`}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    current === index
                      ? "w-8 bg-brand-orange"
                      : "w-2.5 bg-brand-navy/20 hover:bg-brand-sky/60"
                  )}
                  onClick={() => api?.scrollTo(index)}
                />
              ))}
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
