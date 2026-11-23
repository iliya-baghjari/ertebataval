import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const angles = [
  {
    name: "نمای چپ",
    image: "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
  },
  {
    name: "نمای روبرو",
    image: "/products/0cbba622-79db-4a7b-93fa-7bef91c57ace.jpg",
  },
  {
    name: "نمای راست",
    image: "/products/37f7bee5-77d3-4487-b1e7-35e333c37019.jpg",
  },
];

export function Products() {
  return (
    <section id="gallery" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            گالری ارتباط اول
          </span>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            کیوسک دیجیتال همراه اول
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 lg:gap-5">
          {angles.map((angle) => (
            <article
              key={angle.name}
              className="group flex flex-col rounded-xl border border-[#e0e0e0] bg-white p-3 pb-4 shadow-[0_4px_12px_rgba(0,0,0,0.04)] transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#F6F8FB] sm:aspect-square">
                <Image
                  src={angle.image}
                  alt={`کیوسک دیجیتال همراه اول — ${angle.name}`}
                  fill
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] sm:p-4"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="mt-3 flex flex-1 flex-col px-1">
                <h3 className="font-heading text-[15px] font-extrabold leading-6 text-[#1C1F24]">
                  {angle.name}
                </h3>
                <div className="mt-auto flex items-center gap-2 pt-4">
                  <Button
                    asChild
                    className="h-10 min-w-0 flex-1 rounded-lg bg-brand-navy px-2 text-sm font-bold text-white hover:bg-brand-navy/90 md:px-3"
                  >
                    <Link href="/summoning">استعلام قیمت</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-10 shrink-0 rounded-lg border-[#25D366] px-2.5 text-sm text-[#25D366] hover:bg-[#25D366]/10 hover:text-[#1da851] md:px-3"
                  >
                    <a
                      href="https://wa.me/989921003811"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="واتساپ ارتباط اول"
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
