'use client';

import React, { useState } from 'react';
import { AdminUser } from '../types';

interface AdminPermissionsTabProps {
  currentAdmin: AdminUser | null;
  adminUsersList: AdminUser[];
  onOpenAddAdminModal: () => void;
  onUpdateAdminRole: (adminId: string, newRole: string) => void;
  onToggleAdminStatus: (adminId: string, currentStatus: boolean) => void;
  onDeleteAdminUser: (adminId: string, email: string) => void;
  onOpenPinModal: (user: AdminUser) => void;
  onDeleteAdminPin: (adminId: string, email: string) => void;
}

export default function AdminPermissionsTab({
  currentAdmin,
  adminUsersList,
  onOpenAddAdminModal,
  onUpdateAdminRole,
  onToggleAdminStatus,
  onDeleteAdminUser,
  onOpenPinModal,
  onDeleteAdminPin,
}: AdminPermissionsTabProps) {
  const [revealedPins, setRevealedPins] = useState<Record<string, boolean>>({});

  const toggleRevealPin = (adminId: string) => {
    setRevealedPins((prev) => ({ ...prev, [adminId]: !prev[adminId] }));
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="font-bold text-[#0E1E45] dark:text-white text-base flex items-center gap-2">
              <span>🛡️</span> Danh Sách Quản Trị Viên &amp; Phân Quyền Hệ Thống
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Thêm, sửa đổi vai trò, khóa/mở tài khoản và quản lý mã PIN bảo mật cho cán bộ.
            </p>
          </div>

          <button
            onClick={onOpenAddAdminModal}
            className="w-full sm:w-auto bg-[#8B0000] hover:bg-[#700000] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
          >
            <span>+</span> Thêm Quản Trị Viên Mới
          </button>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {adminUsersList.map((user) => {
            const hasPin = Boolean(user.pin_code && user.pin_code.trim().length > 0);
            const isRevealed = Boolean(revealedPins[user.admin_id]);

            return (
              <div
                key={user.admin_id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-3 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{user.ho_ten}</div>
                    <div className="font-mono text-slate-500 dark:text-slate-400">{user.email}</div>
                  </div>
                  <button
                    onClick={() => onToggleAdminStatus(user.admin_id, user.is_active)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 cursor-pointer ${
                      user.is_active
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'bg-red-100 dark:bg-red-950/60 text-red-800 dark:text-red-300'
                    }`}
                  >
                    {user.is_active ? '✓ Hoạt động' : '🔒 Tạm khóa'}
                  </button>
                </div>

                <select
                  value={user.role_khoa || 'QUAN_LY_KTX'}
                  onChange={(e) => onUpdateAdminRole(user.admin_id, e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
                >
                  <option value="SUPER_ADMIN">SUPER_ADMIN (Toàn quyền)</option>
                  <option value="QUAN_LY_KTX">QUAN_LY_KTX (Duyệt đơn KTX)</option>
                  <option value="KE_TOAN_BHYT">KE_TOAN_BHYT (Kế toán BHYT)</option>
                  <option value="PHONG_QUAN_TRI">PHONG_QUAN_TRI (Quản trị)</option>
                </select>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-500 dark:text-slate-400">PIN:</span>
                    {hasPin ? (
                      <>
                        <span className="font-mono font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                          {isRevealed ? user.pin_code : '•'.repeat(user.pin_code?.length || 6)}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleRevealPin(user.admin_id)}
                          className="px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 cursor-pointer"
                        >
                          {isRevealed ? '🙈' : '👁️'}
                        </button>
                      </>
                    ) : (
                      <span className="text-slate-400 italic">Chưa đặt</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => onOpenPinModal(user)}
                    className="px-3 py-1.5 border border-[#0E1E45] dark:border-amber-500 text-[#0E1E45] dark:text-amber-400 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    {hasPin ? '🔑 Sửa PIN' : '🔑 Thêm PIN'}
                  </button>
                  {hasPin && (
                    <button
                      type="button"
                      onClick={() => onDeleteAdminPin(user.admin_id, user.email)}
                      className="px-3 py-1.5 border border-amber-600 text-amber-700 dark:text-amber-400 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Xóa PIN
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDeleteAdminUser(user.admin_id, user.email)}
                    className="ml-auto px-3 py-1.5 border border-[#8B0000] text-[#8B0000] dark:text-rose-400 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    🗑️ Xóa
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[780px]">
            <thead className="bg-[#0E1E45] text-white font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5 pl-4">Họ và Tên Cán Bộ</th>
                <th className="p-3.5">Email Đăng Nhập</th>
                <th className="p-3.5">Phân Quyền (Role)</th>
                <th className="p-3.5">Mã PIN</th>
                <th className="p-3.5 text-center">Trạng Thái</th>
                <th className="p-3.5 text-right pr-4">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {adminUsersList.map((user) => {
                const hasPin = Boolean(user.pin_code && user.pin_code.trim().length > 0);
                const isRevealed = Boolean(revealedPins[user.admin_id]);

                return (
                  <tr key={user.admin_id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60 transition">
                    <td className="p-3.5 pl-4 font-bold text-slate-900 dark:text-white">
                      {user.ho_ten}
                      {user.email === currentAdmin?.email && (
                        <span className="ml-2 text-[10px] bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-semibold">
                          Đang đăng nhập
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 font-mono text-slate-700 dark:text-slate-300">{user.email}</td>
                    <td className="p-3.5">
                      <select
                        value={user.role_khoa || 'QUAN_LY_KTX'}
                        onChange={(e) => onUpdateAdminRole(user.admin_id, e.target.value)}
                        className="px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-[#0E1E45] cursor-pointer"
                      >
                        <option value="SUPER_ADMIN">SUPER_ADMIN (Toàn quyền)</option>
                        <option value="QUAN_LY_KTX">QUAN_LY_KTX (Duyệt đơn KTX)</option>
                        <option value="KE_TOAN_BHYT">KE_TOAN_BHYT (Kế toán BHYT)</option>
                        <option value="PHONG_QUAN_TRI">PHONG_QUAN_TRI (Quản trị)</option>
                      </select>
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {hasPin ? (
                          <>
                            <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                              {isRevealed ? user.pin_code : '•'.repeat(user.pin_code?.length || 6)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleRevealPin(user.admin_id)}
                              title={isRevealed ? 'Ẩn mã PIN' : 'Hiện mã PIN'}
                              className="px-1.5 py-0.5 text-[11px] rounded border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              {isRevealed ? '🙈' : '👁️'}
                            </button>
                          </>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">Chưa đặt</span>
                        )}
                      </div>
                    </td>
                    <td className="p-3.5 text-center whitespace-nowrap">
                      <button
                        onClick={() => onToggleAdminStatus(user.admin_id, user.is_active)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          user.is_active
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200'
                            : 'bg-red-100 dark:bg-red-950/60 text-red-800 dark:text-red-300 hover:bg-red-200'
                        }`}
                      >
                        {user.is_active ? '✓ Hoạt động' : '🔒 Tạm khóa'}
                      </button>
                    </td>
                    <td className="p-3.5 pr-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenPinModal(user)}
                        className="px-2.5 py-1 border border-[#0E1E45] dark:border-amber-500 text-[#0E1E45] dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-[11px] font-bold cursor-pointer"
                      >
                        {hasPin ? '🔑 Sửa PIN' : '🔑 Thêm PIN'}
                      </button>
                      {hasPin && (
                        <button
                          type="button"
                          onClick={() => onDeleteAdminPin(user.admin_id, user.email)}
                          className="px-2 py-1 border border-amber-600 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded text-[11px] font-bold cursor-pointer"
                        >
                          Xóa PIN
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteAdminUser(user.admin_id, user.email)}
                        className="px-2.5 py-1 border border-[#8B0000] text-[#8B0000] dark:text-rose-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded text-[11px] font-bold cursor-pointer"
                      >
                        🗑️ Xóa
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
