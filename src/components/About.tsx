export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-brand-navy py-20 text-white md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 10% 20%, rgba(94,184,239,0.28), transparent 55%), radial-gradient(ellipse 45% 40% at 90% 80%, rgba(240,120,24,0.22), transparent 50%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-8">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-sky">
            درباره ما
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            ماشین‌هایی طراحی می‌کنیم که کاربر بدون فکر اضافه سراغشان می‌رود.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
            ارتباط اول سامانه‌های سلف‌سرویس ایستاده می‌سازد؛ برای اپراتورهایی که
            به پایداری، نمایشگر آماده برند و سخت‌افزار پرداخت مقاوم در لابی‌های
            واقعی نیاز دارند — نه فقط شوروم.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {[
            {
              title: "پایانه‌سازی صنعتی",
              body: "بدنه مات، قاب گرد و پایه با مدیریت کابل داخلی.",
            },
            {
              title: "آماده خدمت‌رسانی",
              body: "POS، اسکنر و پرینتر در یک سکوی آرام و یکپارچه.",
            },
            {
              title: "تمرکز بر استقرار",
              body: "بهینه برای جریان‌های مخابراتی، بانکی و فروشگاهی.",
            },
            {
              title: "پشتیبانی محلی",
              body: "پیکربندی، قطعات یدکی و برنامه‌ریزی استقرار.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-white/15 pt-4">
              <h3 className="font-heading text-lg font-bold text-brand-sky">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/55">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
