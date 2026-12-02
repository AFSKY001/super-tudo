-- Reclassifica modelos e atribuições dentro da mesma transação sem desativar triggers globais.
CREATE OR REPLACE FUNCTION public.guard_routine_app_record_write()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.module in ('tasks','tmod','taskRuns','taskEdits','done') then
    raise exception 'módulo legado de tarefas desativado' using errcode = '42501';
  elsif new.module in ('routineModels','routineAssignments') then
    if new.kind not in ('r:cro','r:rot')
       or not (
         (tg_op = 'UPDATE'
          and old.kind = 'r:cro' and new.kind = 'r:rot'
          and old.module = new.module
          and old.record_id = new.record_id
          and old.org_id = new.org_id
          and old.data is not distinct from new.data
          and old.deleted_at is not distinct from new.deleted_at)
         or public.can_write_routine_record(new.module, new.record_id, new.data, new.org_id)
       ) then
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


CREATE TABLE public.routine_legacy_kind_backup_20261129181258 (
  org_id uuid NOT NULL,
  module text NOT NULL,
  record_id text NOT NULL,
  original_kind text NOT NULL,
  PRIMARY KEY (org_id, module, record_id)
);
REVOKE ALL ON TABLE public.routine_legacy_kind_backup_20261129181258 FROM PUBLIC, anon, authenticated;
ALTER TABLE public.routine_legacy_kind_backup_20261129181258 ENABLE ROW LEVEL SECURITY;

INSERT INTO public.routine_legacy_kind_backup_20261129181258 (org_id,module,record_id,original_kind)
SELECT org_id,module,record_id,kind
FROM public.app_records
WHERE module IN ('routineModels','routineAssignments')
  AND kind='r:cro' AND deleted_at IS NULL;

UPDATE public.app_records r
SET kind='r:rot',updated_at=now()
FROM public.routine_legacy_kind_backup_20261129181258 b
WHERE r.org_id=b.org_id AND r.module=b.module AND r.record_id=b.record_id
  AND r.kind=b.original_kind AND r.deleted_at IS NULL;

CREATE OR REPLACE FUNCTION public.can_read_kind_for_org(k text, p_record_id text, p_org_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select case
 when k='r:rot' then public.can_read_routine_record(p_record_id,p_org_id)
 when k='r:cro' then false
 when k in ('r:pdc','r:conf') then public.has_perm_for_org(k,p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente','subgerente','supervisor','encarregado') and om.active=true and p.active=true)
 when k='cfg:team' then exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true)
  or exists (
   select 1 from public.org_members om join public.profiles p on p.id=om.user_id
   where om.user_id=auth.uid() and om.org_id=p_org_id and om.team_member_id=p_record_id
     and p_record_id is not null and om.active=true and p.active=true)
  or (p_record_id is not null and exists (
   select 1 from public.team_lead_members tlm
   join public.org_members om on om.org_id=tlm.org_id and om.team_member_id=tlm.leader_team_member_id
   join public.profiles p on p.id=om.user_id
   where tlm.org_id=p_org_id and tlm.member_team_member_id=p_record_id and om.user_id=auth.uid()
     and om.role='encarregado' and public.has_perm_for_org('r:eqp',p_org_id) and om.active=true and p.active=true))
 when k in ('cfg:sectors','cfg:roles') then public.has_perm_for_org('r:set',p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true)
 when k='cfg:checklists' then public.has_perm_for_org('r:ck',p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true)
 when k in ('cfg:equipment','r:eqp') then public.has_perm_for_org('r:eqp',p_org_id) or public.has_perm_for_org('l:temp',p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true)
 when left(coalesce(k,''),4)='cfg:' then exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role='admin' and om.active=true and p.active=true)
 when exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true) then true
 when left(coalesce(k,''),2)='l:' then public.has_perm_for_org(k,p_org_id) or public.has_perm_for_org('r:'||substring(k from 3),p_org_id)
 else public.has_perm_for_org(k,p_org_id)
end;
$function$
;

CREATE OR REPLACE FUNCTION public.can_write_kind_for_org(k text, p_org_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select case
 when k='r:cro' then false
 when k='r:rot' then public.has_perm_for_org('r:rot',p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id
    and om.role in ('admin','gerente') and om.active=true and p.active=true
 )
 when k in ('r:pdc','r:conf') then public.has_perm_for_org(k,p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente','subgerente','supervisor','encarregado') and om.active=true and p.active=true)
 when k='cfg:team' then exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true)
 when left(coalesce(k,''),4)='cfg:' then exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role='admin' and om.active=true and p.active=true)
 when exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true) then true
 when k='r:eqp' then public.has_perm_for_org('r:eqp',p_org_id) or public.has_perm_for_org('l:temp',p_org_id)
 else public.has_perm_for_org(k,p_org_id)
end;
$function$
;

CREATE OR REPLACE FUNCTION public.guard_routine_app_record_write()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.module in ('tasks','tmod','taskRuns','taskEdits','done') then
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
  if new.module = 'pt' then
    if new.kind = 'r:cro' then
      new.kind := 'r:rot';
    end if;
    v_person_id := coalesce(
      nullif(btrim(new.data->>'pid'), ''),
      nullif(btrim(new.data->'value'->>'pid'), ''),
      nullif(btrim(new.data->>'personId'), ''),
      nullif(btrim(new.data->'value'->>'personId'), ''),
      nullif(btrim(new.data->>'executorId'), ''),
      nullif(btrim(new.data->'value'->>'executorId'), '')
    );

    -- Older locally queued pt inserts can omit pid even though the stable
    -- record key still identifies the person. Resolve only against a live team record in the same organization.
    if v_person_id is null or not exists (
      select 1
      from public.app_records target
      where target.org_id = new.org_id
        and target.module = 'team'
        and target.kind = 'cfg:team'
        and target.record_id = v_person_id
        and target.deleted_at is null
    ) then
      select target.record_id
        into v_person_id
      from public.app_records target
      where target.org_id = new.org_id
        and target.module = 'team'
        and target.kind = 'cfg:team'
        and target.deleted_at is null
        and left(new.record_id, length('ptck-' || target.record_id || '-'))
            = 'ptck-' || target.record_id || '-'
      order by length(target.record_id) desc
      limit 1;
    end if;

    select exists (
      select 1
      from public.org_members me
      join public.profiles p on p.id = me.user_id
      join public.app_records target
        on target.org_id = new.org_id
       and target.module = 'team'
       and target.kind = 'cfg:team'
       and target.record_id = v_person_id
       and target.deleted_at is null
      where me.user_id = auth.uid()
        and me.org_id = new.org_id
        and me.active = true
        and p.active = true
        and (
          -- Master/Admin and Gerência manage assignments across the org.
          -- Completion writes remain restricted in the separate branches.
          me.role in ('master', 'admin', 'gerente')
          or (
            me.role not in ('master', 'admin', 'gerente')
            and public.has_perm_for_org('r:rot', new.org_id)
            and (
              v_person_id = me.team_member_id
              or (
                me.role = 'encarregado'
                and public.has_perm_for_org('r:eqp', new.org_id)
                and exists (
                  select 1
                  from public.team_lead_members tlm
                  where tlm.org_id = new.org_id
                    and tlm.leader_team_member_id = me.team_member_id
                    and tlm.member_team_member_id = v_person_id
                )
              )
            )
          )
        )
    ) into v_allowed;

    if new.kind is distinct from 'r:rot' or not v_allowed then
      raise exception 'permissão insuficiente para administrar esta atividade pessoal da Rotina'
        using errcode = '42501';
    end if;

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
