-- Restore strict r:rot-only writes for personal Rotina rows.
do $rollback$
declare
  v_definition text;
  v_updated text;
  v_old text := E'  if new.module = ''pt'' then\n    if new.kind = ''r:cro'' then\n      new.kind := ''r:rot'';\n    end if;\n    v_person_id := coalesce(';
  v_new text := E'  if new.module = ''pt'' then\n    v_person_id := coalesce(';
begin
  v_definition := pg_get_functiondef('public.guard_personal_routine_sync_write()'::regprocedure);
  v_updated := replace(v_definition, v_old, v_new);
  if v_updated = v_definition then
    raise exception 'Could not locate legacy-kind normalization; rollback stopped';
  end if;
  execute v_updated;
end;
$rollback$;
