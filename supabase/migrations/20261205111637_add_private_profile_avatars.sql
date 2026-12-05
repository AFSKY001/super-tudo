-- Profile avatars: keep identity in public.profiles and isolate personal images in Storage.
-- Preset avatars are static app assets; only personal photos use this private bucket.

begin;

alter table public.profiles
  add column if not exists avatar_key text,
  add column if not exists avatar_path text;

do $migration$
begin
  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and conname = 'profiles_avatar_selection_check'
  ) then
    alter table public.profiles
      add constraint profiles_avatar_selection_check
      check (
        (avatar_key is null or avatar_key in (
          'classico',
          'moderna',
          'inteligente',
          'animada',
          'determinado'
        ))
        and not (avatar_key is not null and avatar_path is not null)
        and (
          avatar_path is null
          or avatar_path = id::text || '/avatar.webp'
        )
      );
  end if;
end
$migration$;

comment on column public.profiles.avatar_key is
  'Chave de um dos avatares oficiais empacotados no aplicativo; NULL quando há foto pessoal ou iniciais.';
comment on column public.profiles.avatar_path is
  'Caminho da foto WebP pessoal no bucket privado profile-avatars; nunca armazena URL assinada.';

-- Preserve the existing table-level SELECT grant. Grant UPDATE only for avatar fields.
grant update (avatar_key, avatar_path)
  on table public.profiles
  to authenticated;

-- Keep self-service available even when the account has no active organization membership.
-- The existing profiles_select policy continues to govern every other profile.
drop policy if exists profiles_select_own_avatar on public.profiles;
create policy profiles_select_own_avatar
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists profiles_update_own_avatar on public.profiles;
create policy profiles_update_own_avatar
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- The bucket is intentionally private. A mismatched pre-existing bucket is an error,
-- rather than silently changing another feature's storage configuration.
insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'profile-avatars',
  'profile-avatars',
  false,
  102400,
  array['image/webp']::text[]
)
on conflict (id) do nothing;

do $bucket_check$
begin
  if not exists (
    select 1
    from storage.buckets
    where id = 'profile-avatars'
      and name = 'profile-avatars'
      and public = false
      and file_size_limit = 102400
      and allowed_mime_types = array['image/webp']::text[]
  ) then
    raise exception 'The profile-avatars bucket already exists with an unexpected configuration.';
  end if;
end
$bucket_check$;

-- Same-company readers can fetch a person's image, using the existing profile visibility rule.
-- CASE validates the path before casting the UUID.
drop policy if exists profile_avatars_select_same_org on storage.objects;
create policy profile_avatars_select_same_org
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'profile-avatars'
    and case
      when cardinality(storage.foldername(name)) = 1
        and storage.filename(name) = 'avatar.webp'
        and (storage.foldername(name))[1] ~*
          '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      then private.can_view_profile(((storage.foldername(name))[1])::uuid)
      else false
    end
  );

-- A user can always read their own photo, even if their organization membership is inactive.
-- Other users remain governed by the same-organization policy above.
drop policy if exists profile_avatars_select_own on storage.objects;
create policy profile_avatars_select_own
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'profile-avatars'
    and name = (select auth.uid())::text || '/avatar.webp'
  );

-- Each user can create, replace, and remove only their own deterministic object.
drop policy if exists profile_avatars_insert_own on storage.objects;
create policy profile_avatars_insert_own
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'profile-avatars'
    and name = (select auth.uid())::text || '/avatar.webp'
  );

drop policy if exists profile_avatars_update_own on storage.objects;
create policy profile_avatars_update_own
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'profile-avatars'
    and name = (select auth.uid())::text || '/avatar.webp'
  )
  with check (
    bucket_id = 'profile-avatars'
    and name = (select auth.uid())::text || '/avatar.webp'
  );

drop policy if exists profile_avatars_delete_own on storage.objects;
create policy profile_avatars_delete_own
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'profile-avatars'
    and name = (select auth.uid())::text || '/avatar.webp'
  );

commit;
