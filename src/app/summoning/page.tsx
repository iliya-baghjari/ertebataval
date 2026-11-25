import type { Metadata } from "next";
import { SummoningForm } from "@/components/SummoningForm";

export const metadata: Metadata = {
  title: "فراخوان بهره برداری از کیوسک دیجیتال همراه اول",
  description:
    "متقاضیان محترم می‌توانند با تکمیل فرم ثبت‌نام و ارائه اطلاعات موردنیاز، درخواست خود را در مهلت مقرر ثبت کنند.",
  alternates: { canonical: "/summoning" },
  openGraph: {
    title: "فراخوان بهره برداری از کیوسک دیجیتال همراه اول",
    description:
      "ثبت‌نام فراخوان بهره‌برداری از کیوسک دیجیتال همراه اول — ارتباط اول",
    url: "/summoning",
  },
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
          <h1 className="mt-4 max-w-3xl text-justify font-heading text-[1.65rem] font-extrabold leading-[1.45] tracking-tight sm:text-3xl sm:leading-[1.35] md:text-4xl">
            فراخوان بهره برداری از کیوسک دیجیتال همراه اول
          </h1>
          <div className="mt-3 max-w-2xl space-y-3 text-justify text-sm leading-7 text-[#C7CCD4] sm:text-base sm:leading-8">
            <p>
              متقاضیان محترم می‌توانند با تکمیل فرم ثبت‌نام و ارائه اطلاعات
              موردنیاز، درخواست خود را در مهلت مقرر ثبت کنند.
            </p>
            <p>
              شایان ذکر است، بررسی درخواست‌ها بر اساس ضوابط و شرایط تعیین‌شده انجام
              خواهد شد و واگذاری امتیاز بهره‌برداری، منوط به تأیید نهایی است.
            </p>
            <p>
              با توجه به محدود بودن مهلت ثبت‌نام، از متقاضیان گرامی درخواست می‌شود
              در اسرع وقت نسبت به ثبت درخواست و تکمیل اطلاعات اقدام کنند.
            </p>
          </div>
        </div>
      </div>
      <SummoningForm />
    </div>
  );
}
