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
  select child.member_id
  from public.app_records leader
  join actor a on leader.record_id = a.team_member_id
  cross join lateral jsonb_array_elements_text(
    case
      when jsonb_typeof(coalesce(leader.data->'lead', leader.data->'value'->'lead')) = 'array'
      then coalesce(leader.data->'lead', leader.data->'value'->'lead')
      else '[]'::jsonb
    end
  ) as child(member_id)
  where private.has_team_permission('r:eqp', p_org_id)
    and leader.org_id = p_org_id
    and leader.module = 'team'
    and leader.kind = 'cfg:team'
    and leader.deleted_at is null
    and coalesce(leader.data->>'l', leader.data->'value'->>'l', 'false') = 'true'
  union
  select child.member_id
  from descendants parent
  join public.app_records leader
    on leader.record_id = parent.member_id
   and leader.org_id = p_org_id
   and leader.module = 'team'
   and leader.kind = 'cfg:team'
   and leader.deleted_at is null
  cross join lateral jsonb_array_elements_text(
    case
      when jsonb_typeof(coalesce(leader.data->'lead', leader.data->'value'->'lead')) = 'array'
      then coalesce(leader.data->'lead', leader.data->'value'->'lead')
      else '[]'::jsonb
    end
  ) as child(member_id)
  where private.has_team_permission('r:eqp', p_org_id)
    and coalesce(leader.data->>'l', leader.data->'value'->>'l', 'false') = 'true'
)
select
  exists (select 1 from actor a where a.team_member_id = p_target_id)
  or exists (select 1 from descendants d where d.member_id = p_target_id);
$function$;
