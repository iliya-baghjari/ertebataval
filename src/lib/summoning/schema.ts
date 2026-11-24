import { z } from "zod";

/** Shared contract for the summoning (فراخوان) request payload. */
export const summoningFieldLimits = {
  managerName: 120,
  contactPhone: 11,
  nationalId: 10,
  counterOfficeCode: 64,
  hamrahAgencyCode: 64,
  province: 80,
  city: 80,
  postalCode: 10,
  officePhone: 11,
  managerMobile: 11,
  address: 500,
} as const;

export const summoningFieldMins = {
  managerName: 3,
  contactPhone: 10,
  nationalId: 10,
  counterOfficeCode: 3,
  hamrahAgencyCode: 0,
  province: 2,
  city: 2,
  postalCode: 10,
  officePhone: 10,
  managerMobile: 11,
  address: 10,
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

export function isValidIranianMobile(raw: string): boolean {
  return /^09\d{9}$/.test(digitsOnly(raw));
}

export function isValidIranianPhone(raw: string): boolean {
  const phone = digitsOnly(raw);
  return /^0\d{9,10}$/.test(phone);
}

function requiredText(min: number, max: number, emptyMsg: string, shortMsg: string) {
  return z
    .string()
    .trim()
    .min(1, emptyMsg)
    .refine((value) => value.length >= min, shortMsg)
    .max(max, shortMsg);
}

export const summoningRequestSchema = z.object({
  managerName: requiredText(
    summoningFieldMins.managerName,
    summoningFieldLimits.managerName,
    "نام و نام خانوادگی مدیر الزامی است",
    "نام مدیر باید حداقل ۳ کاراکتر باشد"
  ),
  contactPhone: z
    .string()
    .trim()
    .min(1, "شماره تماس الزامی است")
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .min(summoningFieldMins.contactPhone, "شماره تماس باید حداقل ۱۰ رقم باشد")
        .max(summoningFieldLimits.contactPhone, "شماره تماس نامعتبر است")
        .refine(isValidIranianPhone, "شماره تماس باید با ۰ شروع شود و معتبر باشد")
    ),
  nationalId: z
    .string()
    .trim()
    .min(1, "کد ملی الزامی است")
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .length(10, "کد ملی باید دقیقاً ۱۰ رقم باشد")
        .refine(isValidIranianNationalId, "کد ملی نامعتبر است")
    ),
  counterOfficeCode: requiredText(
    summoningFieldMins.counterOfficeCode,
    summoningFieldLimits.counterOfficeCode,
    "کد دفتر پیشخوان الزامی است",
    "کد دفتر پیشخوان باید حداقل ۳ کاراکتر باشد"
  ),
  hamrahAgencyCode: z
    .string()
    .trim()
    .max(summoningFieldLimits.hamrahAgencyCode)
    .default(""),
  province: requiredText(
    summoningFieldMins.province,
    summoningFieldLimits.province,
    "استان الزامی است",
    "نام استان باید حداقل ۲ کاراکتر باشد"
  ),
  city: requiredText(
    summoningFieldMins.city,
    summoningFieldLimits.city,
    "شهر الزامی است",
    "نام شهر باید حداقل ۲ کاراکتر باشد"
  ),
  postalCode: z
    .string()
    .trim()
    .min(1, "کد پستی الزامی است")
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .length(10, "کد پستی باید دقیقاً ۱۰ رقم باشد")
        .regex(/^\d{10}$/, "کد پستی فقط باید عدد باشد")
    ),
  officePhone: z
    .string()
    .trim()
    .min(1, "تلفن ثابت دفتر الزامی است")
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .min(summoningFieldMins.officePhone, "تلفن ثابت باید حداقل ۱۰ رقم باشد")
        .max(summoningFieldLimits.officePhone, "تلفن ثابت نامعتبر است")
        .refine(isValidIranianPhone, "تلفن ثابت باید با ۰ شروع شود و معتبر باشد")
    ),
  managerMobile: z
    .string()
    .trim()
    .min(1, "شماره همراه مدیر الزامی است")
    .transform(digitsOnly)
    .pipe(
      z
        .string()
        .length(11, "شماره همراه باید ۱۱ رقم باشد")
        .refine(
          isValidIranianMobile,
          "شماره همراه باید با ۰۹ شروع شود و ۱۱ رقم باشد"
        )
    ),
  address: requiredText(
    summoningFieldMins.address,
    summoningFieldLimits.address,
    "آدرس کامل دفتر الزامی است",
    "آدرس باید حداقل ۱۰ کاراکتر باشد"
  ),
});

export type SummoningRequest = z.infer<typeof summoningRequestSchema>;

export type SummoningApiErrorCode =
  | "invalid_json"
  | "validation_failed"
  | "save_failed"
  | "sheets_not_configured"
  | "sheets_auth_error"
  | "sheets_permission_denied"
  | "sheets_not_found"
  | "sheets_unreachable"
  | "method_not_allowed"
  | "payload_too_large"
  | "rate_limited";

export type SummoningApiSuccess = {
  ok: true;
  id: string;
  sheets: "written";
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
    "لطفاً همه فیلدهای الزامی را با فرمت و حداقل طول درست تکمیل کنید. فقط کد نمایندگی همراه اول اختیاری است.",
  server:
    "ثبت درخواست در Google Sheets انجام نشد. لطفاً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.",
  sheets_not_configured:
    "اتصال Google Sheets روی سرور تنظیم نشده است. Secrets را در داشبورد اپ بررسی کنید.",
  sheets_auth_error:
    "احراز هویت سرویس‌اکانت Google ناموفق بود. ایمیل و private key را دوباره در Secrets بررسی کنید.",
  sheets_permission_denied:
    "سرویس‌اکانت به شیت دسترسی ندارد. شیت را با ایمیل سرویس‌اکانت به‌صورت Editor به‌اشتراک بگذارید.",
  sheets_not_found:
    "شناسه Google Sheet پیدا نشد. مقدار GOOGLE_SHEETS_SPREADSHEET_ID را بررسی کنید.",
  sheets_unreachable:
    "ارتباط با Google Sheets برقرار نشد. کمی بعد دوباره تلاش کنید.",
  network: "ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.",
  success:
    "درخواست اعتبارسنجی شما در Google Sheets ذخیره شد؛ به‌زودی با شما تماس می‌گیریم.",
} as const;
