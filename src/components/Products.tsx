import Image from "next/image";

const products = [
  {
    name: "Aria Floor Kiosk",
    summary:
      "Full-height pedestal with portrait touchscreen, payment deck, and receipt printer.",
    image: "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
    specs: ["32\" portrait display", "Integrated POS", "Receipt printer"],
  },
  {
    name: "Aria Service Station",
    summary:
      "Matte black chassis tuned for high-traffic lobbies and carrier showrooms.",
    image: "/products/0cbba622-79db-4a7b-93fa-7bef91c57ace.jpg",
    specs: ["ID / card scanner", "Secure pedestal", "Cable-managed base"],
  },
  {
    name: "Aria Pay Terminal",
    summary:
      "Self-checkout ready unit with orange POS module and industrial finish.",
    image: "/products/37f7bee5-77d3-4487-b1e7-35e333c37019.jpg",
    specs: ["Contactless payments", "Quiet cooling", "Modular peripherals"],
  },
];

export function Products() {
  return (
    <section id="products" className="section-atmosphere border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">
            Products
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Hardware built for the queue that never ends.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Three configurations of the same language: quiet black housing, bright
            portrait UI, and payment hardware within arm&apos;s reach.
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
                  <div className="relative overflow-hidden rounded-sm bg-[linear-gradient(160deg,#f8fafc,#dce5f0)]">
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
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {product.name}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                    {product.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {product.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-3 text-sm text-ink/80"
                      >
                        <span className="size-1.5 rounded-full bg-brand" />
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
