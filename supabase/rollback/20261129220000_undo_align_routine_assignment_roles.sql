CREATE OR REPLACE FUNCTION public.can_write_routine_record(p_module text, p_record_id text, p_data jsonb, p_org_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
;
