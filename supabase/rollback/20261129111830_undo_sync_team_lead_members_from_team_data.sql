-- Remove automatic relationship projection without deleting existing
-- authorization rows. Existing links remain intact if this rollback is used.

drop trigger if exists sync_team_lead_members_team_insert on public.app_records;
drop trigger if exists sync_team_lead_members_team_update on public.app_records;
drop trigger if exists sync_team_lead_members_team_delete on public.app_records;
drop trigger if exists sync_team_lead_members_from_org_members on public.org_members;
drop function if exists public.sync_team_lead_members_after_change();
drop function if exists public.rebuild_team_lead_members(uuid);
