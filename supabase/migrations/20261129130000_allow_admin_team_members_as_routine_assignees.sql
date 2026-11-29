-- A team account flagged as admin is still a valid person/assignee.
-- The role check authorizes who can manage the assignment; target eligibility
-- is based on active team membership, not the admin flag.
do $migration$
declare
  v_definition text;
  v_updated text;
begin
  v_definition := pg_get_functiondef('public.guard_personal_routine_sync_write()'::regprocedure);
  v_updated := regexp_replace(
    v_definition,
    E'\\n[[:space:]]+and coalesce\\(target\\.data->''value''->>''adm'', target\\.data->>''adm'', ''false''\\) <> ''true''',
    '',
    'g'
  );
  if v_updated = v_definition then
    raise exception 'Expected admin-assignee exclusion was not found; migration stopped';
  end if;
  v_updated := replace(v_updated,
    'Resolve only against a live,' || E'\n' || '    -- non-admin team record in the same organization.',
    'Resolve only against a live team record in the same organization.'
  );
  execute v_updated;
end;
$migration$;
