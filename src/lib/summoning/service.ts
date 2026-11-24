import "server-only";

import { randomUUID } from "node:crypto";
import { createSummoningRequest } from "@/lib/summoning/repository";
import {
  isSheetsConfigured,
  saveSummoningToSheet,
  SheetsWriteError,
} from "@/lib/summoning/sheets-backup";
import type { SummoningRequest } from "@/lib/summoning/schema";

export type AcceptedSummoningRequest = {
  id: string;
  createdAt: string;
  sheets: "written";
};

/**
 * Save a summoning request to Google Sheets (required), then Postgres.
 */
export async function acceptSummoningRequest(
  input: SummoningRequest
): Promise<AcceptedSummoningRequest> {
  if (!isSheetsConfigured()) {
    throw new SheetsWriteError("not_configured", "sheets_not_configured");
  }

  const createdAt = new Date().toISOString();
  let id: string = randomUUID();

  // Prefer DB id when Postgres is available; Sheets still gets a stable id either way.
  try {
    const created = await createSummoningRequest(input);
    id = String(created.id);
  } catch {
    // Sheets is the user-facing store; continue with generated id if DB is down.
  }

  await saveSummoningToSheet(input, { id, createdAt });

  return { id, createdAt, sheets: "written" };
}
