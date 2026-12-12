'use client';

import React from 'react';
import Link from 'next/link';
import ThemeToggleButton from '@/app/components/ThemeToggleButton';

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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 font-sans transition-colors relative">
      <div className="absolute top-4 right-4">
        <ThemeToggleButton />
      </div>

      <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 max-w-md w-full p-6 sm:p-8 rounded-2xl shadow-sm space-y-6 border border-slate-200 dark:border-slate-800">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#8B0000] text-white rounded-2xl mx-auto flex items-center justify-center font-black text-sm shadow-sm">
            APAG
          </div>
          <h2 className="text-lg font-bold text-[#0E1E45] dark:text-white">
            CỔNG QUẢN TRỊ &amp; HỘI ĐỒNG DUYỆT KTX
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Đăng nhập bằng tài khoản Cán bộ / Admin được cấp phép.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email đăng nhập (*):
            </label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="canbo@apag.edu.vn"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#0E1E45] dark:focus:ring-blue-500 focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Mã PIN quản trị (*):
            </label>
            <input
              type="password"
              inputMode="numeric"
              value={loginPassword}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Nhập mã PIN (6–8 số)"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#0E1E45] dark:focus:ring-blue-500 focus:outline-none font-mono tracking-widest"
            />
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 font-bold">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={actionLoading}
            className="w-full py-3 bg-[#8B0000] hover:bg-[#700000] text-white font-bold rounded-xl text-xs sm:text-sm shadow-sm transition disabled:opacity-50 cursor-pointer"
          >
            {actionLoading ? 'Đang xác thực...' : 'Đăng Nhập Quản Trị'}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link href="/" className="text-xs text-blue-700 dark:text-blue-400 hover:underline font-bold">
            ← Quay lại Cổng thông tin Tân sinh viên
          </Link>
        </div>
      </div>
    </div>
  );
}
