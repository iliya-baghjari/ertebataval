/**
 * Festival of sale: 3-day window ending at the last minute (Asia/Tehran).
 * Day 1 = 24 Nov 2026 … Day 3 ends 26 Nov 2026 at 23:59.
 */
export const SALE_FESTIVAL_ENDS_AT = new Date("2026-11-26T23:59:00+03:30");

export const SALE_FESTIVAL_LABEL = "جشنواره فروش";

export type SaleCountdownParts = {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

export function getSaleCountdownParts(
  nowMs: number = Date.now()
): SaleCountdownParts {
  const totalMs = Math.max(0, SALE_FESTIVAL_ENDS_AT.getTime() - nowMs);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return {
    totalMs,
    days,
    hours,
    minutes,
    seconds,
    ended: totalMs <= 0,
  };
}

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]!);
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}
