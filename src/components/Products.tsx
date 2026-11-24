import Image from "next/image";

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
    <section id="gallery" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="mb-7 flex flex-col items-center gap-1.5 text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            گالری ارتباط اول
          </span>
          <h2 className="font-heading text-xl font-extrabold tracking-tight text-[#1C1F24] sm:text-2xl">
            کیوسک دیجیتال همراه اول
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 md:gap-4">
          {angles.map((angle) => (
            <figure key={angle.name} className="min-w-0 text-center">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-[#F6F8FB]">
                <Image
                  src={angle.image}
                  alt={`کیوسک دیجیتال همراه اول — ${angle.name}`}
                  fill
                  className="object-contain p-2 sm:p-3"
                  sizes="(max-width: 768px) 33vw, 20vw"
                />
              </div>
              <figcaption className="mt-2 font-heading text-[12px] font-bold text-[#1C1F24] sm:text-sm">
                {angle.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
