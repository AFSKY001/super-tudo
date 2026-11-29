-- Team leaders must be able to load organization routine models before creating
-- their first assignment. Assignment writes remain separately scoped to their team.
DO $migration$
DECLARE
  v_definition text;
  v_anchor text := E'    and (\n      me.role in (''admin'',''gerente'')\n      or (';
  v_replacement text := E'    and (\n      me.role in (''admin'',''gerente'')\n      or (\n        me.role = ''encarregado''\n        and public.has_perm_for_org(''r:rot'', p_org_id)\n        and public.has_perm_for_org(''r:eqp'', p_org_id)\n        and exists (\n          select 1 from target model_row\n          where model_row.module = ''routineModels''\n        )\n      )\n      or (';
BEGIN
  v_definition := pg_get_functiondef('public.can_read_routine_record(text,uuid)'::regprocedure);
  IF position('model_row.module = ''routineModels''' in v_definition) > 0 THEN RETURN; END IF;
  IF position(v_anchor in v_definition) = 0 THEN
    RAISE EXCEPTION 'Não foi possível localizar a regra de leitura dos modelos da Rotina.';
  END IF;
  v_definition := replace(v_definition, v_anchor, v_replacement);
  EXECUTE v_definition;
  IF position('model_row.module = ''routineModels''' in pg_get_functiondef('public.can_read_routine_record(text,uuid)'::regprocedure)) = 0 THEN
    RAISE EXCEPTION 'A leitura dos modelos da Rotina não foi liberada corretamente para encarregados.';
  END IF;
END;
$migration$;
