import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="bg-[#FAFAFB] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#EDF0F6] bg-white p-4 shadow-[0_18px_40px_rgba(20,25,60,0.08)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F6F8FB]">
            <Image
              src="/products/hamrah-aval-source.jpg"
              alt="کیوسک دیجیتال ارتباط اول"
              fill
              className="object-contain p-6"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            درباره ارتباط اول
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold leading-10 tracking-tight text-[#1C1F24] sm:text-[1.75rem]">
            از ایده تا محصول نهایی
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-[#555B63]">
            ارتباط اول سامانه‌های سلف‌سرویس ایستاده می‌سازد؛ برای اپراتورهایی که به
            پایداری، نمایشگر آماده برند و سخت‌افزار پرداخت مقاوم در لابی‌های واقعی
            نیاز دارند. کیوسک‌های دیجیتال همراه اول دسترسی به خدمات ارتباطی را
            سریع‌تر، هوشمندتر و بدون صف‌های طولانی می‌کنند.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-[#2C313A]">
            {[
              "بدنه صنعتی با مدیریت کابل داخلی",
              "POS، اسکنر و پرینتر در یک سکوی یکپارچه",
              "پیکربندی، قطعات یدکی و برنامه‌ریزی استقرار محلی",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-navy" />
                {item}
              </li>
            ))}
          </ul>

          <Button
            asChild
            className="mt-8 h-11 rounded-lg bg-[#1C1F24] px-6 text-sm font-bold text-white hover:bg-black"
          >
            <Link href="/#contact">مشاوره با کارشناسان</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
