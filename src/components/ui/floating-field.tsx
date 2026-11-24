"use client";

import { useId, useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type FloatingFieldProps = {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  multiline?: boolean;
  className?: string;
  inputClassName?: string;
  required?: boolean;
} & Omit<
  ComponentProps<"input"> & ComponentProps<"textarea">,
  "value" | "onChange" | "className" | "placeholder" | "id" | "required"
>;

export function FloatingField({
  label,
  value,
  onValueChange,
  multiline = false,
  className,
  inputClassName,
  required = false,
  ...props
}: FloatingFieldProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const floated = focused || value.trim().length > 0;

  const fieldClass = cn(
    "peer w-full rounded-lg border border-[#D7DEE8] bg-[#FAFAFB] text-sm text-[#1C1F24] outline-none transition-[border-color,box-shadow] duration-200",
    "focus:border-brand-navy focus:shadow-[0_0_0_1px_#295cab]",
    "disabled:cursor-not-allowed disabled:opacity-50",
    multiline ? "min-h-28 resize-y px-3.5 pb-3 pt-6" : "h-12 px-3.5 pt-4 pb-1",
    inputClassName
  );

  return (
    <div className={cn("relative", className)}>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={fieldClass}
          required={required}
          aria-required={required || undefined}
          {...props}
        />
      ) : (
        <input
          id={id}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={fieldClass}
          required={required}
          aria-required={required || undefined}
          {...props}
        />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute right-3.5 left-3.5 origin-right truncate text-[#6B7280] transition-all duration-200 ease-out",
          floated
            ? "top-1.5 left-auto max-w-[calc(100%-1.75rem)] text-[11px] font-medium text-brand-navy"
            : multiline
              ? "top-4 text-sm"
              : "top-1/2 -translate-y-1/2 text-sm"
        )}
      >
        {label}
        {required ? (
          <span className="mr-1 text-[#e10600]" aria-hidden>
            *
          </span>
        ) : null}
      </label>
    </div>
  );
}
