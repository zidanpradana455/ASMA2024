-- Tabel progres JoSCe di project Supabase JStudyC.
-- Jalankan sekali di Supabase Dashboard → SQL Editor.
-- Satu baris per akun. Isinya hanya progres skill (pretest, materi, simulasi); riwayat peer tetap di perangkat.

create table if not exists public.osce_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  skills jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  -- batas ukuran supaya tabel tidak dipakai menyimpan data lain
  constraint osce_progress_ukuran check (pg_column_size(skills) < 200000)
);

alter table public.osce_progress enable row level security;

-- Setiap akun hanya bisa membaca dan menulis barisnya sendiri.
drop policy if exists "osce_progress milik sendiri: baca" on public.osce_progress;
create policy "osce_progress milik sendiri: baca" on public.osce_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "osce_progress milik sendiri: tambah" on public.osce_progress;
create policy "osce_progress milik sendiri: tambah" on public.osce_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "osce_progress milik sendiri: ubah" on public.osce_progress;
create policy "osce_progress milik sendiri: ubah" on public.osce_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
