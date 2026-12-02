-- Restore only the manager permission arrays changed by this migration.
update public.org_members om
set permissions = backup.previous_permissions
from private.routine_manager_permission_backup backup
where backup.user_id = om.user_id
  and backup.org_id = om.org_id;

drop table if exists private.routine_manager_permission_backup;
