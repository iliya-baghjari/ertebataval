import type { Metadata } from "next";
import { SummoningForm } from "@/components/SummoningForm";

export const metadata: Metadata = {
  title: "شرکت در فراخوان | ارتباط اول",
  description:
    "ثبت اطلاعات دفتر و نمایندگی برای شرکت در فراخوان کیوسک‌های دیجیتال همراه اول.",
};

export default function SummoningPage() {
  return (
    <div className="bg-[#FAFAFB]">
      <div className="border-b border-[#ECECEC] bg-[linear-gradient(135deg,#1C1F24_0%,#2C313A_60%,#295cab_140%)] py-12 text-white md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 text-[13px] font-semibold text-[#C7CCD4]">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            فراخوان سازمانی
          </span>
          <h1 className="mt-4 max-w-2xl font-heading text-3xl font-extrabold leading-[1.35] tracking-tight sm:text-4xl">
            ثبت اطلاعات دفتر و نمایندگی
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#C7CCD4] sm:text-base">
            برای شرکت در فراخوان، مشخصات دفتر، مدیر و آدرس محل استقرار را تکمیل
            کنید.
          </p>
        </div>
      </div>
      <SummoningForm />
    </div>
  );
}
