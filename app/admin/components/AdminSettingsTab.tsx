'use client';

import React from 'react';
import { ModalType, SystemConfigs } from '../types';

interface AdminSettingsTabProps {
  nganhHocList: any[];
  hanBhytList: any[];
  doiTuongBhytList: any[];
  lichNhapHocList: any[];
  coSoKtxList: any[];
  bacUuTienList: any[];
  systemConfigs: SystemConfigs;
  actionLoading: boolean;
  onSystemConfigsChange: (configs: SystemConfigs) => void;
  onSaveSystemConfigs: (e: React.FormEvent) => void;
  onOpenGenericModal: (type: 'NGANH' | 'HAN_BHYT' | 'DT_BHYT', item: any | null, defaultOrder: number) => void;
  onDeleteGenericOption: (tableName: string, id: number) => void;
  onOpenLichModal: (item: any | null) => void;
  onDeleteLich: (id: string) => void;
  onOpenCoSoModal: (item: any | null) => void;
  onDeleteCoSo: (id: string) => void;
  onOpenBacModal: (item: any | null) => void;
  onDeleteBac: (id: string) => void;
}

interface GenericSectionProps {
  title: string;
  icon: string;
  buttonLabel: string;
  buttonClass: string;
  columnHeader: string;
  items: any[];
  labelKey: string;
  tableName: string;
  modalType: 'NGANH' | 'HAN_BHYT' | 'DT_BHYT';
  onOpenModal: (type: 'NGANH' | 'HAN_BHYT' | 'DT_BHYT', item: any | null, defaultOrder: number) => void;
  onDelete: (tableName: string, id: number) => void;
}

