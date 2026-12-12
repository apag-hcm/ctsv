'use client';

import React from 'react';
import { EXPORT_COLUMNS_CONFIG, ExportColumnConfig, ModalType } from '../types';

interface AdminModalsProps {
  showExportModal: boolean;
  onCloseExportModal: () => void;
  filteredRegsCount: number;
  selectedExportKeys: string[];
  onChangeSelectedExportKeys: React.Dispatch<React.SetStateAction<string[]>>;
  onExecuteExportExcel: () => void;
  groupedExportColumns: Record<string, ExportColumnConfig[]>;

  showImportModal: boolean;
  selectedImportFile: File | null;
  actionLoading: boolean;
  onCloseImportModal: () => void;
  onProcessExcelImport: (isCleanYearReset: boolean) => void;

  modalType: ModalType;
  editItem: any;
  onCloseCrudModal: () => void;

  formGeneric: { ten: string; thu_tu: number };
  onChangeFormGeneric: (val: { ten: string; thu_tu: number }) => void;
  onSaveGenericOption: (e: React.FormEvent) => void;

  formLich: { tieu_de_ngay: string; danh_sach_nganh: string };
  onChangeFormLich: (val: { tieu_de_ngay: string; danh_sach_nganh: string }) => void;
  onSaveLich: (e: React.FormEvent) => void;

  formCoSo: { ten_toa_nha: string; loai_phong: string; tong_so_giuong: number };
  onChangeFormCoSo: (val: { ten_toa_nha: string; loai_phong: string; tong_so_giuong: number }) => void;
  onSaveCoSo: (e: React.FormEvent) => void;

  formBac: { ten_bac: string; mo_ta_tieu_chi: string };
  onChangeFormBac: (val: { ten_bac: string; mo_ta_tieu_chi: string }) => void;
  onSaveBac: (e: React.FormEvent) => void;

  formAdminUser: { ho_ten: string; email: string; role_khoa: string; pin_code: string };
  onChangeFormAdminUser: (val: { ho_ten: string; email: string; role_khoa: string; pin_code: string }) => void;
  onSaveAdminUser: (e: React.FormEvent) => void;

  formAdminPin: { admin_id: string; ho_ten: string; email: string; pin_code: string };
  onChangeFormAdminPin: (val: { admin_id: string; ho_ten: string; email: string; pin_code: string }) => void;
  onSaveAdminPin: (e: React.FormEvent) => void;
}

