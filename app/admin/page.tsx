'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import * as XLSX from 'xlsx';
import { supabase } from '@/utils/supabase/client';
import { parseExcelFile, exportToExcel } from '@/utils/excelMapper';
import { exportToVbhxhExcel, validateVbhxhRecords, VbhxhStudentRecord } from '@/utils/vbhxhExporter';
import {
  AdminUser,
  EXPORT_COLUMNS_CONFIG,
  ExportColumnConfig,
  MainTab,
  ModalType,
  SystemConfigs,
} from './types';
import AdminLoginForm from './components/AdminLoginForm';
import AdminHeader from './components/AdminHeader';
import AdminManagementTab from './components/AdminManagementTab';
import AdminSettingsTab from './components/AdminSettingsTab';
import AdminPermissionsTab from './components/AdminPermissionsTab';
import AdminModals from './components/AdminModals';

const ADMIN_PROFILE_COLUMNS = 'admin_id, email, ho_ten, role_khoa, pin_code, is_active, is_deleted, created_at';

async function fetchAllPaginated(table: string, orderBy?: string): Promise<any[]> {
  let results: any[] = [];
  let from = 0;
  const step = 1000;

  while (true) {
    let query = supabase
      .from(table)
      .select('*')
      .eq('is_deleted', false)
      .range(from, from + step - 1);

    if (orderBy) {
      query = query.order(orderBy, { ascending: false });
    }

    const { data, error } = await query;
    if (error) {
      if (table === 'dang_ky_bhyt') break;
      throw error;
    }
    if (!data || data.length === 0) break;
    results = results.concat(data);
    if (data.length < step) break;
    from += step;
  }

  return results;
}