function GenericOptionSection({
  title,
  icon,
  buttonLabel,
  buttonClass,
  columnHeader,
  items,
  labelKey,
  tableName,
  modalType,
  onOpenModal,
  onDelete,
}: GenericSectionProps) {
  return (
    <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
          <span>{icon}</span> {title} ({items.length})
        </h3>
        <button
          onClick={() => onOpenModal(modalType, null, items.length + 1)}
          className={`${buttonClass} text-white px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm cursor-pointer`}
        >
          {buttonLabel}
        </button>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-2.5">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2.5"
          >
            <div className="flex items-start gap-2.5">
              <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-mono text-[11px] font-bold shrink-0">
                #{item.thu_tu || idx + 1}
              </span>
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-relaxed break-words">
                {item[labelKey]}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1 border-t border-slate-200 dark:border-slate-700">
              <button
                onClick={() => onOpenModal(modalType, item, item.thu_tu || idx + 1)}
                className="px-3 py-1.5 border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg text-xs font-bold cursor-pointer"
              >
                📝 Sửa
              </button>
              <button
                onClick={() => onDelete(tableName, item.id)}
                className="px-3 py-1.5 border border-red-600 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg text-xs font-bold cursor-pointer"
              >
                🗑️ Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block border border-gray-200 dark:border-slate-700 rounded-xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold">
            <tr>
              <th className="p-3 w-16 text-center">STT</th>
              <th className="p-3">{columnHeader}</th>
              <th className="p-3 text-right w-36">Thao Tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {items.map((item, idx) => (
              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                <td className="p-3 text-center font-mono font-bold text-slate-500 dark:text-slate-400">
                  {item.thu_tu || idx + 1}
                </td>
                <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">{item[labelKey]}</td>
                <td className="p-3 text-right space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => onOpenModal(modalType, item, item.thu_tu || idx + 1)}
                    className="px-2 py-1 border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded text-[11px] font-bold cursor-pointer"
                  >
                    📝 Sửa
                  </button>
                  <button
                    onClick={() => onDelete(tableName, item.id)}
                    className="px-2 py-1 border border-red-600 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded text-[11px] font-bold cursor-pointer"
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
  );
}

export default function AdminSettingsTab({
  nganhHocList,
  hanBhytList,
  doiTuongBhytList,
  lichNhapHocList,
  coSoKtxList,
  bacUuTienList,
  systemConfigs,
  actionLoading,
  onSystemConfigsChange,
  onSaveSystemConfigs,
  onOpenGenericModal,
  onDeleteGenericOption,
  onOpenLichModal,
  onDeleteLich,
  onOpenCoSoModal,
  onDeleteCoSo,
  onOpenBacModal,
  onDeleteBac,
}: AdminSettingsTabProps) {
  return (
    <div className="p-4 sm:p-8 space-y-8 bg-slate-50/50 dark:bg-slate-950/40">
      <GenericOptionSection
        icon="🎓"
        title="Quản lý Danh mục Ngành Trúng Tuyển"
        buttonLabel="+ Thêm Ngành Học Mới"
        buttonClass="bg-blue-700 hover:bg-blue-800"
        columnHeader="Tên Ngành Học / Chuyên Ngành"
        items={nganhHocList}
        labelKey="ten_nganh"
        tableName="danh_muc_nganh_hoc"
        modalType="NGANH"
        onOpenModal={onOpenGenericModal}
        onDelete={onDeleteGenericOption}
      />

      <GenericOptionSection
        icon="📅"
        title="Quản lý Tùy Chọn Hạn Thẻ BHYT"
        buttonLabel="+ Thêm Tùy Chọn Hạn Thẻ"
        buttonClass="bg-emerald-600 hover:bg-emerald-700"
        columnHeader="Mô Tả Hạn Dùng Thẻ BHYT"
        items={hanBhytList}
        labelKey="ten_han"
        tableName="danh_muc_han_bhyt"
        modalType="HAN_BHYT"
        onOpenModal={onOpenGenericModal}
        onDelete={onDeleteGenericOption}
      />

      <GenericOptionSection
        icon="🏥"
        title="Quản lý Tùy Chọn Đối Tượng Tham Gia BHYT"
        buttonLabel="+ Thêm Đối Tượng BHYT"
        buttonClass="bg-purple-600 hover:bg-purple-700"
        columnHeader="Tên Đối Tượng Kê Khai BHYT"
        items={doiTuongBhytList}
        labelKey="ten_doi_tuong"
        tableName="danh_muc_doi_tuong_bhyt"
        modalType="DT_BHYT"
        onOpenModal={onOpenGenericModal}
        onDelete={onDeleteGenericOption}
      />

      <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <span>📅</span> Quản lý Lịch Nhập Học Theo Ngày
          </h3>
          <button
            onClick={() => onOpenLichModal(null)}
            className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm cursor-pointer"
          >
            + Thêm Ngày Nhập Học Mới
          </button>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-2.5">
          {lichNhapHocList.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2"
            >
              <div className="font-bold text-xs text-amber-700 dark:text-amber-400">{item.tieu_de_ngay}</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.danh_sach_nganh}</p>
              <div className="flex justify-end gap-2 pt-1.5 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => onOpenLichModal(item)}
                  className="px-3 py-1.5 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold cursor-pointer"
                >
                  📝 Sửa
                </button>
                <button
                  onClick={() => onDeleteLich(item.id)}
                  className="px-3 py-1.5 border border-red-600 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold cursor-pointer"
                >
                  🗑️ Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block border border-gray-200 dark:border-slate-700 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold">
              <tr>
                <th className="p-3.5 w-40">Tiêu Đề / Ngày</th>
                <th className="p-3.5">Danh Sách Ngành Học Lịch Nhập Học</th>
                <th className="p-3.5 text-right w-32">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {lichNhapHocList.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="p-3.5 font-bold text-amber-700 dark:text-amber-400">{item.tieu_de_ngay}</td>
                  <td className="p-3.5 text-slate-700 dark:text-slate-300">{item.danh_sach_nganh}</td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      onClick={() => onOpenLichModal(item)}
                      className="px-2.5 py-1 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded text-[11px] font-bold cursor-pointer"
                    >
                      📝 Sửa
                    </button>
                    <button
                      onClick={() => onDeleteLich(item.id)}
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

      <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <span>🏢</span> Quản lý Tòa nhà &amp; Cơ sở Ký túc xá
          </h3>
          <button
            onClick={() => onOpenCoSoModal(null)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm cursor-pointer"
          >
            + Thêm Cơ Sở
          </button>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-2.5">
          {coSoKtxList.map((item) => (
            <div
              key={item.id_toa_nha}
              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2"
            >
              <div className="font-bold text-xs text-slate-900 dark:text-white">{item.ten_toa_nha}</div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="font-bold text-amber-700 dark:text-amber-400">{item.loai_phong}</span>
                <span className="text-slate-400">•</span>
                <span className="font-bold text-blue-900 dark:text-blue-400">{item.tong_so_giuong} chỗ</span>
              </div>
              <div className="flex justify-end gap-2 pt-1.5 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => onOpenCoSoModal(item)}
                  className="px-3 py-1.5 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold cursor-pointer"
                >
                  📝 Sửa
                </button>
                <button
                  onClick={() => onDeleteCoSo(item.id_toa_nha)}
                  className="px-3 py-1.5 border border-red-600 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold cursor-pointer"
                >
                  🗑️ Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block border border-gray-200 dark:border-slate-700 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold">
              <tr>
                <th className="p-3.5">Tên Cơ Sở KTX</th>
                <th className="p-3.5">Định Mức Giá</th>
                <th className="p-3.5">Tổng Số Chỗ</th>
                <th className="p-3.5 text-right w-32">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {coSoKtxList.map((item) => (
                <tr key={item.id_toa_nha} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white">{item.ten_toa_nha}</td>
                  <td className="p-3.5 font-bold text-amber-700 dark:text-amber-400">{item.loai_phong}</td>
                  <td className="p-3.5 font-bold text-blue-900 dark:text-blue-400">{item.tong_so_giuong} chỗ</td>
                  <td className="p-3.5 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => onOpenCoSoModal(item)}
                      className="px-2.5 py-1 border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded text-[11px] font-bold cursor-pointer"
                    >
                      📝 Sửa
                    </button>
                    <button
                      onClick={() => onDeleteCoSo(item.id_toa_nha)}
                      className="px-2.5 py-1 border border-red-600 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded text-[11px] font-bold cursor-pointer"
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

      <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <span>💎</span> Quản lý Bậc Ưu Tiên Xét Duyệt
          </h3>
          <button
            onClick={() => onOpenBacModal(null)}
            className="bg-[#0E1E45] hover:bg-blue-900 text-white px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm cursor-pointer"
          >
            + Thêm Bậc Mới
          </button>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-2.5">
          {bacUuTienList.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2"
            >
              <div className="font-bold text-xs text-blue-900 dark:text-blue-400">{item.ten_bac}</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.mo_ta_tieu_chi}</p>
              <div className="flex justify-end gap-2 pt-1.5 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => onOpenBacModal(item)}
                  className="px-3 py-1.5 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold cursor-pointer"
                >
                  📝 Sửa
                </button>
                <button
                  onClick={() => onDeleteBac(item.id)}
                  className="px-3 py-1.5 border border-red-600 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold cursor-pointer"
                >
                  🗑️ Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block border border-gray-200 dark:border-slate-700 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold">
              <tr>
                <th className="p-3.5 w-64">Tên Bậc Ưu Tiên</th>
                <th className="p-3.5">Mô Tả Tiêu Chí Xét Duyệt</th>
                <th className="p-3.5 text-right w-32">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {bacUuTienList.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="p-3.5 font-bold text-blue-900 dark:text-blue-400">{item.ten_bac}</td>
                  <td className="p-3.5 text-slate-700 dark:text-slate-300">{item.mo_ta_tieu_chi}</td>
                  <td className="p-3.5 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => onOpenBacModal(item)}
                      className="px-2.5 py-1 border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded text-[11px] font-bold cursor-pointer"
                    >
                      📝 Sửa
                    </button>
                    <button
                      onClick={() => onDeleteBac(item.id)}
                      className="px-2.5 py-1 border border-red-600 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded text-[11px] font-bold cursor-pointer"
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

      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
          <span>⚙️</span> Cấu hình Năm Học, Trạng Thái Cổng &amp; Hotline
        </h3>

        <form onSubmit={onSaveSystemConfigs} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Năm học tuyển sinh (NAM_HOC):</label>
              <input
                type="text"
                value={systemConfigs.NAM_HOC}
                onChange={(e) => onSystemConfigsChange({ ...systemConfigs, NAM_HOC: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl font-semibold focus:ring-2 focus:ring-[#0E1E45] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Trạng thái Cổng (TRANG_THAI_CONG):</label>
              <select
                value={systemConfigs.TRANG_THAI_CONG}
                onChange={(e) => onSystemConfigsChange({ ...systemConfigs, TRANG_THAI_CONG: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl font-semibold focus:ring-2 focus:ring-[#0E1E45] focus:outline-none"
              >
                <option value="AUTO">AUTO (Tự động theo đếm ngược)</option>
                <option value="OPEN">OPEN (Luôn mở cổng)</option>
                <option value="CLOSED">CLOSED (Khóa cổng)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Thời hạn đếm ngược (DEADLINE_DANG_KY):</label>
              <input
                type="text"
                value={systemConfigs.DEADLINE_DANG_KY}
                onChange={(e) => onSystemConfigsChange({ ...systemConfigs, DEADLINE_DANG_KY: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl font-mono focus:ring-2 focus:ring-[#0E1E45] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Lịch tiếp sinh tổng quan (NGAY_TIEP_SINH):</label>
              <input
                type="text"
                value={systemConfigs.NGAY_TIEP_SINH}
                onChange={(e) => onSystemConfigsChange({ ...systemConfigs, NGAY_TIEP_SINH: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl font-semibold focus:ring-2 focus:ring-[#0E1E45] focus:outline-none"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hotline tư vấn KTX (HOTLINE_KTX):</label>
              <input
                type="text"
                value={systemConfigs.HOTLINE_KTX}
                onChange={(e) => onSystemConfigsChange({ ...systemConfigs, HOTLINE_KTX: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl font-semibold focus:ring-2 focus:ring-[#0E1E45] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={actionLoading}
              className="px-6 py-2.5 bg-[#0E1E45] hover:bg-blue-900 text-white font-bold rounded-xl shadow transition disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
            >
              <span>💾</span> {actionLoading ? 'Đang lưu...' : 'Lưu thay đổi hệ thống'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
