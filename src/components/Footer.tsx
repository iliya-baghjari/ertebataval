import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const footerLinks = [
  { href: "/#products", label: "محصولات" },
  { href: "/#experience", label: "سه‌بعدی" },
  { href: "/#about", label: "درباره ما" },
  { href: "/farakhwan", label: "شرکت در فراخوان" },
  { href: "/#contact", label: "تماس با ما" },
];

export function Footer() {
  return (
    <footer className="border-t-[3px] border-brand-orange bg-[#F4F5F7]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="max-w-md space-y-3">
          <BrandMark />
          <p className="text-sm leading-7 text-[#555B63]">
            کیوسک‌های سلف‌سرویس برای فضاهای مخابراتی، فروشگاهی و بانکی — طراحی
            مدرن، سخت‌افزار مطمئن و آماده استقرار روزانه.
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:gap-14">
          <nav className="flex flex-col gap-2.5 text-sm text-[#3A3F47]">
            <p className="mb-1 font-bold text-[#1C1F24]">دسترسی سریع</p>
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-brand-orange"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-2.5 text-sm text-[#3A3F47]">
            <p className="mb-1 font-bold text-[#1C1F24]">تماس</p>
            <a href="tel:+982191000000" className="block hover:text-brand-orange" dir="ltr">
              ۰۲۱-۹۱۰۰۰۰۰۰
            </a>
            <a
              href="mailto:info@ertebataval.com"
              className="block hover:text-brand-orange"
              dir="ltr"
            >
              info@ertebataval.com
            </a>
            <p>تهران، ایران</p>
          </div>
        </div>
      </div>
      <div className="border-t border-black/8">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-[#6B7280] md:px-8">
          © ۱۴۰۵ ارتباط اول. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
