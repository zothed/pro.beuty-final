create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  service text not null,
  date date not null,
  time text not null,
  name text not null,
  phone text not null,
  user_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

create policy "Anyone can create bookings"
on public.bookings for insert
to anon, authenticated
with check (true);

create policy "Users can read own bookings"
on public.bookings for select
to authenticated
using (auth.uid() = user_id);
