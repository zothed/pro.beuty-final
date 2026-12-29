create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  service text not null,
  date date not null,
  time text not null,
  name text not null,
  phone text not null,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

grant insert on public.bookings to anon, authenticated;
grant select on public.bookings to authenticated;

drop policy if exists "Anyone can create bookings" on public.bookings;
create policy "Anyone can create bookings"
on public.bookings for insert
to anon, authenticated
with check (
  (auth.uid() is null and user_id is null)
  or user_id = auth.uid()
);

drop policy if exists "Users can read own bookings" on public.bookings;
create policy "Users can read own bookings"
on public.bookings for select
to authenticated
using (auth.uid() = user_id);
