-- ============================================================================
-- APAG.HCM CTSV - Supabase Auth & Row Level Security (RLS) Setup for Admin
-- Chạy script này trong Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Cho phép password_hash null (không còn dùng mật khẩu plaintext trong admin_users)
ALTER TABLE public.admin_users
  ALTER COLUMN password_hash DROP NOT NULL;

-- 2. Hàm kiểm tra tài khoản Supabase Auth hiện tại có phải Admin đang hoạt động không
CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users a
    WHERE lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      AND a.is_active = true
      AND coalesce(a.is_deleted, false) = false
  );
$$;

-- 3. Hàm kiểm tra quyền SUPER_ADMIN
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users a
    WHERE lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      AND a.role_khoa = 'SUPER_ADMIN'
      AND a.is_active = true
      AND coalesce(a.is_deleted, false) = false
  );
$$;

-- 4. Bảo vệ bảng admin_users (Chặn hoàn toàn anon)
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_users_select_active_admin" ON public.admin_users;
CREATE POLICY "admin_users_select_active_admin"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING (public.is_active_admin());

DROP POLICY IF EXISTS "admin_users_manage_super_admin" ON public.admin_users;
CREATE POLICY "admin_users_manage_super_admin"
  ON public.admin_users FOR ALL
  TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- 5. Các bảng cấu hình công khai (Trang chủ/Sinh viên đọc, Admin chỉnh sửa)
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'system_settings',
    'co_so_ktx',
    'lich_nhap_hoc',
    'danh_muc_bac_uu_tien',
    'danh_muc_nganh_hoc',
    'danh_muc_han_bhyt',
    'danh_muc_doi_tuong_bhyt',
    'danh_muc_cskcb'
  ]
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl);

    EXECUTE format('DROP POLICY IF EXISTS "%s_public_read" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "%s_public_read" ON public.%I FOR SELECT TO anon, authenticated USING (true);',
      tbl, tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "%s_admin_write" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "%s_admin_write" ON public.%I FOR ALL TO authenticated USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());',
      tbl, tbl
    );
  END LOOP;
END $$;

-- 6. Các bảng hồ sơ sinh viên (Admin toàn quyền; chặn anon DELETE)
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['sinh_vien', 'dang_ky_ktx', 'dang_ky_bhyt']
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl);

    EXECUTE format('DROP POLICY IF EXISTS "%s_admin_all" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "%s_admin_all" ON public.%I FOR ALL TO authenticated USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());',
      tbl, tbl
    );

    -- Giữ luồng đăng ký hiện tại của sinh viên (SELECT/INSERT/UPDATE với anon, KHÔNG cho DELETE)
    EXECUTE format('DROP POLICY IF EXISTS "%s_student_select" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "%s_student_select" ON public.%I FOR SELECT TO anon USING (true);',
      tbl, tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "%s_student_insert" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "%s_student_insert" ON public.%I FOR INSERT TO anon WITH CHECK (true);',
      tbl, tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "%s_student_update" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "%s_student_update" ON public.%I FOR UPDATE TO anon USING (true) WITH CHECK (true);',
      tbl, tbl
    );
  END LOOP;
END $$;

-- ============================================================================
-- LƯU Ý TRIỂN KHAI:
-- 1. Vào Supabase Dashboard -> Authentication -> Users -> Add user
--    để tạo tài khoản email/mật khẩu cho các cán bộ có trong bảng admin_users.
-- 2. Nếu muốn bảo vệ cả dữ liệu sinh viên ở mức cao hơn, hãy cân nhắc
--    bổ sung OTP / mã xác thực riêng cho sinh viên ở giai đoạn tiếp theo.
-- ============================================================================
