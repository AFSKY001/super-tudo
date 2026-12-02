create or replace function public.can_write_kind(k text)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select case
  when k in ('r:pdc','r:conf') then public.is_admin() or public.has_perm(k) or exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = public.current_org_id()
      and om.role in ('admin','gerente','subgerente','supervisor','encarregado')
      and om.active = true
      and p.active = true
  )
  when k = 'cfg:team' then public.is_admin() or exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = public.current_org_id()
      and om.role = 'gerente'
      and om.active = true
      and p.active = true
  )
  when k = 'r:rot' then private.has_team_permission('r:rot', public.current_org_id()) or exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = public.current_org_id()
      and om.role = 'gerente'
      and om.active = true
      and p.active = true
  )
  when left(coalesce(k,''),4) = 'cfg:' then public.is_admin()
  when exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = public.current_org_id()
      and om.role = 'gerente'
      and om.active = true
      and p.active = true
  ) then true
  when k = 'r:eqp' then public.has_perm('r:eqp') or public.has_perm('l:temp')
  else public.has_perm(k)
end;
$function$;

create or replace function public.can_write_kind_for_org(k text, p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
select case
  when k = 'r:cro' then false
  when k = 'r:rot' then private.has_team_permission('r:rot', p_org_id) or exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = p_org_id
      and om.role = 'gerente'
      and om.active = true
      and p.active = true
  )
  when k in ('r:pdc','r:conf') then public.has_perm_for_org(k,p_org_id) or exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = p_org_id
      and om.role in ('admin','gerente','subgerente','supervisor','encarregado')
      and om.active = true
      and p.active = true
  )
  when k = 'cfg:team' then exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = p_org_id
      and om.role in ('admin','gerente')
      and om.active = true
      and p.active = true
  )
  when left(coalesce(k,''),4) = 'cfg:' then exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = p_org_id
      and om.role = 'admin'
      and om.active = true
      and p.active = true
  )
  when exists (
    select 1
    from public.org_members om
    join public.profiles p on p.id = om.user_id
    where om.user_id = auth.uid()
      and om.org_id = p_org_id
      and om.role in ('admin','gerente')
      and om.active = true
      and p.active = true
  ) then true
  when k = 'r:eqp' then public.has_perm_for_org('r:eqp',p_org_id) or public.has_perm_for_org('l:temp',p_org_id)
  else public.has_perm_for_org(k,p_org_id)
end;
$function$;
