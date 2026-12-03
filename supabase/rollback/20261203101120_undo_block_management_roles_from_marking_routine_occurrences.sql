-- Restore the previous routine occurrence write rule.
begin;

do $rollback$
declare
  v_definition text;
  v_marker text := 'when p_module=''routineOccurrences'' then exists(';
  v_clause text := ' and me.role not in (''master'',''admin'',''gerente'')';
  v_occurrence_pos integer;
  v_tail text;
  v_count integer;
begin
  select pg_get_functiondef(
    'public.can_write_routine_record_before_assignment_window(text,text,jsonb,uuid)'::regprocedure
  ) into v_definition;

  v_occurrence_pos := position(v_marker in v_definition);
  if v_occurrence_pos = 0 then
    raise exception 'Não foi encontrado o bloco de gravação de ocorrências da Rotina para reverter.';
  end if;

  v_tail := substring(v_definition from v_occurrence_pos);
  v_count := (length(v_tail) - length(replace(v_tail, v_clause, ''))) / length(v_clause);

  if v_count <> 1 then
    raise exception 'Esperava encontrar exatamente uma restrição de gestão para reverter; encontrei %.', v_count;
  end if;

  v_tail := replace(v_tail, v_clause, '');
  execute left(v_definition, v_occurrence_pos - 1) || v_tail;
end;
$rollback$;

commit;
