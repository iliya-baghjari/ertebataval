import "server-only";

import { sql } from "@/lib/db";
import type { SummoningRequest } from "@/lib/summoning/schema";

export type CreatedSummoningRequest = {
  id: string;
  createdAt: string;
};

/**
 * Persist a validated summoning request.
 * Never log the payload — it contains national ID and contact PII.
 */
export async function createSummoningRequest(
  input: SummoningRequest
): Promise<CreatedSummoningRequest> {
  const rows = await sql<{ id: string | number; created_at: Date | string }>(
    `insert into summoning_requests (
      manager_name,
      contact_phone,
      national_id,
      counter_office_code,
      hamrah_agency_code,
      province,
      city,
      postal_code,
      office_phone,
      manager_mobile,
      address
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
    returning id, created_at`,
    [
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
    ]
  );

  const row = rows[0];
  if (!row) {
    throw new Error("summoning_insert_returned_no_row");
  }

  return {
    id: String(row.id),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}
