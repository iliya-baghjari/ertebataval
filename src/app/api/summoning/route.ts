import { NextResponse } from "next/server";
import {
  clientKeyFromRequest,
  consumeSummoningRateLimit,
} from "@/lib/summoning/rate-limit";
import {
  SUMMONING_USER_MESSAGES,
  summoningRequestSchema,
  type SummoningApiErrorCode,
  type SummoningApiFailure,
  type SummoningApiSuccess,
  type SummoningField,
} from "@/lib/summoning/schema";
import { acceptSummoningRequest } from "@/lib/summoning/service";
import { SheetsWriteError } from "@/lib/summoning/sheets-backup";

const MAX_BODY_BYTES = 16_384;
const JSON_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json; charset=utf-8",
} as const;

function jsonError(
  status: number,
  error: SummoningApiFailure["error"],
  message: string,
  fields?: SummoningApiFailure["fields"],
  extraHeaders?: HeadersInit
) {
  const body: SummoningApiFailure = { ok: false, error, message, fields };
  return NextResponse.json(body, {
    status,
    headers: { ...JSON_HEADERS, ...extraHeaders },
  });
}

function jsonOk(payload: SummoningApiSuccess) {
  return NextResponse.json(payload, { status: 201, headers: JSON_HEADERS });
}

function sheetsErrorResponse(error: SheetsWriteError) {
  const map: Record<
    string,
    { status: number; code: SummoningApiErrorCode; message: string }
  > = {
    not_configured: {
      status: 503,
      code: "sheets_not_configured",
      message: SUMMONING_USER_MESSAGES.sheets_not_configured,
    },
    auth_error: {
      status: 502,
      code: "sheets_auth_error",
      message: SUMMONING_USER_MESSAGES.sheets_auth_error,
    },
    permission_denied: {
      status: 502,
      code: "sheets_permission_denied",
      message: SUMMONING_USER_MESSAGES.sheets_permission_denied,
    },
    not_found: {
      status: 502,
      code: "sheets_not_found",
      message: SUMMONING_USER_MESSAGES.sheets_not_found,
    },
    unreachable: {
      status: 502,
      code: "sheets_unreachable",
      message: SUMMONING_USER_MESSAGES.sheets_unreachable,
    },
  };

  const mapped = map[error.code] ?? {
    status: 500,
    code: "save_failed" as SummoningApiErrorCode,
    message: SUMMONING_USER_MESSAGES.server,
  };

  return jsonError(mapped.status, mapped.code, mapped.message);
}

export function GET() {
  return jsonError(
    405,
    "method_not_allowed",
    "فقط روش POST پشتیبانی می‌شود",
    undefined,
    { Allow: "POST" }
  );
}

export async function POST(request: Request) {
  const rate = consumeSummoningRateLimit(clientKeyFromRequest(request));
  if (!rate.allowed) {
    return jsonError(
      429,
      "rate_limited",
      "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.",
      undefined,
      { "Retry-After": String(rate.retryAfterSec) }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError(400, "invalid_json", "بدنه درخواست باید JSON باشد");
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return jsonError(
      413,
      "payload_too_large",
      "حجم داده ارسالی بیش از حد مجاز است"
    );
  }

  let unknownBody: unknown;
  try {
    unknownBody = JSON.parse(raw) as unknown;
  } catch {
    return jsonError(400, "invalid_json", "بدنه درخواست نامعتبر است");
  }

  const parsed = summoningRequestSchema.safeParse(unknownBody);
  if (!parsed.success) {
    const fields: Partial<Record<SummoningField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fields)) {
        fields[key as SummoningField] = issue.message;
      }
    }
    return jsonError(
      400,
      "validation_failed",
      SUMMONING_USER_MESSAGES.validation,
      fields
    );
  }

  try {
    const created = await acceptSummoningRequest(parsed.data);
    return jsonOk({ ok: true, id: created.id, sheets: "written" });
  } catch (error) {
    if (error instanceof SheetsWriteError) {
      return sheetsErrorResponse(error);
    }
    return jsonError(500, "save_failed", SUMMONING_USER_MESSAGES.server);
  }
}
