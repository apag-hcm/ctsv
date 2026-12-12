'use client';

import React from 'react';

interface FooterProps {
  namHoc?: string;
  hotline?: string;
}

export default function Footer({
  namHoc = '2027',
  hotline = '0905.865.919',
}: FooterProps) {
  return (
    <footer className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 py-5 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-800 text-center web-ui-only mt-auto transition-colors">
      <div className="max-w-6xl mx-auto space-y-1.5 text-xs">
        <div className="font-bold text-xs sm:text-sm text-[#0E1E45] dark:text-slate-100 uppercase">
          PHÂN HIỆU HỌC VIỆN HÀNH CHÍNH VÀ QUẢN TRỊ CÔNG TẠI TP. HỒ CHÍ MINH
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs">
          Số 10, đường 3/2, Phường Hòa Hưng, Quận 10, TP.HCM • Hotline KTX:{' '}
          <strong className="text-[#8B0000] dark:text-amber-400 font-mono">{hotline}</strong>
        </p>
        <div className="text-[11px] text-slate-400 dark:text-slate-500">
          © {namHoc} APAG Phân hiệu TP. Hồ Chí Minh.
        </div>
      </div>
    </footer>
  );
}
