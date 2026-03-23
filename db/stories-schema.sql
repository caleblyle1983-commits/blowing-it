-- Supabase / Postgres schema for "blowing_it_stories" table

create extension if not exists "uuid-ossp";

create table if not exists blowing_it_stories (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  category text not null,
  failure text not null,
  lesson_learned text not null,
  anonymous boolean not null default true,
  username text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_blwoing_it_category on blowing_it_stories(category);
create index if not exists idx_blwoing_it_created_at on blowing_it_stories(created_at desc);
