"use client";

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

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#1f1f1f] pb-16 text-white md:pb-20"
    >
      <div className="absolute inset-0" aria-hidden>
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/products/kiosk-hero.png"
        >
          <source src="/media/hero-bg.mp4" type="video/mp4" />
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

        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="grid h-[5.25rem] grid-cols-[auto_1fr] items-center gap-x-2 rounded-xl bg-white px-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:h-[6.25rem] sm:gap-x-5 sm:px-5"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white sm:size-12 sm:rounded-xl">
                <stat.icon className="size-4 sm:size-5" strokeWidth={2.2} />
              </span>
              <div className="flex h-full min-w-0 flex-col justify-center gap-1.5 text-start sm:gap-2">
                <div className="font-heading text-lg font-extrabold leading-none tracking-tight text-[#1C1F24] sm:text-[1.75rem]">
                  {stat.value}
                </div>
                <div className="text-justify text-[11px] font-medium leading-4 text-[#555] sm:text-sm sm:leading-5">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
