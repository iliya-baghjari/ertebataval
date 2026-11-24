import Link from "next/link";
import { Clock3, Mail, Phone, Smartphone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

const footerLinks = [
  { href: "/summoning", label: "شرکت در فراخوان" },
  { href: "/#gallery", label: "گالری" },
  { href: "/#about", label: "درباره ما" },
  { href: "/#contact", label: "تماس با ما" },
];

export function Footer() {
  return (
    <footer className="border-t-[3px] border-brand-navy bg-[#F4F5F7]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:gap-10 sm:py-12 md:grid-cols-3 md:gap-8 md:px-8">
        <div className="space-y-3">
          <BrandMark />
          <p className="text-sm leading-7 text-[#666]">
            ارتباط اول در مسیر توسعه خدمات هوشمند و غیرحضوری، کیوسک‌های دیجیتال
            همراه اول را برای دفاتر پیشخوان دولت و نمایندگی‌های خدماتی فراهم
            می‌کند.
          </p>
        </div>

        <nav className="flex flex-col gap-2.5 text-sm text-[#3A3F47]">
          <p className="mb-1 font-bold text-[#1C1F24]">دسترسی سریع</p>
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-3 text-sm text-[#3A3F47]">
          <p className="mb-1 font-bold text-[#1C1F24]">تماس با ارتباط اول</p>
          <a
            href="tel:+982191015656"
            className="flex min-w-0 items-center gap-2.5 hover:text-brand-navy"
          >
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
              <Phone className="size-3.5" />
            </span>
            <span dir="ltr">۰۲۱-۹۱۰۱۵۶۵۶</span>
          </a>
          <a
            href="tel:+989921003811"
            className="flex min-w-0 items-center gap-2.5 hover:text-brand-navy"
          >
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
              <Smartphone className="size-3.5" />
            </span>
            <span dir="ltr">۰۹۹۲۱۰۰۳۸۱۱</span>
          </a>
          <a
            href="mailto:esimcorporation@gmail.com"
            className="flex min-w-0 items-start gap-2.5 hover:text-brand-navy"
          >
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
              <Mail className="size-3.5" />
            </span>
            <span className="min-w-0 break-all" dir="ltr">
              esimcorporation@gmail.com
            </span>
          </a>
          <p className="flex items-start gap-2.5">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
              <Clock3 className="size-3.5" />
            </span>
            شنبه تا چهارشنبه ۸–۱۷
          </p>
        </div>
      </div>
      <div className="border-t border-black/8 bg-white">
        <p className="mx-auto max-w-6xl px-5 py-4 text-center text-xs text-[#666] md:px-8">
          © ۱۴۰۵ ارتباط اول. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
