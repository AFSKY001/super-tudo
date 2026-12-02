-- Repair only the exact hybrid payload produced by the previous flat-row
-- backfill: the original flat row still says pending at the root, while a
-- three-key value object contains the generated dismissal metadata.
--
-- Completed/history records and legitimate wrapped records are not targets.
-- Lock the table and temporarily disable only the three guards that would
-- otherwise interpret this legacy hybrid as an already-terminal occurrence.
-- The exception handler always restores the guards before propagating errors.

do $repair$
begin
  lock table public.app_records in access exclusive mode;

  alter table public.app_records disable trigger app_records_guard_routine_write;
  alter table public.app_records disable trigger app_records_guard_personal_routine_sync_write;
  alter table public.app_records disable trigger app_records_guard_routine_occurrence_history;

  with ended as (
    select a.org_id, a.record_id,
      nullif(coalesce(a.data->'value'->>'until', a.data->>'until'), '') as until_date
    from public.app_records a
    where a.module = 'routineAssignments'
      and a.deleted_at is null
      and coalesce(a.data->'value'->>'active', a.data->>'active', 'true') = 'false'
  ),
  targets as (
    select o.id
    from public.app_records o
    join ended a
      on a.org_id = o.org_id
     and a.record_id = coalesce(o.data->'value'->>'assignmentId', o.data->>'assignmentId')
    where o.module = 'routineOccurrences'
      and o.deleted_at is null
      and o.data->>'status' = 'pending'
      and o.data->'value'->>'status' = 'dismissed'
      and o.data->'value'->>'note' =
        'Atribuição encerrada; ocorrência futura dispensada automaticamente.'
      and case
        when jsonb_typeof(o.data->'value') = 'object'
          then (select count(*) from jsonb_each(o.data->'value')) = 3
        else false
      end
      and (
        a.until_date is null
        or coalesce(o.data->'value'->>'date', o.data->>'date') > a.until_date
      )
  )
  update public.app_records o
     set data = (o.data - 'value') || jsonb_build_object(
       'status', o.data->'value'->'status',
       'updatedAt', o.data->'value'->'updatedAt',
       'note', o.data->'value'->'note'
     )
   where o.id in (select id from targets);

  alter table public.app_records enable trigger app_records_guard_routine_occurrence_history;
  alter table public.app_records enable trigger app_records_guard_personal_routine_sync_write;
  alter table public.app_records enable trigger app_records_guard_routine_write;
exception when others then
  alter table public.app_records enable trigger app_records_guard_routine_occurrence_history;
  alter table public.app_records enable trigger app_records_guard_personal_routine_sync_write;
  alter table public.app_records enable trigger app_records_guard_routine_write;
  raise;
end;
$repair$;
