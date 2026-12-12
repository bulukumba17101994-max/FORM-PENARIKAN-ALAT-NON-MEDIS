import { PenarikanFormData } from '../types';

export const INDONESIAN_MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export const INDONESIAN_ROMAN_MONTHS = [
  'I', 'II', 'III', 'IV', 'V', 'VI',
  'VII', 'VIII', 'IX', 'X', 'XI', 'XII'
];

export function formatIndonesianDate(dateStr: string, city: string = 'Siwa'): string {
  if (!dateStr) return `${city}, -`;
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return `${city}, ${dateStr}`;
    const day = d.getDate();
    const month = INDONESIAN_MONTHS[d.getMonth()];
    const year = d.getFullYear();
    return `${city}, ${day} ${month} ${year}`;
  } catch {
    return `${city}, ${dateStr}`;
  }
}

export const STORAGE_KEY = 'rsud_siwa_penarikan_forms_v1';

export function getSavedForms(): PenarikanFormData[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as PenarikanFormData[];
  } catch (e) {
    console.error('Error loading saved forms:', e);
    return [];
  }
}

export function saveFormsToStorage(forms: PenarikanFormData[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(forms));
  } catch (e) {
    console.error('Error saving forms:', e);
  }
}

export function createInitialForm(): PenarikanFormData {
  const today = new Date().toISOString().split('T')[0];

  return {
    id: 'form-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9),
    city: 'Siwa',
    date: today,
    formattedDate: formatIndonesianDate(today, 'Siwa'),
    formTitle: 'FORM PENARIKAN ALAT NON MEDIS',
    submitter: {
      name: '',
      nip: '',
      unit: '',
      position: '',
      signature: ''
    },
    receiver: {
      name: '',
      nip: '',
      position: 'Petugas Sarpras / IPSRS',
      signature: ''
    },
    items: [
      {
        id: 'item-1',
        toolName: '',
        brand: '',
        serialNumber: '',
        reason: ''
      }
    ],
    status: 'Diajukan',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export function exportToCSV(forms: PenarikanFormData[]): void {
  if (!forms || forms.length === 0) {
    alert('Tidak ada data form untuk diekspor.');
    return;
  }

  const headers = [
    'Tanggal',
    'Nama Penyerah',
    'NIP Penyerah',
    'Unit',
    'Nama Alat',
    'Merek',
    'No Seri',
    'Keterangan',
    'Nama Penerima',
    'NIP Penerima',
    'Status'
  ];

  const rows: string[][] = [];

  forms.forEach(form => {
    form.items.forEach(item => {
      rows.push([
        `"${form.date || ''}"`,
        `"${form.submitter.name || ''}"`,
        `"${form.submitter.nip || ''}"`,
        `"${form.submitter.unit || ''}"`,
        `"${item.toolName || ''}"`,
        `"${item.brand || ''}"`,
        `"${item.serialNumber || ''}"`,
        `"${(item.reason || '').replace(/"/g, '""')}"`,
        `"${form.receiver.name || ''}"`,
        `"${form.receiver.nip || ''}"`,
        `"${form.status || ''}"`
      ]);
    });
  });

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + 
    [headers.join(';'), ...rows.map(e => e.join(';'))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Rekap_Penarikan_Alat_RSUD_Siwa_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
