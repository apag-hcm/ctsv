'use client';

import React from 'react';
import Link from 'next/link';
import ThemeToggleButton from './ThemeToggleButton';

interface HeaderProps {
  namHoc?: string;
  isLoggedIn?: boolean;
  studentName?: string;
  studentCccd?: string;
  onLogout?: () => void;
  onPrint?: () => void;
}

export default function Header({
  namHoc = '2027',
  isLoggedIn = false,
  studentName = '',
  studentCccd = '',
  onLogout,
  onPrint,
}: HeaderProps) {
  const logoUrl = 'https://lh3.googleusercontent.com/d/1EhYcDVJc8jezBSiGS1jJ6XM0EXxjvFKJ';

  return (
    <header className="bg-white dark:bg-slate-900 border-t-2 border-t-[#8B0000] border-b border-slate-200 dark:border-slate-800 py-2.5 sm:py-3 px-4 sm:px-6 web-ui-only sticky top-0 z-40 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <Link href="/" className="flex items-center gap-3 w-full sm:w-auto">
          <img
            src={logoUrl}
            alt="Logo APAG"
            className="h-10 w-auto object-contain shrink-0"
          />
          <div className="border-l border-slate-300 dark:border-slate-700 pl-3 min-w-0">
            <h1 className="text-xs sm:text-sm font-bold text-[#0E1E45] dark:text-slate-100 uppercase tracking-tight leading-tight">
              HỌC VIỆN HÀNH CHÍNH VÀ QUẢN TRỊ CÔNG
            </h1>
            <h2 className="text-[11px] font-bold text-[#8B0000] dark:text-rose-400 uppercase tracking-tight leading-tight mt-0.5">
              PHÂN HIỆU TẠI TP. HỒ CHÍ MINH • NĂM {namHoc}
            </h2>
          </div>
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
          <ThemeToggleButton />

          {isLoggedIn ? (
            <>
              <div className="text-right hidden md:block mr-1">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase">
                  {studentName}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  CCCD: {studentCccd}
                </div>
              </div>

              {onPrint && (
                <button
                  type="button"
                  onClick={onPrint}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border border-slate-300 dark:border-slate-700"
                >
                  <span>🖨️</span> In đơn
                </button>
              )}

              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="px-3 py-1.5 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  Đăng xuất
                </button>
              )}
            </>
          ) : (
            <Link
              href="/admin"
              className="px-3.5 py-2 sm:py-1.5 bg-[#8B0000] hover:bg-[#700000] text-white rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
            >
              <span>🛡️</span> Cổng Quản trị
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
