-- Validate routine evidence paths against the occurrence key and the actual calendar date.
-- New uploads are JPEG files with a generated, path-safe filename.
-- Existing read/delete access remains compatible with any legacy image extension.

create or replace function private.can_write_routine_photo_path(
  p_org_id uuid,
  p_record_id text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.org_members me
    join public.profiles profile on profile.id = me.user_id
    join public.app_records assignment
      on assignment.org_id = p_org_id
     and assignment.module = 'routineAssignments'
     and assignment.record_id = split_part(p_record_id, '|', 1)
     and assignment.deleted_at is null
    where me.user_id = (select auth.uid())
      and me.org_id = p_org_id
      and me.active = true
      and profile.active = true
      and public.has_perm_for_org('r:rot', p_org_id)
      and p_record_id ~ '^[A-Za-z0-9._-]+[|][A-Za-z0-9._-]+[|][0-9]{4}-[0-9]{2}-[0-9]{2}
      and (
        coalesce(assignment.data->'value'->>'executorId', assignment.data->>'executorId') = me.team_member_id
        or (
          me.role = 'encarregado'
          and public.has_perm_for_org('r:eqp', p_org_id)
          and exists (
            select 1
            from public.team_lead_members lead
            where lead.org_id = p_org_id
              and lead.leader_team_member_id = me.team_member_id
              and lead.member_team_member_id =
                coalesce(assignment.data->'value'->>'executorId', assignment.data->>'executorId')
          )
        )
      )
  );
$function$;

revoke all on function private.can_write_routine_photo_path(uuid, text) from public, anon;
grant execute on function private.can_write_routine_photo_path(uuid, text) to authenticated, service_role;

drop policy if exists rotinas_evidencias_insert_routine_access on storage.objects;
create policy rotinas_evidencias_insert_routine_access
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
);

drop policy if exists rotinas_evidencias_update_routine_access on storage.objects;
create policy rotinas_evidencias_update_routine_access
on storage.objects
for update
to authenticated
using (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
)
with check (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
);

      and case
        when split_part(p_record_id, '|', 3) ~ '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])
      and (
        coalesce(assignment.data->'value'->>'executorId', assignment.data->>'executorId') = me.team_member_id
        or (
          me.role = 'encarregado'
          and public.has_perm_for_org('r:eqp', p_org_id)
          and exists (
            select 1
            from public.team_lead_members lead
            where lead.org_id = p_org_id
              and lead.leader_team_member_id = me.team_member_id
              and lead.member_team_member_id =
                coalesce(assignment.data->'value'->>'executorId', assignment.data->>'executorId')
          )
        )
      )
  );
$function$;

revoke all on function private.can_write_routine_photo_path(uuid, text) from public, anon;
grant execute on function private.can_write_routine_photo_path(uuid, text) to authenticated, service_role;

drop policy if exists rotinas_evidencias_insert_routine_access on storage.objects;
create policy rotinas_evidencias_insert_routine_access
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
);

drop policy if exists rotinas_evidencias_update_routine_access on storage.objects;
create policy rotinas_evidencias_update_routine_access
on storage.objects
for update
to authenticated
using (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
)
with check (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
);

        then substring(split_part(p_record_id, '|', 3), 9, 2)::int <= case
          when substring(split_part(p_record_id, '|', 3), 6, 2)::int in (1, 3, 5, 7, 8, 10, 12) then 31
          when substring(split_part(p_record_id, '|', 3), 6, 2)::int in (4, 6, 9, 11) then 30
          when substring(split_part(p_record_id, '|', 3), 6, 2)::int = 2 then
            case
              when substring(split_part(p_record_id, '|', 3), 1, 4)::int % 400 = 0
                or (substring(split_part(p_record_id, '|', 3), 1, 4)::int % 4 = 0
                    and substring(split_part(p_record_id, '|', 3), 1, 4)::int % 100 <> 0) then 29
              else 28
            end
          else 0
        end
        else false
      end
      and (
        coalesce(assignment.data->'value'->>'executorId', assignment.data->>'executorId') = me.team_member_id
        or (
          me.role = 'encarregado'
          and public.has_perm_for_org('r:eqp', p_org_id)
          and exists (
            select 1
            from public.team_lead_members lead
            where lead.org_id = p_org_id
              and lead.leader_team_member_id = me.team_member_id
              and lead.member_team_member_id =
                coalesce(assignment.data->'value'->>'executorId', assignment.data->>'executorId')
          )
        )
      )
  );
$function$;

revoke all on function private.can_write_routine_photo_path(uuid, text) from public, anon;
grant execute on function private.can_write_routine_photo_path(uuid, text) to authenticated, service_role;

drop policy if exists rotinas_evidencias_insert_routine_access on storage.objects;
create policy rotinas_evidencias_insert_routine_access
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
);

drop policy if exists rotinas_evidencias_update_routine_access on storage.objects;
create policy rotinas_evidencias_update_routine_access
on storage.objects
for update
to authenticated
using (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
)
with check (
  bucket_id = 'rotinas-evidencias'
  and (storage.foldername(name))[2] = 'rotina'
  and cardinality(storage.foldername(name)) = 3
  and storage.extension(name) = 'jpg'
  and storage.filename(name) ~ '^[A-Za-z0-9_-]+[.]jpg$'
  and private.can_write_routine_photo_path(
    ((storage.foldername(name))[1])::uuid,
    split_part(name, '/', 3)
  )
);
