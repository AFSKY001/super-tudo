-- Keep routine occurrence writes aligned with the client policy:
-- Master, Admin and Gerência monitor progress but do not mark employee occurrences.
begin;

do $migration$
declare
  v_definition text;
  v_marker text := 'when p_module=''routineOccurrences'' then exists(';
  v_target text := 'where me.user_id=auth.uid() and me.org_id=p_org_id and me.active=true and p.active=true';
  v_occurrence_pos integer;
  v_tail text;
  v_count integer;
begin
  select pg_get_functiondef(
    'public.can_write_routine_record_before_assignment_window(text,text,jsonb,uuid)'::regprocedure
  ) into v_definition;

  if position('and me.role not in (''master'',''admin'',''gerente'')' in v_definition) > 0 then
    raise exception 'A restrição de marcação para perfis de gestão já está instalada.';
  end if;

  v_occurrence_pos := position(v_marker in v_definition);
  if v_occurrence_pos = 0 then
    raise exception 'Não foi encontrado o bloco de gravação de ocorrências da Rotina.';
  end if;

  v_tail := substring(v_definition from v_occurrence_pos);
  v_count := (length(v_tail) - length(replace(v_tail, v_target, ''))) / length(v_target);

  if v_count <> 1 then
    raise exception 'Esperava encontrar exatamente uma validação de usuário no bloco de ocorrências; encontrei %.', v_count;
  end if;

  v_tail := replace(
    v_tail,
    v_target,
    v_target || ' and me.role not in (''master'',''admin'',''gerente'')'
  );

  execute left(v_definition, v_occurrence_pos - 1) || v_tail;
end;
$migration$;

commit;
