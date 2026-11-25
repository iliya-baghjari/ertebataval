/**
 * فراخوان deadline: last minute of 3 December 2026 (Asia/Tehran).
 */
export const SALE_FESTIVAL_ENDS_AT = new Date("2026-12-03T23:59:00+03:30");

export const SALE_FESTIVAL_LABEL = "مهلت شرکت در فراخوان";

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
