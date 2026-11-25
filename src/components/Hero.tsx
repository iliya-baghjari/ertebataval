"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Clock3,
  Fingerprint,
  Headphones,
  LayoutGrid,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "۱۱+", label: "سال تجربه", icon: Wrench },
  { value: "۵۰+", label: "پروژه اجراشده", icon: Headphones },
  { value: "۱۰۰٪", label: "پشتیبانی محلی", icon: ShieldCheck },
];

const services: { label: string; icon: LucideIcon }[] = [
  { label: "فروشگاه اختصاصی سیمکارت", icon: Smartphone },
  { label: "هفت روز هفته و شبانه روزی", icon: Clock3 },
  { label: "درامد پایدار", icon: TrendingUp },
  { label: "احراز هویت بایومتریک", icon: Fingerprint },
  { label: "تعویض سیمکارت", icon: ArrowLeftRight },
  { label: "سایر خدمات", icon: LayoutGrid },
];

function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let idleId = 0;
    let timeoutId = 0;

    const armLoad = () => setLoadVideo(true);

    // Defer the large MP4 until after first paint / idle so LCP stays on the poster.
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(armLoad, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(armLoad, 900);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || !video) return;
        if (entry.isIntersecting && loadVideo) {
          void video.play().catch(() => {
            /* autoplay may be blocked; poster remains */
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "80px", threshold: 0.05 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [loadVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loadVideo) return;
    void video.play().catch(() => undefined);
  }, [loadVideo]);

  return (
    <div className="absolute inset-0" aria-hidden>
      {/* Discoverable LCP image — video loads later without blocking paint */}
      <Image
        src="/products/hero-poster.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster="/products/hero-poster.webp"
      >
        {loadVideo ? (
          <source src="/media/hero-bg.mp4" type="video/mp4" />
        ) : null}
      </video>
      <div className="absolute inset-0 bg-[#0b0d12]/72" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 88% 18%, rgba(41,92,171,0.28), transparent 55%), radial-gradient(ellipse 35% 35% at 8% 78%, rgba(255,79,0,0.1), transparent 50%), linear-gradient(180deg, rgba(11,13,18,0.35) 0%, rgba(11,13,18,0.55) 55%, rgba(11,13,18,0.82) 100%)",
        }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#1f1f1f] pb-16 text-white md:pb-20"
    >
      <HeroBackground />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl space-y-6 py-14 md:space-y-7 md:py-20 lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 text-[13px] font-semibold text-[#C7CCD4] backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            ارتباط اول
          </span>

          <h1 className="animate-rise text-justify font-heading text-[1.65rem] font-extrabold leading-[1.55] tracking-tight sm:text-3xl sm:leading-[1.45] lg:text-[2.4rem]">
            کیوسک های هوشمند همراه اول راهکاری نوین برای خدمات
          </h1>

          <ul
            className="animate-rise grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3"
            style={{ animationDelay: "100ms" }}
          >
            {services.map((service) => (
              <li
                key={service.label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-3 backdrop-blur-sm"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
                  <service.icon className="size-5" strokeWidth={2.1} />
                </span>
                <span className="text-justify text-[14px] font-semibold leading-7 text-[#E8EBF0] sm:text-[15px]">
                  {service.label}
                </span>
              </li>
            ))}
          </ul>

          <div
            className="animate-rise flex justify-center pt-1 sm:justify-start sm:pr-16 md:pr-28 lg:pr-36"
            style={{ animationDelay: "180ms" }}
          >
            <Button
              asChild
              size="lg"
              className="h-14 w-full max-w-md rounded-lg bg-brand-navy px-8 text-base font-bold text-white hover:bg-brand-navy/90 sm:w-auto sm:min-w-[280px]"
            >
              <Link href="/summoning">شرکت در فراخوان</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex h-[5.25rem] items-center gap-3 rounded-xl bg-white px-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:h-[6.25rem] sm:gap-4 sm:px-5"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white sm:size-12">
                <stat.icon className="size-5" strokeWidth={2.2} />
              </span>
              <div className="font-heading shrink-0 text-2xl font-extrabold leading-none tracking-tight text-[#1C1F24] sm:text-[1.75rem]">
                {stat.value}
              </div>
              <div className="min-w-0 flex-1 text-justify text-[13px] font-medium leading-5 text-[#555] sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
