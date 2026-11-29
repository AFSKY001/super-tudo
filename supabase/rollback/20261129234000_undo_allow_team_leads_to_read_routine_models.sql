-- Restore the previous model-read rule for team leaders.
DO $rollback$
DECLARE
  v_definition text;
  v_added text := E'      or (\n        me.role = ''encarregado''\n        and public.has_perm_for_org(''r:rot'', p_org_id)\n        and public.has_perm_for_org(''r:eqp'', p_org_id)\n        and exists (\n          select 1 from target model_row\n          where model_row.module = ''routineModels''\n        )\n      )\n';
BEGIN
  v_definition := pg_get_functiondef('public.can_read_routine_record(text,uuid)'::regprocedure);
  IF position('model_row.module = ''routineModels''' in v_definition) = 0 THEN RETURN; END IF;
  IF position(v_added in v_definition) = 0 THEN
    RAISE EXCEPTION 'Não foi possível localizar a regra adicionada para rollback.';
  END IF;
  v_definition := replace(v_definition, v_added, '');
  EXECUTE v_definition;
END;
$rollback$;
