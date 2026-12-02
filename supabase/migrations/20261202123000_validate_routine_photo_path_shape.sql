-- Tighten the Storage object path to the exact occurrence key format:
-- <org_id>/rotina/<assignment_id>|<activity_id>|<YYYY-MM-DD>/<photo_id>.jpg
-- This keeps malformed or ambiguous paths from passing the write policy.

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
      and cardinality(string_to_array(p_record_id, '|')) = 3
      and split_part(p_record_id, '|', 2) <> ''
      and split_part(p_record_id, '|', 3) ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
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
