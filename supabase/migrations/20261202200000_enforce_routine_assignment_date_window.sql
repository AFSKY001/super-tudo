-- Enforce the assignment date window at the server boundary.
-- Keep the existing authorization/identity checks intact and add the same
-- active/from/until semantics used by the Rotina client.
begin;

alter function public.can_write_routine_record(text, text, jsonb, uuid)
  rename to can_write_routine_record_before_assignment_window;

revoke all on function public.can_write_routine_record_before_assignment_window(text, text, jsonb, uuid)
  from public, anon, authenticated, service_role;

create function public.can_write_routine_record(
  p_module text,
  p_record_id text,
  p_data jsonb,
  p_org_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
select case
  when p_module = 'routineOccurrences' then
    public.can_write_routine_record_before_assignment_window(
      p_module, p_record_id, p_data, p_org_id
    )
    and exists (
      select 1
      from public.app_records a
      cross join lateral (
        select
          coalesce(p_data->'value'->>'date', p_data->>'date') as occurrence_date,
          nullif(coalesce(a.data->'value'->>'from', a.data->>'from'), '') as assignment_from,
          nullif(coalesce(a.data->'value'->>'until', a.data->>'until'), '') as assignment_until,
          coalesce(a.data->'value'->>'active', a.data->>'active', 'true') as assignment_active
      ) dates
      where a.org_id = p_org_id
        and a.module = 'routineAssignments'
        and a.record_id = coalesce(
          p_data->'value'->>'assignmentId',
          p_data->>'assignmentId'
        )
        and a.deleted_at is null
        and dates.occurrence_date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
        and pg_catalog.pg_input_is_valid(dates.occurrence_date, 'date')
        and (
          dates.assignment_from is null
          or (
            dates.assignment_from ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
            and pg_catalog.pg_input_is_valid(dates.assignment_from, 'date')
            and dates.assignment_from::date <= dates.occurrence_date::date
          )
        )
        and (
          dates.assignment_until is null
          or (
            dates.assignment_until ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
            and pg_catalog.pg_input_is_valid(dates.assignment_until, 'date')
            and dates.assignment_until::date >= dates.occurrence_date::date
          )
        )
        and (
          dates.assignment_active = 'true'
          or (
            dates.assignment_active = 'false'
            and dates.assignment_until is not null
          )
        )
    )
  else
    public.can_write_routine_record_before_assignment_window(
      p_module, p_record_id, p_data, p_org_id
    )
end;
$function$;

revoke all on function public.can_write_routine_record(text, text, jsonb, uuid)
  from public, anon, authenticated;
grant execute on function public.can_write_routine_record(text, text, jsonb, uuid)
  to service_role;

commit;
