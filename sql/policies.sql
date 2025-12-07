-- sql/policies.sql
-- Activer RLS sur listings
alter table public.listings enable row level security;

-- permettre lecture publique
create policy public_read_listings
  on public.listings
  for select
  using (true);

-- permettre insert si auth.uid() = new.owner_id
create policy insert_listing_authenticated
  on public.listings
  for insert
  with check (auth.uid() = (new.owner_id));

-- permettre au propriétaire update/delete
create policy owner_manage_listing
  on public.listings
  for update, delete
  using (auth.uid() = owner_id);

-- RLS sur vendors
alter table public.vendors enable row level security;

create policy vendors_self_update
  on public.vendors
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy vendors_select_public
  on public.vendors
  for select
  using (true);
