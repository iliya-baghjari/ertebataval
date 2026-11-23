import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "brand-mark relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md text-sm font-bold text-white shadow-[0_8px_20px_-12px_rgba(41,92,173,0.7)]",
        className
      )}
      aria-hidden
    >
      <span className="relative z-10">ا</span>
      <span className="absolute -bottom-1 -left-1 size-4 rounded-none bg-brand-orange/90 blur-[1px]" />
      <span className="absolute -top-1 -right-1 size-3 rounded-none bg-brand-sky/90" />
    </span>
  );
}
