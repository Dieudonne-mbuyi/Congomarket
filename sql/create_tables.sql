-- sql/create_tables.sql
create extension if not exists "pgcrypto";

create table if not exists public.listings (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  price int,
  city text,
  category text,
  phone text,
  image_url text,
  owner_id uuid,
  created_at timestamptz default now()
);

create table if not exists public.vendors (
  id uuid primary key,
  name text,
  phone text,
  email text,
  subscription_active boolean default false,
  subscription_expires_at timestamptz
);

-- fonction RPC pour compter les annonces des 7 derniers jours
create or replace function public.count_user_listings_last_7_days(uid uuid)
returns table(count int) language sql stable as $$
  select count(*)::int as count
  from public.listings
  where owner_id = uid
    and created_at >= now() - interval '7 days';
$$;
