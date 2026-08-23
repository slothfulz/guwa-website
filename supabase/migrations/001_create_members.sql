create extension if not exists pgcrypto;

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  first_name text not null check (char_length(first_name) between 1 and 100),
  last_name text not null check (char_length(last_name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254 and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  phone text check (phone is null or char_length(phone) between 7 and 25),
  location text not null check (location in ('Brooklyn', 'Bronx', 'Manhattan', 'Queens', 'Staten Island', 'New Jersey', 'Connecticut', 'Pennsylvania', 'Other')),
  other_location text check (other_location is null or char_length(other_location) <= 150),
  ghana_connection text check (ghana_connection is null or char_length(ghana_connection) <= 200),
  existing_member_status text check (existing_member_status is null or existing_member_status in ('Yes', 'No', 'Not sure')),
  involvement_interests text[] not null default '{}',
  other_involvement text check (other_involvement is null or char_length(other_involvement) <= 200),
  whatsapp_number text check (whatsapp_number is null or char_length(whatsapp_number) between 7 and 25),
  wants_whatsapp_group boolean not null default false,
  wants_email_updates boolean not null default false,
  created_at timestamptz not null default now(),
  constraint other_location_required check (location <> 'Other' or nullif(btrim(other_location), '') is not null),
  constraint involvement_values_allowed check (
    involvement_interests <@ array[
      'Community events', 'Cultural events', 'Youth programs',
      'Professional/networking events', 'Volunteering',
      'GUWA leadership/committees', 'Community service', 'Other'
    ]::text[]
  ),
  constraint other_involvement_required check (
    not ('Other' = any(involvement_interests)) or nullif(btrim(other_involvement), '') is not null
  ),
  constraint whatsapp_group_requires_whatsapp check (not wants_whatsapp_group or uses_whatsapp is true),
  constraint whatsapp_number_requires_whatsapp check (whatsapp_number is null or uses_whatsapp is true)
);

alter table public.members enable row level security;
alter table public.members force row level security;

revoke all on table public.members from anon, authenticated;
grant insert (
  first_name, last_name, email, phone, location, other_location,
  ghana_connection, existing_member_status, involvement_interests,
  other_involvement, uses_whatsapp, whatsapp_number,
  wants_whatsapp_group, wants_email_updates
) on table public.members to anon;

drop policy if exists "Public can submit membership forms" on public.members;
create policy "Public can submit membership forms"
on public.members
for insert
to anon
with check (true);

-- Deliberately create no SELECT, UPDATE, or DELETE policies for public roles.
