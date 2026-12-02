-- Minimal, organization-scoped Realtime signal.
-- app_records intentionally has no direct SELECT grant, so Realtime cannot
-- validate an org_id filter on that table. Publish only a metadata row instead
-- of exposing synchronized application records through Postgres Changes.

create table public.org_sync_signal (
  org_id uuid primary key references public.organizations(id) on delete cascade,
  revision bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.org_sync_signal enable row level security;

revoke all on public.org_sync_signal from anon, authenticated;
grant select on public.org_sync_signal to authenticated;

create policy org_sync_signal_select_active_org
  on public.org_sync_signal
  for select
  to authenticated
  using (private.is_active_org_member(org_id));

comment on table public.org_sync_signal is
  'Sinal mínimo de atualização em tempo real por organização; não contém dados dos registros sincronizados.';

create or replace function public.bump_org_sync_signal()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_org_id uuid;
begin
  if tg_op = 'DELETE' then
    v_org_id := old.org_id;
  else
    v_org_id := new.org_id;
  end if;

  if v_org_id is not null then
    insert into public.org_sync_signal as current_signal (org_id, revision, updated_at)
    values (v_org_id, 1, clock_timestamp())
    on conflict (org_id) do update
      set revision = current_signal.revision + 1,
          updated_at = excluded.updated_at;
  end if;

  return null;
end;
$function$;

revoke all on function public.bump_org_sync_signal()
  from public, anon, authenticated;

create trigger app_records_bump_org_sync_signal
after insert or update or delete on public.app_records
for each row
execute function public.bump_org_sync_signal();

insert into public.org_sync_signal (org_id)
select id from public.organizations
on conflict (org_id) do nothing;

alter publication supabase_realtime add table public.org_sync_signal;
