export type AdminRole =
  | 'SUPER_ADMIN'
  | 'QUAN_LY_KTX'
  | 'KE_TOAN_BHYT'
  | 'PHONG_QUAN_TRI';

export interface AdminUser {
  admin_id: string;
  email: string;
  ho_ten: string;
  role_khoa: AdminRole | string;
  pin_code?: string | null;
  is_active: boolean;
  is_deleted?: boolean;
  created_at?: string;
}

export type MainTab = 'quanly' | 'caidat' | 'phanquyen';

export type ModalType =
  | 'LICH'
  | 'COSO'
  | 'BAC'
  | 'NGANH'
  | 'HAN_BHYT'
  | 'DT_BHYT'
  | 'ADMIN_USER'
  | 'ADMIN_PIN'
  | null;

export interface SystemConfigs {
  NAM_HOC: string;
  TRANG_THAI_CONG: string;
  DEADLINE_DANG_KY: string;
  NGAY_TIEP_SINH: string;
  HOTLINE_KTX: string;
}

export interface ExportColumnConfig {
  key: string;
  label: string;
  group: string;
  default: boolean;
}

export const EXPORT_COLUMNS_CONFIG: ExportColumnConfig[] = [
  { key: 'stt', label: 'STT', group: 'Cá nhân & Định danh', default: true },
  { key: 'ma_ho_so', label: 'Mã Hồ Sơ KTX', group: 'Cơ sở & Duyệt KTX', default: true },
  { key: 'cccd', label: 'Số CCCD / ĐDCN', group: 'Cá nhân & Định danh', default: true },
  { key: 'ma_sv', label: 'Mã Sinh Viên (MSSV)', group: 'Cá nhân & Định danh', default: true },
  { key: 'ho_ten', label: 'Họ và Tên', group: 'Cá nhân & Định danh', default: true },
  { key: 'gioi_tinh', label: 'Giới tính', group: 'Cá nhân & Định danh', default: true },
  { key: 'ngay_sinh', label: 'Ngày sinh', group: 'Cá nhân & Định danh', default: true },
  { key: 'sdt_ca_nhan', label: 'SĐT cá nhân', group: 'Cá nhân & Định danh', default: true },
  { key: 'sdt_gia_dinh', label: 'SĐT gia đình', group: 'Cá nhân & Định danh', default: false },
  { key: 'email_sv', label: 'Email sinh viên', group: 'Cá nhân & Định danh', default: false },
  { key: 'ho_khau_thuong_tru', label: 'Hộ khẩu thường trú', group: 'Cá nhân & Định danh', default: true },
  { key: 'ngay_cap_cccd', label: 'Ngày cấp CCCD', group: 'Cá nhân & Định danh', default: false },
  { key: 'noi_cap_cccd', label: 'Nơi cấp CCCD', group: 'Cá nhân & Định danh', default: false },
  { key: 'nganh_hoc', label: 'Ngành trúng tuyển', group: 'Cơ sở & Duyệt KTX', default: true },
  { key: 'diem_xet_tuyen', label: 'Điểm xét tuyển', group: 'Cơ sở & Duyệt KTX', default: true },
  { key: 'bac_uu_tien', label: 'Bậc ưu tiên KTX', group: 'Cơ sở & Duyệt KTX', default: true },
  { key: 'khu_ktx_dang_ky', label: 'Cơ sở KTX đăng ký', group: 'Cơ sở & Duyệt KTX', default: true },
  { key: 'trang_thai_duyet', label: 'Trạng thái duyệt KTX', group: 'Cơ sở & Duyệt KTX', default: true },
  { key: 'ly_do_tu_choi', label: 'Lý do từ chối (nếu có)', group: 'Cơ sở & Duyệt KTX', default: false },
  { key: 'thoi_gian_nop', label: 'Thời gian nộp đơn', group: 'Cơ sở & Duyệt KTX', default: false },
  { key: 'co_tam_tru_hcm', label: 'Có tạm trú TP.HCM', group: 'BHYT & VNeID', default: false },
  { key: 'dia_chi_tam_tru_vneid', label: 'Địa chỉ tạm trú VNeID', group: 'BHYT & VNeID', default: false },
  { key: 'ma_the_bhyt', label: 'Mã thẻ BHYT', group: 'BHYT & VNeID', default: false },
  { key: 'han_su_dung_bhyt', label: 'Hạn dùng thẻ BHYT', group: 'BHYT & VNeID', default: false },
  { key: 'doi_tuong_bhyt', label: 'Đối tượng BHYT', group: 'BHYT & VNeID', default: false },
  { key: 'da_kham_sk_kh228', label: 'Khám SK KH228', group: 'BHYT & VNeID', default: false },
  { key: 'quoc_tich', label: 'Quốc tịch', group: 'BHYT & VNeID', default: false },
  { key: 'dan_toc', label: 'Dân tộc', group: 'BHYT & VNeID', default: false },
];
