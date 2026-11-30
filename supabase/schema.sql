-- =====================================================================
-- Burj Al Aali — Supabase schema + Row-Level Security
-- Run once in Supabase Dashboard → SQL Editor.
-- Roles: 'super_admin' (full access) | 'editor' (texts, services, add clients)
-- =====================================================================

-- ---------- Tables ----------
create table if not exists public.admin_profiles (
  email       text primary key,
  full_name   text not null,
  role        text not null check (role in ('super_admin', 'editor')),
  created_at  timestamptz not null default now()
);

create table if not exists public.site_content (
  key         text primary key check (key in ('texts', 'settings')),
  value       jsonb not null,
  updated_by  text,
  updated_at  timestamptz not null default now()
);

create table if not exists public.services_products (
  id               text primary key,
  icon             text not null default 'ShieldCheck',
  title            text not null,
  title_en         text,
  summary          text,
  specs            jsonb not null default '[]'::jsonb,
  reference_price  text,
  show_price       boolean not null default false,
  sort_order       int not null default 0,
  updated_at       timestamptz not null default now()
);

create table if not exists public.projects_clients (
  id          text primary key default gen_random_uuid()::text,
  name        text not null,
  category    text check (category is null or category in ('gov', 'medical', 'hospitality', 'industrial', 'services')),
  city        text,
  project     text,
  featured    boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.quote_requests (
  id          bigint generated always as identity primary key,
  name        text not null,
  company     text,
  phone       text not null,
  email       text,
  sector      text,
  region      text,
  city        text,
  size        text,
  notes       text,
  services    jsonb,
  channel     text,
  created_at  timestamptz not null default now()
);

-- ---------- Role helpers (security definer → no RLS recursion) ----------
create or replace function public.current_admin_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.admin_profiles
  where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  limit 1;
$$;

create or replace function public.is_admin()
returns boolean language sql stable set search_path = public as $$ select public.current_admin_role() is not null $$;

create or replace function public.is_super_admin()
returns boolean language sql stable set search_path = public as $$ select public.current_admin_role() = 'super_admin' $$;

-- Editors may change only title / title_en / summary / specs / reference_price.
create or replace function public.enforce_editor_service_fields()
returns trigger language plpgsql set search_path = public as $$
begin
  if not public.is_super_admin() then
    if new.id is distinct from old.id
       or new.icon is distinct from old.icon
       or new.show_price is distinct from old.show_price
       or new.sort_order is distinct from old.sort_order then
      raise exception 'Editors may only change name, description, specs and reference price';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists trg_services_editor_fields on public.services_products;
create trigger trg_services_editor_fields
  before update on public.services_products
  for each row execute function public.enforce_editor_service_fields();

-- ---------- Enable RLS ----------
alter table public.admin_profiles    enable row level security;
alter table public.site_content      enable row level security;
alter table public.services_products enable row level security;
alter table public.projects_clients  enable row level security;
alter table public.quote_requests    enable row level security;

-- ---------- admin_profiles: super admin manages; each admin can read own row ----------
drop policy if exists "admins read" on public.admin_profiles;
create policy "admins read" on public.admin_profiles for select to authenticated
  using (lower(email) = lower(auth.jwt() ->> 'email') or public.is_super_admin());
drop policy if exists "super manages admins" on public.admin_profiles;
create policy "super manages admins" on public.admin_profiles for all to authenticated
  using (public.is_super_admin()) with check (public.is_super_admin());

-- ---------- site_content: public read; texts → any admin; settings → super only ----------
drop policy if exists "public read content" on public.site_content;
create policy "public read content" on public.site_content for select using (true);
drop policy if exists "admins write texts" on public.site_content;
create policy "admins write texts" on public.site_content for insert to authenticated
  with check ((key = 'texts' and public.is_admin()) or public.is_super_admin());
drop policy if exists "admins update texts" on public.site_content;
create policy "admins update texts" on public.site_content for update to authenticated
  using ((key = 'texts' and public.is_admin()) or public.is_super_admin())
  with check ((key = 'texts' and public.is_admin()) or public.is_super_admin());

-- ---------- services_products: public read; admins update; super insert/delete ----------
drop policy if exists "public read services" on public.services_products;
create policy "public read services" on public.services_products for select using (true);
drop policy if exists "admins update services" on public.services_products;
create policy "admins update services" on public.services_products for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "super insert services" on public.services_products;
create policy "super insert services" on public.services_products for insert to authenticated
  with check (public.is_super_admin());
drop policy if exists "super delete services" on public.services_products;
create policy "super delete services" on public.services_products for delete to authenticated
  using (public.is_super_admin());

-- ---------- projects_clients: public read; admins insert; super update/delete ----------
drop policy if exists "public read clients" on public.projects_clients;
create policy "public read clients" on public.projects_clients for select using (true);
drop policy if exists "admins add clients" on public.projects_clients;
create policy "admins add clients" on public.projects_clients for insert to authenticated
  with check (public.is_admin());
drop policy if exists "super update clients" on public.projects_clients;
create policy "super update clients" on public.projects_clients for update to authenticated
  using (public.is_super_admin()) with check (public.is_super_admin());
drop policy if exists "super delete clients" on public.projects_clients;
create policy "super delete clients" on public.projects_clients for delete to authenticated
  using (public.is_super_admin());

-- ---------- quote_requests: anyone may submit; only admins read ----------
drop policy if exists "anyone submits quotes" on public.quote_requests;
create policy "anyone submits quotes" on public.quote_requests for insert to anon, authenticated
  with check (true);
drop policy if exists "admins read quotes" on public.quote_requests;
create policy "admins read quotes" on public.quote_requests for select to authenticated
  using (public.is_admin());

-- ---------- Bootstrap the first Super Admin ----------
-- 1) Create the user in Authentication → Users (e.g. info@burjalaali.com).
-- 2) Register it as super admin:
insert into public.admin_profiles (email, full_name, role)
values ('info@burjalaali.com', 'المدير العام', 'super_admin')
on conflict (email) do nothing;

