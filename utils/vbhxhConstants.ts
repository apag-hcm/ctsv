export interface VbhxhStudentRecord {
  cccd: string;
  ma_sv?: string;
  ho_ten: string;
  gioi_tinh?: string;
  ngay_sinh?: string;
  ngay_cap_cccd?: string;
  noi_cap_cccd?: string;
  sdt_ca_nhan?: string;
  email_sv?: string;
  ho_khau_thuong_tru?: string;
  dia_chi_tam_tru_vneid?: string;
  ma_the_bhyt?: string;
  tinh_kcb?: string;
  benh_vien_kcb?: string;
  quoc_tich?: string;
  dan_toc?: string;
  khai_sinh_tinh_id?: string;
  khai_sinh_xa_id?: string;
  ho_khau_tinh_id?: string;
  ho_khau_xa_id?: string;
  dia_chi_tinh_id?: string;
  dia_chi_xa_id?: string;
}

export interface VbhxhValidationIssue {
  cccd: string;
  ho_ten: string;
  missingFields: string[];
}

export interface VbhxhValidationResult {
  total: number;
  validCount: number;
  issues: VbhxhValidationIssue[];
}

export const DAN_TOC_MAP: Record<string, string> = {
  kinh: '1', tay: '2', thai: '3', hoa: '4', 'kho-me': '5', khome: '5', khmer: '5',
  muong: '6', nung: '7', hmong: '8', dao: '9', 'gia-rai': '10', giarai: '10',
  ngai: '11', 'e-de': '12', ede: '12', 'ba-na': '13', bana: '13', 'xo-dang': '14',
  xodang: '14', 'san chay': '15', 'co-ho': '16', coho: '16', cham: '17', 'san diu': '18',
  hre: '19', mnong: '20', 'ra-glai': '21', raglai: '21', xtieng: '22', 'bru-van kieu': '23',
  tho: '24', giay: '25', 'co-tu': '26', cotu: '26', 'gie-trieng': '27', ma: '28',
  'kho-mu': '29', khomu: '29', co: '30', 'ta-oi': '31', 'cho-ro': '32', choro: '32',
  khang: '33', 'xinh-mun': '34', 'ha nhi': '35', 'chu-ru': '36', lao: '37',
  'la chi': '38', 'la ha': '39', 'phu la': '40', 'la hu': '41', lu: '42',
  'lo lo': '43', chut: '44', mang: '45', 'pa then': '46', 'co lao': '47',
  cong: '48', 'bo y': '49', 'si la': '50', 'pu peo': '51', brau: '52',
  'o du': '53', 'ro-mam': '54', 'ca dong': '55', 'nguoi nuoc ngoai': '99',
};

export const DAN_TOC_ROWS: [string, string][] = [
  ['1', 'Kinh'], ['2', 'Tày'], ['3', 'Thái'], ['4', 'Hoa'], ['5', 'Khơ-me'],
  ['6', 'Mường'], ['7', 'Nùng'], ['8', 'Hmông'], ['9', 'Dao'], ['10', 'Gia-rai'],
  ['11', 'Ngái'], ['12', 'Ê-đê'], ['13', 'Ba-na'], ['14', 'Xơ-đăng'], ['15', 'Sán Chay'],
  ['16', 'Cơ-ho'], ['17', 'Chăm'], ['18', 'Sán Dìu'], ['19', 'Hrê'], ['20', 'Mnông'],
  ['21', 'Ra-glai'], ['22', 'Xtiêng'], ['23', 'Bru-Vân Kiều'], ['24', 'Thổ'], ['25', 'Giáy'],
  ['26', 'Cơ-tu'], ['27', 'Gié-Triêng'], ['28', 'Mạ'], ['29', 'Khơ-mú'], ['30', 'Co'],
  ['31', 'Ta-ôi'], ['32', 'Chơ-ro'], ['33', 'Kháng'], ['34', 'Xinh-mun'], ['35', 'Hà Nhì'],
  ['36', 'Chu-ru'], ['37', 'Lào'], ['38', 'La Chi'], ['39', 'La Ha'], ['40', 'Phù Lá'],
  ['41', 'La Hủ'], ['42', 'Lự'], ['43', 'Lô Lô'], ['44', 'Chứt'], ['45', 'Mảng'],
  ['46', 'Pà Thẻn'], ['47', 'Cơ Lao'], ['48', 'Cống'], ['49', 'Bố Y'], ['50', 'Si La'],
  ['51', 'Pu Péo'], ['52', 'Brâu'], ['53', 'Ơ Đu'], ['54', 'Rơ-măm'], ['55', 'Ca dong'],
  ['99', 'Người nước ngoài'],
];

