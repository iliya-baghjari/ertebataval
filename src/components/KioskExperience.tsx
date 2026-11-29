import Script from "next/script";

export function KioskExperience() {
  return (
    <section id="experience" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded bg-brand-navy/8 px-2.5 py-0.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            ویدیوی معرفی
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            یک نگاه کوتاه به تجربه واقعی کار با کیوسک‌های ارتباط اول
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#555B63] sm:text-base">
            در این تیزر، ظاهر نهایی، کیفیت ساخت و حس کاربری کیوسک را همان‌طور که
            در محیط واقعی دیده می‌شود بررسی کنید و سریع‌تر برای پروژه خود تصمیم
            بگیرید.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#EDF0F6] bg-[#F6F8FB] p-3 shadow-[0_24px_70px_-42px_rgba(27,39,94,0.28)] sm:p-4">
          <div className="relative overflow-hidden rounded-xl bg-[#0F172A]">
            <div className="min-h-[280px] sm:min-h-[360px] md:min-h-[520px]">
              <div id="61832469625" className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
      <Script
        id="aparat-kiosk-teaser"
        src="https://www.aparat.com/embed/owhi140?data[rnddiv]=61832469625&data[responsive]=yes&muted=true&titleShow=true"
        strategy="lazyOnload"
      />
    </section>
  );
}
