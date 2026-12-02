create or replace function private.can_access_team_member(p_target_id text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
with recursive actor as (
  select om.team_member_id
  from public.org_members om
  join public.profiles pr on pr.id = om.user_id
  where om.user_id = (select auth.uid())
    and om.org_id = p_org_id
    and om.active = true
    and pr.active = true
    and om.team_member_id is not null
),
descendants(member_id) as (
  select r.record_id
  from public.app_records r
  cross join actor a
  where r.org_id = p_org_id
    and r.module = 'team'
    and r.kind = 'cfg:team'
    and r.deleted_at is null
    and coalesce(r.data->'lead', r.data->'value'->'lead', '[]'::jsonb) ? a.team_member_id
  union
  select child.record_id
  from public.app_records child
  join descendants parent
    on coalesce(child.data->'lead', child.data->'value'->'lead', '[]'::jsonb) ? parent.member_id
  where child.org_id = p_org_id
    and child.module = 'team'
    and child.kind = 'cfg:team'
    and child.deleted_at is null
)
select
  exists (select 1 from actor a where a.team_member_id = p_target_id)
  or exists (select 1 from descendants d where d.member_id = p_target_id)
  or exists (
    select 1
    from public.team_lead_members tlm
    join actor a on a.team_member_id = tlm.leader_team_member_id
    where tlm.org_id = p_org_id
      and tlm.member_team_member_id = p_target_id
  );
$function$;

create or replace function private.can_access_routine_executor(p_executor_id text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select exists (
  select 1
  from public.org_members om
  join public.profiles pr on pr.id = om.user_id
  where om.user_id = (select auth.uid())
    and om.org_id = p_org_id
    and om.active = true
    and pr.active = true
    and (
      om.role in ('admin', 'gerente')
      or (
        public.has_perm_for_org('r:rot', p_org_id)
        and om.team_member_id = p_executor_id
      )
      or (
        public.has_perm_for_org('r:rot', p_org_id)
        and public.has_perm_for_org('r:eqp', p_org_id)
        and private.can_access_team_member(p_executor_id, p_org_id)
      )
    )
);
$function$;

create or replace function public.can_read_routine_record(p_record_id text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
with target as (
  select r.module, r.record_id, r.data
  from public.app_records r
  where r.org_id = p_org_id
    and r.record_id = p_record_id
    and r.module in ('routineModels', 'routineAssignments', 'routineOccurrences')
    and r.deleted_at is null
),
executors as (
  select coalesce(t.data->'value'->>'executorId', t.data->>'executorId') as executor_id
  from target t
  where t.module in ('routineAssignments', 'routineOccurrences')
  union
  select coalesce(a.data->'value'->>'executorId', a.data->>'executorId')
  from target t
  join public.app_records a
    on a.org_id = p_org_id
   and a.module = 'routineAssignments'
   and a.deleted_at is null
   and coalesce(a.data->'value'->>'modelId', a.data->>'modelId') = t.record_id
  where t.module = 'routineModels'
),
actor_full_access as (
  select 1
  from public.org_members om
  join public.profiles pr on pr.id = om.user_id
  where om.user_id = (select auth.uid())
    and om.org_id = p_org_id
    and om.active = true
    and pr.active = true
    and om.role in ('admin', 'gerente')
)
select exists (
  select 1 from actor_full_access
)
or exists (
  select 1
  from target t
  where t.module in ('routineAssignments', 'routineOccurrences')
    and private.can_access_routine_executor(
      coalesce(t.data->'value'->>'executorId', t.data->>'executorId'),
      p_org_id
    )
)
or exists (
  select 1
  from target t
  join executors e on true
  where t.module = 'routineModels'
    and private.can_access_routine_executor(e.executor_id, p_org_id)
);
$function$;

create or replace function public.can_read_kind_for_org(k text, p_record_id text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select case
 when k='r:rot' then public.can_read_routine_record(p_record_id,p_org_id)
 when k='r:cro' then false
 when k in ('r:pdc','r:conf') then public.has_perm_for_org(k,p_org_id) or exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente','subgerente','supervisor','encarregado') and om.active=true and p.active=true)
 when k='cfg:team' then exists (
  select 1 from public.org_members om join public.profiles p on p.id=om.user_id
  where om.user_id=auth.uid() and om.org_id=p_org_id and om.role in ('admin','gerente') and om.active=true and p.active=true)
  or private.can_access_team_member(p_record_id,p_org_id)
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
$function$;

create or replace function private.can_write_app_record(
  p_module text,
  p_record_id text,
  p_kind text,
  p_data jsonb,
  p_org_id uuid
)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select case
  when p_module = 'routineModels' then exists (
    select 1
    from public.org_members om
    join public.profiles pr on pr.id = om.user_id
    where om.user_id = (select auth.uid())
      and om.org_id = p_org_id
      and om.active = true
      and pr.active = true
      and om.role in ('admin', 'gerente')
  )
  when p_module = 'routineAssignments' then
    exists (
      select 1
      from public.org_members om
      join public.profiles pr on pr.id = om.user_id
      where om.user_id = (select auth.uid())
        and om.org_id = p_org_id
        and om.active = true
        and pr.active = true
        and om.role in ('admin', 'gerente')
    )
    or (
      public.has_perm_for_org('r:rot', p_org_id)
      and public.has_perm_for_org('r:eqp', p_org_id)
      and private.can_access_team_member(
        coalesce(p_data->'value'->>'executorId', p_data->>'executorId'),
        p_org_id
      )
    )
  when p_module = 'routineOccurrences' then
    private.can_access_routine_executor(
      coalesce(p_data->'value'->>'executorId', p_data->>'executorId'),
      p_org_id
    )
  else public.can_write_kind_for_org(p_kind, p_org_id)
end;
$function$;

drop policy if exists app_records_insert on public.app_records;
create policy app_records_insert
on public.app_records
for insert
to authenticated
with check (
  private.is_active_org_member(org_id)
  and created_by = (select auth.uid())
  and kind is not null
  and private.can_write_app_record(module, record_id, kind, data, org_id)
);

drop policy if exists app_records_update on public.app_records;
create policy app_records_update
on public.app_records
for update
to authenticated
using (
  private.is_active_org_member(org_id)
  and private.can_write_app_record(module, record_id, kind, data, org_id)
)
with check (
  private.is_active_org_member(org_id)
  and private.can_write_app_record(module, record_id, kind, data, org_id)
  and updated_by = (select auth.uid())
);

grant execute on function private.can_access_team_member(text, uuid) to authenticated;
grant execute on function private.can_access_routine_executor(text, uuid) to authenticated;
grant execute on function private.can_write_app_record(text, text, text, jsonb, uuid) to authenticated;
