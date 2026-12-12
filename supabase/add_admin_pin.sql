-- Bổ sung cột pin_code cho bảng admin_users
ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS pin_code text;
