import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !anonKey) {
      return NextResponse.json({ error: 'Thiếu cấu hình Supabase URL/Anon Key.' }, { status: 500 });
    }

    if (!serviceRoleKey) {
      return NextResponse.json(
        {
          synced: false,
          needsServiceKey: true,
          message:
            'Đã lưu mã PIN vào bảng phân quyền, nhưng chưa có SUPABASE_SERVICE_ROLE_KEY để tự động đồng bộ mật khẩu Supabase Auth.',
        },
        { status: 200 }
      );
    }

    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      return NextResponse.json({ error: 'Thiếu token xác thực.' }, { status: 401 });
    }

    // Xác thực người gọi là SUPER_ADMIN đang hoạt động
    const callerClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });
    const {
      data: { user: callerUser },
      error: callerErr,
    } = await callerClient.auth.getUser();

    if (callerErr || !callerUser?.email) {
      return NextResponse.json({ error: 'Phiên đăng nhập không hợp lệ.' }, { status: 401 });
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: callerProfile } = await adminClient
      .from('admin_users')
      .select('role_khoa, is_active, is_deleted')
      .eq('email', callerUser.email.toLowerCase())
      .eq('is_deleted', false)
      .maybeSingle();

    if (!callerProfile || !callerProfile.is_active || callerProfile.role_khoa !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Chỉ SUPER_ADMIN mới có quyền đồng bộ mã PIN.' }, { status: 403 });
    }

    const body = await req.json();
    const action: 'SET_PIN' | 'CLEAR_PIN' = body?.action;
    const email = String(body?.email || '').trim().toLowerCase();
    const pinCode = String(body?.pin_code || '').trim();

    if (!email) {
      return NextResponse.json({ error: 'Thiếu email tài khoản.' }, { status: 400 });
    }

    if (action === 'SET_PIN' && !/^\d{6,8}$/.test(pinCode)) {
      return NextResponse.json({ error: 'Mã PIN phải gồm 6 đến 8 chữ số.' }, { status: 400 });
    }

    // Tìm user trong Supabase Auth theo email
    const { data: listData, error: listErr } = await adminClient.auth.admin.listUsers({
      page: 1,
      perPage: 1000,
    });
    if (listErr) throw listErr;

    const existingAuthUser = listData.users.find(
      (u) => (u.email || '').toLowerCase() === email
    );

    if (action === 'SET_PIN') {
      if (existingAuthUser) {
        const { error: updErr } = await adminClient.auth.admin.updateUserById(existingAuthUser.id, {
          password: pinCode,
          email_confirm: true,
        });
        if (updErr) throw updErr;
      } else {
        const { error: crtErr } = await adminClient.auth.admin.createUser({
          email,
          password: pinCode,
          email_confirm: true,
        });
        if (crtErr) throw crtErr;
      }
      return NextResponse.json({ synced: true });
    }

    if (action === 'CLEAR_PIN') {
      if (existingAuthUser) {
        const randomPassword = `${crypto.randomUUID()}-${Date.now()}`;
        const { error: updErr } = await adminClient.auth.admin.updateUserById(existingAuthUser.id, {
          password: randomPassword,
        });
        if (updErr) throw updErr;
      }
      return NextResponse.json({ synced: true });
    }

    return NextResponse.json({ error: 'Hành động không hợp lệ.' }, { status: 400 });
  } catch (err: any) {
    console.error('Lỗi đồng bộ PIN Supabase Auth:', err);
    return NextResponse.json({ error: err.message || 'Lỗi máy chủ' }, { status: 500 });
  }
}
