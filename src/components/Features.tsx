import { Headphones, MapPinned, Settings2, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Settings2,
    title: "طراحی و ساخت سفارشی",
    body: "ابعاد، رنگ، برندینگ و پیکربندی سخت‌افزار مطابق نیاز پروژه شما.",
  },
  {
    icon: ShieldCheck,
    title: "گارانتی و خدمات",
    body: "پشتیبانی پس از فروش، قطعات یدکی و پاسخ‌گویی مستقیم سازنده.",
  },
  {
    icon: MapPinned,
    title: "تحویل به سراسر کشور",
    body: "ارسال، نصب و راه‌اندازی کیوسک در شعب و نقاط فروش شما.",
  },
  {
    icon: Headphones,
    title: "آماده خدمات همراه اول",
    body: "رابط کاربری فارسی، پرداخت و اسکن مدارک برای جریان‌های مخابراتی.",
  },
];

export function Features() {
  return (
    <section className="border-b border-[#ECECEC] bg-white py-14 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
        {features.map((feature) => (
          <div key={feature.title} className="space-y-3">
            <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#FFF3EA] text-brand-orange">
              <feature.icon className="size-5" strokeWidth={2.1} />
            </div>
            <h3 className="font-heading text-base font-extrabold text-[#1C1F24]">
              {feature.title}
            </h3>
            <p className="text-sm leading-7 text-[#555B63]">{feature.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
