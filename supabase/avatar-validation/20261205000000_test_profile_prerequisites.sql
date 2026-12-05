-- Test-only prerequisites for the profile-avatar migration.
-- This is a minimal local contract, not a replacement for the production schema.
-- The can_view_profile function below matches the read-only definition inspected
-- in the connected Super Tudo Supabase project on 2026-12-05.

create schema if not exists private;

create table public.profiles (
  id uuid primary key,
  display_name text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  username text,
  login_email text,
  full_name text
);

create table public.org_members (
  user_id uuid not null,
  org_id uuid not null,
  active boolean not null default true,
  primary key (user_id, org_id)
);

create or replace function private.can_view_profile(p_target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.org_members target
    join public.profiles target_profile on target_profile.id = target.user_id
    where target.user_id = p_target_user_id
      and target.active = true
      and target_profile.active = true
      and exists (
        select 1
        from public.org_members viewer
        join public.profiles viewer_profile on viewer_profile.id = viewer.user_id
        where viewer.user_id = (select auth.uid())
          and viewer.org_id = target.org_id
          and viewer.active = true
          and viewer_profile.active = true
      )
  );
$function$;

grant usage on schema private to authenticated;
grant execute on function private.can_view_profile(uuid) to authenticated;
revoke all on table public.profiles from authenticated;
grant select on table public.profiles to authenticated;

alter table public.profiles enable row level security;

create policy profiles_select
  on public.profiles
  for select
  to authenticated
  using (private.can_view_profile(id));

insert into public.profiles (id, display_name, active)
values
  ('11111111-1111-4111-8111-111111111111', 'Usuário A', true),
  ('22222222-2222-4222-8222-222222222222', 'Usuário B', true),
  ('33333333-3333-4333-8333-333333333333', 'Usuário C', true),
  ('44444444-4444-4444-8444-444444444444', 'Usuário D inativo na organização', true);

insert into public.org_members (user_id, org_id, active)
values
  ('11111111-1111-4111-8111-111111111111', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', true),
  ('22222222-2222-4222-8222-222222222222', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', true),
  ('33333333-3333-4333-8333-333333333333', 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', true),
  ('44444444-4444-4444-8444-444444444444', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', false);
