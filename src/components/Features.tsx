import {
  Headphones,
  MonitorSmartphone,
  Settings2,
  ShieldCheck,
  Touchpad,
  Tv,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  { icon: Touchpad, title: "کیوسک لمسی" },
  { icon: MonitorSmartphone, title: "استند دیجیتال" },
  { icon: Settings2, title: "ساخت سفارشی" },
  { icon: ShieldCheck, title: "گارانتی و خدمات" },
  { icon: Headphones, title: "پشتیبانی محلی" },
  { icon: Tv, title: "نمایشگر صنعتی" },
];

export function Features() {
  return (
    <section id="solutions" className="bg-[#F8F9FA] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-9 flex flex-col items-center gap-2 text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            دسته‌بندی محصولات ارتباط اول
          </span>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            بر اساس نیاز شما
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
          {features.map((feature, index) => {
            const dark = index % 2 === 0;
            return (
              <div
                key={feature.title}
                className={cn(
                  "flex flex-col items-center gap-2.5 rounded-xl px-2.5 py-5 text-center transition-shadow sm:gap-3 sm:px-3 sm:py-6",
                  dark
                    ? "border border-brand-navy bg-brand-navy text-white shadow-[0_8px_20px_rgba(28,58,110,0.22)] hover:shadow-[0_10px_24px_rgba(28,58,110,0.3)]"
                    : "border border-[#e0e0e0] bg-white text-[#1C1F24] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                )}
              >
                <div
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-lg sm:size-12",
                    dark
                      ? "bg-white/12 text-white"
                      : "bg-brand-navy/8 text-brand-navy"
                  )}
                >
                  <feature.icon className="size-5 sm:size-6" strokeWidth={2} />
                </div>
                <h3
                  className={cn(
                    "font-heading text-[13px] font-bold leading-6 sm:text-[15px]",
                    dark ? "text-white" : "text-[#1C1F24]"
                  )}
                >
                  {feature.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