export default function APAGAdminKTXPortal() {
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [mainTab, setMainTab] = useState<MainTab>('quanly');

  // Form đăng nhập Supabase Auth
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dữ liệu xét duyệt & Quản lý
  const [dormRegs, setDormRegs] = useState<any[]>([]);
  const [vbhxhRecords, setVbhxhRecords] = useState<VbhxhStudentRecord[]>([]);
  const [coSoKtxList, setCoSoKtxList] = useState<any[]>([]);
  const [lichNhapHocList, setLichNhapHocList] = useState<any[]>([]);
  const [bacUuTienList, setBacUuTienList] = useState<any[]>([]);
  const [nganhHocList, setNganhHocList] = useState<any[]>([]);
  const [hanBhytList, setHanBhytList] = useState<any[]>([]);
  const [doiTuongBhytList, setDoiTuongBhytList] = useState<any[]>([]);
  const [adminUsersList, setAdminUsersList] = useState<AdminUser[]>([]);

  // Modal chọn cột xuất Excel
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedExportKeys, setSelectedExportKeys] = useState<string[]>(
    EXPORT_COLUMNS_CONFIG.filter((c) => c.default).map((c) => c.key)
  );

  // Modal Nạp Excel Sinh Viên
  const [showImportModal, setShowImportModal] = useState(false);
  const [selectedImportFile, setSelectedImportFile] = useState<File | null>(null);

  // Tiến trình nạp danh mục bệnh viện KCB
  const [uploadingKcb, setUploadingKcb] = useState(false);
  const [kcbProgress, setKcbProgress] = useState<{ current: number; total: number; percent: number } | null>(null);
  const kcbFileInputRef = useRef<HTMLInputElement | null>(null);

  // Cấu hình Hệ Thống
  const [systemConfigs, setSystemConfigs] = useState<SystemConfigs>({
    NAM_HOC: '2027',
    TRANG_THAI_CONG: 'AUTO',
    DEADLINE_DANG_KY: '2027-08-30 17:00:00',
    NGAY_TIEP_SINH: '25 - 26/8/2027',
    HOTLINE_KTX: '0905.865.919',
  });

  // Modal CRUD cấu hình động
  const [modalType, setModalType] = useState<ModalType>(null);
  const [editItem, setEditItem] = useState<any>(null);

  // Forms CMS
  const [formLich, setFormLich] = useState({ tieu_de_ngay: '', danh_sach_nganh: '' });
  const [formCoSo, setFormCoSo] = useState({ ten_toa_nha: '', loai_phong: '', tong_so_giuong: 150 });
  const [formBac, setFormBac] = useState({ ten_bac: '', mo_ta_tieu_chi: '' });
  const [formGeneric, setFormGeneric] = useState({ ten: '', thu_tu: 1 });
  const [formAdminUser, setFormAdminUser] = useState({
    ho_ten: '',
    email: '',
    role_khoa: 'QUAN_LY_KTX',
    pin_code: '',
  });
  const [formAdminPin, setFormAdminPin] = useState({
    admin_id: '',
    ho_ten: '',
    email: '',
    pin_code: '',
  });

  // Bộ lọc
  const [searchQuery, setSearchQuery] = useState('');
  const [filterNganh, setFilterNganh] = useState('ALL');
  const [filterKhuKtx, setFilterKhuKtx] = useState('ALL');
  const [filterBacUuTien, setFilterBacUuTien] = useState('ALL');
  const [filterTrangThai, setFilterTrangThai] = useState('ALL');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [allKtx, allStudents, allBhyt] = await Promise.all([
        fetchAllPaginated('dang_ky_ktx', 'thoi_gian_nop'),
        fetchAllPaginated('sinh_vien'),
        fetchAllPaginated('dang_ky_bhyt'),
      ]);

      const studentMap: Record<string, any> = {};
      allStudents.forEach((s) => {
        studentMap[s.cccd] = s;
        if (s.cccd && s.cccd.length === 12 && s.cccd.startsWith('0')) {
          studentMap[s.cccd.slice(1)] = s;
        }
      });

      const bhytMap: Record<string, any> = {};
      allBhyt.forEach((b) => {
        bhytMap[b.cccd] = b;
      });

      const mergedList = allKtx.map((r) => {
        const student = studentMap[r.cccd] || {};
        const bhyt = bhytMap[r.cccd] || {};
        return {
          ...r,
          sinh_vien: student,
          ho_ten: student.ho_ten || 'Chưa cập nhật',
          ma_sv: student.ma_sv || 'N/A',
          gioi_tinh: student.gioi_tinh || 'Nam',
          ngay_sinh: student.ngay_sinh ? student.ngay_sinh.split('T')[0] : '',
          nganh_hoc: student.nganh_hoc || 'Đại học Chính quy',
          diem_xet_tuyen: student.diem_xet_tuyen ?? 24.5,
          sdt_ca_nhan: student.sdt_ca_nhan || '',
          sdt_gia_dinh: student.sdt_gia_dinh || '',
          email_sv: student.email_sv || '',
          ho_khau_thuong_tru: student.ho_khau_thuong_tru || '',
          ngay_cap_cccd: student.ngay_cap_cccd || '',
          noi_cap_cccd: student.noi_cap_cccd || '',
          co_tam_tru_hcm: bhyt.co_tam_tru_hcm ? 'Có' : 'Không',
          dia_chi_tam_tru_vneid: bhyt.dia_chi_tam_tru_vneid || '',
          ma_the_bhyt: bhyt.ma_the_bhyt || '',
          han_su_dung_bhyt: bhyt.han_su_dung_bhyt || '',
          doi_tuong_bhyt: bhyt.doi_tuong_bhyt || '',
          da_kham_sk_kh228: bhyt.da_kham_sk_kh228 || 'Chưa tham gia',
          quoc_tich: bhyt.quoc_tich || 'Việt Nam',
          dan_toc: bhyt.dan_toc || 'Kinh',
        };
      });

      setDormRegs(mergedList);

      const vbhxhList: VbhxhStudentRecord[] = allStudents.map((student) => {
        const bhyt = bhytMap[student.cccd] || {};
        return {
          cccd: student.cccd,
          ma_sv: student.ma_sv || '',
          ho_ten: student.ho_ten || '',
          gioi_tinh: student.gioi_tinh || 'Nam',
          ngay_sinh: student.ngay_sinh ? student.ngay_sinh.split('T')[0] : '',
          ngay_cap_cccd: student.ngay_cap_cccd ? student.ngay_cap_cccd.split('T')[0] : '',
          noi_cap_cccd: student.noi_cap_cccd || '',
          sdt_ca_nhan: student.sdt_ca_nhan || '',
          email_sv: student.email_sv || '',
          ho_khau_thuong_tru: student.ho_khau_thuong_tru || '',
          dia_chi_tam_tru_vneid: bhyt.dia_chi_tam_tru_vneid || '',
          ma_the_bhyt: bhyt.ma_the_bhyt || bhyt.ma_so_bhxh || '',
          tinh_kcb: bhyt.tinh_kcb || '79',
          benh_vien_kcb: bhyt.benh_vien_kcb || '',
          quoc_tich: student.quoc_tich || bhyt.quoc_tich || 'Việt Nam',
          dan_toc: student.dan_toc || bhyt.dan_toc || 'Kinh',
        };
      });
      setVbhxhRecords(vbhxhList);

      const [lichRes, coSoRes, bacRes, nganhRes, hanRes, dtRes, adminRes, settingRes] = await Promise.all([
        supabase.from('lich_nhap_hoc').select('*').order('thu_tu', { ascending: true }),
        supabase.from('co_so_ktx').select('*').eq('is_deleted', false).order('created_at', { ascending: true }),
        supabase.from('danh_muc_bac_uu_tien').select('*').order('thu_tu', { ascending: true }),
        supabase.from('danh_muc_nganh_hoc').select('*').order('thu_tu', { ascending: true }),
        supabase.from('danh_muc_han_bhyt').select('*').order('thu_tu', { ascending: true }),
        supabase.from('danh_muc_doi_tuong_bhyt').select('*').order('thu_tu', { ascending: true }),
        supabase
          .from('admin_users')
          .select(ADMIN_PROFILE_COLUMNS)
          .not('is_deleted', 'is', true)
          .order('created_at', { ascending: true }),
        supabase.from('system_settings').select('*').eq('is_deleted', false),
      ]);

      setLichNhapHocList(lichRes.data || []);
      setCoSoKtxList(coSoRes.data || []);
      setBacUuTienList(bacRes.data || []);
      setNganhHocList(nganhRes.data || []);
      setHanBhytList(hanRes.data || []);
      setDoiTuongBhytList(dtRes.data || []);
      setAdminUsersList((adminRes.data as AdminUser[]) || []);

      if (settingRes.data) {
        const configMap: Record<string, string> = {};
        settingRes.data.forEach((s: any) => {
          configMap[s.key_name] = s.value_data;
        });
        setSystemConfigs({
          NAM_HOC: configMap['NAM_HOC'] || '2027',
          TRANG_THAI_CONG: configMap['TRANG_THAI_CONG'] || 'AUTO',
          DEADLINE_DANG_KY: configMap['DEADLINE_DANG_KY'] || '2027-08-30 17:00:00',
          NGAY_TIEP_SINH: configMap['NGAY_TIEP_SINH'] || '25 - 26/8/2027',
          HOTLINE_KTX: configMap['HOTLINE_KTX'] || '0905.865.919',
        });
      }
    } catch (err: any) {
      console.error('Lỗi tải dữ liệu:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const verifyAdminProfile = useCallback(
    async (email: string | undefined): Promise<AdminUser | null> => {
      if (!email) return null;

      const { data: adminUser, error } = await supabase
        .from('admin_users')
        .select(ADMIN_PROFILE_COLUMNS)
        .ilike('email', email.trim())
        .not('is_deleted', 'is', true)
        .maybeSingle();

      if (error) throw error;
      if (!adminUser || !adminUser.is_active) {
        await supabase.auth.signOut();
        return null;
      }
      return adminUser as AdminUser;
    },
    []
  );

  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user?.email) {
          const adminProfile = await verifyAdminProfile(session.user.email);
          if (mounted) {
            setCurrentAdmin(adminProfile);
            if (adminProfile) {
              loadAllData();
            }
          }
        }
      } catch (err) {
        console.error('Lỗi kiểm tra phiên đăng nhập:', err);
      } finally {
        if (mounted) setAuthChecking(false);
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT' || !session?.user?.email) {
        if (mounted) setCurrentAdmin(null);
        return;
      }
      if (event === 'SIGNED_IN') {
        try {
          const adminProfile = await verifyAdminProfile(session.user.email);
          if (mounted) {
            setCurrentAdmin(adminProfile);
            if (adminProfile) {
              loadAllData();
            }
          }
        } catch (err) {
          console.error('Lỗi xác thực admin:', err);
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadAllData, verifyAdminProfile]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const emailTrim = loginEmail.trim().toLowerCase();
    const passTrim = loginPassword.trim();

    if (!emailTrim || !passTrim) {
      setLoginError('Vui lòng nhập đầy đủ Email và Mật khẩu!');
      return;
    }

    try {
      setActionLoading(true);

      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: emailTrim,
        password: passTrim,
      });

      if (authError) {
        setLoginError('Email hoặc Mã PIN quản trị không chính xác!');
        return;
      }

      const adminProfile = await verifyAdminProfile(authData.user?.email);
      if (!adminProfile) {
        setLoginError('Tài khoản chưa được cấp quyền Quản trị hoặc đã bị tạm khóa!');
        return;
      }

      setCurrentAdmin(adminProfile);
      setLoginEmail('');
      setLoginPassword('');
      setMainTab('quanly');
      loadAllData();
    } catch (err: any) {
      setLoginError('Lỗi đăng nhập: ' + (err.message || 'Không kết nối được máy chủ xác thực'));
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentAdmin(null);
  };

  const togglePortalStatus = async () => {
    const nextStatus = systemConfigs.TRANG_THAI_CONG === 'OPEN' ? 'CLOSED' : 'OPEN';
    try {
      setActionLoading(true);
      const { error } = await supabase
        .from('system_settings')
        .upsert({ key_name: 'TRANG_THAI_CONG', value_data: nextStatus }, { onConflict: 'key_name' });
      if (error) throw error;
      setSystemConfigs((prev) => ({ ...prev, TRANG_THAI_CONG: nextStatus }));
      alert(`Đã đổi trạng thái Cổng sang: ${nextStatus}`);
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateStatus = async (ma_ho_so: string, newStatus: 'DA_DUYET' | 'TU_CHOI') => {
    let reason: string | null = null;
    if (newStatus === 'TU_CHOI') {
      reason = prompt('Nhập lý do từ chối hồ sơ này:');
      if (reason === null) return;
    }

    try {
      setActionLoading(true);
      const { error } = await supabase
        .from('dang_ky_ktx')
        .update({ trang_thai_duyet: newStatus, ly_do_tu_choi: reason })
        .eq('ma_ho_so', ma_ho_so);
      if (error) throw error;
      loadAllData();
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleExecuteExportExcel = () => {
    if (selectedExportKeys.length === 0) {
      alert('Vui lòng chọn ít nhất 1 trường thông tin để xuất!');
      return;
    }
    if (filteredRegs.length === 0) {
      alert('Không có dữ liệu nào khớp bộ lọc hiện tại để xuất!');
      return;
    }

    const exportRows = filteredRegs.map((r, index) => {
      const rowData: Record<string, any> = {};
      selectedExportKeys.forEach((key) => {
        const colConfig = EXPORT_COLUMNS_CONFIG.find((c) => c.key === key);
        const headerLabel = colConfig ? colConfig.label : key;

        if (key === 'stt') {
          rowData[headerLabel] = index + 1;
        } else if (key === 'trang_thai_duyet') {
          rowData[headerLabel] =
            r.trang_thai_duyet === 'DA_DUYET'
              ? 'Đã duyệt'
              : r.trang_thai_duyet === 'TU_CHOI'
              ? 'Từ chối'
              : 'Chờ duyệt';
        } else {
          rowData[headerLabel] = r[key] !== undefined && r[key] !== null ? r[key] : '';
        }
      });
      return rowData;
    });

    const nowStr = new Date().toISOString().slice(0, 10);
    exportToExcel(exportRows, `Danh_Sach_KTX_APAG_${nowStr}`);
    setShowExportModal(false);
  };

  const handleExportVbhxh = async () => {
    if (vbhxhRecords.length === 0) {
      alert('Chưa có dữ liệu sinh viên để xuất file vBHXH!');
      return;
    }

    const validation = validateVbhxhRecords(vbhxhRecords);
    if (validation.issues.length > 0) {
      const sample = validation.issues
        .slice(0, 5)
        .map((i) => `- ${i.ho_ten} (${i.cccd}): thiếu ${i.missingFields.join(', ')}`)
        .join('\n');
      const more = validation.issues.length > 5 ? `\n...và ${validation.issues.length - 5} hồ sơ khác.` : '';
      const proceed = confirm(
        `📋 KIỂM TRA DỮ LIỆU vBHXH:\n` +
          `• Hợp lệ đầy đủ: ${validation.validCount} / ${validation.total} hồ sơ\n` +
          `• Thiếu / sai định dạng: ${validation.issues.length} hồ sơ\n\n` +
          `${sample}${more}\n\n` +
          `Các ô thiếu sẽ được tô vàng trong file Excel để bạn bổ sung.\nBạn vẫn muốn xuất file ngay không?`
      );
      if (!proceed) return;
    }

    try {
      setActionLoading(true);
      const nowStr = new Date().toISOString().slice(0, 10);
      await exportToVbhxhExcel(vbhxhRecords, `Ho_So_vBHXH_APAG_${nowStr}`);
    } catch (err: any) {
      alert('Lỗi xuất file vBHXH: ' + (err.message || err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedImportFile(file);
    setShowImportModal(true);
    e.target.value = '';
  };

  const processExcelImport = async (isCleanYearReset: boolean) => {
    if (!selectedImportFile) return;

    if (isCleanYearReset) {
      const confirmed = confirm(
        '⚠️ CẢNH BÁO QUAN TRỌNG:\n\nBạn đang chọn chế độ "LÀM SẠCH TOÀN BỘ DỮ LIỆU NĂM CŨ ĐỂ NẠP NĂM HỌC MỚI".\nToàn bộ danh sách sinh viên, đăng ký KTX và BHYT cũ sẽ được làm sạch để chuẩn bị cho Khóa mới.\n\nBạn có chắc chắn muốn thực hiện không?'
      );
      if (!confirmed) return;
    }

    try {
      setActionLoading(true);
      setShowImportModal(false);

      if (isCleanYearReset) {
        const { error: delBhytErr } = await supabase
          .from('dang_ky_bhyt')
          .delete()
          .neq('id', '00000000-0000-0000-0000-000000000000');
        if (delBhytErr) throw delBhytErr;
        const { error: delKtxErr } = await supabase
          .from('dang_ky_ktx')
          .delete()
          .neq('ma_ho_so', 'KEY_NEVER_MATCH');
        if (delKtxErr) throw delKtxErr;
        const { error: delSvErr } = await supabase
          .from('sinh_vien')
          .delete()
          .neq('cccd', 'KEY_NEVER_MATCH');
        if (delSvErr) throw delSvErr;
      }

      const rows = await parseExcelFile(selectedImportFile);
      if (!rows || rows.length === 0) {
        throw new Error('Tệp Excel không có dữ liệu.');
      }

      const studentMap = new Map<string, any>();
      const regMap = new Map<string, any>();
      let skippedCount = 0;

      rows.forEach((r: any) => {
        let rawCccd = String(
          r['Số ĐDCN'] ?? r['So DDCN'] ?? r['CCCD'] ?? r['cccd'] ?? r['Số CCCD'] ?? ''
        )
          .replace(/\D/g, '')
          .trim();
        if (rawCccd && rawCccd.length > 0 && rawCccd.length < 12) {
          rawCccd = rawCccd.padStart(12, '0');
        }

        const hoTen = String(r['Họ và tên'] ?? r['Họ và Tên'] ?? r['ho_ten'] ?? '').trim();
        const maSv = String(r['Ma sinh vien'] ?? r['Mã SV'] ?? r['ma_sv'] ?? '').trim();
        const gioiTinh = String(r['Giới tính'] ?? r['gioi_tinh'] ?? 'Nam').trim();
        const nganhHoc = String(r['Tên mã xét tuyển trúng tuyển'] ?? r['Ngành học'] ?? '').trim();
        const diem = Number(r['Điểm trúng tuyển']) || 24.5;

        if (rawCccd.length === 12 && hoTen.length > 0) {
          studentMap.set(rawCccd, {
            cccd: rawCccd,
            ma_sv: maSv || null,
            ho_ten: hoTen,
            gioi_tinh: gioiTinh,
            nganh_hoc: nganhHoc || null,
            diem_xet_tuyen: diem,
            trang_thai_ho_so: 'CHUA_HOAN_THIEN',
            is_deleted: false,
          });

          regMap.set(rawCccd, {
            ma_ho_so: `KTX27-${rawCccd.slice(-6)}`,
            cccd: rawCccd,
            khu_ktx_dang_ky: 'KTX 3 tầng (Số 10 đường 3/2)',
            bac_uu_tien: 'Bậc 4: Sinh viên tự túc kinh phí',
            minh_chung_url: 'https://drive.google.com',
            trang_thai_duyet: 'CHO_DUYET',
            is_deleted: false,
          });
        } else {
          skippedCount += 1;
        }
      });

      const formattedStudents = Array.from(studentMap.values());
      const formattedRegs = Array.from(regMap.values());

      for (let i = 0; i < formattedStudents.length; i += 200) {
        const { error: stuErr } = await supabase
          .from('sinh_vien')
          .upsert(formattedStudents.slice(i, i + 200), { onConflict: 'cccd' });
        if (stuErr) throw stuErr;

        const { error: ktxErr } = await supabase
          .from('dang_ky_ktx')
          .upsert(formattedRegs.slice(i, i + 200), { onConflict: 'cccd' });
        if (ktxErr) throw ktxErr;
      }

      const skipNote = skippedCount > 0 ? `\n(Đã bỏ qua ${skippedCount} dòng thiếu/sai CCCD 12 số)` : '';
      alert(
        (isCleanYearReset
          ? `🎉 ĐÃ LÀM SẠCH VÀ NẠP MỚI THÀNH CÔNG ${formattedStudents.length} SINH VIÊN CHO NĂM HỌC MỚI!`
          : `🎉 ĐÃ NẠP BỔ SUNG THÀNH CÔNG ${formattedStudents.length} SINH VIÊN!`) + skipNote
      );
      loadAllData();
    } catch (err: any) {
      alert('Lỗi nạp Excel: ' + (err.message || err));
    } finally {
      setActionLoading(false);
      setSelectedImportFile(null);
    }
  };

  const handleKcbFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingKcb(true);
      setKcbProgress({ current: 0, total: 0, percent: 0 });

      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: 'array' });

      const sheetName = workbook.SheetNames.find((s) => s.trim().toUpperCase() === 'KCB');
      if (!sheetName) {
        throw new Error('Không tìm thấy trang tính có tên "KCB" trong tệp Excel mẫu.');
      }

      const worksheet = workbook.Sheets[sheetName];
      const rawData: any[] = XLSX.utils.sheet_to_json(worksheet);

      if (!rawData || rawData.length === 0) {
        throw new Error('Dữ liệu cơ sở y tế trong sheet KCB rỗng.');
      }

      const cleanMap = new Map<string, { ma_tinh: string; ma_benh_vien: string; ten_benh_vien: string }>();
      rawData.forEach((row) => {
        const ma_tinh = String(row['MaTinh'] || row['ma_tinh'] || '').trim();
        const ma_benh_vien = String(row['MaBenhVien'] || row['ma_benh_vien'] || '').trim();
        const ten_benh_vien = String(row['TenBenhVien'] || row['ten_benh_vien'] || '').trim();
        if (ma_benh_vien && ten_benh_vien) {
          cleanMap.set(ma_benh_vien, { ma_tinh, ma_benh_vien, ten_benh_vien });
        }
      });
      const cleanData = Array.from(cleanMap.values());

      const totalRows = cleanData.length;
      const batchSize = 500;

      for (let i = 0; i < totalRows; i += batchSize) {
        const batch = cleanData.slice(i, i + batchSize);
        const { error } = await supabase
          .from('danh_muc_cskcb')
          .upsert(batch, { onConflict: 'ma_benh_vien' });

        if (error) throw error;

        const currentCount = Math.min(i + batchSize, totalRows);
        setKcbProgress({
          current: currentCount,
          total: totalRows,
          percent: Math.round((currentCount / totalRows) * 100),
        });
      }

      alert(`🎉 Đã đồng bộ thành công ${totalRows.toLocaleString('vi-VN')} cơ sở khám chữa bệnh vào CSDL Supabase!`);
    } catch (err: any) {
      console.error('Lỗi tải tệp KCB:', err);
      alert('Lỗi nạp danh mục bệnh viện: ' + (err.message || err));
    } finally {
      setUploadingKcb(false);
      setKcbProgress(null);
      if (kcbFileInputRef.current) kcbFileInputRef.current.value = '';
    }
  };

  const handleSaveLich = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { error } = editItem
        ? await supabase.from('lich_nhap_hoc').update(formLich).eq('id', editItem.id)
        : await supabase.from('lich_nhap_hoc').insert([formLich]);
      if (error) throw error;
      setModalType(null);
      setEditItem(null);
      loadAllData();
    } catch (err: any) {
      alert('Lỗi lưu lịch nhập học: ' + err.message);
    }
  };

  const handleDeleteLich = async (id: string) => {
    if (confirm('Xác nhận xóa ngày nhập học này?')) {
      const { error } = await supabase.from('lich_nhap_hoc').delete().eq('id', id);
      if (error) return alert('Lỗi: ' + error.message);
      loadAllData();
    }
  };

  const handleSaveCoSo = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = editItem
      ? await supabase.from('co_so_ktx').update(formCoSo).eq('id_toa_nha', editItem.id_toa_nha)
      : await supabase
          .from('co_so_ktx')
          .insert([{ ...formCoSo, so_giuong_trong: formCoSo.tong_so_giuong }]);
    if (error) return alert('Lỗi lưu cơ sở: ' + error.message);
    setModalType(null);
    setEditItem(null);
    loadAllData();
  };

  const handleDeleteCoSo = async (id: string) => {
    if (confirm('Xác nhận xóa cơ sở KTX này?')) {
      const { error } = await supabase.from('co_so_ktx').delete().eq('id_toa_nha', id);
      if (error) return alert('Lỗi: ' + error.message);
      loadAllData();
    }
  };

  const handleSaveBac = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = editItem
      ? await supabase.from('danh_muc_bac_uu_tien').update(formBac).eq('id', editItem.id)
      : await supabase.from('danh_muc_bac_uu_tien').insert([formBac]);
    if (error) return alert('Lỗi lưu bậc ưu tiên: ' + error.message);
    setModalType(null);
    setEditItem(null);
    loadAllData();
  };

  const handleDeleteBac = async (id: string) => {
    if (confirm('Xác nhận xóa bậc ưu tiên này?')) {
      const { error } = await supabase.from('danh_muc_bac_uu_tien').delete().eq('id', id);
      if (error) return alert('Lỗi: ' + error.message);
      loadAllData();
    }
  };

  const handleSaveGenericOption = async (e: React.FormEvent) => {
    e.preventDefault();
    const tableName =
      modalType === 'NGANH'
        ? 'danh_muc_nganh_hoc'
        : modalType === 'HAN_BHYT'
        ? 'danh_muc_han_bhyt'
        : 'danh_muc_doi_tuong_bhyt';

    const colName =
      modalType === 'NGANH'
        ? 'ten_nganh'
        : modalType === 'HAN_BHYT'
        ? 'ten_han'
        : 'ten_doi_tuong';

    try {
      if (editItem) {
        await supabase
          .from(tableName)
          .update({ [colName]: formGeneric.ten, thu_tu: formGeneric.thu_tu })
          .eq('id', editItem.id);
      } else {
        await supabase
          .from(tableName)
          .insert([{ [colName]: formGeneric.ten, thu_tu: formGeneric.thu_tu }]);
      }
      setModalType(null);
      setEditItem(null);
      loadAllData();
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    }
  };

  const handleDeleteGenericOption = async (tableName: string, id: number) => {
    if (confirm('Xác nhận xóa tùy chọn này?')) {
      await supabase.from(tableName).delete().eq('id', id);
      loadAllData();
    }
  };

  const handleSaveSystemConfigs = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setActionLoading(true);
      const entries = Object.entries(systemConfigs).map(([key, val]) => ({
        key_name: key,
        value_data: val,
        updated_at: new Date().toISOString(),
      }));

      for (const item of entries) {
        await supabase.from('system_settings').upsert(item, { onConflict: 'key_name' });
      }

      alert('🎉 Đã lưu cấu hình hệ thống thành công!');
      loadAllData();
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const syncAuthPin = async (action: 'SET_PIN' | 'CLEAR_PIN', email: string, pinCode?: string) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) return { synced: false };

    const res = await fetch('/api/admin/sync-auth-pin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ action, email, pin_code: pinCode }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || 'Không thể đồng bộ mật khẩu Supabase Auth');
    }
    return data;
  };

  const handleSaveAdminUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const pinClean = formAdminUser.pin_code.trim();
    if (!/^\d{6,8}$/.test(pinClean)) {
      alert('Mã PIN phải gồm 6 đến 8 chữ số (dùng làm mật khẩu đăng nhập)!');
      return;
    }

    try {
      setActionLoading(true);
      const emailClean = formAdminUser.email.trim().toLowerCase();
      const { error } = await supabase.from('admin_users').insert([
        {
          email: emailClean,
          ho_ten: formAdminUser.ho_ten.trim(),
          role_khoa: formAdminUser.role_khoa,
          pin_code: pinClean,
          is_active: true,
          is_deleted: false,
        },
      ]);

      if (error) throw error;

      const syncRes = await syncAuthPin('SET_PIN', emailClean, pinClean);
      if (syncRes?.needsServiceKey) {
        alert(
          '✅ Đã thêm quản trị viên và lưu mã PIN.\n⚠️ Chưa cấu hình SUPABASE_SERVICE_ROLE_KEY nên cần tạo mật khẩu tương ứng trong Supabase Authentication.'
        );
      } else {
        alert('🎉 Đã thêm quản trị viên và đồng bộ mã PIN đăng nhập thành công!');
      }

      setModalType(null);
      setFormAdminUser({ ho_ten: '', email: '', role_khoa: 'QUAN_LY_KTX', pin_code: '' });
      loadAllData();
    } catch (err: any) {
      alert('Lỗi thêm quản trị viên: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleSaveAdminPin = async (e: React.FormEvent) => {
    e.preventDefault();
    const pinClean = formAdminPin.pin_code.trim();
    if (!/^\d{6,8}$/.test(pinClean)) {
      alert('Mã PIN phải gồm 6 đến 8 chữ số (dùng làm mật khẩu đăng nhập)!');
      return;
    }
    try {
      setActionLoading(true);
      const { error } = await supabase
        .from('admin_users')
        .update({ pin_code: pinClean })
        .eq('admin_id', formAdminPin.admin_id);
      if (error) throw error;

      const syncRes = await syncAuthPin('SET_PIN', formAdminPin.email, pinClean);
      if (syncRes?.needsServiceKey) {
        alert(
          '✅ Đã cập nhật mã PIN trong bảng phân quyền.\n⚠️ Chưa có SUPABASE_SERVICE_ROLE_KEY để tự động đổi mật khẩu trên Supabase Auth.'
        );
      } else {
        alert('🎉 Đã cập nhật mã PIN và đồng bộ mật khẩu đăng nhập thành công!');
      }

      setModalType(null);
      loadAllData();
    } catch (err: any) {
      alert('Lỗi cập nhật mã PIN: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteAdminPin = async (adminId: string, email: string) => {
    if (!confirm(`Xác nhận xóa mã PIN (khóa mật khẩu đăng nhập) của tài khoản ${email}?`)) return;
    try {
      setActionLoading(true);
      const { error } = await supabase
        .from('admin_users')
        .update({ pin_code: null })
        .eq('admin_id', adminId);
      if (error) throw error;

      await syncAuthPin('CLEAR_PIN', email);
      loadAllData();
    } catch (err: any) {
      alert('Lỗi xóa mã PIN: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleAdminStatus = async (adminId: string, currentStatus: boolean) => {
    try {
      await supabase.from('admin_users').update({ is_active: !currentStatus }).eq('admin_id', adminId);
      loadAllData();
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    }
  };

  const handleUpdateAdminRole = async (adminId: string, newRole: string) => {
    try {
      await supabase.from('admin_users').update({ role_khoa: newRole }).eq('admin_id', adminId);
      loadAllData();
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    }
  };

  const handleDeleteAdminUser = async (adminId: string, email: string) => {
    if (confirm(`Xác nhận xóa tài khoản quản trị: ${email}?`)) {
      await supabase.from('admin_users').delete().eq('admin_id', adminId);
      loadAllData();
    }
  };

  const totalCapacity = useMemo(() => {
    return coSoKtxList.reduce((acc, cur) => acc + (cur.tong_so_giuong || 0), 0) || 590;
  }, [coSoKtxList]);

  const totalOccupied = useMemo(() => {
    return dormRegs.filter((r) => r.trang_thai_duyet === 'DA_DUYET' || r.trang_thai_duyet === 'CHO_DUYET').length;
  }, [dormRegs]);

  const occupancyPercent = totalCapacity > 0 ? ((totalOccupied / totalCapacity) * 100).toFixed(1) : '0.0';

  const totalPriorityCount = useMemo(() => {
    return dormRegs.filter((r) => {
      const bac = (r.bac_uu_tien || '').toLowerCase();
      return (
        bac.includes('bậc 1') ||
        bac.includes('bậc 2') ||
        bac.includes('chính sách') ||
        bac.includes('điểm cao')
      );
    }).length;
  }, [dormRegs]);

  const distinctNganh = useMemo(() => {
    const setN = new Set<string>();
    dormRegs.forEach((r) => {
      if (r.nganh_hoc) setN.add(r.nganh_hoc);
    });
    return Array.from(setN);
  }, [dormRegs]);

  const distinctKhuKtx = useMemo(() => {
    const setK = new Set<string>();
    dormRegs.forEach((r) => {
      if (r.khu_ktx_dang_ky) setK.add(r.khu_ktx_dang_ky);
    });
    return Array.from(setK);
  }, [dormRegs]);

  const filteredRegs = useMemo(() => {
    return dormRegs.filter((r) => {
      const query = searchQuery.toLowerCase().trim();
      const matchSearch =
        !query ||
        r.ma_ho_so.toLowerCase().includes(query) ||
        r.cccd.includes(query) ||
        (r.ho_ten && r.ho_ten.toLowerCase().includes(query)) ||
        (r.ma_sv && r.ma_sv.toLowerCase().includes(query));

      const matchNganh = filterNganh === 'ALL' || r.nganh_hoc === filterNganh;
      const matchKhu = filterKhuKtx === 'ALL' || r.khu_ktx_dang_ky === filterKhuKtx;
      const matchBac = filterBacUuTien === 'ALL' || (r.bac_uu_tien || '').startsWith(filterBacUuTien);
      const matchStatus = filterTrangThai === 'ALL' || r.trang_thai_duyet === filterTrangThai;

      return matchSearch && matchNganh && matchKhu && matchBac && matchStatus;
    });
  }, [dormRegs, searchQuery, filterNganh, filterKhuKtx, filterBacUuTien, filterTrangThai]);

  const totalPages = Math.ceil(filteredRegs.length / itemsPerPage) || 1;
  const paginatedRegs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredRegs.slice(start, start + itemsPerPage);
  }, [filteredRegs, currentPage]);

  const groupedExportColumns = useMemo(() => {
    return EXPORT_COLUMNS_CONFIG.reduce((acc: Record<string, ExportColumnConfig[]>, col) => {
      if (!acc[col.group]) acc[col.group] = [];
      acc[col.group].push(col);
      return acc;
    }, {});
  }, []);

  const isSuperAdmin = currentAdmin?.role_khoa === 'SUPER_ADMIN';
  const isKeToanBhyt = currentAdmin?.role_khoa === 'KE_TOAN_BHYT';
  const canUploadKcb = isSuperAdmin || isKeToanBhyt;

  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 font-sans">
        <div className="text-slate-700 dark:text-slate-200 text-sm font-bold animate-pulse">
          Đang kiểm tra phiên đăng nhập...
        </div>
      </div>
    );
  }

  if (!currentAdmin) {
    return (
      <AdminLoginForm
        loginEmail={loginEmail}
        loginPassword={loginPassword}
        loginError={loginError}
        actionLoading={actionLoading}
        onEmailChange={setLoginEmail}
        onPasswordChange={setLoginPassword}
        onSubmit={handleAdminLogin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-3 sm:p-6 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <div className="max-w-[1400px] mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-800">
        <AdminHeader
          mainTab={mainTab}
          setMainTab={setMainTab}
          isSuperAdmin={isSuperAdmin}
          canUploadKcb={canUploadKcb}
          adminUsersCount={adminUsersList.length}
          systemConfigs={systemConfigs}
          actionLoading={actionLoading}
          uploadingKcb={uploadingKcb}
          kcbProgress={kcbProgress}
          kcbFileInputRef={kcbFileInputRef}
          onTogglePortalStatus={togglePortalStatus}
          onFileSelect={handleFileSelect}
          onKcbFileUpload={handleKcbFileUpload}
          onOpenExportModal={() => setShowExportModal(true)}
          onExportVbhxh={handleExportVbhxh}
          onLogout={handleLogout}
        />

        {mainTab === 'quanly' ? (
          <AdminManagementTab
            loading={loading}
            actionLoading={actionLoading}
            dormRegsCount={dormRegs.length}
            filteredRegsCount={filteredRegs.length}
            paginatedRegs={paginatedRegs}
            totalCapacity={totalCapacity}
            totalOccupied={totalOccupied}
            occupancyPercent={occupancyPercent}
            totalPriorityCount={totalPriorityCount}
            distinctNganh={distinctNganh}
            distinctKhuKtx={distinctKhuKtx}
            searchQuery={searchQuery}
            filterNganh={filterNganh}
            filterKhuKtx={filterKhuKtx}
            filterBacUuTien={filterBacUuTien}
            filterTrangThai={filterTrangThai}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            totalPages={totalPages}
            onSearchChange={(val) => {
              setSearchQuery(val);
              setCurrentPage(1);
            }}
            onFilterNganhChange={(val) => {
              setFilterNganh(val);
              setCurrentPage(1);
            }}
            onFilterKhuKtxChange={(val) => {
              setFilterKhuKtx(val);
              setCurrentPage(1);
            }}
            onFilterBacUuTienChange={(val) => {
              setFilterBacUuTien(val);
              setCurrentPage(1);
            }}
            onFilterTrangThaiChange={(val) => {
              setFilterTrangThai(val);
              setCurrentPage(1);
            }}
            onPageChange={setCurrentPage}
            onUpdateStatus={handleUpdateStatus}
          />
        ) : isSuperAdmin && mainTab === 'caidat' ? (
          <AdminSettingsTab
            nganhHocList={nganhHocList}
            hanBhytList={hanBhytList}
            doiTuongBhytList={doiTuongBhytList}
            lichNhapHocList={lichNhapHocList}
            coSoKtxList={coSoKtxList}
            bacUuTienList={bacUuTienList}
            systemConfigs={systemConfigs}
            actionLoading={actionLoading}
            onSystemConfigsChange={setSystemConfigs}
            onSaveSystemConfigs={handleSaveSystemConfigs}
            onOpenGenericModal={(type, item, defaultOrder) => {
              const labelField =
                type === 'NGANH' ? 'ten_nganh' : type === 'HAN_BHYT' ? 'ten_han' : 'ten_doi_tuong';
              setFormGeneric({ ten: item ? item[labelField] : '', thu_tu: defaultOrder });
              setEditItem(item);
              setModalType(type);
            }}
            onDeleteGenericOption={handleDeleteGenericOption}
            onOpenLichModal={(item) => {
              setFormLich({
                tieu_de_ngay: item ? item.tieu_de_ngay : '',
                danh_sach_nganh: item ? item.danh_sach_nganh : '',
              });
              setEditItem(item);
              setModalType('LICH');
            }}
            onDeleteLich={handleDeleteLich}
            onOpenCoSoModal={(item) => {
              setFormCoSo({
                ten_toa_nha: item ? item.ten_toa_nha : '',
                loai_phong: item ? item.loai_phong : '',
                tong_so_giuong: item ? item.tong_so_giuong : 150,
              });
              setEditItem(item);
              setModalType('COSO');
            }}
            onDeleteCoSo={handleDeleteCoSo}
            onOpenBacModal={(item) => {
              setFormBac({
                ten_bac: item ? item.ten_bac : '',
                mo_ta_tieu_chi: item ? item.mo_ta_tieu_chi : '',
              });
              setEditItem(item);
              setModalType('BAC');
            }}
            onDeleteBac={handleDeleteBac}
          />
        ) : isSuperAdmin && mainTab === 'phanquyen' ? (
          <AdminPermissionsTab
            currentAdmin={currentAdmin}
            adminUsersList={adminUsersList}
            onOpenAddAdminModal={() => {
              setFormAdminUser({ ho_ten: '', email: '', role_khoa: 'QUAN_LY_KTX', pin_code: '' });
              setModalType('ADMIN_USER');
            }}
            onUpdateAdminRole={handleUpdateAdminRole}
            onToggleAdminStatus={handleToggleAdminStatus}
            onDeleteAdminUser={handleDeleteAdminUser}
            onOpenPinModal={(user) => {
              setFormAdminPin({
                admin_id: user.admin_id,
                ho_ten: user.ho_ten,
                email: user.email,
                pin_code: user.pin_code || '',
              });
              setModalType('ADMIN_PIN');
            }}
            onDeleteAdminPin={handleDeleteAdminPin}
          />
        ) : null}
      </div>

      <AdminModals
        showExportModal={showExportModal}
        onCloseExportModal={() => setShowExportModal(false)}
        filteredRegsCount={filteredRegs.length}
        selectedExportKeys={selectedExportKeys}
        onChangeSelectedExportKeys={setSelectedExportKeys}
        onExecuteExportExcel={handleExecuteExportExcel}
        groupedExportColumns={groupedExportColumns}
        showImportModal={showImportModal}
        selectedImportFile={selectedImportFile}
        actionLoading={actionLoading}
        onCloseImportModal={() => {
          setShowImportModal(false);
          setSelectedImportFile(null);
        }}
        onProcessExcelImport={processExcelImport}
        modalType={modalType}
        editItem={editItem}
        onCloseCrudModal={() => {
          setModalType(null);
          setEditItem(null);
        }}
        formGeneric={formGeneric}
        onChangeFormGeneric={setFormGeneric}
        onSaveGenericOption={handleSaveGenericOption}
        formLich={formLich}
        onChangeFormLich={setFormLich}
        onSaveLich={handleSaveLich}
        formCoSo={formCoSo}
        onChangeFormCoSo={setFormCoSo}
        onSaveCoSo={handleSaveCoSo}
        formBac={formBac}
        onChangeFormBac={setFormBac}
        onSaveBac={handleSaveBac}
        formAdminUser={formAdminUser}
        onChangeFormAdminUser={setFormAdminUser}
        onSaveAdminUser={handleSaveAdminUser}
        formAdminPin={formAdminPin}
        onChangeFormAdminPin={setFormAdminPin}
        onSaveAdminPin={handleSaveAdminPin}
      />
    </div>
  );
}
