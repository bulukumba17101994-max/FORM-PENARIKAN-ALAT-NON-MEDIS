export interface FormItem {
  id: string;
  toolName: string;
  brand: string;
  serialNumber: string;
  reason: string; // Alasan/Keterangan mengapa dikembalikan
}

export interface SubmitterInfo {
  name: string;
  nip: string;
  unit: string;
  position?: string;
  signature?: string; // Base64 data URL
}

export interface ReceiverInfo {
  name: string;
  nip: string;
  position?: string;
  signature?: string; // Base64 data URL
}

export type FormStatus = 'Diajukan' | 'Diterima' | 'Proses Tindak Lanjut' | 'Selesai' | 'Ditolak';

export interface PenarikanFormData {
  id: string;
  city: string; // Default: 'Siwa'
  date: string; // YYYY-MM-DD
  formattedDate: string; // e.g. "Siwa, 20 Agustus 2026"
  formTitle: string; // Default: "FORM PENARIKAN ALAT NON MEDIS"
  submitter: SubmitterInfo;
  receiver: ReceiverInfo;
  items: FormItem[];
  status: FormStatus;
  createdAt: string;
  updatedAt: string;
}

export const RSUD_SIWA_UNITS = [
  'Instalasi Gawat Darurat (IGD)',
  'Instalasi Rawat Inap (IRNA)',
  'Ruang Perawatan Mawar',
  'Ruang Perawatan Melati',
  'Ruang Perawatan Dahlia',
  'Ruang Perawatan VIP',
  'Instalasi Rawat Jalan (Poliklinik)',
  'Poli Penyakit Dalam',
  'Poli Anak',
  'Poli Bedah',
  'Poli Kebidanan & Kandungan (Obgyn)',
  'Poli Gigi & Mulut',
  'Poli Saraf',
  'Poli Mata',
  'Intensive Care Unit (ICU)',
  'Kamar Operasi / Bedah Sentral (IBS)',
  'Kamar Bersalin (VK / PONEK)',
  'Instalasi Laboratorium',
  'Instalasi Radiologi',
  'Instalasi Farmasi',
  'Instalasi Gizi',
  'Instalasi Pemeliharaan Sarana RS (IPSRS)',
  'Instalasi Rekam Medis',
  'Instalasi CSSD & Laundry',
  'Bagian Tata Usaha (TU) & Kepegawaian',
  'Bagian Keuangan & Perencanaan',
  'Bagian Sarana & Prasarana / Logistik',
  'Unit SIMRS & IT',
  'Unit Pengurus Barang / Aset',
  'Unit Sanitasi & Kesehatan Lingkungan',
  'Lainnya / Unit Khusus'
] as const;

export const COMMON_NON_MEDIS_TOOLS = [
  'Air Conditioner (AC) Split',
  'Komputer PC / Desktop All-in-One',
  'Laptop / Notebook',
  'Printer / Scanner / Mesin Fotokopi',
  'Uninterruptible Power Supply (UPS)',
  'Lemari Pasien / Bedside Cabinet',
  'Ranjang Pasien / Bed Pasien Manual',
  'Meja Periksa / Meja Tindakan Non-Medis',
  'Kursi Roda Standar',
  'Brankar / Kereta Dorong Pasien',
  'Tiang Infus Roda',
  'Kulkas Penyimpan / Kulkas Non-Medis',
  'Dispenser Air Minum',
  'Mesin Cuci Laundry Hospital',
  'Mesin Pengering Laundry',
  'Genset / Generator Set',
  'Kipas Angin Dinding / Berdiri',
  'Lampu Tindakan Non-Medis / Lampu Ruangan',
  'Lemari Arsip / Filing Cabinet',
  'Meja Kerja & Kursi Kantor',
  'Papan Tulis / Whiteboard Ruangan',
  'CCTV Camera / DVR System',
  'Router WiFi / Switch Hub Jaringan',
  'Exhaust Fan / Ventilasi',
  'Stabilizer Listrik / AVR',
  'Pompa Air / Mesin Water Heater',
  'Troli Makanan / Troli Linen'
] as const;

export const COMMON_DAMAGE_REASONS = [
  'Mati total / Tidak mau menyala sama sekali',
  'Komponen rusak / Pecah fisik',
  'Tidak dingin / Freon bocor (AC / Kulkas)',
  'Sering restart / Eror sistem (Komputer)',
  'Hasil cetak bergaris / Paper jam berulang (Printer)',
  'Roda macet / Patah / Tidak stabil',
  'Baterai drop / Tidak menyimpan daya (UPS / Laptop)',
  'Tidak digunakan lagi di unit ini (Mutasi / Pengurangan unit)',
  'Penggantian unit baru dari Sarpras',
  'Perlu perbaikan berkala oleh teknisi IPSRS',
  'Korsleting listrik / Bau gosong',
  'Kunci / Engsel pintu rusak (Lemari / Pintu)',
  'Lainnya (Tulis keterangan detail)'
] as const;
