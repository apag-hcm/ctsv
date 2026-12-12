'use client';

import React from 'react';
import Link from 'next/link';

interface AdminLoginFormProps {
  loginEmail: string;
  loginPassword: string;
  loginError: string;
  actionLoading: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function AdminLoginForm({
  loginEmail,
  loginPassword,
  loginError,
  actionLoading,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: AdminLoginFormProps) {
  return (
    <div className="min-h-screen bg-[#0E1E45] flex items-center justify-center p-4 font-sans">
      <div className="bg-white text-gray-900 max-w-md w-full p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6 border border-gray-100">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#8B0000] text-white rounded-2xl mx-auto flex items-center justify-center font-black text-sm shadow">
            APAG
          </div>
          <h2 className="text-lg font-bold text-[#0E1E45]">CỔNG QUẢN TRỊ &amp; HỘI ĐỒNG DUYỆT KTX</h2>
          <p className="text-xs text-gray-500">
            Vui lòng đăng nhập bằng tài khoản Supabase Auth của Cán bộ / Admin được cấp phép.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-gray-700 mb-1">Email đăng nhập (*):</label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="canbo@apag.edu.vn"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E1E45] focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Mật khẩu quản trị (*):</label>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E1E45] focus:outline-none font-mono"
            />
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-bold">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={actionLoading}
            className="w-full py-3 bg-[#8B0000] hover:bg-[#700000] text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg transition disabled:opacity-50 cursor-pointer"
          >
            {actionLoading ? 'Đang xác thực...' : 'Đăng Nhập Quản Trị'}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link href="/" className="text-xs text-blue-700 hover:underline font-bold">
            ← Quay lại Cổng thông tin Tân sinh viên
          </Link>
        </div>
      </div>
    </div>
  );
}
