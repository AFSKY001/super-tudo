-- Restore the previous routine write guard.
begin;

drop function if exists public.can_write_routine_record(text, text, jsonb, uuid);

alter function public.can_write_routine_record_before_assignment_window(text, text, jsonb, uuid)
  rename to can_write_routine_record;

revoke all on function public.can_write_routine_record(text, text, jsonb, uuid)
  from public, anon, authenticated;
grant execute on function public.can_write_routine_record(text, text, jsonb, uuid)
  to service_role;

commit;
