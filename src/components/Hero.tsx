"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "۱۱+", label: "سال تجربه" },
  { value: "۳۰+", label: "مدل کیوسک" },
  { value: "۵۰۰+", label: "پروژه اجراشده" },
  { value: "۱۰۰٪", label: "پشتیبانی محلی" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#1C1F24_0%,#2C313A_55%,#295cad_140%)] text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 85% 20%, rgba(94,184,239,0.35), transparent 55%), radial-gradient(ellipse 40% 40% at 10% 80%, rgba(240,120,24,0.22), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-10 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:py-16 lg:py-20">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-brand-orange/15 px-4 py-1.5 text-[13px] font-semibold text-[#FFB877]">
              تولیدکننده کیوسک دیجیتال همراه اول
            </span>

            <h1 className="animate-rise font-heading text-[1.7rem] font-extrabold leading-[1.45] tracking-tight sm:text-4xl sm:leading-[1.4] md:text-[2.35rem]">
              راهکارهای لمسی و سلف‌سرویس، طراحی و ساخت ایران
            </h1>

            <p
              className="animate-rise max-w-xl text-base leading-8 text-[#C7CCD4]"
              style={{ animationDelay: "100ms" }}
            >
              کیوسک‌های دیجیتال همراه اول با هدف دسترسی آسان، سریع و هوشمند به
              خدمات ارتباطی طراحی شده‌اند — از سخت‌افزار تا استقرار و پشتیبانی.
            </p>

            <div
              className="animate-rise flex flex-wrap items-center gap-3 pt-1"
              style={{ animationDelay: "180ms" }}
            >
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg bg-[#A64F12] px-6 text-sm font-bold text-white hover:bg-[#8E4310]"
              >
                <a href="#products">مشاهده محصولات</a>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/14"
              >
                <Link href="/farakhwan">شرکت در فراخوان</Link>
              </Button>
            </div>
          </div>

          <div
            className="animate-fade relative flex min-h-[340px] items-end justify-center md:min-h-[460px]"
            style={{ animationDelay: "120ms" }}
          >
            <div className="animate-drift relative w-full max-w-[420px] md:max-w-[480px]">
              <Image
                src="/products/kiosk-hero.png"
                alt="کیوسک دیجیتال همراه اول"
                width={654}
                height={2037}
                priority
                className="mx-auto h-auto w-full max-h-[70vh] object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
                sizes="(max-width: 768px) 85vw, 42vw"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-white/10 py-8 sm:grid-cols-4 md:gap-6 md:py-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl font-extrabold tracking-tight text-white md:text-4xl" dir="ltr">
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] font-medium text-[#9AA1AC]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