-- Only signed-in users need the role lookup (it returns the caller's own role only).
revoke execute on function public.current_admin_role() from public, anon;
grant execute on function public.current_admin_role() to authenticated;

-- =====================================================================
-- v2 (2026-11-30): v3 sections, full client list order, image storage.
-- Idempotent: safe to run on a database created with the earlier schema.
-- =====================================================================

-- ---------- Clients: exact profile order + new sector, sector optional ----------
alter table public.projects_clients add column if not exists sort_order int not null default 0;
alter table public.projects_clients alter column category drop not null;
alter table public.projects_clients drop constraint if exists projects_clients_category_check;
alter table public.projects_clients add constraint projects_clients_category_check
  check (category is null or category in ('gov', 'medical', 'hospitality', 'industrial', 'services'));

-- ---------- Generic "editors may only change these columns" guard ----------
-- Trigger arguments = the columns an editor may change. Everything else (including
-- sort_order, prices visibility, photos) needs a super admin.
create or replace function public.enforce_editor_fields()
returns trigger language plpgsql set search_path = public as $$
declare
  allowed text[] := array_append(TG_ARGV::text[], 'updated_at');
begin
  if not public.is_super_admin() then
    if (to_jsonb(new) - allowed) is distinct from (to_jsonb(old) - allowed) then
      raise exception 'Editors may only change: %', array_to_string(TG_ARGV::text[], ', ');
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

-- ---------- Tables ----------
create table if not exists public.certificates (
  id          text primary key,
  tag         text,
  title       text not null,
  price       text,
  unit        text,
  points      jsonb not null default '[]'::jsonb,
  cta         text,
  show_price  boolean not null default true,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.maintenance_plans (
  id          text primary key,
  tag         text,
  title       text not null,
  price       text,
  points      jsonb not null default '[]'::jsonb,
  cta         text,
  featured    boolean not null default false,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.mep_groups (
  id          text primary key,
  title       text not null,
  items       jsonb not null default '[]'::jsonb,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.team_members (
  id          text primary key,
  name        text not null,
  role        text,
  bio         text,
  photo_url   text,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id          text primary key,
  image_url   text not null,
  caption     text,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.accreditations (
  id          text primary key,
  title       text not null,
  text        text,
  status      text,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

-- ---------- Editor field whitelists (mirror src/services/collections.js) ----------
drop trigger if exists trg_editor_fields on public.certificates;
create trigger trg_editor_fields before update on public.certificates
  for each row execute function public.enforce_editor_fields('tag', 'title', 'price', 'unit', 'points', 'cta');
drop trigger if exists trg_editor_fields on public.maintenance_plans;
create trigger trg_editor_fields before update on public.maintenance_plans
  for each row execute function public.enforce_editor_fields('tag', 'title', 'price', 'points', 'cta');
drop trigger if exists trg_editor_fields on public.mep_groups;
create trigger trg_editor_fields before update on public.mep_groups
  for each row execute function public.enforce_editor_fields('title', 'items');
drop trigger if exists trg_editor_fields on public.team_members;
create trigger trg_editor_fields before update on public.team_members
  for each row execute function public.enforce_editor_fields('name', 'role', 'bio');
drop trigger if exists trg_editor_fields on public.gallery_items;
create trigger trg_editor_fields before update on public.gallery_items
  for each row execute function public.enforce_editor_fields('caption');
drop trigger if exists trg_editor_fields on public.accreditations;
create trigger trg_editor_fields before update on public.accreditations
  for each row execute function public.enforce_editor_fields('title', 'text', 'status');

-- ---------- RLS: public read, admins update (whitelist above), super insert/delete ----------
do $$
declare t text;
begin
  foreach t in array array['certificates', 'maintenance_plans', 'mep_groups', 'team_members', 'gallery_items', 'accreditations'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('drop policy if exists "admins update" on public.%I', t);
    execute format('create policy "admins update" on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('drop policy if exists "super insert" on public.%I', t);
    execute format('create policy "super insert" on public.%I for insert to authenticated with check (public.is_super_admin())', t);
    execute format('drop policy if exists "super delete" on public.%I', t);
    execute format('create policy "super delete" on public.%I for delete to authenticated using (public.is_super_admin())', t);
  end loop;
end $$;

-- ---------- Image storage: public bucket, admins upload / replace / delete ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "site-images admin insert" on storage.objects;
create policy "site-images admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "site-images admin update" on storage.objects;
create policy "site-images admin update" on storage.objects for update to authenticated
  using (bucket_id = 'site-images' and public.is_admin()) with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "site-images admin delete" on storage.objects;
create policy "site-images admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'site-images' and public.is_admin());
