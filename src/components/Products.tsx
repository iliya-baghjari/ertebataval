import Image from "next/image";

const products = [
  {
    name: "کیوسک ایستاده ارتباط اول",
    summary:
      "پایه تمام‌قد با نمایشگر لمسی عمودی، سکوی پرداخت و پرینتر رسید.",
    image: "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
    specs: ["نمایشگر عمودی ۳۲ اینچ", "کارتخوان یکپارچه", "پرینتر رسید"],
  },
  {
    name: "ایستگاه خدماتی ارتباط اول",
    summary:
      "بدنه مشکی مات، مناسب لابی‌های پرتردد و شوروم اپراتورهای مخابراتی.",
    image: "/products/0cbba622-79db-4a7b-93fa-7bef91c57ace.jpg",
    specs: ["اسکنر کارت / مدارک", "پایه امن", "مدیریت کابل داخلی"],
  },
  {
    name: "ترمینال پرداخت ارتباط اول",
    summary:
      "آماده سلف‌چک‌اوت با ماژول POS نارنجی و پرداخت بدون تماس.",
    image: "/products/37f7bee5-77d3-4487-b1e7-35e333c37019.jpg",
    specs: ["پرداخت بدون تماس", "خنک‌سازی بی‌صدا", "لوازم جانبی ماژولار"],
  },
];

export function Products() {
  return (
    <section id="products" className="section-atmosphere border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-orange">
            محصولات
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            سخت‌افزاری برای صف‌هایی که تمام نمی‌شوند.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">
            سه پیکربندی با یک زبان طراحی: بدنه مشکی آرام، رابط عمودی روشن و
            سخت‌افزار پرداخت در دسترس کاربر.
          </p>
        </div>

        <div className="mt-14 space-y-16 md:space-y-24">
          {products.map((product, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={product.name}
                className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                <div className={reversed ? "md:order-2" : undefined}>
                  <div className="relative overflow-hidden rounded-sm bg-[linear-gradient(160deg,#f8fbff,#d7eaf7)] ring-1 ring-brand-sky/25">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-brand-orange via-brand-sky to-brand-navy"
                    />
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={900}
                      height={1100}
                      className="mx-auto h-auto w-full max-w-md object-contain p-6 md:p-10"
                      sizes="(max-width: 768px) 100vw, 40vw"
                      priority={index === 0}
                    />
                  </div>
                </div>
                <div className={reversed ? "md:order-1" : undefined}>
                  <h3 className="font-heading text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                    {product.name}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-8 text-muted-foreground">
                    {product.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {product.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-3 text-sm text-brand-navy/80"
                      >
                        <span className="size-1.5 rounded-none bg-gradient-to-l from-brand-orange to-brand-sky" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
