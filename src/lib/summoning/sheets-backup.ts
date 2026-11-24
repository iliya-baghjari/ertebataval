import "server-only";

import { JWT } from "google-auth-library";
import type { SummoningRequest } from "@/lib/summoning/schema";

const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";

const HEADER_ROW = [
  "ثبت‌شده در",
  "شناسه دیتابیس",
  "نام و نام خانوادگی مدیر دفتر",
  "شماره تماس",
  "کد ملی",
  "کد دفتر پیشخوان",
  "کد نمایندگی همراه اول",
  "استان",
  "شهر",
  "کد پستی",
  "تلفن ثابت دفتر",
  "شماره تلفن همراه مدیر دفتر",
  "آدرس کامل دفتر",
] as const;

type SheetConfig = {
  email: string;
  key: string;
  spreadsheetId: string;
};

function readSheetConfig(): SheetConfig | null {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const keyRaw = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim() ?? "";
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() ?? "";
  if (!email || !keyRaw || !spreadsheetId) return null;
  return {
    email,
    key: keyRaw.replace(/\\n/g, "\n"),
    spreadsheetId,
  };
}

export function isSheetsBackupConfigured(): boolean {
  return readSheetConfig() !== null;
}

function createSheetsClient(config: SheetConfig): JWT {
  return new JWT({
    email: config.email,
    key: config.key,
    scopes: [SHEETS_SCOPE],
  });
}

async function getFirstSheetTitle(
  client: JWT,
  spreadsheetId: string
): Promise<string> {
  const response = await client.request<{
    sheets?: Array<{ properties?: { title?: string } }>;
  }>({
    url: `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets.properties.title`,
    method: "GET",
  });

  const title = response.data.sheets?.[0]?.properties?.title?.trim();
  if (!title) throw new Error("sheets_missing_tab");
  return title;
}

function quoteSheetTitle(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
}

async function ensureHeaderRow(
  client: JWT,
  spreadsheetId: string,
  sheetTitle: string
): Promise<void> {
  const range = `${quoteSheetTitle(sheetTitle)}!A1:M1`;
  const existing = await client.request<{ values?: string[][] }>({
    url: `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`,
    method: "GET",
  });

  const firstCell = existing.data.values?.[0]?.[0]?.trim() ?? "";
  if (firstCell) return;

  await client.request({
    url: `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`,
    method: "PUT",
    data: { values: [Array.from(HEADER_ROW)] },
  });
}

function toRow(
  input: SummoningRequest,
  meta: { id: string; createdAt: string }
): string[] {
  return [
    meta.createdAt,
    meta.id,
    input.managerName,
    input.contactPhone,
    input.nationalId,
    input.counterOfficeCode,
    input.hamrahAgencyCode,
    input.province,
    input.city,
    input.postalCode,
    input.officePhone,
    input.managerMobile,
    input.address,
  ];
}

/**
 * Append one summoning row to Google Sheets when credentials + sheet ID
 * are configured via environment secrets. No hardcoded spreadsheet ID.
 */
export async function appendSummoningToSheet(
  input: SummoningRequest,
  meta: { id: string; createdAt: string }
): Promise<{ written: boolean; skipped: boolean }> {
  const config = readSheetConfig();
  if (!config) return { written: false, skipped: true };

  const client = createSheetsClient(config);
  const sheetTitle = await getFirstSheetTitle(client, config.spreadsheetId);
  await ensureHeaderRow(client, config.spreadsheetId, sheetTitle);

  const appendRange = `${quoteSheetTitle(sheetTitle)}!A:M`;
  await client.request({
    url: `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(appendRange)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    method: "POST",
    data: { values: [toRow(input, meta)] },
  });

  return { written: true, skipped: false };
}
