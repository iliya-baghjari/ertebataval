import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const footerLinks = [
  { href: "/#gallery", label: "گالری" },
  { href: "/#experience", label: "سه‌بعدی" },
  { href: "/#products", label: "محصولات" },
  { href: "/farakhwan", label: "شرکت در فراخوان" },
  { href: "/#about", label: "درباره ما" },
  { href: "/#contact", label: "تماس با ما" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-md space-y-3">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-heading text-lg font-extrabold tracking-tight">
              ارتباط اول
            </span>
          </div>
          <p className="text-sm leading-relaxed text-white/65">
            کیوسک‌های سلف‌سرویس برای فضاهای مخابراتی، فروشگاهی و بانکی — طراحی
            مدرن، سخت‌افزار مطمئن و آماده استقرار روزانه.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
          <nav className="flex flex-wrap gap-5 text-sm text-white/70">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-brand-sky"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-white/45">
            © ۱۴۰۵ ارتباط اول. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
