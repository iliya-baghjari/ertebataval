import {
  CreditCard,
  Headphones,
  MonitorSmartphone,
  Settings2,
  ShieldCheck,
  Tablet,
  Touchpad,
  Tv,
} from "lucide-react";

const features = [
  { icon: Touchpad, title: "کیوسک لمسی" },
  { icon: MonitorSmartphone, title: "استند دیجیتال" },
  { icon: Tablet, title: "میز لمسی" },
  { icon: CreditCard, title: "ترمینال پرداخت" },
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
            دسته‌بندی محصولات
          </span>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            بر اساس نیاز شما
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center gap-3 rounded-xl border border-[#e0e0e0] bg-white px-3 py-6 text-center transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
            >
              <div className="inline-flex size-12 items-center justify-center rounded-lg bg-brand-navy/8 text-brand-navy">
                <feature.icon className="size-6" strokeWidth={2} />
              </div>
              <h3 className="font-heading text-sm font-bold text-[#1C1F24] sm:text-[15px]">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
