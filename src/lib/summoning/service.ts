import "server-only";

import { createSummoningRequest } from "@/lib/summoning/repository";
import type { SummoningRequest } from "@/lib/summoning/schema";

export type AcceptedSummoningRequest = {
  id: string;
  createdAt: string;
};

/** Persist a validated summoning request to the app database. */
export async function acceptSummoningRequest(
  input: SummoningRequest
): Promise<AcceptedSummoningRequest> {
  return createSummoningRequest(input);
}
