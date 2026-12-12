'use client';

import React from 'react';

interface AdminManagementTabProps {
  loading: boolean;
  actionLoading: boolean;
  dormRegsCount: number;
  filteredRegsCount: number;
  paginatedRegs: any[];
  totalCapacity: number;
  totalOccupied: number;
  occupancyPercent: string;
  totalPriorityCount: number;
  distinctNganh: string[];
  distinctKhuKtx: string[];
  searchQuery: string;
  filterNganh: string;
  filterKhuKtx: string;
  filterBacUuTien: string;
  filterTrangThai: string;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  onSearchChange: (val: string) => void;
  onFilterNganhChange: (val: string) => void;
  onFilterKhuKtxChange: (val: string) => void;
  onFilterBacUuTienChange: (val: string) => void;
  onFilterTrangThaiChange: (val: string) => void;
  onPageChange: (page: number) => void;
  onUpdateStatus: (maHoSo: string, newStatus: 'DA_DUYET' | 'TU_CHOI') => void;
}

export default function AdminManagementTab({
  loading,
  actionLoading,
  dormRegsCount,
  filteredRegsCount,
  paginatedRegs,
  totalCapacity,
  totalOccupied,
  occupancyPercent,
  totalPriorityCount,
  distinctNganh,
  distinctKhuKtx,
  searchQuery,
  filterNganh,
  filterKhuKtx,
  filterBacUuTien,
  filterTrangThai,
  currentPage,
  itemsPerPage,
  totalPages,
  onSearchChange,
  onFilterNganhChange,
  onFilterKhuKtxChange,
  onFilterBacUuTienChange,
  onFilterTrangThaiChange,
  onPageChange,
  onUpdateStatus,
}: AdminManagementTabProps) {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0E1E45] text-white p-4 sm:p-5 rounded-2xl shadow relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
              Quỹ chỗ KTX: {occupancyPercent}%
            </div>
            <div className="text-2xl sm:text-3xl font-black mt-1 tracking-tight">
              {totalOccupied} / {totalCapacity} chỗ
            </div>
          </div>
          <div className="w-full bg-blue-900/60 h-1.5 rounded-full overflow-hidden mt-3">
            <div
              className="bg-amber-400 h-full rounded-full"
              style={{ width: `${Math.min(Number(occupancyPercent), 100)}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-[#091430] text-white p-4 sm:p-5 rounded-2xl shadow flex flex-col justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-blue-300 font-bold">
              SV thực tế đăng ký KTX
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-1 tracking-tight">
              {dormRegsCount} sinh viên
            </div>
          </div>
          <div className="text-[10px] text-gray-400 mt-2">
            Đã ghi nhận trên hệ thống cơ sở dữ liệu Supabase
          </div>
        </div>

        <div className="bg-[#050C1F] text-white p-4 sm:p-5 rounded-2xl shadow flex flex-col justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-purple-300 font-bold">
              Diện ưu tiên (Bậc 1 + 2)
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1 tracking-tight">
              {totalPriorityCount} suất
            </div>
          </div>
          <div className="text-[10px] text-gray-400 mt-2">
            Chính sách xã hội &amp; Điểm xét tuyển cao
          </div>
        </div>
      </div>

      {/* BỘ LỌC */}
      <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1 pl-1">
          <span>📍</span> Lọc:
        </span>

        <input
          type="text"
          placeholder="Tìm Tên, CCCD, MSSV, Mã HS..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs focus:ring-2 focus:ring-[#0E1E45] dark:focus:ring-blue-500 focus:outline-none w-full sm:w-56"
        />

        <select
          value={filterNganh}
          onChange={(e) => onFilterNganhChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E1E45] w-full sm:w-auto"
        >
          <option value="ALL">-- Tất cả ngành --</option>
          {distinctNganh.map((ng) => (
            <option key={ng} value={ng}>
              {ng}
            </option>
          ))}
        </select>

        <select
          value={filterKhuKtx}
          onChange={(e) => onFilterKhuKtxChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E1E45] w-full sm:w-auto"
        >
          <option value="ALL">-- Tất cả cơ sở KTX --</option>
          {distinctKhuKtx.map((khu) => (
            <option key={khu} value={khu}>
              {khu}
            </option>
          ))}
        </select>

        <select
          value={filterBacUuTien}
          onChange={(e) => onFilterBacUuTienChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E1E45] w-full sm:w-auto"
        >
          <option value="ALL">-- Tất cả bậc ưu tiên --</option>
          <option value="Bậc 1">Bậc 1: Chính sách xã hội</option>
          <option value="Bậc 2">Bậc 2: Điểm cao / Tuyển thẳng</option>
          <option value="Bậc 3">Bậc 3: Tỉnh xa (≥ 300km)</option>
          <option value="Bậc 4">Bậc 4: Tự túc kinh phí</option>
        </select>

        <select
          value={filterTrangThai}
          onChange={(e) => onFilterTrangThaiChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E1E45] w-full sm:w-auto"
        >
          <option value="ALL">-- Tất cả trạng thái --</option>
          <option value="CHO_DUYET">Chờ duyệt</option>
          <option value="DA_DUYET">Đã duyệt</option>
          <option value="TU_CHOI">Từ chối</option>
        </select>

        <div className="ml-auto text-xs text-slate-500 dark:text-slate-400 font-bold pr-1">
          Kết quả: <span className="text-[#0E1E45] dark:text-amber-400">{filteredRegsCount}</span> / {dormRegsCount}
        </div>
      </div>

      {/* BẢNG DỮ LIỆU (Desktop) & THẺ (Mobile) */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <div className="p-8 text-center text-slate-400 font-medium animate-pulse bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            Đang đồng bộ dữ liệu xét duyệt từ máy chủ Supabase...
          </div>
        ) : paginatedRegs.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            Không tìm thấy hồ sơ đăng ký KTX nào theo tiêu chí lọc.
          </div>
        ) : (
          paginatedRegs.map((r) => (
            <div
              key={r.ma_ho_so}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-[#8B0000] dark:text-rose-400">{r.ma_ho_so}</span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    r.trang_thai_duyet === 'DA_DUYET'
                      ? 'bg-emerald-100 text-emerald-800'
                      : r.trang_thai_duyet === 'TU_CHOI'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {r.trang_thai_duyet === 'DA_DUYET'
                    ? 'Đã duyệt'
                    : r.trang_thai_duyet === 'TU_CHOI'
                    ? 'Từ chối'
                    : 'Chờ duyệt'}
                </span>
              </div>

              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-white uppercase">{r.ho_ten}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  MSSV: {r.ma_sv} • CCCD: {r.cccd}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl">
                <div><strong>Ngành:</strong> {r.nganh_hoc}</div>
                <div><strong>Điểm:</strong> {r.diem_xet_tuyen}</div>
                <div className="col-span-2"><strong>Ưu tiên:</strong> {r.bac_uu_tien}</div>
                <div className="col-span-2"><strong>Khu KTX:</strong> {r.khu_ktx_dang_ky}</div>
              </div>

              {r.ly_do_tu_choi && (
                <div className="text-[11px] text-red-500 italic">Lý do từ chối: {r.ly_do_tu_choi}</div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {r.minh_chung_url ? (
                  <a
                    href={r.minh_chung_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold"
                  >
                    📄 Xem minh chứng
                  </a>
                ) : (
                  <span />
                )}

                <div className="flex gap-2">
                  {r.trang_thai_duyet === 'CHO_DUYET' ? (
                    <>
                      <button
                        disabled={actionLoading}
                        onClick={() => onUpdateStatus(r.ma_ho_so, 'DA_DUYET')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Duyệt
                      </button>
                      <button
                        disabled={actionLoading}
                        onClick={() => onUpdateStatus(r.ma_ho_so, 'TU_CHOI')}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Từ chối
                      </button>
                    </>
                  ) : r.trang_thai_duyet === 'DA_DUYET' ? (
                    <button
                      disabled={actionLoading}
                      onClick={() => onUpdateStatus(r.ma_ho_so, 'TU_CHOI')}
                      className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Hủy duyệt
                    </button>
                  ) : (
                    <button
                      disabled={actionLoading}
                      onClick={() => onUpdateStatus(r.ma_ho_so, 'DA_DUYET')}
                      className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Duyệt lại
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BẢNG DỮ LIỆU (Desktop) */}
      <div className="hidden md:block bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-slate-400 font-medium animate-pulse">
            Đang đồng bộ dữ liệu xét duyệt từ máy chủ Supabase...
          </div>
        ) : (
          <table className="w-full text-left text-xs min-w-[760px]">
            <thead className="bg-[#0E1E45] text-white font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5 pl-4">MÃ HS</th>
                <th className="p-3.5">HỌ TÊN / MSSV</th>
                <th className="p-3.5">NGÀNH</th>
                <th className="p-3.5">ĐIỂM</th>
                <th className="p-3.5">ƯU TIÊN</th>
                <th className="p-3.5">KHU KTX</th>
                <th className="p-3.5 text-center">TRẠNG THÁI</th>
                <th className="p-3.5 text-center pr-4">THAO TÁC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200 font-medium">
              {paginatedRegs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-400">
                    Không tìm thấy hồ sơ đăng ký KTX nào theo tiêu chí lọc.
                  </td>
                </tr>
              ) : (
                paginatedRegs.map((r) => (
                  <tr key={r.ma_ho_so} className="hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition items-center">
                    <td className="p-3.5 pl-4 font-mono font-bold text-red-600 dark:text-rose-400 whitespace-nowrap">
                      {r.ma_ho_so}
                    </td>
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900 dark:text-white uppercase">{r.ho_ten}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        MSSV: {r.ma_sv} • CCCD: {r.cccd}
                      </div>
                    </td>
                    <td className="p-3.5 text-slate-800 dark:text-slate-200">{r.nganh_hoc}</td>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">{r.diem_xet_tuyen}</td>
                    <td className="p-3.5 max-w-xs">
                      <div className="text-xs text-slate-800 dark:text-slate-200 font-semibold">{r.bac_uu_tien}</div>
                      {r.minh_chung_url && (
                        <a
                          href={r.minh_chung_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-blue-600 hover:underline mt-0.5 inline-block font-bold"
                        >
                          📄 Xem minh chứng
                        </a>
                      )}
                    </td>
                    <td className="p-3.5 text-xs text-slate-700 dark:text-slate-300 font-semibold">{r.khu_ktx_dang_ky}</td>
                    <td className="p-3.5 text-center whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-block ${
                          r.trang_thai_duyet === 'DA_DUYET'
                            ? 'bg-emerald-100 text-emerald-800'
                            : r.trang_thai_duyet === 'TU_CHOI'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {r.trang_thai_duyet === 'DA_DUYET'
                          ? 'Đã duyệt'
                          : r.trang_thai_duyet === 'TU_CHOI'
                          ? 'Từ chối'
                          : 'Chờ duyệt'}
                      </span>
                      {r.ly_do_tu_choi && (
                        <div
                          className="text-[10px] text-red-500 italic mt-0.5 max-w-[140px] truncate"
                          title={r.ly_do_tu_choi}
                        >
                          {r.ly_do_tu_choi}
                        </div>
                      )}
                    </td>
                    <td className="p-3.5 pr-4 text-center whitespace-nowrap">
                      <div className="flex flex-col gap-1 items-center justify-center">
                        {r.trang_thai_duyet === 'CHO_DUYET' ? (
                          <>
                            <button
                              disabled={actionLoading}
                              onClick={() => onUpdateStatus(r.ma_ho_so, 'DA_DUYET')}
                              className="w-16 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-bold shadow-sm transition disabled:opacity-50 cursor-pointer"
                            >
                              Duyệt
                            </button>
                            <button
                              disabled={actionLoading}
                              onClick={() => onUpdateStatus(r.ma_ho_so, 'TU_CHOI')}
                              className="w-16 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[11px] font-bold shadow-sm transition disabled:opacity-50 cursor-pointer"
                            >
                              Từ chối
                            </button>
                          </>
                        ) : r.trang_thai_duyet === 'DA_DUYET' ? (
                          <button
                            disabled={actionLoading}
                            onClick={() => onUpdateStatus(r.ma_ho_so, 'TU_CHOI')}
                            className="w-16 py-1 bg-slate-200 dark:bg-slate-700 hover:bg-red-600 hover:text-white text-slate-700 dark:text-slate-200 rounded text-[10px] font-bold transition cursor-pointer"
                          >
                            Hủy duyệt
                          </button>
                        ) : (
                          <button
                            disabled={actionLoading}
                            onClick={() => onUpdateStatus(r.ma_ho_so, 'DA_DUYET')}
                            className="w-16 py-1 bg-slate-200 dark:bg-slate-700 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-200 rounded text-[10px] font-bold transition cursor-pointer"
                          >
                            Duyệt lại
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* PHÂN TRANG */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2 text-xs text-slate-600 dark:text-slate-400">
        <div>
          Hiển thị {filteredRegsCount > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} -{' '}
          {Math.min(currentPage * itemsPerPage, filteredRegsCount)} trong số{' '}
          <strong>{filteredRegsCount}</strong> sinh viên
        </div>

        <div className="flex items-center gap-1">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 font-semibold cursor-pointer"
          >
            &lt; Trước
          </button>

          {Array.from({ length: Math.min(totalPages, 5) }).map((_, idx) => {
            const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
            const pageNum = startPage + idx;
            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`w-8 h-8 rounded-lg font-bold transition cursor-pointer ${
                  currentPage === pageNum
                    ? 'bg-[#0E1E45] text-white shadow-sm'
                    : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          {totalPages > 5 && <span className="px-1 text-gray-400">...</span>}

          <button
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
            className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 font-semibold cursor-pointer"
          >
            Sau &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
