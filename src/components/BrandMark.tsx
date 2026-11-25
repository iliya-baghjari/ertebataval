import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  variant?: "color" | "onDark";
  showWordmark?: boolean;
  size?: "md" | "lg";
  /** Only the primary header mark should be priority for LCP. */
  priority?: boolean;
};

export function BrandMark({
  className,
  variant = "color",
  showWordmark = false,
  size = "lg",
  priority = false,
}: BrandMarkProps) {
  const src =
    variant === "onDark"
      ? "/brand/ertebat-aval-logo-dark.webp"
      : "/brand/ertebat-aval-logo.webp";

  const imageClass =
    size === "lg"
      ? "h-12 w-auto object-contain md:h-14"
      : "h-10 w-auto object-contain md:h-11";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={src}
        alt="ارتباط اول"
        width={72}
        height={128}
        className={imageClass}
        priority={priority}
        sizes="72px"
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-heading text-lg font-extrabold tracking-tight md:text-xl",
            variant === "onDark" ? "text-white" : "text-brand-navy"
          )}
        >
          ارتباط{" "}
          <span
            className={
              variant === "onDark" ? "text-brand-sky" : "text-brand-orange"
            }
          >
            اول
          </span>
        </span>
      ) : null}
    </span>
  );
}
