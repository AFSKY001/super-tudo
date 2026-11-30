-- Corrige a leitura multiaparelho de modelos e atribuições da Rotina.
-- Os registros atuais são gravados com kind r:rot; o filtro antigo r:cro
-- fazia o sync_pull omitir silenciosamente todos esses registros.

DO $migration$
DECLARE
  v_definition text;
  v_previous text;
BEGIN
  v_definition := pg_get_functiondef(
    'public.can_read_sync_record_for_org(text,text,text,jsonb,uuid)'::regprocedure
  );
  v_previous := v_definition;

  v_definition := replace(
    v_definition,
    'when p_module in (''routineModels'', ''routineAssignments'') then
    p_kind = ''r:cro''',
    'when p_module in (''routineModels'', ''routineAssignments'') then
    p_kind = ''r:rot'''
  );

  IF v_definition = v_previous
     OR position(
       'when p_module in (''routineModels'', ''routineAssignments'') then
    p_kind = ''r:rot'''
       in v_definition
     ) = 0 THEN
    RAISE EXCEPTION 'Não foi possível alinhar a leitura dos modelos e atribuições da Rotina ao kind r:rot.';
  END IF;

  EXECUTE v_definition;
END;
$migration$;
