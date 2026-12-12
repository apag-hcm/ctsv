'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabase/client';
import Header from './components/Header';
import Footer from './components/Footer';

export default function StudentHomePage() {
  const router = useRouter();
  const [cccdInput, setCccdInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [systemConfigs, setSystemConfigs] = useState({
    NAM_HOC: '2027',
    TRANG_THAI_CONG: 'AUTO',
    DEADLINE_DANG_KY: '2027-08-30 17:00:00',
    NGAY_TIEP_SINH: '25 - 26/8/2027',
    HOTLINE_KTX: '0905.865.919',
  });

  const [bacUuTienList, setBacUuTienList] = useState<any[]>([]);
  const [coSoKtxList, setCoSoKtxList] = useState<any[]>([]);
  const [lichNhapHocList, setLichNhapHocList] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    loadAllDataFromDb();
  }, []);

  useEffect(() => {
    const isoDeadline = systemConfigs.DEADLINE_DANG_KY.trim().replace(' ', 'T');
    const parsedDate = new Date(isoDeadline).getTime();
    const targetDate = Number.isNaN(parsedDate)
      ? new Date(systemConfigs.DEADLINE_DANG_KY).getTime()
      : parsedDate;

    const updateCountdown = () => {
      if (Number.isNaN(targetDate)) return;
      const distance = targetDate - Date.now();

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [systemConfigs.DEADLINE_DANG_KY]);

  const loadAllDataFromDb = async () => {
    try {
      const [settingsRes, bacRes, roomRes, lichRes] = await Promise.all([
        supabase.from('system_settings').select('*'),
        supabase.from('danh_muc_bac_uu_tien').select('*').order('thu_tu', { ascending: true }),
        supabase.from('co_so_ktx').select('*').order('created_at', { ascending: true }),
        supabase.from('lich_nhap_hoc').select('*').order('thu_tu', { ascending: true }),
      ]);

      if (settingsRes.data && settingsRes.data.length > 0) {
        const configMap: Record<string, string> = {};
        settingsRes.data.forEach((s: any) => {
          if (!s.is_deleted) configMap[s.key_name] = s.value_data;
        });

        setSystemConfigs({
          NAM_HOC: configMap['NAM_HOC'] || '2027',
          TRANG_THAI_CONG: configMap['TRANG_THAI_CONG'] || 'AUTO',
          DEADLINE_DANG_KY: configMap['DEADLINE_DANG_KY'] || '2027-08-30 17:00:00',
          NGAY_TIEP_SINH: configMap['NGAY_TIEP_SINH'] || '25 - 26/8/2027',
          HOTLINE_KTX: configMap['HOTLINE_KTX'] || '0905.865.919',
        });
      }

      setBacUuTienList((bacRes.data || []).filter((b: any) => !b.is_deleted));
      setCoSoKtxList((roomRes.data || []).filter((r: any) => !r.is_deleted));
      setLichNhapHocList((lichRes.data || []).filter((l: any) => !l.is_deleted));
    } catch (err) {
      console.error('Lỗi tải dữ liệu trang chủ:', err);
    }
  };

  const handleLoginOrRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    const cleanCccd = cccdInput.replace(/\s+/g, '').trim();

    if (!cleanCccd || cleanCccd.length < 9) {
      setErrorMessage('Vui lòng nhập số CCCD hoặc Số định danh hợp lệ (tối thiểu 9 ký tự)!');
      return;
    }

    try {
      setLoading(true);
      const { data: student, error } = await supabase
        .from('sinh_vien')
        .select('*')
        .eq('cccd', cleanCccd)
        .eq('is_deleted', false)
        .maybeSingle();

      if (error) throw error;

      if (student) {
        localStorage.setItem('student_cccd', student.cccd);
        localStorage.setItem('student_data', JSON.stringify(student));
        router.push('/dashboard');
      } else {
        const newStudent = {
          cccd: cleanCccd,
          ho_ten: `TÂN SINH VIÊN (${cleanCccd.slice(-4)})`,
          ngay_sinh: '2008-01-01',
          gioi_tinh: 'Nam',
          ngay_cap_cccd: '2024-01-01',
          noi_cap_cccd: 'Cục Cảnh sát quản lý hành chính về trật tự xã hội',
          sdt_ca_nhan: '0900000000',
          sdt_gia_dinh: '0910000000',
          email_sv: 'sinhvien@gmail.com',
          nganh_hoc: 'Quản lý nhà nước',
          diem_xet_tuyen: 24.5,
          ho_khau_thuong_tru: 'Thành phố Hồ Chí Minh',
          trang_thai_ho_so: 'CHUA_HOAN_THIEN',
          is_deleted: false,
        };

        const { error: insertErr } = await supabase.from('sinh_vien').insert([newStudent]);
        if (insertErr) throw insertErr;

        localStorage.setItem('student_cccd', cleanCccd);
        localStorage.setItem('student_data', JSON.stringify(newStudent));
        router.push('/dashboard');
      }
    } catch (err: any) {
      setErrorMessage('Lỗi hệ thống: ' + (err.message || 'Không thể kết nối CSDL'));
    } finally {
      setLoading(false);
    }
  };

  const totalSlots = coSoKtxList.reduce((sum, item) => sum + (Number(item.tong_so_giuong) || 0), 0) || 590;
  const deadlineMs = new Date(systemConfigs.DEADLINE_DANG_KY.trim().replace(' ', 'T')).getTime();
  const isPortalClosed =
    systemConfigs.TRANG_THAI_CONG === 'CLOSED' ||
    (systemConfigs.TRANG_THAI_CONG === 'AUTO' && !Number.isNaN(deadlineMs) && Date.now() > deadlineMs);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Header namHoc={systemConfigs.NAM_HOC} />

      <main className="max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* CỘT TRÁI: GIỚI THIỆU & FORM ĐĂNG NHẬP */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#0E1E45] dark:text-blue-300 text-xs font-semibold">
                🎓 Tuyển sinh {systemConfigs.NAM_HOC} • Đại học chính quy
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Cổng Đăng ký <span className="text-[#8B0000] dark:text-amber-400">Ký túc xá</span> &amp; Hồ sơ Tân sinh viên
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Kê khai thông tin nhập học, đăng ký BHYT và xét duyệt lưu trú Ký túc xá trực tuyến tại Phân hiệu TP. Hồ Chí Minh.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 text-xs">
              <div className="px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-medium flex items-center gap-2 shadow-sm">
                <span>🛏️</span> Chỉ tiêu KTX:{' '}
                <strong className="text-[#0E1E45] dark:text-amber-400">{totalSlots} chỗ</strong>
              </div>
              <div className="px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-medium flex items-center gap-2 shadow-sm">
                <span>📅</span> Tiếp sinh:{' '}
                <strong className="text-[#0E1E45] dark:text-amber-400">{systemConfigs.NGAY_TIEP_SINH}</strong>
              </div>
            </div>

            {/* FORM ĐĂNG NHẬP CCCD */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0E1E45] dark:text-white">
                  Đăng nhập / Hoàn thiện hồ sơ
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Nhập số Căn cước công dân (12 số) để bắt đầu hoặc tiếp tục cập nhật hồ sơ.
                </p>
              </div>

              <form onSubmit={handleLoginOrRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Số CCCD / Số định danh cá nhân (*):
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cccdInput}
                    onChange={(e) => setCccdInput(e.target.value)}
                    placeholder="VD: 079208001234"
                    required
                    disabled={isPortalClosed}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-[#0E1E45] dark:focus:border-blue-500 focus:ring-2 focus:ring-[#0E1E45]/10 focus:outline-none text-sm font-mono font-semibold disabled:opacity-60"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 font-semibold">
                    ⚠️ {errorMessage}
                  </div>
                )}

                {isPortalClosed ? (
                  <div className="p-3.5 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 font-semibold">
                    🔒 Cổng đăng ký trực tuyến hiện đang đóng. Vui lòng liên hệ Hotline KTX ({systemConfigs.HOTLINE_KTX}) nếu cần hỗ trợ.
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-[#8B0000] hover:bg-[#700000] text-white font-bold rounded-xl text-sm transition disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>{loading ? 'Đang kiểm tra...' : 'Tiếp tục hoàn thiện hồ sơ'}</span>
                    <span>→</span>
                  </button>
                )}
              </form>
            </div>

            {/* LƯU Ý GIẤY TỜ */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-200 flex items-start gap-3 text-xs">
              <span className="text-base shrink-0">ℹ️</span>
              <p className="leading-relaxed">
                <strong>Lưu ý:</strong> Sau khi hoàn tất hồ sơ trực tuyến, sinh viên bấm <strong>In đơn A4</strong>, ký tên và mang theo bản chính hoặc bản sao công chứng giấy tờ ưu tiên khi đến nhập học trực tiếp.
              </p>
            </div>
          </div>

          {/* CỘT PHẢI: THỜI HẠN, BẬC ƯU TIÊN & ĐỊNH MỨC */}
          <div className="lg:col-span-5 space-y-5">
            {/* ĐẾM NGƯỢC */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-2xl shadow-sm space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-1 text-xs font-bold text-[#0E1E45] dark:text-slate-200">
                <span>⏳ HẠN CHÓT NHẬN ĐƠN</span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {systemConfigs.DEADLINE_DANG_KY}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: 'Ngày', value: timeLeft.days },
                  { label: 'Giờ', value: timeLeft.hours },
                  { label: 'Phút', value: timeLeft.minutes },
                  { label: 'Giây', value: timeLeft.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <div className="text-lg sm:text-xl font-extrabold text-[#8B0000] dark:text-amber-400 font-mono">
                      {item.value}
                    </div>
                    <div className="text-[10px] uppercase text-slate-500 dark:text-slate-400 font-semibold">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BẬC ƯU TIÊN */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-2xl shadow-sm space-y-3 text-xs">
              <div className="font-bold text-sm text-[#0E1E45] dark:text-slate-100">
                💎 Bậc ưu tiên xét duyệt KTX {systemConfigs.NAM_HOC}
              </div>

              <div className="space-y-2">
                {bacUuTienList.length > 0 ? (
                  bacUuTienList.map((b, idx) => (
                    <div
                      key={b.id || idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70"
                    >
                      <div className="font-bold text-slate-900 dark:text-slate-100">{b.ten_bac}</div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {b.mo_ta_tieu_chi}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400 text-center py-3 animate-pulse">
                    Đang tải danh mục bậc ưu tiên...
                  </p>
                )}
              </div>
            </div>

            {/* ĐỊNH MỨC KINH PHÍ */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-2xl shadow-sm space-y-3 text-xs">
              <div className="font-bold text-sm text-[#0E1E45] dark:text-slate-100">
                💰 Định mức kinh phí KTX {systemConfigs.NAM_HOC}
              </div>

              <div className="space-y-2">
                {coSoKtxList.length > 0 ? (
                  coSoKtxList.map((room) => (
                    <div
                      key={room.id_toa_nha || room.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70 flex flex-wrap justify-between items-center gap-2"
                    >
                      <div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          {room.ten_toa_nha}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {room.tong_so_giuong} chỗ • Còn{' '}
                          <strong className="text-emerald-600 dark:text-emerald-400">
                            {room.so_giuong_trong ?? room.tong_so_giuong}
                          </strong>{' '}
                          trống
                        </div>
                      </div>
                      <span className="font-mono font-bold text-[#8B0000] dark:text-amber-400 bg-red-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg border border-red-200 dark:border-amber-900/50 shrink-0">
                        {room.loai_phong}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400 text-center py-3 animate-pulse">
                    Đang tải thông tin cơ sở KTX...
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* LỊCH NHẬP HỌC */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-2xl shadow-sm space-y-3">
          <h3 className="font-bold text-xs sm:text-sm text-[#0E1E45] dark:text-slate-100 uppercase">
            📅 Lịch nhập học trực tiếp tại Số 10 đường 3/2, Phường Hòa Hưng, TP.HCM
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {lichNhapHocList.length > 0 ? (
              lichNhapHocList.map((lich) => (
                <div
                  key={lich.id}
                  className="p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70 rounded-xl space-y-1"
                >
                  <div className="font-bold text-[#8B0000] dark:text-amber-400">
                    🕒 {lich.tieu_de_ngay}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Ngành: {lich.danh_sach_nganh}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-slate-400 text-center py-3 md:col-span-3 animate-pulse">
                Đang tải lịch nhập học...
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer namHoc={systemConfigs.NAM_HOC} hotline={systemConfigs.HOTLINE_KTX} />
    </div>
  );
}
