alter publication supabase_realtime drop table public.org_sync_signal;

drop trigger if exists app_records_bump_org_sync_signal on public.app_records;
drop function if exists public.bump_org_sync_signal();
drop table if exists public.org_sync_signal;
