import type { Metadata } from "next";
import { SummoningForm } from "@/components/SummoningForm";

export const metadata: Metadata = {
  title: "فراخوان سازمانی | ارتباط اول",
  description:
    "دعوت به همکاری در توسعه شبکه کیوسک‌های دیجیتال همراه اول — ثبت اطلاعات برای بررسی و ارزیابی اولیه.",
};

export default function SummoningPage() {
  return (
    <div className="bg-[#FAFAFB]">
      <div className="border-b border-[#ECECEC] bg-[linear-gradient(135deg,#1C1F24_0%,#2C313A_60%,#295cab_140%)] py-10 text-white sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 text-[13px] font-semibold text-[#C7CCD4]">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            فراخوان سازمانی
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-[1.65rem] font-extrabold leading-[1.45] tracking-tight sm:text-3xl sm:leading-[1.35] md:text-4xl">
            دعوت به همکاری در توسعه شبکه کیوسک‌های دیجیتال همراه اول
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#C7CCD4] sm:text-base sm:leading-8">
            از علاقه‌مندان و متقاضیان مشارکت در توسعه و بهره‌برداری از شبکه
            کیوسک‌های دیجیتال همراه اول دعوت می‌شود با تکمیل پرسشنامه زیر، اطلاعات
            و ظرفیت‌های خود را جهت بررسی و ارزیابی اولیه ثبت کنند.
          </p>
        </div>
      </div>
      <SummoningForm />
    </div>
  );
}
