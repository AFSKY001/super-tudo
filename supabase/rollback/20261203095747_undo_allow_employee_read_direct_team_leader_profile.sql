-- Restore the previous team-profile read boundary.
begin;

do $rollback$
declare
  v_definition text;
begin
  select pg_get_functiondef('public.can_read_kind_for_org(text,text,uuid)'::regprocedure)
    into v_definition;

  if position('private.can_read_direct_team_leader(p_record_id, p_org_id)' in v_definition) = 0 then
    raise exception 'Não foi encontrada a regra de leitura do líder direto para reverter.';
  end if;

  v_definition := replace(
    v_definition,
    ' or private.can_read_direct_team_leader(p_record_id, p_org_id)',
    ''
  );

  execute v_definition;
end;
$rollback$;

drop function if exists private.can_read_direct_team_leader(text, uuid);

commit;
