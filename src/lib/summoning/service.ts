import "server-only";

import { createSummoningRequest } from "@/lib/summoning/repository";
import { appendSummoningToSheet } from "@/lib/summoning/sheets-backup";
import type { SummoningRequest } from "@/lib/summoning/schema";

export type AcceptedSummoningRequest = {
  id: string;
  createdAt: string;
  sheetsBackup: "written" | "skipped" | "failed";
};

/**
 * Primary write: Postgres.
 * Backup write: Google Sheets (env-configured; never blocks a successful DB save).
 */
export async function acceptSummoningRequest(
  input: SummoningRequest
): Promise<AcceptedSummoningRequest> {
  const created = await createSummoningRequest(input);

  try {
    const backup = await appendSummoningToSheet(input, {
      id: created.id,
      createdAt: created.createdAt,
    });
    return {
      ...created,
      sheetsBackup: backup.skipped ? "skipped" : "written",
    };
  } catch {
    // Backup only — primary record already exists. Do not log PII.
    return { ...created, sheetsBackup: "failed" };
  }
}
