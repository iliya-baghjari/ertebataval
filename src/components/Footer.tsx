import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

const footerLinks = [
  { href: "/#products", label: "محصولات" },
  { href: "/#solutions", label: "راهکارها" },
  { href: "/#experience", label: "سه‌بعدی" },
  { href: "/#about", label: "درباره ما" },
  { href: "/farakhwan", label: "شرکت در فراخوان" },
  { href: "/#contact", label: "تماس با ما" },
];

export function Footer() {
  return (
    <footer className="border-t-[3px] border-brand-orange bg-[#F4F5F7]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3 md:gap-8 md:px-8">
        <div className="space-y-3">
          <BrandMark />
          <p className="text-sm leading-7 text-[#666]">
            کیوسک‌های سلف‌سرویس برای فضاهای مخابراتی، فروشگاهی و بانکی — طراحی
            مدرن، سخت‌افزار مطمئن و آماده استقرار روزانه.
          </p>
        </div>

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

        <div className="space-y-3 text-sm text-[#3A3F47]">
          <p className="mb-1 font-bold text-[#1C1F24]">تماس با ما</p>
          <a
            href="tel:+982191000000"
            className="flex items-center gap-2.5 hover:text-brand-orange"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-orange text-white">
              <Phone className="size-3.5" />
            </span>
            <span dir="ltr">۰۲۱-۹۱۰۰۰۰۰۰</span>
          </a>
          <a
            href="mailto:info@ertebataval.com"
            className="flex items-center gap-2.5 hover:text-brand-orange"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-orange text-white">
              <Mail className="size-3.5" />
            </span>
            <span dir="ltr">info@ertebataval.com</span>
          </a>
          <p className="flex items-start gap-2.5">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-white">
              <MapPin className="size-3.5" />
            </span>
            تهران، ایران
          </p>
          <p className="flex items-start gap-2.5">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-white">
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
