export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 85% 20%, rgba(31,111,235,0.35), transparent 55%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-8">
        <div>
          <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">
            About
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            We design the machines people walk up to without thinking twice.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            AriaTerminal builds floor-standing self-service systems for operators
            who need reliability, brand-ready screens, and payment hardware that
            survives real lobbies — not just showrooms.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {[
            {
              title: "Industrial finish",
              body: "Matte housings, rounded bezels, and cable-managed pedestals.",
            },
            {
              title: "Service-ready",
              body: "POS, scanners, and printers integrated into one quiet deck.",
            },
            {
              title: "Deployment focus",
              body: "Tuned for telecom, banking, and retail self-service flows.",
            },
            {
              title: "Local support",
              body: "Configuration help, spare parts, and rollout planning.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-white/15 pt-4">
              <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
