import Link from "next/link";
import { Mail, Phone, Smartphone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <BrandMark size="md" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            تماس با ما
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            تماس با ارتباط اول
          </h2>
          <p className="mt-5 text-[15px] leading-8 text-[#555B63]">
            برای دریافت اطلاعات بیشتر درباره خدمات ارتباط اول، همکاری با مجموعه،
            شرکت در فراخوان توسعه و استقرار کیوسک‌های دیجیتال همراه اول یا پیگیری
            درخواست‌ها، می‌توانید از طریق راه‌های ارتباطی زیر با کارشناسان ما در
            ارتباط باشید.
          </p>
          <p className="mt-4 text-[15px] leading-8 text-[#555B63]">
            تیم پشتیبانی و کارشناسان ارتباط اول آماده پاسخ‌گویی به سؤالات و
            راهنمایی شما هستند.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3 sm:gap-4">
          <a
            href="tel:+982191015656"
            className="flex flex-col items-center gap-3 rounded-2xl border border-[#EDF0F6] bg-[#FAFAFB] px-4 py-5 text-center transition-shadow hover:shadow-[0_8px_24px_rgba(20,25,60,0.08)] sm:px-5 sm:py-6"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-navy text-white">
              <Phone className="size-5" />
            </span>
            <span className="text-sm font-bold text-[#1C1F24]">تلفن ثابت</span>
            <span className="text-sm font-medium text-brand-navy" dir="ltr">
              ۰۲۱-۹۱۰۱۵۶۵۶
            </span>
          </a>
          <a
            href="tel:+989921003811"
            className="flex flex-col items-center gap-3 rounded-2xl border border-[#EDF0F6] bg-[#FAFAFB] px-4 py-5 text-center transition-shadow hover:shadow-[0_8px_24px_rgba(20,25,60,0.08)] sm:px-5 sm:py-6"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-navy text-white">
              <Smartphone className="size-5" />
            </span>
            <span className="text-sm font-bold text-[#1C1F24]">تلفن همراه</span>
            <span className="text-sm font-medium text-brand-navy" dir="ltr">
              ۰۹۹۲۱۰۰۳۸۱۱
            </span>
          </a>
          <a
            href="mailto:esimcorporation@gmail.com"
            className="flex flex-col items-center gap-3 rounded-2xl border border-[#EDF0F6] bg-[#FAFAFB] px-4 py-5 text-center transition-shadow hover:shadow-[0_8px_24px_rgba(20,25,60,0.08)] sm:px-5 sm:py-6"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-navy text-white">
              <Mail className="size-5" />
            </span>
            <span className="text-sm font-bold text-[#1C1F24]">ایمیل</span>
            <span
              className="max-w-full break-all text-xs font-medium text-brand-navy sm:text-sm"
              dir="ltr"
            >
              esimcorporation@gmail.com
            </span>
          </a>
        </div>

        <div className="mt-8 flex justify-center px-1">
          <Button
            asChild
            className="h-11 w-full max-w-md rounded-lg bg-brand-navy px-6 text-sm font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
          >
            <Link href="/summoning">فرم درخواست مشاوره و ثبت نام</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
