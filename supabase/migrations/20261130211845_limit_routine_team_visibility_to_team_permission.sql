create or replace function private.can_access_team_member(p_target_id text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
with recursive actor as (
  select om.team_member_id
  from public.org_members om
  join public.profiles pr on pr.id = om.user_id
  where om.user_id = (select auth.uid())
    and om.org_id = p_org_id
    and om.active = true
    and pr.active = true
    and om.team_member_id is not null
),
descendants(member_id) as (
  select r.record_id
  from public.app_records r
  cross join actor a
  where public.has_perm_for_org('r:eqp', p_org_id)
    and r.org_id = p_org_id
    and r.module = 'team'
    and r.kind = 'cfg:team'
    and r.deleted_at is null
    and coalesce(r.data->'lead', r.data->'value'->'lead', '[]'::jsonb) ? a.team_member_id
  union
  select child.record_id
  from public.app_records child
  join descendants parent
    on coalesce(child.data->'lead', child.data->'value'->'lead', '[]'::jsonb) ? parent.member_id
  where public.has_perm_for_org('r:eqp', p_org_id)
    and child.org_id = p_org_id
    and child.module = 'team'
    and child.kind = 'cfg:team'
    and child.deleted_at is null
)
select
  exists (select 1 from actor a where a.team_member_id = p_target_id)
  or exists (select 1 from descendants d where d.member_id = p_target_id)
  or (
    public.has_perm_for_org('r:eqp', p_org_id)
    and exists (
      select 1
      from public.team_lead_members tlm
      join actor a on a.team_member_id = tlm.leader_team_member_id
      where tlm.org_id = p_org_id
        and tlm.member_team_member_id = p_target_id
    )
  );
$function$;
