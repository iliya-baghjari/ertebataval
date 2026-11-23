import { NextResponse } from "next/server";
import { createSummoningRequest } from "@/lib/summoning/repository";
import {
  clientKeyFromRequest,
  consumeSummoningRateLimit,
} from "@/lib/summoning/rate-limit";
import {
  SUMMONING_USER_MESSAGES,
  summoningRequestSchema,
  type SummoningApiFailure,
  type SummoningApiSuccess,
  type SummoningField,
} from "@/lib/summoning/schema";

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
    const created = await createSummoningRequest(parsed.data);
    return jsonOk({ ok: true, id: created.id });
  } catch {
    // Do not leak DB internals or PII in the response.
    return jsonError(500, "save_failed", SUMMONING_USER_MESSAGES.server);
  }
}
