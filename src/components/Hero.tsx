"use client";

import Image from "next/image";
import Link from "next/link";
import { Headphones, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "۱۱+", label: "سال تجربه", icon: Wrench },
  { value: "۵۰+", label: "پروژه اجراشده", icon: Headphones },
  { value: "۱۰۰٪", label: "پشتیبانی محلی", icon: ShieldCheck },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#1f1f1f] pb-16 text-white md:pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 88% 18%, rgba(41,92,171,0.4), transparent 55%), radial-gradient(ellipse 35% 35% at 8% 78%, rgba(255,79,0,0.12), transparent 50%), linear-gradient(135deg,#1C1F24 0%,#2a2a2a 55%,#1f1f1f 100%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-8 py-10 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:py-16 lg:py-20">
          <div className="order-2 space-y-5 md:order-1 md:space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 text-[13px] font-semibold text-[#C7CCD4]">
              <span className="size-1.5 rounded-full bg-brand-orange" />
              ارتباط اول
            </span>

            <h1 className="animate-rise font-heading text-[1.55rem] font-extrabold leading-[1.5] tracking-tight sm:text-4xl sm:leading-[1.4] md:text-[2.35rem]">
              کیوسک‌های دیجیتال همراه اول؛ گامی در مسیر توسعه خدمات هوشمند و
              غیرحضوری
            </h1>

            <p
              className="animate-rise max-w-xl text-[15px] leading-8 text-[#C7CCD4] sm:text-base"
              style={{ animationDelay: "100ms" }}
            >
              کیوسک‌های دیجیتال همراه اول با هدف توسعه دسترسی آسان، سریع و هوشمند
              به خدمات ارتباطی و دیجیتال طراحی شده‌اند. این دستگاه‌ها با بهره‌گیری
              از فناوری‌های نوین و زیرساخت‌های نرم‌افزاری و سخت‌افزاری، امکان ارائه
              بخشی از خدمات همراه اول را به‌صورت خودکار و بدون نیاز به مراجعه
              مستقیم به کارشناسان فراهم می‌کنند.
            </p>

            <p
              className="animate-rise max-w-xl text-[15px] leading-8 text-[#9AA1AC] sm:text-base"
              style={{ animationDelay: "160ms" }}
            >
              این راهکار با ساده‌سازی فرآیند دریافت خدمات، کاهش زمان انتظار، افزایش
              دسترس‌پذیری و بهبود تجربه مشتریان، نقش مؤثری در توسعه شبکه خدمات
              دیجیتال همراه اول ایفا می‌کند.
            </p>

            <div
              className="animate-rise flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ animationDelay: "220ms" }}
            >
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-lg bg-brand-navy px-6 text-sm font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
              >
                <a href="#gallery">مشاهده گالری</a>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-lg border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/14 sm:w-auto"
              >
                <Link href="/summoning">شرکت در فراخوان</Link>
              </Button>
            </div>
          </div>

          <div
            className="animate-fade relative order-1 flex min-h-[280px] items-end justify-center sm:min-h-[340px] md:order-2 md:min-h-[460px]"
            style={{ animationDelay: "120ms" }}
          >
            <div className="animate-drift relative w-full max-w-[280px] sm:max-w-[420px] md:max-w-[480px]">
              <Image
                src="/products/kiosk-hero.png"
                alt="کیوسک دیجیتال همراه اول — ارتباط اول"
                width={654}
                height={2037}
                priority
                className="mx-auto h-auto w-full max-h-[52vh] object-contain drop-shadow-[0_12px_28px_rgba(255,255,255,0.22)] drop-shadow-[0_4px_14px_rgba(94,184,239,0.2)] sm:max-h-[70vh]"
                sizes="(max-width: 640px) 75vw, (max-width: 768px) 85vw, 42vw"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative rounded-xl bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:p-5"
            >
              <div
                className="pe-10 font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl"
                dir="ltr"
              >
                {stat.value}
              </div>
              <div className="mt-1 pe-10 text-[13px] font-medium text-[#666]">
                {stat.label}
              </div>
              <span className="absolute bottom-3 left-3 inline-flex size-8 items-center justify-center rounded-lg bg-brand-navy text-white">
                <stat.icon className="size-4" strokeWidth={2.2} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
