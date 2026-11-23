import {
  EMPTY_SUMMONING_FORM,
  SUMMONING_USER_MESSAGES,
  summoningRequestSchema,
  type SummoningApiResponse,
  type SummoningFormValues,
} from "@/lib/summoning/schema";

export { EMPTY_SUMMONING_FORM, SUMMONING_USER_MESSAGES };
export type { SummoningFormValues };

export type SubmitSummoningResult =
  | { status: "success"; id: string }
  | {
      status: "validation_error";
      message: string;
      fields?: Partial<Record<keyof SummoningFormValues, string>>;
    }
  | { status: "server_error"; message: string }
  | { status: "network_error"; message: string };

/** Client-side validation shared with the API contract. */
export function validateSummoningForm(
  values: SummoningFormValues
): SubmitSummoningResult | { status: "ok"; data: SummoningFormValues } {
  const parsed = summoningRequestSchema.safeParse(values);
  if (!parsed.success) {
    const fields: Partial<Record<keyof SummoningFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fields)) {
        fields[key as keyof SummoningFormValues] = issue.message;
      }
    }
    return {
      status: "validation_error",
      message: SUMMONING_USER_MESSAGES.validation,
      fields,
    };
  }
  return { status: "ok", data: parsed.data };
}

export async function submitSummoningRequest(
  values: SummoningFormValues
): Promise<SubmitSummoningResult> {
  const local = validateSummoningForm(values);
  if (local.status !== "ok") return local;

  let response: Response;
  try {
    response = await fetch("/api/summoning", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(local.data),
      cache: "no-store",
    });
  } catch {
    return {
      status: "network_error",
      message: SUMMONING_USER_MESSAGES.network,
    };
  }

  let payload: SummoningApiResponse | null = null;
  try {
    payload = (await response.json()) as SummoningApiResponse;
  } catch {
    payload = null;
  }

  if (response.ok && payload && payload.ok === true) {
    return { status: "success", id: payload.id };
  }

  if (payload && payload.ok === false && payload.error === "validation_failed") {
    return {
      status: "validation_error",
      message: payload.message || SUMMONING_USER_MESSAGES.validation,
      fields: payload.fields,
    };
  }

  return {
    status: "server_error",
    message:
      payload && payload.ok === false
        ? payload.message
        : SUMMONING_USER_MESSAGES.server,
  };
}
