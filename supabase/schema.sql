-- Run this once in Supabase Dashboard -> SQL Editor.
-- It creates the per-user progress table and locks it down with RLS.

create table if not exists public.user_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  completed jsonb not null default '[]'::jsonb,
  bookmarks jsonb not null default '[]'::jsonb,
  visits jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

drop policy if exists "Users manage their own data" on public.user_data;

create policy "Users manage their own data"
  on public.user_data
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Only signed-in users need access. Anonymous visitors stay local-only.
revoke all on public.user_data from anon;
grant select, insert, update, delete on public.user_data to authenticated;
