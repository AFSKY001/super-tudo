-- Restore the admin-target restriction that existed before this migration.
do $rollback$
declare
  v_definition text;
  v_updated text;
begin
  v_definition := pg_get_functiondef('public.guard_personal_routine_sync_write()'::regprocedure);
  v_updated := regexp_replace(
    v_definition,
    E'(and target\\.deleted_at is null)(\\n[[:space:]]+where me\\.user_id = auth\\.uid\\(\\))',
    E'\\1\\n       and coalesce(target.data->''value''->>''adm'', target.data->>''adm'', ''false'') <> ''true''\\2',
    '1'
  );
  if v_updated = v_definition then
    raise exception 'Expected personal Rotina target join was not found; rollback stopped';
  end if;
  execute v_updated;
end;
$rollback$;
