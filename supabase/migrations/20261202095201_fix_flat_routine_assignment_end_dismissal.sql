-- Preserve the original JSON shape when auto-dismissing future pending
-- occurrences after an assignment ends. Older rows may be flat while newer
-- rows wrap their payload in "value"; writing {value,status} unconditionally
-- creates a hybrid row and fails the trusted-write payload comparison.

create or replace function public.dismiss_pending_routine_occurrences_on_assignment_end()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_until text;
  v_now_ms bigint := floor(extract(epoch from clock_timestamp()) * 1000)::bigint;
begin
  if new.module <> 'routineAssignments' or new.deleted_at is not null then
    return new;
  end if;

  if coalesce(new.data->'value'->>'active', new.data->>'active', 'true') <> 'false' then
    return new;
  end if;

  v_until := nullif(coalesce(new.data->'value'->>'until', new.data->>'until'), '');

  update public.app_records o
     set data = case
       when jsonb_typeof(o.data->'value') = 'object' then
         jsonb_set(
           jsonb_set(
             jsonb_set(o.data, '{value,status}', to_jsonb('dismissed'::text), true),
             '{value,updatedAt}', to_jsonb(v_now_ms), true
           ),
           '{value,note}', to_jsonb('Atribuição encerrada; ocorrência futura dispensada automaticamente.'::text), true
         )
       else
         jsonb_set(
           jsonb_set(
             jsonb_set(o.data, '{status}', to_jsonb('dismissed'::text), true),
             '{updatedAt}', to_jsonb(v_now_ms), true
           ),
           '{note}', to_jsonb('Atribuição encerrada; ocorrência futura dispensada automaticamente.'::text), true
         )
     end
   where o.org_id = new.org_id
     and o.module = 'routineOccurrences'
     and o.deleted_at is null
     and coalesce(o.data->'value'->>'assignmentId', o.data->>'assignmentId') = new.record_id
     and coalesce(o.data->'value'->>'status', o.data->>'status') = 'pending'
     and (
       v_until is null
       or coalesce(o.data->'value'->>'date', o.data->>'date') > v_until
     );

  return new;
end;
$$;

revoke all on function public.dismiss_pending_routine_occurrences_on_assignment_end()
  from public, anon, authenticated;
