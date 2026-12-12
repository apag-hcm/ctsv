'use client';

import React from 'react';
import { AdminUser } from '../types';

interface AdminPermissionsTabProps {
  currentAdmin: AdminUser | null;
  adminUsersList: AdminUser[];
  onOpenAddAdminModal: () => void;
  onUpdateAdminRole: (adminId: string, newRole: string) => void;
  onToggleAdminStatus: (adminId: string, currentStatus: boolean) => void;
  onDeleteAdminUser: (adminId: string, email: string) => void;
}

export default function AdminPermissionsTab({
  currentAdmin,
  adminUsersList,
  onOpenAddAdminModal,
  onUpdateAdminRole,
  onToggleAdminStatus,
  onDeleteAdminUser,
}: AdminPermissionsTabProps) {
  return (
    <div className="p-4 sm:p-8 space-y-6 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <span>🛡️</span> Danh Sách Quản Trị Viên &amp; Phân Quyền Hệ Thống
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Thêm, sửa đổi vai trò và khóa/mở tài khoản cán bộ (tài khoản đăng nhập được quản lý qua Supabase Auth).
            </p>
          </div>

          <button
            onClick={onOpenAddAdminModal}
            className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <span>+</span> Thêm Quản Trị Viên Mới
          </button>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5 pl-4">Họ và Tên Cán Bộ</th>
                <th className="p-3.5">Email Đăng Nhập</th>
                <th className="p-3.5">Phân Quyền (Role)</th>
                <th className="p-3.5 text-center">Trạng Thái</th>
                <th className="p-3.5 text-right pr-4">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {adminUsersList.map((user) => (
                <tr key={user.admin_id} className="hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition">
                  <td className="p-3.5 pl-4 font-bold text-slate-900 dark:text-white">
                    {user.ho_ten}
                    {user.email === currentAdmin?.email && (
                      <span className="ml-2 text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-semibold">
                        Bạn đang đăng nhập
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 font-mono text-slate-700 dark:text-slate-300">{user.email}</td>
                  <td className="p-3.5">
                    <select
                      value={user.role_khoa || 'QUAN_LY_KTX'}
                      onChange={(e) => onUpdateAdminRole(user.admin_id, e.target.value)}
                      className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-[#0E1E45] cursor-pointer"
                    >
                      <option value="SUPER_ADMIN">SUPER_ADMIN (Toàn quyền)</option>
                      <option value="QUAN_LY_KTX">QUAN_LY_KTX (Duyệt đơn KTX)</option>
                      <option value="KE_TOAN_BHYT">KE_TOAN_BHYT (Kế toán BHYT)</option>
                      <option value="PHONG_QUAN_TRI">PHONG_QUAN_TRI (Quản trị)</option>
                    </select>
                  </td>
                  <td className="p-3.5 text-center">
                    <button
                      onClick={() => onToggleAdminStatus(user.admin_id, user.is_active)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                        user.is_active
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-red-100 text-red-800 hover:bg-red-200'
                      }`}
                    >
                      {user.is_active ? '✓ Đang hoạt động' : '🔒 Đã tạm khóa'}
                    </button>
                  </td>
                  <td className="p-3.5 pr-4 text-right">
                    <button
                      onClick={() => onDeleteAdminUser(user.admin_id, user.email)}
                      className="px-2.5 py-1 border border-red-600 text-red-600 hover:bg-red-50 rounded text-[11px] font-bold cursor-pointer"
                    >
                      🗑️ Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
