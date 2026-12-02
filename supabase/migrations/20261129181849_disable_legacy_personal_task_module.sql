-- Desativa os últimos registros e caminhos do módulo pessoal antigo.
-- A exclusão é lógica e permite rollback; nenhuma ocorrência da Rotina atual é alterada.
CREATE OR REPLACE FUNCTION public.guard_routine_app_record_write()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.module in ('tasks','tmod','taskRuns','taskEdits','done','pt') then
    if tg_op = 'UPDATE'
       and old.module = new.module
       and old.org_id is not distinct from new.org_id
       and old.record_id is not distinct from new.record_id
       and old.kind is not distinct from new.kind
       and old.data is not distinct from new.data
       and old.deleted_at is null
       and new.deleted_at is not null then
      return new;
    end if;
    raise exception 'módulo legado de tarefas desativado' using errcode = '42501';
  elsif new.module in ('routineModels','routineAssignments') then
    if new.kind is distinct from 'r:rot'
       or not public.can_write_routine_record(new.module, new.record_id, new.data, new.org_id) then
      raise exception 'permissão insuficiente para administrar modelos/atribuições de Rotina'
        using errcode = '42501';
    end if;
  elsif new.module = 'routineOccurrences' then
    -- A única escrita indireta permitida é a dispensa automática feita pelo
    -- trigger de encerramento da atribuição (profundidade > 1).
    if tg_op = 'UPDATE'
       and pg_trigger_depth() > 1
       and old.module = 'routineOccurrences'
       and coalesce(old.data->'value'->>'status', old.data->>'status') = 'pending'
       and coalesce(new.data->'value'->>'status', new.data->>'status') = 'dismissed'
       and coalesce(old.data->'value'->>'assignmentId', old.data->>'assignmentId')
           = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
       and coalesce(old.data->'value'->>'date', old.data->>'date')
           = coalesce(new.data->'value'->>'date', new.data->>'date')
       and (
         coalesce(new.data->'value', new.data) - 'status' - 'updatedAt' - 'note'
       ) = (
         coalesce(old.data->'value', old.data) - 'status' - 'updatedAt' - 'note'
       )
       and exists (
         select 1
         from public.app_records a
         where a.org_id = new.org_id
           and a.module = 'routineAssignments'
           and a.record_id = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
           and a.deleted_at is null
           and coalesce(a.data->'value'->>'active', a.data->>'active', 'true') = 'false'
           and (
             nullif(coalesce(a.data->'value'->>'until', a.data->>'until'), '') is null
             or coalesce(new.data->'value'->>'date', new.data->>'date')
                > coalesce(a.data->'value'->>'until', a.data->>'until')
           )
       ) then
      return new;
    end if;

    if new.kind is distinct from 'r:rot'
       or not public.can_write_routine_record(new.module, new.record_id, new.data, new.org_id) then
      raise exception 'permissão insuficiente para marcar esta ocorrência de Rotina'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.guard_personal_routine_sync_write()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_person_id text;
  v_allowed boolean := false;
begin
  if new.module in ('pt','done') then
    if tg_op = 'UPDATE'
       and old.module = new.module
       and old.org_id is not distinct from new.org_id
       and old.record_id is not distinct from new.record_id
       and old.kind is not distinct from new.kind
       and old.data is not distinct from new.data
       and old.deleted_at is null
       and new.deleted_at is not null then
      return new;
    end if;
    raise exception 'módulo legado de atividades pessoais desativado'
      using errcode = '42501';
  elsif new.module = 'routineOccurrences' then
    -- Preserve the trusted nested update that dismisses pending occurrences
    -- after an assignment is ended. The existing routine guard has the same
    -- narrow exception; this guard must not block it earlier in trigger order.
    if tg_op = 'UPDATE'
       and pg_trigger_depth() > 1
       and old.module = 'routineOccurrences'
       and coalesce(old.data->'value'->>'status', old.data->>'status') = 'pending'
       and coalesce(new.data->'value'->>'status', new.data->>'status') = 'dismissed'
       and coalesce(old.data->'value'->>'assignmentId', old.data->>'assignmentId')
           = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
       and coalesce(old.data->'value'->>'date', old.data->>'date')
           = coalesce(new.data->'value'->>'date', new.data->>'date')
       and (
         coalesce(new.data->'value', new.data) - 'status' - 'updatedAt' - 'note'
       ) = (
         coalesce(old.data->'value', old.data) - 'status' - 'updatedAt' - 'note'
       )
       and exists (
         select 1
         from public.app_records a
         where a.org_id = new.org_id
           and a.module = 'routineAssignments'
           and a.record_id = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
           and a.deleted_at is null
           and coalesce(a.data->'value'->>'active', a.data->>'active', 'true') = 'false'
           and (
             nullif(coalesce(a.data->'value'->>'until', a.data->>'until'), '') is null
             or coalesce(new.data->'value'->>'date', new.data->>'date')
                > coalesce(a.data->'value'->>'until', a.data->>'until')
           )
       ) then
      return new;
    end if;

    if new.kind is distinct from 'r:rot'
       or not public.can_write_routine_record(
         'routineOccurrences', new.record_id, new.data, new.org_id
       ) then
      raise exception 'permissão insuficiente para alterar ocorrência da Rotina'
        using errcode = '42501';
    end if;
  end if;

  return new;
end;
$function$;

