begin;

create extension if not exists pgtap with schema extensions;
select plan(26);

-- Seed Storage objects as the database owner. These rows model same-org,
-- other-org, inactive-membership, and malformed-path objects.
insert into storage.objects (bucket_id, name, owner_id, owner, metadata)
values
  ('profile-avatars', '22222222-2222-4222-8222-222222222222/avatar.webp',
   '22222222-2222-4222-8222-222222222222', '22222222-2222-4222-8222-222222222222',
   '{"mimetype":"image/webp","size":12000}'::jsonb),
  ('profile-avatars', '33333333-3333-4333-8333-333333333333/avatar.webp',
   '33333333-3333-4333-8333-333333333333', '33333333-3333-4333-8333-333333333333',
   '{"mimetype":"image/webp","size":12000}'::jsonb),
  ('profile-avatars', '44444444-4444-4444-8444-444444444444/avatar.webp',
   '44444444-4444-4444-8444-444444444444', '44444444-4444-4444-8444-444444444444',
   '{"mimetype":"image/webp","size":12000}'::jsonb),
  ('profile-avatars', 'not-a-uuid/avatar.webp', null, null,
   '{"mimetype":"image/webp","size":12000}'::jsonb);

select has_column('public', 'profiles', 'avatar_key', 'profiles has the preset avatar key');
select has_column('public', 'profiles', 'avatar_path', 'profiles has the personal photo path');
select is(has_column_privilege('authenticated', 'public.profiles', 'avatar_key', 'UPDATE'),
          true, 'authenticated can update the avatar key');
select is(has_column_privilege('authenticated', 'public.profiles', 'display_name', 'UPDATE'),
          false, 'authenticated cannot update unrelated profile columns');

select is((select public from storage.buckets where id = 'profile-avatars'),
          false, 'avatar bucket is private');
select is((select file_size_limit::bigint from storage.buckets where id = 'profile-avatars'),
          102400::bigint, 'avatar bucket has a 100 KiB upload limit');
select is((select allowed_mime_types from storage.buckets where id = 'profile-avatars'),
          array['image/webp']::text[], 'avatar bucket accepts WebP only');

-- User A: can read self and active members of the same organization.
set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';

select results_eq(
  $$select count(*)::text from public.profiles
    where id in (
      '11111111-1111-4111-8111-111111111111',
      '22222222-2222-4222-8222-222222222222',
      '33333333-3333-4333-8333-333333333333',
      '44444444-4444-4444-8444-444444444444'
    )$$,
  array['2']::text[],
  'same-organization profile visibility is preserved'
);

select is_empty(
  $$select id from public.profiles
    where id = '33333333-3333-4333-8333-333333333333'$$,
  'user A cannot read a profile from another organization'
);

select results_eq(
  $$select count(*)::text from storage.objects
    where bucket_id = 'profile-avatars'$$,
  array['1']::text[],
  'user A sees only the active same-organization avatar'
);

select is_empty(
  $$select name from storage.objects
    where bucket_id = 'profile-avatars'
      and name = 'not-a-uuid/avatar.webp'$$,
  'malformed avatar paths are safely hidden without UUID cast errors'
);

select results_eq(
  $$update public.profiles
      set avatar_key = 'classico'
    where id = '11111111-1111-4111-8111-111111111111'
    returning avatar_key$$,
  array['classico']::text[],
  'user A can update their own preset avatar'
);

select results_eq(
  $$update public.profiles
      set avatar_key = null,
          avatar_path = '11111111-1111-4111-8111-111111111111/avatar.webp'
    where id = '11111111-1111-4111-8111-111111111111'
    returning avatar_path$$,
  array['11111111-1111-4111-8111-111111111111/avatar.webp']::text[],
  'user A can set their own personal avatar path'
);

select is_empty(
  $$update public.profiles
      set avatar_key = 'moderna'
    where id = '22222222-2222-4222-8222-222222222222'
    returning id$$,
  'user A cannot change another profile in the same organization'
);

