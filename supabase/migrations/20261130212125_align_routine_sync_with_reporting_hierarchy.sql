do $migration$
declare
  v_definition text;
begin
  select pg_get_functiondef('public.can_write_routine_record(text,text,jsonb,uuid)'::regprocedure)
    into v_definition;

  if position('me.role not in (''master'', ''admin'')' in v_definition) = 0 then
    raise exception 'A autorização de escrita da Rotina está em um formato inesperado.';
  end if;

  v_definition := regexp_replace(
    v_definition,
    'and me.role not in \(''master'', ''admin''\)[[:space:]]+and public.has_perm_for_org\(''r:rot'',p_org_id\)',
    '',
    'g'
  );

  v_definition := regexp_replace(
    v_definition,
    'and \([[:space:]]*coalesce\(a\.data->''value''->>''executorId'',a\.data->>''executorId''\)=me\.team_member_id[[:space:]]+or \([[:space:]]*me\.role=''encarregado'' and public\.has_perm_for_org\(''r:eqp'',p_org_id\)[[:space:]]+and exists\([[:space:]]*select 1 from public\.team_lead_members tlm[[:space:]]+where tlm\.org_id=p_org_id and tlm\.leader_team_member_id=me\.team_member_id[[:space:]]+and tlm\.member_team_member_id=coalesce\(a\.data->''value''->>''executorId'',a\.data->>''executorId''\)[[:space:]]*\)[[:space:]]*\)[[:space:]]*\)',
    'and private.can_access_routine_executor(coalesce(a.data->''value''->>''executorId'',a.data->>''executorId''),p_org_id)',
    'g'
  );

  if position('me.role not in (''master'', ''admin'')' in v_definition) > 0
     or position('private.can_access_routine_executor(coalesce(a.data' in v_definition) = 0 then
    raise exception 'Não foi possível atualizar a autorização hierárquica de escrita da Rotina.';
  end if;
  execute v_definition;

  select pg_get_functiondef('public.can_read_sync_record_for_org(text,text,text,jsonb,uuid)'::regprocedure)
    into v_definition;

  if position('private.can_access_routine_executor' in v_definition) > 0 then
    raise exception 'A autorização de leitura da sincronização já foi atualizada ou mudou.';
  end if;

  v_definition := regexp_replace(
    v_definition,
    'and public\.has_perm_for_org\(''r:rot'', p_org_id\)[[:space:]]+and p_record_id = coalesce\(p_data->''value''->>''id'', p_data->>''id''\)[[:space:]]+and \([[:space:]]+coalesce\(p_data->''value''->>''executorId'', p_data->>''executorId''\) = me\.team_member_id[[:space:]]+or \([[:space:]]+me\.role = ''encarregado''[[:space:]]+and public\.has_perm_for_org\(''r:eqp'', p_org_id\)[[:space:]]+and exists \([[:space:]]+select 1[[:space:]]+from public\.team_lead_members tlm[[:space:]]+where tlm\.org_id = p_org_id[[:space:]]+and tlm\.leader_team_member_id = me\.team_member_id[[:space:]]+and tlm\.member_team_member_id = coalesce\(p_data->''value''->>''executorId'', p_data->>''executorId''\)[[:space:]]+\)[[:space:]]+\)[[:space:]]+\)',
    'and p_record_id = coalesce(p_data->''value''->>''id'', p_data->>''id'')' || chr(10) ||
    '          and private.can_access_routine_executor(coalesce(p_data->''value''->>''executorId'', p_data->>''executorId''), p_org_id)',
    'g'
  );

  if position('private.can_access_routine_executor' in v_definition) = 0 then
    raise exception 'Não foi possível atualizar a autorização hierárquica de leitura da sincronização.';
  end if;
  execute v_definition;
end;
$migration$;
