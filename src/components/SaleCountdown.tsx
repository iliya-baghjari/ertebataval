"use client";

import { useEffect, useState } from "react";
import {
  getSaleCountdownParts,
  pad2,
  SALE_FESTIVAL_LABEL,
  toPersianDigits,
  type SaleCountdownParts,
} from "@/lib/sale-festival";
import { cn } from "@/lib/utils";

type SaleCountdownProps = {
  className?: string;
  compact?: boolean;
};

function Unit({
  value,
  label,
  compact,
}: {
  value: string;
  label: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <span
        className={cn(
          "font-heading font-extrabold tabular-nums tracking-tight text-white",
          compact ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"
        )}
        dir="ltr"
      >
        {value}
      </span>
      <span
        className={cn(
          "mt-0.5 font-medium text-white/85",
          compact ? "text-[10px]" : "text-[11px] sm:text-xs"
        )}
      >
        {label}
      </span>
    </div>
  );
}

function Separator({ compact }: { compact?: boolean }) {
  return (
    <span
      className={cn(
        "pb-4 font-heading font-bold text-white/70",
        compact ? "text-base" : "text-xl"
      )}
    >
      :
    </span>
  );
}

export function SaleCountdown({ className, compact = false }: SaleCountdownProps) {
  const [parts, setParts] = useState<SaleCountdownParts | null>(null);

  useEffect(() => {
    const tick = () => setParts(getSaleCountdownParts());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const view =
    parts ??
    ({
      totalMs: 1,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      ended: false,
    } satisfies SaleCountdownParts);

  return (
    <div
      className={cn(
        "w-full bg-[#e10600] text-white",
        compact ? "py-2.5" : "py-3.5 sm:py-4",
        className
      )}
      role="timer"
      aria-live="polite"
      aria-label={`${SALE_FESTIVAL_LABEL} — شمارش معکوس`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-4 sm:flex-row sm:gap-6 sm:px-5 md:px-8">
        <p
          className={cn(
            "text-center font-bold",
            compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
          )}
        >
          {view.ended
            ? `${SALE_FESTIVAL_LABEL} به پایان رسید`
            : `مهلت ${SALE_FESTIVAL_LABEL} — تا آخرین دقیقه`}
        </p>

        {!view.ended && (
          <div className="flex items-end gap-2.5 sm:gap-3" dir="ltr">
            <Unit
              compact={compact}
              value={toPersianDigits(view.days)}
              label="روز"
            />
            <Separator compact={compact} />
            <Unit
              compact={compact}
              value={toPersianDigits(pad2(view.hours))}
              label="ساعت"
            />
            <Separator compact={compact} />
            <Unit
              compact={compact}
              value={toPersianDigits(pad2(view.minutes))}
              label="دقیقه"
            />
            <Separator compact={compact} />
            <Unit
              compact={compact}
              value={toPersianDigits(pad2(view.seconds))}
              label="ثانیه"
            />
          </div>
        )}
      </div>
    </div>
  );
}
