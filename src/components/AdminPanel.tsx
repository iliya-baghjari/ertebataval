import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  BellRing,
  MonitorSmartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  {
    icon: MonitorSmartphone,
    title: "وضعیت لحظه‌ای کیوسک‌ها",
    body: "هشدار هر کیوسک را در یک نما ببینید.",
  },
  {
    icon: BarChart3,
    title: "تراکنش و کارمزد",
    body: "روند روزانه تراکنش‌ها، نرخ موفقیت و کارمزد دوره در دسترس است.",
  },
  {
    icon: BellRing,
    title: "هشدار و اقدام سریع",
    body: "موارد نیازمند اقدام و هشدارهای بحرانی را فوری پیگیری کنید.",
  },
  {
    icon: Activity,
    title: "فیلتر و گزارش عملیاتی",
    body: "بر اساس وضعیت دستگاه و بازه زمانی گزارش بگیرید.",
  },
];

function HighlightGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {highlights.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-[#E6EBF2] bg-white p-3.5 sm:p-4"
        >
          <div className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-navy/8 text-brand-navy">
            <item.icon className="size-5" strokeWidth={2.1} />
          </div>
          <h3 className="mt-3 font-heading text-sm font-extrabold text-[#1C1F24]">
            {item.title}
          </h3>
          <p className="mt-1.5 text-[13px] leading-7 text-[#666]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-[radial-gradient(ellipse_at_center,rgba(41,92,171,0.16),transparent_70%)] sm:-inset-4"
      />
      <div className="relative overflow-hidden rounded-2xl border border-[#D7DEE8] bg-white p-1.5 shadow-[0_24px_60px_-28px_rgba(20,25,60,0.45)] sm:p-2 md:p-2.5">
        <div className="relative overflow-hidden rounded-xl bg-[#EEF2F7]">
          <Image
            src="/products/admin-dashboard.webp"
            alt="پنل مدیریت کیوسک ارتباط اول — نمای کلی داده‌ها"
            width={975}
            height={611}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1024px) 100vw, 70vw"
            loading="lazy"
            quality={90}
          />
        </div>
      </div>
      <p className="mt-3 px-2 text-center text-xs leading-6 text-[#8890A2]">
        نمایی از داشبورد عملیاتی مدیریت کیوسک‌های دیجیتال همراه اول
      </p>
    </div>
  );
}

export function AdminPanel() {
  return (
    <section id="admin" className="bg-[#F8F9FA] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[0.75fr_1.45fr] lg:items-center lg:gap-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
              <span className="size-1.5 rounded-full bg-brand-orange" />
              پنل مدیریت ارتباط اول
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold leading-9 tracking-tight text-[#1C1F24] sm:text-3xl sm:leading-10">
              دادهٔ زنده از شبکه کیوسک‌، در یک داشبورد
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-8 text-[#555B63]">
              پنل مدیریت کیوسک ارتباط اول وضعیت تراکنش‌ها، هشدارها و عملکرد
              عملیاتی را یکجا نشان می‌دهد تا تیم شما تصمیم‌های سریع‌تر و دقیق‌تری
              برای توسعه خدمات همراه اول بگیرد.
            </p>

            <div className="mt-8 hidden lg:block">
              <HighlightGrid />
              <Button
                asChild
                className="mt-8 h-11 rounded-lg bg-brand-navy px-6 text-sm font-bold text-white hover:bg-brand-navy/90"
              >
                <Link href="/#contact">مشاوره درباره پنل مدیریت</Link>
              </Button>
            </div>
          </div>

          <div className="w-full lg:w-[118%] lg:max-w-none">
            <DashboardPreview />
          </div>

          <div className="lg:hidden">
            <HighlightGrid />
            <Button
              asChild
              className="mt-8 h-11 w-full rounded-lg bg-brand-navy px-6 text-sm font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
            >
              <Link href="/#contact">مشاوره درباره پنل مدیریت</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
