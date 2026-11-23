import { z } from "zod";

/** Shared contract for the summoning (فراخوان) request payload. */
export const summoningFieldLimits = {
  managerName: 120,
  contactPhone: 20,
  nationalId: 10,
  counterOfficeCode: 64,
  hamrahAgencyCode: 64,
  province: 80,
  city: 80,
  postalCode: 10,
  officePhone: 20,
  managerMobile: 20,
  address: 500,
} as const;

export type SummoningField = keyof typeof summoningFieldLimits;

export const EMPTY_SUMMONING_FORM = {
  managerName: "",
  contactPhone: "",
  nationalId: "",
  counterOfficeCode: "",
  hamrahAgencyCode: "",
  province: "",
  city: "",
  postalCode: "",
  officePhone: "",
  managerMobile: "",
  address: "",
} as const satisfies Record<SummoningField, string>;

export type SummoningFormValues = {
  [K in SummoningField]: string;
};

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function toAsciiDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (char) => {
    const persian = PERSIAN_DIGITS.indexOf(char);
    if (persian >= 0) return String(persian);
    const arabic = ARABIC_DIGITS.indexOf(char);
    return arabic >= 0 ? String(arabic) : char;
  });
}

export function digitsOnly(value: string): string {
  return toAsciiDigits(value).replace(/\D/g, "");
}

/** Iranian national ID (کد ملی) checksum. */
export function isValidIranianNationalId(raw: string): boolean {
  const id = digitsOnly(raw);
  if (!/^\d{10}$/.test(id)) return false;
  if (/^(\d)\1{9}$/.test(id)) return false;

  const check = Number(id[9]);
  const sum = id
    .slice(0, 9)
    .split("")
    .reduce((acc, digit, index) => acc + Number(digit) * (10 - index), 0);
  const remainder = sum % 11;
  return remainder < 2 ? check === remainder : check === 11 - remainder;
}

function requiredText(max: number, message: string) {
  return z
    .string()
    .trim()
    .min(1, message)
    .max(max, message);
}

export const summoningRequestSchema = z.object({
  managerName: requiredText(
    summoningFieldLimits.managerName,
    "نام مدیر الزامی است"
  ),
  contactPhone: z
    .string()
    .trim()
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .min(8, "شماره تماس نامعتبر است")
        .max(summoningFieldLimits.contactPhone, "شماره تماس نامعتبر است")
    ),
  nationalId: z
    .string()
    .trim()
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .length(10, "کد ملی باید ۱۰ رقم باشد")
        .refine(isValidIranianNationalId, "کد ملی نامعتبر است")
    ),
  counterOfficeCode: requiredText(
    summoningFieldLimits.counterOfficeCode,
    "کد دفتر پیشخوان الزامی است"
  ),
  hamrahAgencyCode: z
    .string()
    .trim()
    .max(summoningFieldLimits.hamrahAgencyCode)
    .default(""),
  province: requiredText(summoningFieldLimits.province, "استان الزامی است"),
  city: requiredText(summoningFieldLimits.city, "شهر الزامی است"),
  postalCode: z
    .string()
    .trim()
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .length(10, "کد پستی باید ۱۰ رقم باشد")
        .max(summoningFieldLimits.postalCode)
    ),
  officePhone: z
    .string()
    .trim()
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .min(8, "تلفن ثابت نامعتبر است")
        .max(summoningFieldLimits.officePhone, "تلفن ثابت نامعتبر است")
    ),
  managerMobile: z
    .string()
    .trim()
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .min(10, "شماره همراه نامعتبر است")
        .max(summoningFieldLimits.managerMobile, "شماره همراه نامعتبر است")
    ),
  address: requiredText(summoningFieldLimits.address, "آدرس کامل الزامی است"),
});

export type SummoningRequest = z.infer<typeof summoningRequestSchema>;

export type SummoningApiErrorCode =
  | "invalid_json"
  | "validation_failed"
  | "save_failed"
  | "method_not_allowed"
  | "payload_too_large"
  | "rate_limited";

export type SummoningApiSuccess = {
  ok: true;
  id: string;
};

export type SummoningApiFailure = {
  ok: false;
  error: SummoningApiErrorCode;
  message: string;
  fields?: Partial<Record<SummoningField, string>>;
};

export type SummoningApiResponse = SummoningApiSuccess | SummoningApiFailure;

export const SUMMONING_USER_MESSAGES = {
  validation:
    "لطفاً همه فیلدهای الزامی را درست تکمیل کنید. فقط کد نمایندگی همراه اول اختیاری است.",
  server:
    "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.",
  network: "ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.",
  success: "درخواست اعتبارسنجی شما ثبت شد؛ به‌زودی با شما تماس می‌گیریم.",
} as const;
