import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const products = [
  {
    name: "کیوسک ایستاده ارتباط اول",
    category: "سلف‌سرویس ایستاده",
    summary:
      "پایه تمام‌قد با نمایشگر لمسی عمودی، سکوی پرداخت و پرینتر رسید — مناسب شعب پرتردد.",
    image: "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
  },
  {
    name: "ایستگاه خدماتی ارتباط اول",
    category: "لابی و شوروم",
    summary:
      "بدنه مشکی مات برای لابی‌های مخابراتی؛ اسکنر مدارک و پایه امن یکپارچه.",
    image: "/products/0cbba622-79db-4a7b-93fa-7bef91c57ace.jpg",
  },
  {
    name: "ترمینال پرداخت ارتباط اول",
    category: "پرداخت و صندوق",
    summary:
      "آماده سلف‌چک‌اوت با ماژول POS نارنجی و پرداخت بدون تماس.",
    image: "/products/37f7bee5-77d3-4487-b1e7-35e333c37019.jpg",
  },
];

export function Products() {
  return (
    <section id="products" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            محصولات منتخب
          </span>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            انتخاب ارتباط اول
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-7 text-[#666] sm:text-base">
            سه پیکربندی برای شعب، لابی و پرداخت — با زبان طراحی یکسان و سخت‌افزار
            آماده استقرار.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col rounded-xl border border-[#e0e0e0] bg-white p-3 pb-4 shadow-[0_4px_12px_rgba(0,0,0,0.04)] transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[10px] bg-[#F6F8FB]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="mt-3 flex flex-1 flex-col space-y-1.5 px-1">
                <p className="text-[13px] font-medium text-[#666]">
                  {product.category}
                </p>
                <h3 className="font-heading text-[15px] font-extrabold leading-6 text-[#1C1F24]">
                  {product.name}
                </h3>
                <p className="text-[13px] leading-7 text-[#666]">
                  {product.summary}
                </p>
                <div className="mt-auto flex items-center gap-2 pt-4">
                  <Button
                    asChild
                    className="h-10 flex-1 rounded-lg bg-brand-navy text-sm font-bold text-white hover:bg-brand-navy/90"
                  >
                    <Link href="/farakhwan">استعلام قیمت</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-10 rounded-lg border-[#25D366] px-3 text-[#25D366] hover:bg-[#25D366]/10 hover:text-[#1da851]"
                  >
                    <a
                      href="https://wa.me/982191000000"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="واتساپ"
                    >
                      واتساپ
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
