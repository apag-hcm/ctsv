'use client';

import React from 'react';
import Link from 'next/link';
import { MainTab, SystemConfigs } from '../types';
import ThemeToggleButton from '@/app/components/ThemeToggleButton';

interface AdminHeaderProps {
  mainTab: MainTab;
  setMainTab: (tab: MainTab) => void;
  isSuperAdmin: boolean;
  canUploadKcb: boolean;
  adminUsersCount: number;
  systemConfigs: SystemConfigs;
  actionLoading: boolean;
  uploadingKcb: boolean;
  kcbProgress: { current: number; total: number; percent: number } | null;
  kcbFileInputRef: React.RefObject<HTMLInputElement>;
  onTogglePortalStatus: () => void;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKcbFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenExportModal: () => void;
  onExportVbhxh: () => void;
  onLogout: () => void;
}

export default function AdminHeader({
  mainTab,
  setMainTab,
  isSuperAdmin,
  canUploadKcb,
  adminUsersCount,
  systemConfigs,
  actionLoading,
  uploadingKcb,
  kcbProgress,
  kcbFileInputRef,
  onTogglePortalStatus,
  onFileSelect,
  onKcbFileUpload,
  onOpenExportModal,
  onExportVbhxh,
  onLogout,
}: AdminHeaderProps) {
  return (
    <>
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 bg-white dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          <button
            onClick={() => setMainTab('quanly')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              mainTab === 'quanly'
                ? 'bg-[#0E1E45] dark:bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Quản lý &amp; Duyệt đơn
          </button>

          {isSuperAdmin && (
            <>
              <button
                onClick={() => setMainTab('caidat')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                  mainTab === 'caidat'
                    ? 'bg-[#0E1E45] dark:bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>⚙️</span> Cài đặt &amp; Cấu hình
              </button>
              <button
                onClick={() => setMainTab('phanquyen')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                  mainTab === 'phanquyen'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800'
                }`}
              >
                <span>🛡️</span> Phân Quyền ({adminUsersCount})
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 w-full md:w-auto">
          <ThemeToggleButton />
          {isSuperAdmin && (
            <button
              onClick={onTogglePortalStatus}
              disabled={actionLoading}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold text-white transition flex items-center gap-1.5 shadow-sm cursor-pointer ${
                systemConfigs.TRANG_THAI_CONG === 'OPEN' || systemConfigs.TRANG_THAI_CONG === 'AUTO'
                  ? 'bg-[#0E1E45] hover:bg-blue-900'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  systemConfigs.TRANG_THAI_CONG !== 'CLOSED' ? 'bg-emerald-400 animate-pulse' : 'bg-white'
                }`}
              ></span>
              <span>
                Cổng:{' '}
                {systemConfigs.TRANG_THAI_CONG === 'AUTO'
                  ? 'TỰ ĐỘNG'
                  : systemConfigs.TRANG_THAI_CONG === 'OPEN'
                  ? 'ĐANG MỞ'
                  : 'ĐÃ ĐÓNG'}
              </span>
            </button>
          )}

          {isSuperAdmin && (
            <label className="cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm">
              <span>📥 Nạp Excel SV</span>
              <input
                type="file"
                accept=".xlsx, .xls, .csv"
                onChange={onFileSelect}
                className="hidden"
              />
            </label>
          )}

          {canUploadKcb && (
            <label className="cursor-pointer bg-blue-700 hover:bg-blue-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm">
              <span>🏥 {uploadingKcb ? 'Đang nạp KCB...' : 'Nạp Danh Mục BV (KCB)'}</span>
              <input
                ref={kcbFileInputRef}
                type="file"
                accept=".xlsx, .xls"
                disabled={uploadingKcb}
                onChange={onKcbFileUpload}
                className="hidden"
              />
            </label>
          )}

          {canUploadKcb && (
            <button
              onClick={onExportVbhxh}
              className="px-3.5 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span>🏥 Xuất Excel vBHXH</span>
            </button>
          )}

          <button
            onClick={onOpenExportModal}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <span>📊 Xuất Excel Tùy Chọn</span>
          </button>

          <Link
            href="/"
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold transition flex items-center gap-1"
          >
            🏠 Về trang chủ
          </Link>

          <button
            onClick={onLogout}
            className="text-xs text-red-500 hover:text-red-700 font-bold px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition flex items-center gap-1 cursor-pointer"
          >
            <span>Đăng xuất</span>
            <span className="text-sm">✕</span>
          </button>
        </div>
      </div>

      {uploadingKcb && kcbProgress && (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-3">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between text-xs font-bold text-blue-900 mb-1.5">
            <span className="flex items-center gap-1.5">
              <span className="animate-spin">⏳</span> Đang nạp danh mục bệnh viện vào Supabase...
            </span>
            <span>
              {kcbProgress.current} / {kcbProgress.total} cơ sở ({kcbProgress.percent}%)
            </span>
          </div>
          <div className="w-full bg-blue-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-700 h-full transition-all duration-200"
              style={{ width: `${kcbProgress.percent}%` }}
            ></div>
          </div>
        </div>
      )}
    </>
  );
}
