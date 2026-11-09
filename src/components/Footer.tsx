const footerLinks = [
  { href: "#products", label: "Products" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-md space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-md bg-brand text-sm font-semibold">
              A
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">
              AriaTerminal
            </span>
          </div>
          <p className="text-sm leading-relaxed text-white/65">
            Self-service kiosks engineered for telecom, retail, and banking floors —
            built to look sharp and run every day.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
          <nav className="flex flex-wrap gap-5 text-sm text-white/70">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-white/45">
            © 2026 AriaTerminal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