export const MOI_QUAN_HE_ROWS: [string, string][] = [
  ['00', 'Chủ hộ'], ['01', 'Vợ'], ['02', 'Chồng'], ['03', 'Bố'], ['04', 'Mẹ'],
  ['05', 'Em'], ['06', 'Anh'], ['07', 'Chị'], ['08', 'Con'], ['09', 'Cháu'],
  ['10', 'Ông'], ['11', 'Bà'], ['12', 'Cô'], ['13', 'Dì'], ['14', 'Chú'],
  ['15', 'Thím'], ['16', 'Bác'], ['17', 'Cậu'], ['18', 'Mợ'], ['19', 'Con dâu'],
  ['20', 'Con dể'], ['21', 'Chắt'], ['99', 'Khác'],
];

export const HOSO_ROW_3 = [
  'STT', 'Mã số BHXH', 'Họ và tên (*)', 'Số sổ BHXH', 'Ngày sinh (*)',
  'Chỉ có năm sinh\n(0 - Đầy đủ, 1 - Tháng năm,2 - Năm)', 'Giới tính (*)\n(0 - Nữ, 1 - Nam)',
  'Sổ khám chữa bệnh\n(lưu ý: tên khác là số thẻ BHYT)', 'CMND', '', '',
  'SDT liên hệ', 'Dân tộc (*)\n(Nhập mã dân tộc theo link)', 'Quốc gia(*)\n(Nhập mã quốc gia theo link)',
  'Khai sinh', '', 'Hộ khẩu', '', '', 'Địa chỉ', '', '', 'Bệnh viện', '',
  'Chức vụ', 'Trạng thái công tác', 'Nơi sinh', 'Mức đóng', 'Hệ số lương',
  'Phụ cấp CV', 'Phụ cấp TNVK', 'Phụ cấp TN nghề (%)', 'Loại hợp đồng',
  'Phụ cấp lương', 'Các khoản bổ sung', 'Số tài khoản ngân hàng của người lao động',
  'Tên chủ tài khoản', 'Mã tỉnh ngân hàng', 'Mã ngân hàng',
  'Thông tin bổ sung', '', '', '', '', '', '', '', '', '', '',
  'Thông tin chủ hộ', '', '', '', '', '', '', '', '', '', '', '', '',
];

export const HOSO_ROW_4 = [
  '', '', '', '', '', '', '', '',
  'Số chứng minh nhân dân', 'Ngày cấp', 'Nơi cấp',
  '', '', '',
  'Tỉnh, thành phố (*)', 'Phường, xã (*)',
  'Tỉnh, thành phố (*)', 'Phường, xã (*)', 'Số nhà, thôn xóm\n(nhập chi tiết)',
  'Tỉnh, thành phố (*)', 'Phường, xã (*)', 'Số nhà, thôn xóm\n(nhập chi tiết)',
  'Tỉnh, thành phố', 'Nơi khám chữa bệnh',
  '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
  'Email', 'Trình độ văn hóa', 'Trình độ', 'Ngày bắt đầu giữ chức vụ',
  'Ngày kết thúc giữ chức vụ', 'Ngày vào công ty', 'Đối tượng', 'Ngày thôi việc',
  'Hình thức thôi việc', 'Tỷ lệ đóng (%)', 'Nhóm vị trí làm việc',
  'Người giám hộ', 'SDT chủ hộ', 'Mã số hộ gia đình', 'Tên chủ hộ',
  'Số CCCD/ĐDCN của chủ hộ', 'Số sổ HK/Số sổ tạm chú',
  'Loại giấy tờ\n(Nhập mã loại giấy tờ theo link)', 'Địa chỉ - Tỉnh', 'Địa chỉ - Xã',
  'Tỉnh thường trú của chủ hộ', 'Xã thường trú của chủ hộ', 'Địa chỉ thường trú của chủ hộ', '',
];

