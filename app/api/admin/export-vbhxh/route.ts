import { NextRequest, NextResponse } from 'next/server';
import ExcelJS from 'exceljs';
import {
  DAN_TOC_ROWS,
  HOSO_ROW_3,
  HOSO_ROW_4,
  HOSO_ROW_5,
  MOI_QUAN_HE_ROWS,
  VbhxhStudentRecord,
  extractMaBenhVien,
  formatDateDDMMYYYY,
  isValidDDMMYYYY,
  mapDanTocId,
  mapGioiTinhHoSo,
  mapQuocTichId,
} from '@/utils/vbhxhConstants';

const THIN_BORDER: Partial<ExcelJS.Borders> = {
  top: { style: 'thin', color: { argb: 'FFD1D5DB' } },
  left: { style: 'thin', color: { argb: 'FFD1D5DB' } },
  bottom: { style: 'thin', color: { argb: 'FFD1D5DB' } },
  right: { style: 'thin', color: { argb: 'FFD1D5DB' } },
};

const TEAL_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FF008080' },
};

const ORANGE_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFFF9900' },
};

const SUBHEADER_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FF33CCCC' },
};

const DATE_HINT_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFE2EFDA' },
};

const WARN_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFFFF2CC' },
};

function styleTextCell(cell: ExcelJS.Cell, value: string, extra?: { fill?: ExcelJS.Fill; bold?: boolean }) {
  cell.value = value ?? '';
  cell.numFmt = '@';
  cell.font = { name: 'Calibri', size: 10, bold: extra?.bold ?? false, color: { argb: 'FF111827' } };
  cell.alignment = { vertical: 'middle', wrapText: false };
  cell.border = THIN_BORDER;
  if (extra?.fill) {
    cell.fill = extra.fill;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const records: VbhxhStudentRecord[] = Array.isArray(body?.records) ? body.records : [];
    const fileName: string = body?.fileName || `Ho_So_vBHXH_APAG_${new Date().toISOString().slice(0, 10)}`;

    if (records.length === 0) {
      return NextResponse.json({ error: 'Không có dữ liệu để xuất.' }, { status: 400 });
    }

    const wb = new ExcelJS.Workbook();
    wb.creator = 'APAG.HCM CTSV Portal';
    wb.created = new Date();

    // =========================================================================
    // 1. SHEET: HoSoNhanSu (63 cột, 5 dòng tiêu đề, đóng băng 5 dòng & 3 cột)
    // =========================================================================
    const wsHoSo = wb.addWorksheet('HoSoNhanSu', {
      views: [{ state: 'frozen', xSplit: 3, ySplit: 5 }],
    });

    const row1 = wsHoSo.getRow(1);
    row1.getCell(1).value =
      'Chú ý, nếu để cả họ và tên trong cột tên vẫn import thành công khi đó tên là từ cuối cùng trong chuỗi họ tên\nNếu tên bao gồm 2 từ vui lòng tách họ tên riêng thành 2 cột';
    row1.getCell(1).font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFCC0000' } };
    row1.getCell(1).alignment = { vertical: 'middle', wrapText: true };
    row1.height = 34;
    wsHoSo.mergeCells('A1:M1');

    const row2 = wsHoSo.getRow(2);
    row2.getCell(1).value =
      'Vui lòng tra cứu Danh mục hành chính Tỉnh, Xã, Thôn, Bệnh viện trên phần mềm vBHXH trong phần "Tra cứu mã DMHC mới".\nLưu ý: Dữ liệu điền thông tin trên file phải là dạng text.';
    row2.getCell(1).font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFCC0000' } };
    row2.getCell(1).alignment = { vertical: 'middle', wrapText: true };
    row2.height = 34;
    wsHoSo.mergeCells('A2:G2');

    const row3 = wsHoSo.getRow(3);
    const row4 = wsHoSo.getRow(4);
    const row5 = wsHoSo.getRow(5);
    row3.height = 28;
    row4.height = 34;
    row5.height = 22;

    for (let c = 1; c <= 63; c++) {
      const c3 = row3.getCell(c);
      c3.value = HOSO_ROW_3[c - 1] || '';
      c3.fill = TEAL_FILL;
      c3.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
      c3.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      c3.border = THIN_BORDER;

      const c4 = row4.getCell(c);
      c4.value = HOSO_ROW_4[c - 1] || '';
      c4.fill = TEAL_FILL;
      c4.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
      c4.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      c4.border = THIN_BORDER;

      const c5 = row5.getCell(c);
      c5.value = HOSO_ROW_5[c - 1] || '';
      c5.numFmt = '@';
      c5.fill = ORANGE_FILL;
      c5.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF000000' } };
      c5.alignment = { horizontal: 'center', vertical: 'middle' };
      c5.border = THIN_BORDER;
    }

    // Merge header dọc & ngang đúng chuẩn mẫu
    const verticalMergeCols = [
      1, 2, 3, 4, 5, 6, 7, 8, 12, 13, 14,
      25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    ];
    verticalMergeCols.forEach((colIdx) => {
      wsHoSo.mergeCells(3, colIdx, 4, colIdx);
    });
    wsHoSo.mergeCells(3, 9, 3, 11);   // CMND
    wsHoSo.mergeCells(3, 15, 3, 16);  // Khai sinh
    wsHoSo.mergeCells(3, 17, 3, 19);  // Hộ khẩu
    wsHoSo.mergeCells(3, 20, 3, 22);  // Địa chỉ
    wsHoSo.mergeCells(3, 23, 3, 24);  // Bệnh viện
    wsHoSo.mergeCells(3, 40, 3, 50);  // Thông tin bổ sung
    wsHoSo.mergeCells(3, 51, 3, 59);  // Thông tin chủ hộ

    // Đổ dữ liệu HoSoNhanSu từ dòng 6
    records.forEach((rec, idx) => {
      const rIdx = 6 + idx;
      const row = wsHoSo.getRow(rIdx);
      row.height = 20;

      const maBhxh = (rec.ma_the_bhyt || '').trim();
      const ngaySinh = formatDateDDMMYYYY(rec.ngay_sinh);
      const ngayCap = formatDateDDMMYYYY(rec.ngay_cap_cccd);
      const diaChi = (rec.ho_khau_thuong_tru || rec.dia_chi_tam_tru_vneid || '').trim();
      const tinhKcb = (rec.tinh_kcb || '79').trim();
      const noiKcb = extractMaBenhVien(rec.benh_vien_kcb);

      const values: string[] = Array(63).fill('');
      values[0] = String(idx + 1);
      values[1] = maBhxh;
      values[2] = (rec.ho_ten || '').trim();
      values[3] = maBhxh;
      values[4] = ngaySinh;
      values[5] = '';
      values[6] = mapGioiTinhHoSo(rec.gioi_tinh);
      values[7] = maBhxh;
      values[8] = (rec.cccd || '').trim();
      values[9] = ngayCap;
      values[10] = (rec.noi_cap_cccd || '').trim();
      values[11] = (rec.sdt_ca_nhan || '').trim();
      values[12] = mapDanTocId(rec.dan_toc);
      values[13] = mapQuocTichId(rec.quoc_tich);
      values[14] = rec.khai_sinh_tinh_id || '';
      values[15] = rec.khai_sinh_xa_id || '';
      values[16] = rec.ho_khau_tinh_id || '';
      values[17] = rec.ho_khau_xa_id || '';
      values[18] = (rec.ho_khau_thuong_tru || '').trim();
      values[19] = rec.dia_chi_tinh_id || '';
      values[20] = rec.dia_chi_xa_id || '';
      values[21] = diaChi;
      values[22] = tinhKcb;
      values[23] = noiKcb;
      values[24] = (rec.ma_sv || '').trim();
      values[25] = '0 - Đang làm việc';
      values[27] = '2530000';
      values[39] = (rec.email_sv || '').trim();

      for (let c = 1; c <= 63; c++) {
        const val = values[c - 1];
        let fill: ExcelJS.Fill | undefined;
        if (c === 5) {
          fill = isValidDDMMYYYY(val) ? DATE_HINT_FILL : WARN_FILL;
        } else if ((c === 2 || c === 24) && !val) {
          fill = WARN_FILL;
        }
        styleTextCell(row.getCell(c), val, { fill });
        if (c === 1 || c === 5 || c === 7 || c === 13 || c === 14 || c === 23 || c === 24) {
          row.getCell(c).alignment = { horizontal: 'center', vertical: 'middle' };
        }
      }

      // Data validation tooltip hướng dẫn nhập ngày sinh giống file mẫu
      row.getCell(5).dataValidation = {
        type: 'textLength',
        operator: 'between',
        allowBlank: false,
        formulae: [10, 10],
        showInputMessage: true,
        promptTitle: 'Thông báo',
        prompt:
          '- Nhập đúng định dạng dd/mm/yyyy\nVD: 25/10/1993\n- Nếu chỉ có Tháng/năm nhập ngày là 01\nVD: 01/11/1993\n- Nếu chỉ có Năm sinh nhập ngày/tháng là 01/01\nVD: 01/01/1993',
      };
    });

    const hoSoWidths: Record<number, number> = {
      1: 8, 2: 14, 3: 24, 4: 14, 5: 14, 6: 18, 7: 14, 8: 16, 9: 16, 10: 13, 11: 22,
      12: 14, 13: 14, 14: 14, 15: 14, 16: 14, 17: 14, 18: 14, 19: 38, 20: 14, 21: 14,
      22: 38, 23: 14, 24: 16, 25: 16, 26: 20, 28: 14,
    };
    for (let c = 1; c <= 63; c++) {
      wsHoSo.getColumn(c).width = hoSoWidths[c] || 15;
      wsHoSo.getColumn(c).numFmt = '@';
    }

    // =========================================================================
    // 2. SHEET: ThanhVien
    // =========================================================================
    const wsTv = wb.addWorksheet('ThanhVien', {
      views: [{ state: 'frozen', xSplit: 2, ySplit: 5 }],
    });

    const tvRow1 = wsTv.getRow(1);
    tvRow1.getCell(1).value =
      'Vui lòng tra cứu Danh mục hành chính Tỉnh, Huyện, Xã, Thôn, Bệnh viện trên phần mềm vBHXH trong phần "Tra cứu mã DMHC mới".\nLưu ý: Dữ liệu điền thông tin trên file phải là dạng text.';
    tvRow1.getCell(1).font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFCC0000' } };
    tvRow1.getCell(1).alignment = { vertical: 'middle', wrapText: true };
    tvRow1.height = 34;
    wsTv.mergeCells('A1:F1');

    const tvRow2 = wsTv.getRow(2);
    tvRow2.getCell(1).value = 'DANH SÁCH THÀNH VIÊN ( KHÔNG ĐƯỢC PHÉP ĐỂ TRỐNG NẾU CÓ THÔNG TIN CHỦ HỘ)';
    tvRow2.getCell(1).fill = TEAL_FILL;
    tvRow2.getCell(1).font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
    tvRow2.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' };
    wsTv.mergeCells('A2:L3');
    wsTv.getRow(2).height = 20;
    wsTv.getRow(3).height = 20;

    const tvHeaders4 = [
      'STT-HoSoNhanSu', 'Họ và tên', 'Mã số\nBHXH', 'Ngày sinh',
      'Giới tính\n(0 - Nam, 1 - Nữ)', 'Nơi cấp giấy khai sinh\n tỉnh, thành',
      'Nơi cấp giấy khai sinh\n xã, phường', 'Dân Tộc\n(Nhập theo link)',
      'Quốc tịch\n(Nhập theo link)', 'Mối quan hệ\n(Nhập theo link)',
      'Số CMND', 'Chỉ có năm sinh\n(0 - Đầy đủ, 1 - Tháng năm,2 - Năm)', '',
    ];
    const tvKeys5 = [
      'STT_HSNS', 'HoTen_TV', 'MaSoBHXH_TV', 'NgaySinh_TV', 'GioiTinh_TV',
      'TinhKhaiSinhId_TV', 'XaKhaiSinhId_TV', 'DanToc_TV', 'QuocTich_TV',
      'QuanHeId_TV', 'Cmnd_TV', 'ChiCoNamSinh_TV', 'KEY_Hosonhansu',
    ];

    const tvRow4 = wsTv.getRow(4);
    const tvRow5 = wsTv.getRow(5);
    tvRow4.height = 32;
    tvRow5.height = 22;
    for (let c = 1; c <= 13; c++) {
      const cell4 = tvRow4.getCell(c);
      if (c <= 12) {
        cell4.value = tvHeaders4[c - 1];
        cell4.fill = TEAL_FILL;
        cell4.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
        cell4.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
        cell4.border = THIN_BORDER;
      }

      const cell5 = tvRow5.getCell(c);
      cell5.value = tvKeys5[c - 1];
      cell5.numFmt = '@';
      cell5.fill = ORANGE_FILL;
      cell5.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF000000' } };
      cell5.alignment = { horizontal: 'center', vertical: 'middle' };
      cell5.border = THIN_BORDER;
    }

    records.forEach((rec, idx) => {
      const row = wsTv.getRow(6 + idx);
      row.height = 20;
      const maBhxh = (rec.ma_the_bhyt || '').trim();
      const ngaySinh = formatDateDDMMYYYY(rec.ngay_sinh);

      for (let c = 1; c <= 13; c++) {
        let val = '';
        if (c === 2) val = (rec.ho_ten || '').trim();
        else if (c === 3) val = maBhxh;
        else if (c === 4) val = ngaySinh;
        styleTextCell(row.getCell(c), val);
        if (c === 3 || c === 4) {
          row.getCell(c).alignment = { horizontal: 'center', vertical: 'middle' };
        }
      }
    });

    [14, 24, 15, 14, 16, 18, 18, 14, 14, 15, 15, 22, 16].forEach((w, i) => {
      wsTv.getColumn(i + 1).width = w;
      wsTv.getColumn(i + 1).numFmt = '@';
    });

    // =========================================================================
    // 3. CÁC SHEET DANH MỤC THAM CHIẾU
    // =========================================================================
    const wsQuocGia = wb.addWorksheet('DM Quốc Gia');
    wsQuocGia.getRow(1).getCell(2).value = 'Mã quốc gia';
    wsQuocGia.getRow(1).getCell(3).value = 'Tên Quốc gia/ Vùng lãnh thổ';
    [2, 3].forEach((c) => {
      const cell = wsQuocGia.getRow(1).getCell(c);
      cell.fill = TEAL_FILL;
      cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
      cell.border = THIN_BORDER;
    });
    styleTextCell(wsQuocGia.getRow(2).getCell(2), 'VN');
    styleTextCell(wsQuocGia.getRow(2).getCell(3), 'VIET NAM');
    wsQuocGia.getColumn(2).width = 15;
    wsQuocGia.getColumn(3).width = 32;

    const wsDanToc = wb.addWorksheet('Dân tộc');
    ['Mã Dân Tộc', 'Tên Dân Tộc'].forEach((h, i) => {
      const cell = wsDanToc.getRow(1).getCell(i + 1);
      cell.value = h;
      cell.fill = SUBHEADER_FILL;
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.border = THIN_BORDER;
    });
    DAN_TOC_ROWS.forEach(([id, name], idx) => {
      styleTextCell(wsDanToc.getRow(2 + idx).getCell(1), id);
      styleTextCell(wsDanToc.getRow(2 + idx).getCell(2), name);
    });
    wsDanToc.getColumn(1).width = 14;
    wsDanToc.getColumn(2).width = 24;

    const wsQuanHe = wb.addWorksheet('Mối quan hệ');
    ['Mã Mối quan hệ', 'Mối quan hệ'].forEach((h, i) => {
      const cell = wsQuanHe.getRow(1).getCell(i + 1);
      cell.value = h;
      cell.fill = SUBHEADER_FILL;
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.border = THIN_BORDER;
    });
    MOI_QUAN_HE_ROWS.forEach(([id, name], idx) => {
      styleTextCell(wsQuanHe.getRow(2 + idx).getCell(1), id);
      styleTextCell(wsQuanHe.getRow(2 + idx).getCell(2), name);
    });
    wsQuanHe.getColumn(1).width = 16;
    wsQuanHe.getColumn(2).width = 22;

    const wsDmhc = wb.addWorksheet('DMHC');
    wsDmhc.getRow(1).getCell(1).value = {
      text: 'Tra cứu danh mục hành chính, bệnh viện',
      hyperlink: 'http://viettel-ca.vn/download/soft/danh_muc_hanh_chinh.xlsx',
    };
    wsDmhc.getRow(1).getCell(1).font = { name: 'Calibri', size: 11, underline: true, color: { argb: 'FF0000FF' } };
    wsDmhc.getColumn(1).width = 45;

    const buffer = await wb.xlsx.writeBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${encodeURIComponent(fileName)}.xlsx"`,
      },
    });
  } catch (err: any) {
    console.error('Lỗi xuất file vBHXH:', err);
    return NextResponse.json({ error: err.message || 'Lỗi tạo file vBHXH' }, { status: 500 });
  }
}
