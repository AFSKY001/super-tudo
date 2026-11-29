-- Keep the normalized authorization table in sync with the same team data
-- consumed by the client (module=team, kind=cfg:team, field lead).
-- This avoids a UI-visible relationship that the server does not recognize.

create or replace function public.rebuild_team_lead_members(p_org_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_org_id is null then
    return;
  end if;

  -- Serialize rebuilds for the same organization.
  perform pg_advisory_xact_lock(hashtextextended(p_org_id::text, 0));

  delete from public.team_lead_members
  where org_id = p_org_id;

  insert into public.team_lead_members (
    org_id,
    leader_team_member_id,
    member_team_member_id,
    created_by
  )
  select
    leader.org_id,
    leader.record_id,
    member.member_id,
    coalesce(leader.updated_by, leader.created_by)
  from public.app_records leader
  join public.org_members leader_members
    on leader_members.org_id = leader.org_id
   and leader_members.team_member_id = leader.record_id
   and leader_members.role = 'encarregado'
   and leader_members.active = true
  join public.profiles leader_profiles
    on leader_profiles.id = leader_members.user_id
   and leader_profiles.active = true
  cross join lateral jsonb_array_elements_text(
    case
      when jsonb_typeof(coalesce(leader.data->'value', leader.data)->'lead') = 'array'
        then coalesce(leader.data->'value', leader.data)->'lead'
      else '[]'::jsonb
    end
  ) as member(member_id)
  join public.app_records member_record
    on member_record.org_id = leader.org_id
   and member_record.module = 'team'
   and member_record.kind = 'cfg:team'
   and member_record.record_id = member.member_id
   and member_record.deleted_at is null
  where leader.org_id = p_org_id
    and leader.module = 'team'
    and leader.kind = 'cfg:team'
    and leader.deleted_at is null
    and coalesce(coalesce(leader.data->'value', leader.data)->>'l', 'false') = 'true'
    and nullif(btrim(member.member_id), '') is not null
    and member.member_id <> leader.record_id
  on conflict (org_id, leader_team_member_id, member_team_member_id)
  do update set created_by = excluded.created_by;
end;
$$;

create or replace function public.sync_team_lead_members_after_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_table_name = 'org_members' then
    if tg_op = 'DELETE' then
      perform public.rebuild_team_lead_members(old.org_id);
      return old;
    end if;

    if tg_op = 'UPDATE' and old.org_id is distinct from new.org_id then
      perform public.rebuild_team_lead_members(old.org_id);
    end if;

    perform public.rebuild_team_lead_members(new.org_id);
    return new;
  end if;

  if tg_op = 'DELETE' then
    if old.module = 'team' and old.kind = 'cfg:team' then
      perform public.rebuild_team_lead_members(old.org_id);
    end if;
    return old;
  end if;

  if tg_op = 'UPDATE'
     and old.module = 'team'
     and old.kind = 'cfg:team'
     and (
       new.module is distinct from 'team'
       or new.kind is distinct from 'cfg:team'
       or old.org_id is distinct from new.org_id
     ) then
    perform public.rebuild_team_lead_members(old.org_id);
  end if;

  if new.module = 'team' and new.kind = 'cfg:team' then
    perform public.rebuild_team_lead_members(new.org_id);
  end if;

  return new;
end;
$$;

drop trigger if exists sync_team_lead_members_team_insert on public.app_records;
drop trigger if exists sync_team_lead_members_team_update on public.app_records;
drop trigger if exists sync_team_lead_members_team_delete on public.app_records;
create trigger sync_team_lead_members_team_insert
after insert on public.app_records
for each row
when (new.module = 'team' and new.kind = 'cfg:team')
execute function public.sync_team_lead_members_after_change();

create trigger sync_team_lead_members_team_update
after update on public.app_records
for each row
when (
  (old.module = 'team' and old.kind = 'cfg:team')
  or (new.module = 'team' and new.kind = 'cfg:team')
)
execute function public.sync_team_lead_members_after_change();

create trigger sync_team_lead_members_team_delete
after delete on public.app_records
for each row
when (old.module = 'team' and old.kind = 'cfg:team')
execute function public.sync_team_lead_members_after_change();

drop trigger if exists sync_team_lead_members_from_org_members on public.org_members;
create trigger sync_team_lead_members_from_org_members
after insert or update or delete on public.org_members
for each row
execute function public.sync_team_lead_members_after_change();

revoke all on function public.rebuild_team_lead_members(uuid) from public, anon, authenticated;
revoke all on function public.sync_team_lead_members_after_change() from public, anon, authenticated;

do $$
declare
  v_org_id uuid;
begin
  for v_org_id in
    select org_id from public.app_records where module = 'team' and kind = 'cfg:team'
    union
    select org_id from public.org_members
  loop
    perform public.rebuild_team_lead_members(v_org_id);
  end loop;
end;
$$;
