import * as XLSX from 'xlsx';

const DAN_TOC_MAP: Record<string, string> = {
  kinh: '1',
  tay: '2',
  thai: '3',
  hoa: '4',
  'kho-me': '5',
  khome: '5',
  khmer: '5',
  muong: '6',
  nung: '7',
  hmong: '8',
  dao: '9',
  'gia-rai': '10',
  giarai: '10',
  ngai: '11',
  'e-de': '12',
  ede: '12',
  'ba-na': '13',
  bana: '13',
  'xo-dang': '14',
  xodang: '14',
  'san chay': '15',
  'co-ho': '16',
  coho: '16',
  cham: '17',
  'san diu': '18',
  hre: '19',
  mnong: '20',
  'ra-glai': '21',
  raglai: '21',
  xtieng: '22',
  'bru-van kieu': '23',
  tho: '24',
  giay: '25',
  'co-tu': '26',
  cotu: '26',
  'gie-trieng': '27',
  ma: '28',
  'kho-mu': '29',
  khomu: '29',
  co: '30',
  'ta-oi': '31',
  'cho-ro': '32',
  choro: '32',
  khang: '33',
  'xinh-mun': '34',
  'ha nhi': '35',
  'chu-ru': '36',
  lao: '37',
  'la chi': '38',
  'la ha': '39',
  'phu la': '40',
  'la hu': '41',
  lu: '42',
  'lo lo': '43',
  chut: '44',
  mang: '45',
  'pa then': '46',
  'co lao': '47',
  cong: '48',
  'bo y': '49',
  'si la': '50',
  'pu peo': '51',
  brau: '52',
  'o du': '53',
  'ro-mam': '54',
  'ca dong': '55',
  'nguoi nuoc ngoai': '99',
};

const DAN_TOC_ROWS: [string, string][] = [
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

const MOI_QUAN_HE_ROWS: [string, string][] = [
  ['00', 'Chủ hộ'], ['01', 'Vợ'], ['02', 'Chồng'], ['03', 'Bố'], ['04', 'Mẹ'],
  ['05', 'Em'], ['06', 'Anh'], ['07', 'Chị'], ['08', 'Con'], ['09', 'Cháu'],
  ['10', 'Ông'], ['11', 'Bà'], ['12', 'Cô'], ['13', 'Dì'], ['14', 'Chú'],
  ['15', 'Thím'], ['16', 'Bác'], ['17', 'Cậu'], ['18', 'Mợ'], ['19', 'Con dâu'],
  ['20', 'Con dể'], ['21', 'Chắt'], ['99', 'Khác'],
];

function stripAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

function mapDanTocId(value?: string): string {
  if (!value) return '1';
  const raw = value.trim();
  if (/^\d+$/.test(raw)) return raw;
  const normalized = stripAccents(raw);
  return DAN_TOC_MAP[normalized] || '1';
}

function mapQuocTichId(value?: string): string {
  if (!value) return 'VN';
  const raw = value.trim();
  if (/^[A-Z]{2}$/.test(raw)) return raw;
  const normalized = stripAccents(raw);
  if (normalized.includes('viet nam') || normalized === 'vn' || normalized === 'vietnam') {
    return 'VN';
  }
  return 'VN';
}

function mapGioiTinhHoSo(value?: string): string {
  const normalized = stripAccents(value || '');
  if (normalized === '0' || normalized === 'nu' || normalized === 'female') return '0';
  return '1';
}

/**
 * Chuẩn hóa ngày sang chuỗi Text dd/mm/yyyy (tránh lỗi Excel serial / MM-DD-YYYY)
 */
function formatDateDDMMYYYY(value?: string): string {
  if (!value) return '';
  const clean = String(value).trim().split('T')[0];

  // ISO yyyy-mm-dd
  const isoMatch = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
  }

  // dd/mm/yyyy hoặc dd-mm-yyyy
  const dmyMatch = clean.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
  }

  return clean;
}

function extractMaBenhVien(value?: string): string {
  if (!value) return '';
  const clean = String(value).trim();
  const dashIdx = clean.indexOf(' - ');
  if (dashIdx > 0) return clean.slice(0, dashIdx).trim();
  const match = clean.match(/^(\d{4,6})\b/);
  return match ? match[1] : clean;
}

