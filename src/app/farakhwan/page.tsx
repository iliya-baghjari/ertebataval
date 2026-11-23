import type { Metadata } from "next";
import { FarakhwanForm } from "@/components/FarakhwanForm";

export const metadata: Metadata = {
  title: "شرکت در فراخوان | ارتباط اول",
  description:
    "فرم سفارش کیوسک برای سازمان‌ها — ثبت درخواست شرکت در فراخوان ارتباط اول.",
};

export default function FarakhwanPage() {
  return (
    <div className="bg-[#FAFAFB]">
      <div className="border-b border-[#ECECEC] bg-[linear-gradient(135deg,#1C1F24_0%,#2C313A_60%,#295cab_140%)] py-12 text-white md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 text-[13px] font-semibold text-[#C7CCD4]">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            فراخوان سازمانی
          </span>
          <h1 className="mt-4 max-w-2xl font-heading text-3xl font-extrabold leading-[1.35] tracking-tight sm:text-4xl">
            درخواست کیوسک برای شعب و پروژه‌های سازمانی
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#C7CCD4] sm:text-base">
            فرم زیر را تکمیل کنید تا تیم ارتباط اول برای پیشنهاد قیمت و زمان‌بندی
            استقرار با شما هماهنگ شود.
          </p>
        </div>
      </div>
      <FarakhwanForm />
    </div>
  );
}
