-- Covers the auth.users foreign key independently of the (org_id, user_id) primary-key order.
-- This avoids a full scan of per-user dismissal state when an auth user is deleted.
CREATE INDEX IF NOT EXISTS app_notification_user_state_user_id_idx
  ON public.app_notification_user_state (user_id);
