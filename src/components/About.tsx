import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="bg-[#FAFAFB] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8 md:px-8">
        <div className="relative order-2 overflow-hidden rounded-2xl border border-[#EDF0F6] bg-white p-3 shadow-[0_18px_40px_rgba(20,25,60,0.08)] sm:p-4 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] max-h-[380px] max-w-md overflow-hidden rounded-xl bg-[#F6F8FB] lg:max-h-none lg:max-w-none">
            <Image
              src="/products/about-kiosk.webp"
              alt="کیوسک دیجیتال همراه اول — ارتباط اول"
              fill
              className="object-contain p-4 sm:p-6"
              sizes="(max-width: 1024px) 90vw, 45vw"
              loading="lazy"
              quality={90}
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="mb-5">
            <BrandMark size="md" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            درباره ارتباط اول
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold leading-10 tracking-tight text-[#1C1F24] sm:text-[1.75rem]">
            توسعه خدمات ارتباطی و دیجیتال
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-8 text-[#555B63]">
            <p>
              ارتباط اول با هدف توسعه و گسترش خدمات ارتباطی و دیجیتال، در بستر
              همکاری با همراه اول و شبکه گسترده دفاتر پیشخوان دولت و نمایندگی‌های
              خدماتی فعالیت می‌کند.
            </p>
            <p>
              این مجموعه با بهره‌گیری از ظرفیت بیش از ۷۰۰۰ دفتر پیشخوان دولت و
              نمایندگی فعال، در مسیر توسعه خدمات نوین، هوشمندسازی فرایندها و ایجاد
              دسترسی آسان‌تر به خدمات ارتباطی برای مشتریان گام برمی‌دارد.
            </p>
            <p>
              کیوسک‌های دیجیتال همراه اول نیز یکی از راهکارهای این مجموعه برای
              توسعه خدمات غیرحضوری، تسهیل فرایند ارائه خدمات و ایجاد تجربه‌ای
              سریع‌تر و هوشمندتر برای کاربران است.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              asChild
              className="h-11 rounded-lg bg-brand-navy px-6 text-sm font-bold text-white hover:bg-brand-navy/90"
            >
              <Link href="/#contact">تماس با ارتباط اول</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-brand-navy bg-white px-6 text-sm font-bold text-brand-navy hover:bg-brand-navy/5 hover:text-brand-navy"
            >
              <a
                href="/docs/ertebat-aval-kiosk-catalog.pdf"
                download="کاتالوگ-ارتباط-اول-کیوسک.pdf"
              >
                دانلود کاتالوگ
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