/**
 * Ép toàn bộ ô dữ liệu trong sheet sang kiểu Text (@) để vBHXH đọc chính xác
 */
function buildTextSheet(rows: string[][], merges?: XLSX.Range[]): XLSX.WorkSheet {
  const ws: XLSX.WorkSheet = {};
  let maxCols = 0;

  rows.forEach((row, rIdx) => {
    if (row.length > maxCols) maxCols = row.length;
    row.forEach((val, cIdx) => {
      const addr = XLSX.utils.encode_cell({ r: rIdx, c: cIdx });
      ws[addr] = {
        v: val ?? '',
        t: 's',
        z: '@',
      };
    });
  });

  ws['!ref'] = XLSX.utils.encode_range({
    s: { r: 0, c: 0 },
    e: { r: Math.max(rows.length - 1, 0), c: Math.max(maxCols - 1, 0) },
  });

  if (merges && merges.length > 0) {
    ws['!merges'] = merges;
  }

  ws['!cols'] = Array.from({ length: maxCols }, (_, idx) => {
    const maxLen = rows.slice(4).reduce((max, r) => Math.max(max, (r[idx] || '').length), 10);
    return { wch: Math.min(Math.max(maxLen + 2, 12), 45) };
  });

  return ws;
}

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

const HOSO_ROW_3 = [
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

const HOSO_ROW_4 = [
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

const HOSO_ROW_5 = [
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

export function exportToVbhxhExcel(records: VbhxhStudentRecord[], fileName: string) {
  const hoSoRows: string[][] = [
    [
      'Chú ý, nếu để cả họ và tên trong cột tên vẫn import thành công khi đó tên là từ cuối cùng trong chuỗi họ tên\nNếu tên bao gồm 2 từ vui lòng tách họ tên riêng thành 2 cột',
      ...Array(62).fill(''),
    ],
    [
      'Vui lòng tra cứu Danh mục hành chính Tỉnh, Xã, Thôn, Bệnh viện trên phần mềm vBHXH trong phần "Tra cứu mã DMHC mới".\nLưu ý: Dữ liệu điền thông tin trên file phải là dạng text.',
      ...Array(62).fill(''),
    ],
    HOSO_ROW_3,
    HOSO_ROW_4,
    HOSO_ROW_5,
  ];

  const thanhVienRows: string[][] = [
    [
      'Vui lòng tra cứu Danh mục hành chính Tỉnh, Huyện, Xã, Thôn, Bệnh viện trên phần mềm vBHXH trong phần "Tra cứu mã DMHC mới".\nLưu ý: Dữ liệu điền thông tin trên file phải là dạng text.',
      ...Array(12).fill(''),
    ],
    ['DANH SÁCH THÀNH VIÊN ( KHÔNG ĐƯỢC PHÉP ĐỂ TRỐNG NẾU CÓ THÔNG TIN CHỦ HỘ)', ...Array(12).fill('')],
    Array(13).fill(''),
    [
      'STT-HoSoNhanSu', 'Họ và tên', 'Mã số\nBHXH', 'Ngày sinh',
      'Giới tính\n(0 - Nam, 1 - Nữ)', 'Nơi cấp giấy khai sinh\n tỉnh, thành',
      'Nơi cấp giấy khai sinh\n xã, phường', 'Dân Tộc\n(Nhập theo link)',
      'Quốc tịch\n(Nhập theo link)', 'Mối quan hệ\n(Nhập theo link)',
      'Số CMND', 'Chỉ có năm sinh\n(0 - Đầy đủ, 1 - Tháng năm,2 - Năm)', '',
    ],
    [
      'STT_HSNS', 'HoTen_TV', 'MaSoBHXH_TV', 'NgaySinh_TV', 'GioiTinh_TV',
      'TinhKhaiSinhId_TV', 'XaKhaiSinhId_TV', 'DanToc_TV', 'QuocTich_TV',
      'QuanHeId_TV', 'Cmnd_TV', 'ChiCoNamSinh_TV', 'KEY_Hosonhansu',
    ],
  ];

  records.forEach((rec, index) => {
    const stt = String(index + 1);
    const maBhxh = (rec.ma_the_bhyt || '').trim();
    const ngaySinh = formatDateDDMMYYYY(rec.ngay_sinh);
    const ngayCap = formatDateDDMMYYYY(rec.ngay_cap_cccd);
    const diaChi = (rec.ho_khau_thuong_tru || rec.dia_chi_tam_tru_vneid || '').trim();
    const tinhKcb = (rec.tinh_kcb || '79').trim();
    const noiKcb = extractMaBenhVien(rec.benh_vien_kcb);

    const row = Array(63).fill('');
    row[0] = stt;
    row[1] = maBhxh;
    row[2] = (rec.ho_ten || '').trim();
    row[3] = maBhxh;
    row[4] = ngaySinh;
    row[5] = '';
    row[6] = mapGioiTinhHoSo(rec.gioi_tinh);
    row[7] = maBhxh;
    row[8] = (rec.cccd || '').trim();
    row[9] = ngayCap;
    row[10] = (rec.noi_cap_cccd || '').trim();
    row[11] = (rec.sdt_ca_nhan || '').trim();
    row[12] = mapDanTocId(rec.dan_toc);
    row[13] = mapQuocTichId(rec.quoc_tich);
    row[14] = rec.khai_sinh_tinh_id || '';
    row[15] = rec.khai_sinh_xa_id || '';
    row[16] = rec.ho_khau_tinh_id || '';
    row[17] = rec.ho_khau_xa_id || '';
    row[18] = (rec.ho_khau_thuong_tru || '').trim();
    row[19] = rec.dia_chi_tinh_id || '';
    row[20] = rec.dia_chi_xa_id || '';
    row[21] = diaChi;
    row[22] = tinhKcb;
    row[23] = noiKcb;
    row[24] = (rec.ma_sv || '').trim();
    row[25] = '0 - Đang làm việc';
    row[27] = '2530000';
    row[39] = (rec.email_sv || '').trim();
    hoSoRows.push(row);

    const tvRow = Array(13).fill('');
    tvRow[1] = (rec.ho_ten || '').trim();
    tvRow[2] = maBhxh;
    tvRow[3] = ngaySinh;
    thanhVienRows.push(tvRow);
  });

  const hoSoMerges: XLSX.Range[] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 12 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 6 } },
    ...[0, 1, 2, 3, 4, 5, 6, 7, 11, 12, 13, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38].map(
      (c) => ({ s: { r: 2, c }, e: { r: 3, c } })
    ),
    { s: { r: 2, c: 8 }, e: { r: 2, c: 10 } },
    { s: { r: 2, c: 14 }, e: { r: 2, c: 15 } },
    { s: { r: 2, c: 16 }, e: { r: 2, c: 18 } },
    { s: { r: 2, c: 19 }, e: { r: 2, c: 21 } },
    { s: { r: 2, c: 22 }, e: { r: 2, c: 23 } },
    { s: { r: 2, c: 39 }, e: { r: 2, c: 49 } },
    { s: { r: 2, c: 50 }, e: { r: 2, c: 58 } },
  ];

  const thanhVienMerges: XLSX.Range[] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } },
    { s: { r: 1, c: 0 }, e: { r: 2, c: 11 } },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, buildTextSheet(hoSoRows, hoSoMerges), 'HoSoNhanSu');
  XLSX.utils.book_append_sheet(wb, buildTextSheet(thanhVienRows, thanhVienMerges), 'ThanhVien');
  XLSX.utils.book_append_sheet(
    wb,
    buildTextSheet([['Mã Dân Tộc', 'Tên Dân Tộc'], ...DAN_TOC_ROWS]),
    'Dân tộc'
  );
  XLSX.utils.book_append_sheet(
    wb,
    buildTextSheet([['Mã Mối quan hệ', 'Mối quan hệ'], ...MOI_QUAN_HE_ROWS]),
    'Mối quan hệ'
  );
  XLSX.utils.book_append_sheet(
    wb,
    buildTextSheet([
      ['Mã quốc gia', 'Tên Quốc gia/ Vùng lãnh thổ'],
      ['VN', 'VIET NAM'],
    ]),
    'DM Quốc Gia'
  );

  XLSX.writeFile(wb, `${fileName}.xlsx`);
}
