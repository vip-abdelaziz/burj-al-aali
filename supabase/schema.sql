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
  category    text not null check (category in ('gov', 'medical', 'hospitality', 'industrial')),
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
