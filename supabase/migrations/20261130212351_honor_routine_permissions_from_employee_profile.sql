create or replace function private.has_team_permission(p_permission text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select exists (
  select 1
  from public.org_members om
  join public.profiles pr on pr.id = om.user_id
  where om.user_id = (select auth.uid())
    and om.org_id = p_org_id
    and om.active = true
    and pr.active = true
    and (
      om.role = 'admin'
      or p_permission = any(om.permissions)
      or (
        om.team_member_id is not null
        and exists (
          select 1
          from public.app_records t
          where t.org_id = p_org_id
            and t.module = 'team'
            and t.kind = 'cfg:team'
            and t.record_id = om.team_member_id
            and t.deleted_at is null
            and coalesce(t.data->'perm', t.data->'value'->'perm', '[]'::jsonb) ? p_permission
        )
      )
    )
);
$function$;

do $migration$
declare
  v_definition text;
begin
  select pg_get_functiondef('private.can_access_team_member(text,uuid)'::regprocedure)
    into v_definition;
  v_definition := replace(v_definition, 'public.has_perm_for_org(''r:eqp'', p_org_id)', 'private.has_team_permission(''r:eqp'', p_org_id)');
  if position('private.has_team_permission(''r:eqp'', p_org_id)' in v_definition) = 0 then
    raise exception 'Falha ao atualizar a permissão de equipe.';
  end if;
  execute v_definition;

  select pg_get_functiondef('private.can_access_routine_executor(text,uuid)'::regprocedure)
    into v_definition;
  v_definition := replace(v_definition, 'public.has_perm_for_org(''r:rot'', p_org_id)', 'private.has_team_permission(''r:rot'', p_org_id)');
  v_definition := replace(v_definition, 'public.has_perm_for_org(''r:eqp'', p_org_id)', 'private.has_team_permission(''r:eqp'', p_org_id)');
  if position('private.has_team_permission(''r:rot'', p_org_id)' in v_definition) = 0
     or position('private.has_team_permission(''r:eqp'', p_org_id)' in v_definition) = 0 then
    raise exception 'Falha ao atualizar as permissões de marcação da Rotina.';
  end if;
  execute v_definition;

  select pg_get_functiondef('private.can_write_app_record(text,text,text,jsonb,uuid)'::regprocedure)
    into v_definition;
  v_definition := replace(v_definition, 'public.has_perm_for_org(''r:rot'', p_org_id)', 'private.has_team_permission(''r:rot'', p_org_id)');
  v_definition := replace(v_definition, 'public.has_perm_for_org(''r:eqp'', p_org_id)', 'private.has_team_permission(''r:eqp'', p_org_id)');
  if position('private.has_team_permission(''r:rot'', p_org_id)' in v_definition) = 0
     or position('private.has_team_permission(''r:eqp'', p_org_id)' in v_definition) = 0 then
    raise exception 'Falha ao atualizar as permissões de atribuição da Rotina.';
  end if;
  execute v_definition;
end;
$migration$;

grant execute on function private.has_team_permission(text, uuid) to authenticated;