select throws_ok(
  $$update public.profiles
      set avatar_key = 'not-an-official-avatar',
          avatar_path = null
    where id = '11111111-1111-4111-8111-111111111111'$$,
  '23514', null,
  'unknown preset avatar keys are rejected'
);

select throws_ok(
  $$update public.profiles
      set avatar_key = 'classico',
          avatar_path = '11111111-1111-4111-8111-111111111111/avatar.webp'
    where id = '11111111-1111-4111-8111-111111111111'$$,
  '23514', null,
  'preset and personal photo cannot be selected simultaneously'
);

select results_eq(
  $$insert into storage.objects (bucket_id, name, owner_id, owner, metadata)
    values (
      'profile-avatars',
      '11111111-1111-4111-8111-111111111111/avatar.webp',
      '11111111-1111-4111-8111-111111111111',
      '11111111-1111-4111-8111-111111111111',
      '{"mimetype":"image/webp","size":12000}'::jsonb
    )
    returning name$$,
  array['11111111-1111-4111-8111-111111111111/avatar.webp']::text[],
  'user A can upload their own avatar object'
);

select throws_ok(
  $$insert into storage.objects (bucket_id, name, owner_id, owner, metadata)
    values (
      'profile-avatars',
      '55555555-5555-4555-8555-555555555555/avatar.webp',
      '11111111-1111-4111-8111-111111111111',
      '11111111-1111-4111-8111-111111111111',
      '{"mimetype":"image/webp","size":12000}'::jsonb
    )$$,
  '42501', null,
  'user A cannot upload an object into another user path'
);

select results_eq(
  $$update storage.objects
      set metadata = '{"mimetype":"image/webp","size":18000}'::jsonb
    where bucket_id = 'profile-avatars'
      and name = '11111111-1111-4111-8111-111111111111/avatar.webp'
    returning name$$,
  array['11111111-1111-4111-8111-111111111111/avatar.webp']::text[],
  'user A can replace their own avatar object'
);

select is_empty(
  $$update storage.objects
      set metadata = '{"mimetype":"image/webp","size":18000}'::jsonb
    where bucket_id = 'profile-avatars'
      and name = '22222222-2222-4222-8222-222222222222/avatar.webp'
    returning name$$,
  'user A cannot replace another user avatar object'
);

select results_eq(
  $$delete from storage.objects
    where bucket_id = 'profile-avatars'
      and name = '11111111-1111-4111-8111-111111111111/avatar.webp'
    returning name$$,
  array['11111111-1111-4111-8111-111111111111/avatar.webp']::text[],
  'user A can delete their own avatar object'
);

select is_empty(
  $$delete from storage.objects
    where bucket_id = 'profile-avatars'
      and name = '22222222-2222-4222-8222-222222222222/avatar.webp'
    returning name$$,
  'user A cannot delete another user avatar object'
);

-- User D has an inactive organization membership. Self-access must still work.
set local request.jwt.claim.sub = '44444444-4444-4444-8444-444444444444';

select results_eq(
  $$select id::text from public.profiles
    where id = '44444444-4444-4444-8444-444444444444'$$,
  array['44444444-4444-4444-8444-444444444444']::text[],
  'user D can still read their own profile without an active membership'
);

select results_eq(
  $$select name from storage.objects
    where bucket_id = 'profile-avatars'
      and name = '44444444-4444-4444-8444-444444444444/avatar.webp'$$,
  array['44444444-4444-4444-8444-444444444444/avatar.webp']::text[],
  'user D can still read their own avatar without an active membership'
);

-- User C belongs to another organization and must not see User A.
set local request.jwt.claim.sub = '33333333-3333-4333-8333-333333333333';

select results_eq(
  $$select id::text from public.profiles
    where id = '33333333-3333-4333-8333-333333333333'$$,
  array['33333333-3333-4333-8333-333333333333']::text[],
  'user C can read their own profile'
);

select is_empty(
  $$select id from public.profiles
    where id = '11111111-1111-4111-8111-111111111111'$$,
  'user C cannot read a profile from another organization'
);

reset role;
select * from finish();
rollback;