export default function AdminModals({
  showExportModal,
  onCloseExportModal,
  filteredRegsCount,
  selectedExportKeys,
  onChangeSelectedExportKeys,
  onExecuteExportExcel,
  groupedExportColumns,
  showImportModal,
  selectedImportFile,
  actionLoading,
  onCloseImportModal,
  onProcessExcelImport,
  modalType,
  editItem,
  onCloseCrudModal,
  formGeneric,
  onChangeFormGeneric,
  onSaveGenericOption,
  formLich,
  onChangeFormLich,
  onSaveLich,
  formCoSo,
  onChangeFormCoSo,
  onSaveCoSo,
  formBac,
  onChangeFormBac,
  onSaveBac,
  formAdminUser,
  onChangeFormAdminUser,
  onSaveAdminUser,
  formAdminPin,
  onChangeFormAdminPin,
  onSaveAdminPin,
}: AdminModalsProps) {
  return (
    <>
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 max-w-2xl w-full p-6 sm:p-8 rounded-2xl shadow-2xl relative max-h-[90vh] flex flex-col">
            <button
              onClick={onCloseExportModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            <div className="border-b border-gray-200 pb-3 mb-4">
              <h3 className="text-lg font-bold text-[#0E1E45] dark:text-white flex items-center gap-2">
                <span>📊</span> Tùy Chọn Trường Dữ Liệu Xuất Excel
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Tích chọn những thông tin bạn muốn hiển thị trong file Excel ({filteredRegsCount} dòng dữ liệu theo bộ lọc).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onChangeSelectedExportKeys(EXPORT_COLUMNS_CONFIG.map((c) => c.key))}
                className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition cursor-pointer"
              >
                ✓ Chọn tất cả ({EXPORT_COLUMNS_CONFIG.length})
              </button>
              <button
                type="button"
                onClick={() => onChangeSelectedExportKeys([])}
                className="px-3 py-1.5 bg-gray-50 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-100 transition cursor-pointer"
              >
                ✕ Bỏ chọn tất cả
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeSelectedExportKeys(EXPORT_COLUMNS_CONFIG.filter((c) => c.default).map((c) => c.key))
                }
                className="px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg hover:bg-amber-100 transition cursor-pointer"
              >
                ⭐ Mặc định cơ bản
              </button>
              <span className="ml-auto text-slate-500 dark:text-slate-400 text-xs font-bold">
                Đã chọn: <strong className="text-[#0E1E45] dark:text-white">{selectedExportKeys.length}</strong> /{' '}
                {EXPORT_COLUMNS_CONFIG.length} cột
              </span>
            </div>

            <div className="overflow-y-auto space-y-4 pr-1 text-xs flex-1">
              {Object.entries(groupedExportColumns).map(([groupName, cols]) => (
                <div key={groupName} className="p-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
                  <div className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <span>📁</span> {groupName} ({cols.length} trường)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cols.map((col) => {
                      const isChecked = selectedExportKeys.includes(col.key);
                      return (
                        <label
                          key={col.key}
                          className={`flex items-center gap-2 p-2 rounded-lg border transition cursor-pointer ${
                            isChecked
                              ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                onChangeSelectedExportKeys((prev) => [...prev, col.key]);
                              } else {
                                onChangeSelectedExportKeys((prev) => prev.filter((k) => k !== col.key));
                              }
                            }}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                          />
                          <span>{col.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-200 flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={onCloseExportModal}
                className="px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-gray-50 cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={onExecuteExportExcel}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>📥</span> Tải File Excel Xuất Ra
              </button>
            </div>
          </div>
        </div>
      )}

      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 max-w-lg w-full p-6 sm:p-7 rounded-2xl shadow-2xl relative space-y-4">
            <button
              onClick={onCloseImportModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center space-y-1">
              <span className="text-3xl">📥</span>
              <h3 className="text-base font-bold text-[#0E1E45] dark:text-white">Chọn Chế Độ Nạp Danh Sách Trúng Tuyển</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tệp phát hiện: <strong className="text-slate-900 dark:text-slate-100 font-mono">{selectedImportFile?.name}</strong>
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                disabled={actionLoading}
                onClick={() => onProcessExcelImport(true)}
                className="w-full p-4 rounded-xl border-2 border-red-300 bg-red-50/60 hover:bg-red-100 transition text-left space-y-1 cursor-pointer group"
              >
                <div className="font-bold text-red-900 text-xs sm:text-sm flex items-center gap-1.5">
                  <span>🚨</span> Chế độ 1: Làm sạch dữ liệu năm cũ &amp; Nạp Năm Học Mới
                </div>
                <p className="text-[11px] text-red-700 leading-relaxed">
                  Xóa toàn bộ sinh viên, đơn KTX, BHYT cũ để bắt đầu năm tuyển sinh mới.
                </p>
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={() => onProcessExcelImport(false)}
                className="w-full p-4 rounded-xl border-2 border-blue-300 bg-blue-50/60 hover:bg-blue-100 transition text-left space-y-1 cursor-pointer group"
              >
                <div className="font-bold text-blue-900 text-xs sm:text-sm flex items-center gap-1.5">
                  <span>➕</span> Chế độ 2: Nạp bổ sung / Cập nhật sinh viên mới
                </div>
                <p className="text-[11px] text-blue-700 leading-relaxed">
                  Giữ nguyên dữ liệu hiện tại, chỉ cập nhật hoặc thêm các thí sinh trúng tuyển đợt bổ sung.
                </p>
              </button>
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={onCloseImportModal}
                className="px-4 py-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:text-slate-200 font-semibold"
              >
                Hủy bỏ
              </button>
            </div>
          </div>
        </div>
      )}

      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 max-w-lg w-full p-6 rounded-2xl shadow-2xl relative">
            <button
              onClick={onCloseCrudModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            {(modalType === 'NGANH' || modalType === 'HAN_BHYT' || modalType === 'DT_BHYT') && (
              <form onSubmit={onSaveGenericOption} className="space-y-4">
                <h3 className="font-bold text-base text-[#0E1E45] dark:text-white">
                  {editItem ? 'Chỉnh Sửa Tùy Chọn' : 'Thêm Tùy Chọn Mới'}
                </h3>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {modalType === 'NGANH'
                      ? 'Tên Ngành Học (*):'
                      : modalType === 'HAN_BHYT'
                      ? 'Tên Hạn Dùng Thẻ BHYT (*):'
                      : 'Tên Đối Tượng Kê Khai BHYT (*):'}
                  </label>
                  <input
                    type="text"
                    value={formGeneric.ten}
                    onChange={(e) => onChangeFormGeneric({ ...formGeneric, ten: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-[#0E1E45] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Thứ tự ưu tiên hiển thị:</label>
                  <input
                    type="number"
                    value={formGeneric.thu_tu}
                    onChange={(e) => onChangeFormGeneric({ ...formGeneric, thu_tu: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-[#0E1E45] text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-blue-900"
                >
                  {editItem ? 'Cập Nhật Tùy Chọn' : 'Lưu Tùy Chọn'}
                </button>
              </form>
            )}

            {modalType === 'LICH' && (
              <form onSubmit={onSaveLich} className="space-y-4">
                <h3 className="font-bold text-base text-[#0E1E45] dark:text-white">
                  {editItem ? 'Chỉnh Sửa Ngày Nhập Học' : 'Thêm Ngày Nhập Học Mới'}
                </h3>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tiêu đề ngày (*):</label>
                  <input
                    type="text"
                    placeholder="VD: Ngày 25/8/2027"
                    value={formLich.tieu_de_ngay}
                    onChange={(e) => onChangeFormLich({ ...formLich, tieu_de_ngay: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Danh sách ngành học (*):</label>
                  <textarea
                    rows={3}
                    placeholder="VD: Ngành: Quản lý nhà nước, Quản trị văn phòng..."
                    value={formLich.danh_sach_nganh}
                    onChange={(e) => onChangeFormLich({ ...formLich, danh_sach_nganh: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-[#0E1E45] text-white rounded-lg text-xs font-bold cursor-pointer"
                >
                  Lưu Ngày Nhập Học
                </button>
              </form>
            )}

            {modalType === 'COSO' && (
              <form onSubmit={onSaveCoSo} className="space-y-4">
                <h3 className="font-bold text-base text-[#0E1E45] dark:text-white">
                  {editItem ? 'Chỉnh Sửa Cơ Sở Ký Túc Xá' : 'Thêm Cơ Sở Ký Túc Xá'}
                </h3>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tên cơ sở KTX (*):</label>
                  <input
                    type="text"
                    placeholder="VD: KTX 3 tầng (Số 10 đường 3/2)"
                    value={formCoSo.ten_toa_nha}
                    onChange={(e) => onChangeFormCoSo({ ...formCoSo, ten_toa_nha: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Định mức giá (*):</label>
                  <input
                    type="text"
                    placeholder="VD: 900.000đ / SV / tháng"
                    value={formCoSo.loai_phong}
                    onChange={(e) => onChangeFormCoSo({ ...formCoSo, loai_phong: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tổng số chỗ (*):</label>
                  <input
                    type="number"
                    value={formCoSo.tong_so_giuong}
                    onChange={(e) => onChangeFormCoSo({ ...formCoSo, tong_so_giuong: Number(e.target.value) })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-emerald-700"
                >
                  {editItem ? 'Cập Nhật Cơ Sở KTX' : 'Lưu Cơ Sở KTX'}
                </button>
              </form>
            )}

            {modalType === 'BAC' && (
              <form onSubmit={onSaveBac} className="space-y-4">
                <h3 className="font-bold text-base text-[#0E1E45] dark:text-white">
                  {editItem ? 'Chỉnh Sửa Bậc Ưu Tiên' : 'Thêm Bậc Ưu Tiên Xét Duyệt'}
                </h3>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tên bậc ưu tiên (*):</label>
                  <input
                    type="text"
                    placeholder="VD: Bậc 1: Chính sách xã hội"
                    value={formBac.ten_bac}
                    onChange={(e) => onChangeFormBac({ ...formBac, ten_bac: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Mô tả tiêu chí xét duyệt (*):</label>
                  <textarea
                    rows={3}
                    placeholder="VD: Khuyết tật; con Liệt sĩ, thương binh..."
                    value={formBac.mo_ta_tieu_chi}
                    onChange={(e) => onChangeFormBac({ ...formBac, mo_ta_tieu_chi: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-[#0E1E45] text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-blue-900"
                >
                  {editItem ? 'Cập Nhật Bậc Ưu Tiên' : 'Lưu Bậc Ưu Tiên'}
                </button>
              </form>
            )}

            {modalType === 'ADMIN_USER' && (
              <form onSubmit={onSaveAdminUser} className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛡️</span>
                  <h3 className="font-bold text-base text-[#0E1E45] dark:text-white">Thêm Quản Trị Viên Mới</h3>
                </div>

                <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 rounded-lg text-[11px] text-blue-900 dark:text-blue-200 leading-relaxed">
                  <strong>Mã PIN (6–8 số)</strong> chính là mật khẩu đăng nhập Cổng Quản trị của cán bộ này.
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Họ và Tên (*):</label>
                  <input
                    type="text"
                    placeholder="VD: ThS. Nguyễn Văn A"
                    value={formAdminUser.ho_ten}
                    onChange={(e) => onChangeFormAdminUser({ ...formAdminUser, ho_ten: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email đăng nhập (*):</label>
                  <input
                    type="email"
                    placeholder="VD: canbo1@apag.edu.vn"
                    value={formAdminUser.email}
                    onChange={(e) => onChangeFormAdminUser({ ...formAdminUser, email: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Phân quyền vai trò (*):</label>
                  <select
                    value={formAdminUser.role_khoa}
                    onChange={(e) => onChangeFormAdminUser({ ...formAdminUser, role_khoa: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-bold"
                  >
                    <option value="SUPER_ADMIN">SUPER_ADMIN (Toàn quyền Quản trị &amp; Phân quyền)</option>
                    <option value="QUAN_LY_KTX">QUAN_LY_KTX (Cán bộ Xét duyệt KTX)</option>
                    <option value="KE_TOAN_BHYT">KE_TOAN_BHYT (Kế toán Xét duyệt BHYT)</option>
                    <option value="PHONG_QUAN_TRI">PHONG_QUAN_TRI (Quản trị hạ tầng)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Mã PIN đăng nhập (6–8 chữ số) (*):
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    minLength={6}
                    maxLength={8}
                    required
                    placeholder="VD: 123456"
                    value={formAdminUser.pin_code}
                    onChange={(e) =>
                      onChangeFormAdminUser({ ...formAdminUser, pin_code: e.target.value.replace(/\D/g, '') })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-mono tracking-widest"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full py-2.5 bg-[#8B0000] hover:bg-[#700000] text-white font-bold rounded-lg text-xs shadow transition disabled:opacity-50 cursor-pointer"
                  >
                    {actionLoading ? 'Đang lưu...' : 'Thêm Quản Trị Viên'}
                  </button>
                </div>
              </form>
            )}

            {modalType === 'ADMIN_PIN' && (
              <form onSubmit={onSaveAdminPin} className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔑</span>
                  <h3 className="font-bold text-base text-[#0E1E45] dark:text-white">
                    Cập Nhật Mã PIN Cán Bộ
                  </h3>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs space-y-0.5">
                  <div className="font-bold text-slate-900 dark:text-white">{formAdminPin.ho_ten}</div>
                  <div className="font-mono text-slate-500 dark:text-slate-400">{formAdminPin.email}</div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Mã PIN mới — dùng làm mật khẩu đăng nhập (6–8 chữ số) (*):
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    minLength={6}
                    maxLength={8}
                    required
                    placeholder="Nhập 6–8 chữ số..."
                    value={formAdminPin.pin_code}
                    onChange={(e) =>
                      onChangeFormAdminPin({ ...formAdminPin, pin_code: e.target.value.replace(/\D/g, '') })
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-sm font-mono tracking-widest"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full py-2.5 bg-[#0E1E45] hover:bg-blue-950 text-white font-bold rounded-lg text-xs shadow transition disabled:opacity-50 cursor-pointer"
                  >
                    {actionLoading ? 'Đang lưu...' : 'Lưu Mã PIN'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
