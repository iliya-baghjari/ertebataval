import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  variant?: "color" | "white";
  showWordmark?: boolean;
};

export function BrandMark({
  className,
  variant = "color",
  showWordmark = true,
}: BrandMarkProps) {
  const src =
    variant === "white"
      ? "/brand/hamrah-aval-logo-white.png"
      : "/brand/hamrah-aval-logo.png";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={src}
        alt="همراه اول"
        width={36}
        height={96}
        className="h-10 w-auto object-contain md:h-11"
        priority
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-heading text-lg font-extrabold tracking-tight",
            variant === "white" ? "text-white" : "text-brand-navy"
          )}
        >
          ارتباط{" "}
          <span
            className={
              variant === "white" ? "text-brand-sky" : "text-brand-orange"
            }
          >
            اول
          </span>
        </span>
      ) : null}
    </span>
  );
}
