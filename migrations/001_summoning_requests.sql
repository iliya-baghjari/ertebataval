create table if not exists summoning_requests (
  id bigserial primary key,
  manager_name text not null,
  contact_phone text not null,
  national_id text not null,
  counter_office_code text not null,
  hamrah_agency_code text not null default '',
  province text not null,
  city text not null,
  postal_code text not null,
  office_phone text not null,
  manager_mobile text not null,
  address text not null,
  created_at timestamptz not null default now()
);
