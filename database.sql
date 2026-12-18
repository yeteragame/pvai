-- PVAI initial Supabase schema. Run in Supabase SQL editor after reviewing project settings.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  preferred_language text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null default 'New chat',
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant','system','tool')),
  content text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'dark',
  response_style text,
  memory_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);
create table if not exists public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.user_preferences enable row level security;
alter table public.audit_events enable row level security;
create policy "profile owner read" on public.profiles for select to authenticated using (auth.uid()=id);
create policy "profile owner insert" on public.profiles for insert to authenticated with check (auth.uid()=id);
create policy "profile owner update" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy "projects owner all" on public.projects for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "conversations owner all" on public.conversations for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "messages owner all" on public.messages for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "preferences owner all" on public.user_preferences for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
-- audit_events are intentionally not client-writable/readable; add server-side admin policies only after RBAC is implemented.
