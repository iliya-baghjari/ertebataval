import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

type SummoningBody = {
  managerName?: string;
  contactPhone?: string;
  nationalId?: string;
  counterOfficeCode?: string;
  hamrahAgencyCode?: string;
  province?: string;
  city?: string;
  postalCode?: string;
  officePhone?: string;
  managerMobile?: string;
  address?: string;
};

const MAX_LEN: Record<keyof Required<SummoningBody>, number> = {
  managerName: 120,
  contactPhone: 32,
  nationalId: 10,
  counterOfficeCode: 64,
  hamrahAgencyCode: 64,
  province: 80,
  city: 80,
  postalCode: 10,
  officePhone: 32,
  managerMobile: 32,
  address: 500,
};

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  let body: SummoningBody;
  try {
    body = (await request.json()) as SummoningBody;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const payload = {
    managerName: clean(body.managerName, MAX_LEN.managerName),
    contactPhone: clean(body.contactPhone, MAX_LEN.contactPhone),
    nationalId: clean(body.nationalId, MAX_LEN.nationalId),
    counterOfficeCode: clean(body.counterOfficeCode, MAX_LEN.counterOfficeCode),
    hamrahAgencyCode: clean(body.hamrahAgencyCode, MAX_LEN.hamrahAgencyCode),
    province: clean(body.province, MAX_LEN.province),
    city: clean(body.city, MAX_LEN.city),
    postalCode: clean(body.postalCode, MAX_LEN.postalCode),
    officePhone: clean(body.officePhone, MAX_LEN.officePhone),
    managerMobile: clean(body.managerMobile, MAX_LEN.managerMobile),
    address: clean(body.address, MAX_LEN.address),
  };

  const requiredOk = [
    payload.managerName,
    payload.contactPhone,
    payload.nationalId,
    payload.counterOfficeCode,
    payload.province,
    payload.city,
    payload.postalCode,
    payload.officePhone,
    payload.managerMobile,
    payload.address,
  ].every(Boolean);

  if (!requiredOk) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  try {
    await sql(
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
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        payload.managerName,
        payload.contactPhone,
        payload.nationalId,
        payload.counterOfficeCode,
        payload.hamrahAgencyCode,
        payload.province,
        payload.city,
        payload.postalCode,
        payload.officePhone,
        payload.managerMobile,
        payload.address,
      ]
    );
  } catch {
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
