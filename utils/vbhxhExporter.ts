import { VbhxhStudentRecord, validateVbhxhRecords } from './vbhxhConstants';

export type { VbhxhStudentRecord };
export { validateVbhxhRecords };

export async function exportToVbhxhExcel(records: VbhxhStudentRecord[], fileName: string) {
  const res = await fetch('/api/admin/export-vbhxh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ records, fileName }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody?.error || 'Không thể tạo file Excel vBHXH');
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileName}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
