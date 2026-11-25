/** Canonical site identity for SEO metadata and structured data. */
export const SITE_NAME = "ارتباط اول";
export const SITE_TAGLINE = "کیوسک‌های دیجیتال همراه اول";
export const SITE_DESCRIPTION =
  "ارتباط اول؛ کیوسک‌های دیجیتال همراه اول گامی در مسیر توسعه خدمات هوشمند و غیرحضوری برای دفاتر پیشخوان و نمایندگی‌های خدماتی.";
export const SITE_LOCALE = "fa_IR";

export function getSiteUrl() {
  const fromEnv = process.env.SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://127.0.0.1:3456";
}
