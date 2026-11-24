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

export type SheetsConnectionStatus =
  | "ok"
  | "not_configured"
  | "auth_error"
  | "permission_denied"
  | "not_found"
  | "unreachable"
  | "unknown_error";

export class SheetsWriteError extends Error {
  readonly code: SheetsConnectionStatus;

  constructor(code: SheetsConnectionStatus, message: string) {
    super(message);
    this.name = "SheetsWriteError";
    this.code = code;
  }
}

type SheetConfig = {
  email: string;
  key: string;
  spreadsheetId: string;
};

function normalizePrivateKey(raw: string): string {
  let key = raw.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  // Handle JSON-escaped and literal newlines from secret stores.
  key = key.replace(/\\n/g, "\n");
  if (!key.includes("\n") && key.includes("-----BEGIN")) {
    key = key
      .replace(/-----BEGIN ([^-]+)-----/g, "-----BEGIN $1-----\n")
      .replace(/-----END ([^-]+)-----/g, "\n-----END $1-----");
  }
  return key;
}

function normalizeSpreadsheetId(raw: string): string {
  const trimmed = raw.trim();
  const fromUrl = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return fromUrl?.[1] ?? trimmed.replace(/[?#].*$/, "");
}

function readSheetConfig(): SheetConfig | null {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const keyRaw = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim() ?? "";
  const spreadsheetRaw = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() ?? "";
  if (!email || !keyRaw || !spreadsheetRaw) return null;
  return {
    email,
    key: normalizePrivateKey(keyRaw),
    spreadsheetId: normalizeSpreadsheetId(spreadsheetRaw),
  };
}

export function getSheetsConfigPresence() {
  return {
    hasEmail: Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim()),
    hasKey: Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim()),
    hasSpreadsheetId: Boolean(process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim()),
    spreadsheetIdLength:
      process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim().length ?? 0,
  };
}

export function isSheetsConfigured(): boolean {
  return readSheetConfig() !== null;
}

function createSheetsClient(config: SheetConfig): JWT {
  return new JWT({
    email: config.email,
    key: config.key,
    scopes: [SHEETS_SCOPE],
  });
}

function mapGoogleError(error: unknown): SheetsConnectionStatus {
  const message =
    error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  const status =
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as { response?: { status?: number } }).response?.status ===
      "number"
      ? (error as { response: { status: number } }).response.status
      : undefined;

  if (status === 401 || message.includes("invalid_grant") || message.includes("unauthorized")) {
    return "auth_error";
  }
  if (status === 403 || message.includes("permission") || message.includes("forbidden")) {
    return "permission_denied";
  }
  if (status === 404 || message.includes("not found") || message.includes("requested entity was not found")) {
    return "not_found";
  }
  if (
    message.includes("fetch failed") ||
    message.includes("enotfound") ||
    message.includes("econnrefused") ||
    message.includes("network")
  ) {
    return "unreachable";
  }
  return "unknown_error";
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
  if (!title) throw new SheetsWriteError("not_found", "sheets_missing_tab");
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

/** Probe Sheets credentials without writing form PII. */
export async function probeSheetsConnection(): Promise<{
  configured: boolean;
  presence: ReturnType<typeof getSheetsConfigPresence>;
  connection: SheetsConnectionStatus;
  sheetTitle?: string;
}> {
  const presence = getSheetsConfigPresence();
  const config = readSheetConfig();
  if (!config) {
    return { configured: false, presence, connection: "not_configured" };
  }

  try {
    const client = createSheetsClient(config);
    await client.authorize();
    const sheetTitle = await getFirstSheetTitle(client, config.spreadsheetId);
    return {
      configured: true,
      presence,
      connection: "ok",
      sheetTitle,
    };
  } catch (error) {
    return {
      configured: true,
      presence,
      connection: mapGoogleError(error),
    };
  }
}

/**
 * Save one summoning row to Google Sheets.
 * Throws SheetsWriteError when configured credentials cannot write.
 */
export async function saveSummoningToSheet(
  input: SummoningRequest,
  meta: { id: string; createdAt: string }
): Promise<{ written: true }> {
  const config = readSheetConfig();
  if (!config) {
    throw new SheetsWriteError("not_configured", "sheets_not_configured");
  }

  try {
    const client = createSheetsClient(config);
    await client.authorize();
    const sheetTitle = await getFirstSheetTitle(client, config.spreadsheetId);
    await ensureHeaderRow(client, config.spreadsheetId, sheetTitle);

    const appendRange = `${quoteSheetTitle(sheetTitle)}!A:M`;
    await client.request({
      url: `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(appendRange)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      method: "POST",
      data: { values: [toRow(input, meta)] },
    });

    return { written: true };
  } catch (error) {
    if (error instanceof SheetsWriteError) throw error;
    throw new SheetsWriteError(mapGoogleError(error), "sheets_write_failed");
  }
}
