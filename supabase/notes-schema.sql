-- Run this once in the Supabase SQL Editor for the portfolio project.
create extension if not exists pgcrypto;

create table if not exists public.note_submissions (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null default '',
  message text not null default '',
  image_path text not null,
  consent_public boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_featured boolean not null default false,
  ip_hash text not null,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists note_submissions_created_at_idx on public.note_submissions (created_at desc);
create index if not exists note_submissions_ip_created_idx on public.note_submissions (ip_hash, created_at desc);
create index if not exists note_submissions_public_idx on public.note_submissions (status, consent_public, is_featured, created_at desc);

create table if not exists public.note_collection_settings (
  id boolean primary key default true check (id = true),
  public_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into public.note_collection_settings (id, public_enabled)
values (true, false)
on conflict (id) do nothing;

alter table public.note_submissions enable row level security;
alter table public.note_collection_settings enable row level security;

-- Browser roles cannot read or change private submissions. The server uses
-- the service role key and performs the approval check before public display.
revoke all on public.note_submissions from anon, authenticated;
revoke all on public.note_collection_settings from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('note-cards', 'note-cards', false, 1572864, array['image/png'])
on conflict (id) do update set public = false, file_size_limit = 1572864, allowed_mime_types = array['image/png'];

drop policy if exists "No public access to note cards" on storage.objects;
create policy "No public access to note cards" on storage.objects
for all to anon, authenticated using (false) with check (false);
