import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-12 md:py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1 bg-brand-orange"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-5 px-5 text-center md:flex-row md:gap-8 md:px-8 md:text-start">
        <h3 className="font-heading text-lg font-extrabold leading-8 text-white sm:text-2xl sm:leading-normal">
         برای دریافت مشاوره رایگان و ثبت سفارش با ما درارتباط باشید
        </h3>
        <Button
          asChild
          className="h-11 w-full shrink-0 rounded-lg bg-white px-6 text-sm font-bold text-brand-navy hover:bg-white/90 sm:w-auto"
        >
          <Link href="/summoning">ثبت درخواست در ارتباط اول</Link>
        </Button>
      </div>
    </section>
  );
}
