-- Let an employee read only the profile of each directly linked leader.
-- This supports the "Sua liderança" panel without granting access to the wider team.
begin;

create or replace function private.can_read_direct_team_leader(
  p_target_id text,
  p_org_id uuid
)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select exists (
  select 1
  from public.org_members actor
  join public.profiles actor_profile
    on actor_profile.id = actor.user_id
  join public.app_records leader
    on leader.org_id = actor.org_id
   and leader.module = 'team'
   and leader.kind = 'cfg:team'
   and leader.record_id = p_target_id
   and leader.deleted_at is null
  where actor.user_id = (select auth.uid())
    and actor.org_id = p_org_id
    and actor.active = true
    and actor_profile.active = true
    and actor.team_member_id is not null
    and coalesce(leader.data->>'l', leader.data->'value'->>'l', 'false') = 'true'
    and coalesce(leader.data->'lead', leader.data->'value'->'lead', '[]'::jsonb)
      ? actor.team_member_id
);
$function$;

do $migration$
declare
  v_definition text;
begin
  select pg_get_functiondef('public.can_read_kind_for_org(text,text,uuid)'::regprocedure)
    into v_definition;

  if position('private.can_read_direct_team_leader' in v_definition) > 0 then
    raise exception 'A leitura do perfil do líder direto já está habilitada.';
  end if;

  v_definition := regexp_replace(
    v_definition,
    'or private\.can_access_team_member\(p_record_id,[[:space:]]*p_org_id\)',
    'or private.can_access_team_member(p_record_id, p_org_id) or private.can_read_direct_team_leader(p_record_id, p_org_id)',
    'g'
  );

  if position('private.can_read_direct_team_leader(p_record_id, p_org_id)' in v_definition) = 0 then
    raise exception 'Não foi possível adicionar a leitura restrita do líder direto.';
  end if;

  execute v_definition;
end;
$migration$;

revoke all on function private.can_read_direct_team_leader(text, uuid)
  from public, anon, authenticated;

commit;
