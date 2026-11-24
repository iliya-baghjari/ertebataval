import "server-only";

import { createSummoningRequest } from "@/lib/summoning/repository";
import {
  isSheetsConfigured,
  saveSummoningToSheet,
} from "@/lib/summoning/sheets-backup";
import type { SummoningRequest } from "@/lib/summoning/schema";

export type AcceptedSummoningRequest = {
  id: string;
  createdAt: string;
  sheets: "written" | "skipped";
};

/**
 * Save a summoning request to Postgres, then to Google Sheets when configured.
 * If Sheets secrets are present, a failed Sheets write fails the whole request.
 */
export async function acceptSummoningRequest(
  input: SummoningRequest
): Promise<AcceptedSummoningRequest> {
  const created = await createSummoningRequest(input);
  const sheetsRequired = isSheetsConfigured();

  const sheetResult = await saveSummoningToSheet(input, {
    id: created.id,
    createdAt: created.createdAt,
  });

  if (sheetsRequired && "skipped" in sheetResult) {
    throw new Error("sheets_required_but_skipped");
  }

  if ("written" in sheetResult) {
    return { ...created, sheets: "written" };
  }

  return { ...created, sheets: "skipped" };
}
