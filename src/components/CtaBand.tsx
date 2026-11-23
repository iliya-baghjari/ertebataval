import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="bg-[linear-gradient(135deg,#A64F12_0%,#C85E15_45%,#E37224_100%)] py-12 md:py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-5 px-5 text-center md:flex-row md:gap-8 md:px-8 md:text-start">
        <h3 className="font-heading text-xl font-extrabold text-white sm:text-2xl">
          پروژه کیوسک یا فراخوان سازمانی در دست دارید؟
        </h3>
        <Button
          asChild
          className="h-11 shrink-0 rounded-lg bg-white px-6 text-sm font-bold text-[#A64F12] hover:bg-[#FFF3EA]"
        >
          <Link href="/farakhwan">تماس با کارشناسان ارتباط اول</Link>
        </Button>
      </div>
    </section>
  );
}
