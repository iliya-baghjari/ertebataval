"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
          opts={{ align: "start", loop: true, direction: "rtl" }}
          className="w-full"
        >
          <CarouselContent className="-ml-0">
            {slides.map((slide) => (
              <CarouselItem
                key={slide.image}
                className="basis-full pl-0 md:basis-1/2 lg:basis-1/3 md:pl-4"
              >
                <article className="mx-2 overflow-hidden rounded-2xl bg-[linear-gradient(165deg,#f8fbff,#d7eaf7)] ring-1 ring-brand-sky/25 md:mx-0">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={slide.image}
                      alt={slide.name}
                      fill
                      className="object-contain p-6"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="space-y-2 border-t border-brand-sky/20 bg-white/70 px-5 py-4 backdrop-blur-sm">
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
          <div className="mt-6 flex items-center justify-center gap-3">
            <CarouselNext
              aria-label="اسلاید بعدی"
              className="static translate-y-0 rounded-xl border-brand-sky/40 bg-white text-brand-navy hover:bg-brand-sky/15"
            />
            <CarouselPrevious
              aria-label="اسلاید قبلی"
              className="static translate-y-0 rounded-xl border-brand-sky/40 bg-white text-brand-navy hover:bg-brand-sky/15"
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