export const HOSO_ROW_5 = [
  'STT_HSNS', 'MaSoBhxh', 'HoTen', 'SoSoBhxh', 'NgaySinh', 'ChiCoNamSinh', 'GioiTinh',
  'SoTheBhyt', 'Cmnd', 'NgayCapCmnd', 'NoiCapCmnd', 'DienThoai', 'DanTocId', 'QuocTichId',
  'KhaiSinhTinhId', 'KhaiSinhXaId', 'HoKhauTinhId', 'HoKhauXaId', 'DiaChiHoKhau',
  'DiaChiTinhId', 'DiaChiXaId', 'DiaChiSinhSong', 'TinhKhamChuaBenhId', 'NoiKhamChuaBenh',
  'ChucVu', 'TrangThaiCongTac', 'NoiSinh', 'MucLuong', 'HeSoLuongCoBan', 'PhuCapChucVu',
  'PhuCapThamNienVuotKhung', 'PhuCapThamNienNghe', 'LoaiHopDong', 'PhuCapLuong', 'CacKhoanBoSung',
  'SoTaiKhoan', 'TenChuTaiKhoan', 'MaTinh_NH', 'MaNganHang', 'Email', 'TrinhDoVanHoa',
  'TrinhDoId', 'NgayBatDauCV', 'NgayKetThucCV', 'NgayVaoCty', 'DoiTuongId', 'NgayThoiViec',
  'HinhThucThoiViec', 'TyLeDong', 'NhomChucVu', 'NguoiGiamHo', 'DienThoaiChuHo',
  'MaSoHoGiaDinh', 'HoTenChuHo', 'ChuHoSoCCCD', 'SoGiayTo', 'LoaiGiayToId', 'ChuHoTinhId',
  'ChuHoXaId', 'ChuHoThuongTruTinhId', 'ChuHoThuongTruXaId', 'DiaChiThuongTruChuHo', 'KEY_Hosonhansu',
];

export function stripAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function mapDanTocId(value?: string): string {
  if (!value) return '1';
  const raw = value.trim();
  if (/^\d+$/.test(raw)) return raw;
  return DAN_TOC_MAP[stripAccents(raw)] || '1';
}

export function mapQuocTichId(value?: string): string {
  if (!value) return 'VN';
  const raw = value.trim();
  if (/^[A-Z]{2}$/.test(raw)) return raw;
  const normalized = stripAccents(raw);
  if (normalized.includes('viet nam') || normalized === 'vn' || normalized === 'vietnam') {
    return 'VN';
  }
  return 'VN';
}

export function mapGioiTinhHoSo(value?: string): string {
  const normalized = stripAccents(value || '');
  if (normalized === '0' || normalized === 'nu' || normalized === 'female') return '0';
  return '1';
}

export function formatDateDDMMYYYY(value?: string): string {
  if (!value) return '';
  const clean = String(value).trim().split('T')[0];

  const isoMatch = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
  }

  const dmyMatch = clean.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
  }

  return clean;
}

export function isValidDDMMYYYY(dateStr: string): boolean {
  const m = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return false;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  if (year < 1960 || year > new Date().getFullYear()) return false;
  if (month < 1 || month > 12) return false;
  const dt = new Date(year, month - 1, day);
  return dt.getFullYear() === year && dt.getMonth() === month - 1 && dt.getDate() === day;
}

export function extractMaBenhVien(value?: string): string {
  if (!value) return '';
  const clean = String(value).trim();
  const dashIdx = clean.indexOf(' - ');
  if (dashIdx > 0) return clean.slice(0, dashIdx).trim();
  const match = clean.match(/^(\d{4,6})\b/);
  return match ? match[1] : clean;
}

export function validateVbhxhRecords(records: VbhxhStudentRecord[]): VbhxhValidationResult {
  const issues: VbhxhValidationIssue[] = [];

  records.forEach((rec) => {
    const missingFields: string[] = [];
    const cccd = (rec.cccd || '').trim();
    const hoTen = (rec.ho_ten || '').trim();
    const ngaySinh = formatDateDDMMYYYY(rec.ngay_sinh);
    const maBhxh = (rec.ma_the_bhyt || '').trim();
    const maBv = extractMaBenhVien(rec.benh_vien_kcb);
    const sdt = (rec.sdt_ca_nhan || '').trim();

    if (!hoTen) missingFields.push('Họ tên');
    if (!/^\d{12}$/.test(cccd)) missingFields.push('CCCD 12 số');
    if (!ngaySinh || !isValidDDMMYYYY(ngaySinh)) missingFields.push('Ngày sinh (dd/mm/yyyy)');
    if (!maBhxh || (maBhxh.length !== 10 && maBhxh.length !== 15)) {
      missingFields.push('Mã số BHXH/BHYT (10 hoặc 15 ký tự)');
    }
    if (!maBv) missingFields.push('Mã BV KCB');
    if (!sdt) missingFields.push('SĐT');

    if (missingFields.length > 0) {
      issues.push({ cccd, ho_ten: hoTen || '(Chưa có tên)', missingFields });
    }
  });

  return {
    total: records.length,
    validCount: records.length - issues.length,
    issues,
  };
}
