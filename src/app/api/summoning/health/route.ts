import { NextResponse } from "next/server";
import { probeSheetsConnection } from "@/lib/summoning/sheets-backup";

export async function GET() {
  const probe = await probeSheetsConnection();
  return NextResponse.json(
    {
      ok: probe.connection === "ok",
      sheets: probe,
    },
    {
      status: probe.connection === "ok" ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