CREATE TABLE public.routine_legacy_personal_backup_20261129181849 (
  org_id uuid NOT NULL,
  module text NOT NULL,
  record_id text NOT NULL,
  original_updated_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, module, record_id)
);
REVOKE ALL ON TABLE public.routine_legacy_personal_backup_20261129181849 FROM PUBLIC, anon, authenticated;
ALTER TABLE public.routine_legacy_personal_backup_20261129181849 ENABLE ROW LEVEL SECURITY;

INSERT INTO public.routine_legacy_personal_backup_20261129181849 (org_id,module,record_id,original_updated_at)
SELECT org_id,module,record_id,updated_at
FROM public.app_records
WHERE module IN ('pt','done') AND deleted_at IS NULL;

UPDATE public.app_records r
SET deleted_at = now(), updated_at = now()
FROM public.routine_legacy_personal_backup_20261129181849 b
WHERE r.org_id=b.org_id AND r.module=b.module AND r.record_id=b.record_id
  AND r.deleted_at IS NULL;

CREATE OR REPLACE FUNCTION public.guard_routine_app_record_write()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.module in ('tasks','tmod','taskRuns','taskEdits','done','pt') then
    raise exception 'módulo legado de tarefas desativado' using errcode = '42501';
  elsif new.module in ('routineModels','routineAssignments') then
    if new.kind is distinct from 'r:rot'
       or not public.can_write_routine_record(new.module, new.record_id, new.data, new.org_id) then
      raise exception 'permissão insuficiente para administrar modelos/atribuições de Rotina'
        using errcode = '42501';
    end if;
  elsif new.module = 'routineOccurrences' then
    -- A única escrita indireta permitida é a dispensa automática feita pelo
    -- trigger de encerramento da atribuição (profundidade > 1).
    if tg_op = 'UPDATE'
       and pg_trigger_depth() > 1
       and old.module = 'routineOccurrences'
       and coalesce(old.data->'value'->>'status', old.data->>'status') = 'pending'
       and coalesce(new.data->'value'->>'status', new.data->>'status') = 'dismissed'
       and coalesce(old.data->'value'->>'assignmentId', old.data->>'assignmentId')
           = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
       and coalesce(old.data->'value'->>'date', old.data->>'date')
           = coalesce(new.data->'value'->>'date', new.data->>'date')
       and (
         coalesce(new.data->'value', new.data) - 'status' - 'updatedAt' - 'note'
       ) = (
         coalesce(old.data->'value', old.data) - 'status' - 'updatedAt' - 'note'
       )
       and exists (
         select 1
         from public.app_records a
         where a.org_id = new.org_id
           and a.module = 'routineAssignments'
           and a.record_id = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
           and a.deleted_at is null
           and coalesce(a.data->'value'->>'active', a.data->>'active', 'true') = 'false'
           and (
             nullif(coalesce(a.data->'value'->>'until', a.data->>'until'), '') is null
             or coalesce(new.data->'value'->>'date', new.data->>'date')
                > coalesce(a.data->'value'->>'until', a.data->>'until')
           )
       ) then
      return new;
    end if;

    if new.kind is distinct from 'r:rot'
       or not public.can_write_routine_record(new.module, new.record_id, new.data, new.org_id) then
      raise exception 'permissão insuficiente para marcar esta ocorrência de Rotina'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.guard_personal_routine_sync_write()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_person_id text;
  v_allowed boolean := false;
begin
  if new.module in ('pt','done') then
    raise exception 'módulo legado de atividades pessoais desativado'
      using errcode = '42501';
  elsif new.module = 'routineOccurrences' then
    -- Preserve the trusted nested update that dismisses pending occurrences
    -- after an assignment is ended. The existing routine guard has the same
    -- narrow exception; this guard must not block it earlier in trigger order.
    if tg_op = 'UPDATE'
       and pg_trigger_depth() > 1
       and old.module = 'routineOccurrences'
       and coalesce(old.data->'value'->>'status', old.data->>'status') = 'pending'
       and coalesce(new.data->'value'->>'status', new.data->>'status') = 'dismissed'
       and coalesce(old.data->'value'->>'assignmentId', old.data->>'assignmentId')
           = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
       and coalesce(old.data->'value'->>'date', old.data->>'date')
           = coalesce(new.data->'value'->>'date', new.data->>'date')
       and (
         coalesce(new.data->'value', new.data) - 'status' - 'updatedAt' - 'note'
       ) = (
         coalesce(old.data->'value', old.data) - 'status' - 'updatedAt' - 'note'
       )
       and exists (
         select 1
         from public.app_records a
         where a.org_id = new.org_id
           and a.module = 'routineAssignments'
           and a.record_id = coalesce(new.data->'value'->>'assignmentId', new.data->>'assignmentId')
           and a.deleted_at is null
           and coalesce(a.data->'value'->>'active', a.data->>'active', 'true') = 'false'
           and (
             nullif(coalesce(a.data->'value'->>'until', a.data->>'until'), '') is null
             or coalesce(new.data->'value'->>'date', new.data->>'date')
                > coalesce(a.data->'value'->>'until', a.data->>'until')
           )
       ) then
      return new;
    end if;

    if new.kind is distinct from 'r:rot'
       or not public.can_write_routine_record(
         'routineOccurrences', new.record_id, new.data, new.org_id
       ) then
      raise exception 'permissão insuficiente para alterar ocorrência da Rotina'
        using errcode = '42501';
    end if;
  end if;

  return new;
end;
$function$;
