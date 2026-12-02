-- Gerência is full-access in the app. Ensure the Rotina capability is present
-- in the authenticated membership permissions consumed by the client queue.
-- Preserve prior values so this change can be cleanly reversed.
create table if not exists private.routine_manager_permission_backup (
  user_id uuid primary key,
  org_id uuid not null,
  previous_permissions text[] not null
);

revoke all on table private.routine_manager_permission_backup from public, anon, authenticated;

insert into private.routine_manager_permission_backup (user_id, org_id, previous_permissions)
select om.user_id, om.org_id, coalesce(om.permissions, '{}'::text[])
from public.org_members om
join public.profiles p on p.id = om.user_id
where om.active = true
  and p.active = true
  and om.role = 'gerente'
  and not ('r:rot' = any(coalesce(om.permissions, '{}'::text[])))
on conflict (user_id) do nothing;

update public.org_members om
set permissions = array_append(coalesce(om.permissions, '{}'::text[]), 'r:rot')
where om.active = true
  and om.role = 'gerente'
  and not ('r:rot' = any(coalesce(om.permissions, '{}'::text[])));
