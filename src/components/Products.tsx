import Image from "next/image";
import Link from "next/link";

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
    <section id="products" className="bg-[#FAFAFB] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <span className="rounded bg-white px-2.5 py-0.5 text-sm font-bold text-[#A64F12]">
            محصولات منتخب
          </span>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            انتخاب ارتباط اول
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-7 text-[#555B63] sm:text-base">
            سه پیکربندی برای شعب، لابی و پرداخت — با زبان طراحی یکسان و سخت‌افزار
            آماده استقرار.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col rounded-2xl border border-[#EDF0F6] bg-white p-3 pb-4 transition-all duration-250 hover:-translate-y-1 hover:border-[#DBE1EE] hover:shadow-[0_14px_30px_rgba(20,25,60,0.11)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[11px] bg-[#F6F8FB]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="mt-3 space-y-1.5 px-1">
                <p className="text-[13px] font-medium text-[#5C6270]">
                  {product.category}
                </p>
                <h3 className="font-heading text-[15px] font-extrabold leading-6 text-[#1C1F24]">
                  {product.name}
                </h3>
                <p className="text-[13px] leading-7 text-[#555B63]">
                  {product.summary}
                </p>
              </div>
              <Link
                href="/farakhwan"
                className="mt-3 px-1 text-sm font-bold text-brand-navy transition-colors hover:text-brand-orange"
              >
                درخواست قیمت ←
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
