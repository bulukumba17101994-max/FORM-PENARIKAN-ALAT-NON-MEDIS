import React, { useState } from 'react';
import { 
  PenarikanFormData, 
  RSUD_SIWA_UNITS, 
  COMMON_NON_MEDIS_TOOLS, 
  COMMON_DAMAGE_REASONS,
  FormItem 
} from '../types';
import { formatIndonesianDate } from '../utils/formatters';
import { SignaturePadModal } from './SignaturePadModal';
import { 
  User, 
  Building2, 
  Wrench, 
  Calendar, 
  Plus, 
  Trash2, 
  PenTool, 
  Save, 
  Eye, 
  Sparkles, 
  RotateCcw,
  CheckCircle2,
  FileCheck,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FormInputProps {
  formData: PenarikanFormData;
  onChange: (updated: PenarikanFormData) => void;
  onSave: () => void;
  onPreview: () => void;
}

export const FormInput: React.FC<FormInputProps> = ({
  formData,
  onChange,
  onSave,
  onPreview
}) => {
  const [signatureModal, setSignatureModal] = useState<{
    isOpen: boolean;
    target: 'submitter' | 'receiver';
    title: string;
  }>({
    isOpen: false,
    target: 'submitter',
    title: 'Tanda Tangan Penyerah'
  });

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Update top-level field
  const handleFieldChange = (field: keyof PenarikanFormData, value: any) => {
    const updated = { ...formData, [field]: value };
    if (field === 'date' || field === 'city') {
      updated.formattedDate = formatIndonesianDate(
        field === 'date' ? value : formData.date,
        field === 'city' ? value : formData.city
      );
    }
    onChange(updated);
  };

  // Update submitter info
  const handleSubmitterChange = (field: keyof typeof formData.submitter, value: string) => {
    onChange({
      ...formData,
      submitter: {
        ...formData.submitter,
        [field]: value
      }
    });
  };

  // Update receiver info
  const handleReceiverChange = (field: keyof typeof formData.receiver, value: string) => {
    onChange({
      ...formData,
      receiver: {
        ...formData.receiver,
        [field]: value
      }
    });
  };

  // Item updates
  const handleItemChange = (index: number, field: keyof FormItem, value: string) => {
    const updatedItems = [...formData.items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };
    onChange({
      ...formData,
      items: updatedItems
    });
  };

  const addItem = () => {
    const newItem: FormItem = {
      id: 'item-' + Date.now(),
      toolName: '',
      brand: '',
      serialNumber: '',
      reason: ''
    };
    onChange({
      ...formData,
      items: [...formData.items, newItem]
    });
  };

  const removeItem = (index: number) => {
    if (formData.items.length <= 1) return;
    const updatedItems = formData.items.filter((_, i) => i !== index);
    onChange({
      ...formData,
      items: updatedItems
    });
  };

  const handleOpenSignature = (target: 'submitter' | 'receiver') => {
    setSignatureModal({
      isOpen: true,
      target,
      title: target === 'submitter' ? 'Tanda Tangan Yang Menyerahkan' : 'Tanda Tangan Yang Menerima (Sarpras/IPSRS)'
    });
  };

  const handleSaveSignature = (dataUrl: string) => {
    if (signatureModal.target === 'submitter') {
      handleSubmitterChange('signature', dataUrl);
    } else {
      handleReceiverChange('signature', dataUrl);
    }
  };

  const handleFillDemo = () => {
    const today = new Date().toISOString().split('T')[0];
    onChange({
      ...formData,
      date: today,
      city: 'Siwa',
      formattedDate: formatIndonesianDate(today, 'Siwa'),
      submitter: {
        name: 'Andi Nurhaliza, S.Kep., Ns.',
        nip: '19890412 201403 2 004',
        unit: 'Instalasi Gawat Darurat (IGD)',
        position: 'Kepala Ruangan IGD',
        signature: formData.submitter.signature
      },
      receiver: {
        name: 'Muhammad Fadli, A.Md.T.',
        nip: '19920815 201902 1 003',
        position: 'Petugas Sarpras / Teknisi IPSRS',
        signature: formData.receiver.signature
      },
      items: [
        {
          id: 'item-demo-1',
          toolName: 'Air Conditioner (AC) Split 1.5 PK',
          brand: 'Panasonic Inverter EcoNavi',
          serialNumber: 'SN-PANA-2021-IGD-09',
          reason: 'Tidak dingin, kompresor outdoor berdengung keras dan freon terindikasi bocor'
        }
      ],
      status: 'Diajukan'
    });
  };

  const validateForm = (): boolean => {
    const errors: string[] = [];
    if (!formData.submitter.name.trim()) errors.push('Nama Penyerah wajib diisi');
    if (!formData.submitter.unit.trim()) errors.push('Unit / Ruangan wajib diisi');
    
    formData.items.forEach((item, i) => {
      if (!item.toolName.trim()) errors.push(`Nama Alat pada item #${i + 1} wajib diisi`);
      if (!item.reason.trim()) errors.push(`Keterangan / Alasan pada item #${i + 1} wajib diisi`);
    });

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    onSave();
    setSaveSuccess(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setSaveSuccess(false);
    }, 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Banner with Quick Actions */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-5 sm:p-6 rounded-2xl shadow-md border border-emerald-800/40 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold uppercase tracking-wider">
                RSUD SIWA WAJO
              </span>
              <span className="text-xs text-slate-300">E-Form Resmi</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Form Penginputan Penarikan Alat Non-Medis
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl">
              Isi data penarikan / pengembalian inventaris alat non-medis unit kerja UPTD RSUD Siwa secara lengkap untuk pencetakan dokumen resmi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3.5 py-2 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-xs border border-white/15 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Isi form dengan contoh data cepat"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Contoh Data</span>
            </button>
            <button
              type="button"
              onClick={onPreview}
              className="px-4 py-2 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Lihat Dokumen</span>
            </button>
          </div>
        </div>
      </div>

      {/* Validation Alert */}
      {validationErrors.length > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="font-semibold">Mohon lengkapi kolom yang wajib diisi:</p>
            <ul className="list-disc list-inside space-y-0.5 text-rose-700">
              {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Save Success Alert */}
      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 animate-in fade-in duration-300">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Formulir berhasil disimpan ke riwayat dan siap dicetak!</span>
          </div>
          <button
            type="button"
            onClick={onPreview}
            className="text-xs font-bold text-emerald-800 underline hover:text-emerald-950"
          >
            Lihat Dokumen &rarr;
          </button>
        </div>
      )}

      <form onSubmit={handleSaveForm} className="space-y-6">
        {/* Section 1: Meta Surat & Tanggal */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-800">
                Informasi Dokumen & Tanggal
              </h3>
              <p className="text-xs text-slate-500">Nomor formulir dan tanggal pengembalian resmi</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Kota / Lokasi Dokumen
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                placeholder="Siwa"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tanggal Pengembalian
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Tercetak: <span className="font-semibold text-emerald-800">{formData.formattedDate}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Yang Bertanda Tangan Dibawah Ini (Yang Menyerahkan) */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800">
                  Data Yang Menyerahkan (Pemohon / Unit)
                </h3>
                <p className="text-xs text-slate-500">Pegawai atau penanggung jawab ruangan yang mengembalikan alat</p>
              </div>
            </div>
            <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              Pihak I
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Lengkap & Gelar <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.submitter.name}
                  onChange={(e) => handleSubmitterChange('name', e.target.value)}
                  placeholder="Contoh: Ns. Hj. St. Maryam, S.Kep"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                NIP / NRPTT / NIK
              </label>
              <input
                type="text"
                value={formData.submitter.nip}
                onChange={(e) => handleSubmitterChange('nip', e.target.value)}
                placeholder="Contoh: 19850614 201001 2 023 atau '-'"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Unit / Ruangan <span className="text-rose-500">*</span>
              </label>
              <div className="space-y-2">
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.submitter.unit}
                    onChange={(e) => handleSubmitterChange('unit', e.target.value)}
                    placeholder="Ketik atau pilih unit di bawah..."
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                  />
                </div>

                {/* Quick Unit Presets */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[11px] text-slate-400 self-center mr-1">Pilih cepat:</span>
                  {RSUD_SIWA_UNITS.slice(0, 8).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => handleSubmitterChange('unit', unit)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        formData.submitter.unit === unit
                          ? 'bg-emerald-600 text-white border-emerald-600 font-medium'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {unit.split('(')[0].replace('Ruang Perawatan ', 'R. ')}
                    </button>
                  ))}
                  <select
                    onChange={(e) => e.target.value && handleSubmitterChange('unit', e.target.value)}
                    value=""
                    className="text-[11px] px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 cursor-pointer"
                  >
                    <option value="">Unit Lainnya...</option>
                    {RSUD_SIWA_UNITS.slice(8).map((unit) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submitter Signature Box */}
            <div className="sm:col-span-2 pt-2">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-slate-800">Tanda Tangan Penyerah</span>
                  <p className="text-[11px] text-slate-500">
                    {formData.submitter.signature 
                      ? 'Tanda tangan digital sudah terpasang' 
                      : 'Opsional: Bubuhkan tanda tangan digital sekarang'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {formData.submitter.signature ? (
                    <div className="flex items-center gap-2">
                      <img 
                        src={formData.submitter.signature} 
                        alt="TTD" 
                        className="h-9 w-20 object-contain bg-white rounded border border-slate-200 p-1"
                      />
                      <button
                        type="button"
                        onClick={() => handleSubmitterChange('signature', '')}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                        title="Hapus tanda tangan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handleOpenSignature('submitter')}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <PenTool className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{formData.submitter.signature ? 'Ubah TTD' : 'Gores Tanda Tangan'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Data Alat Yang Dikembalikan */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800">
                  Data Alat Yang Dikembalikan
                </h3>
                <p className="text-xs text-slate-500">
                  Rincian alat non-medis (Nama alat, merek, no seri, serta alasan/keterangan kerusakan)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={addItem}
              className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Alat</span>
            </button>
          </div>

          <div className="space-y-4">
            {formData.items.map((item, index) => (
              <div
                key={item.id || index}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Informasi Alat #{index + 1}
                    </span>
                  </div>

                  {formData.items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs transition-colors flex items-center gap-1"
                      title="Hapus baris alat ini"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Hapus</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nama Alat <span className="text-rose-500">*</span>
                    </label>
                    <div className="space-y-1.5">
                      <div className="relative">
                        <Wrench className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={item.toolName}
                          onChange={(e) => handleItemChange(index, 'toolName', e.target.value)}
                          placeholder="Contoh: Komputer PC All-in-One / Air Conditioner (AC)"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                        />
                      </div>

                      {/* Tool suggestions */}
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        <span className="text-[10.5px] text-slate-400 self-center">Pilihan cepat:</span>
                        {COMMON_NON_MEDIS_TOOLS.slice(0, 5).map((tool) => (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => handleItemChange(index, 'toolName', tool)}
                            className="text-[10.5px] px-2 py-0.5 rounded bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-slate-200 transition-colors"
                          >
                            {tool.split('/')[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Merek / Tipe / Brand
                    </label>
                    <input
                      type="text"
                      value={item.brand}
                      onChange={(e) => handleItemChange(index, 'brand', e.target.value)}
                      placeholder="Contoh: Daikin / HP / Sharp / Epson"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nomor Seri / No. Inventaris (SN)
                    </label>
                    <input
                      type="text"
                      value={item.serialNumber}
                      onChange={(e) => handleItemChange(index, 'serialNumber', e.target.value)}
                      placeholder="Contoh: SN-849202 atau No. Inv 02.04.01.2023"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-mono"
                    />
                  </div>

                  <div className="sm:col-span-2 pt-2 border-t border-slate-100 mt-1">
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-slate-800">
                        Dikarenakan alat non-medis tersebut :
                      </span>
                    </div>

                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Keterangan <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={item.reason}
                      onChange={(e) => handleItemChange(index, 'reason', e.target.value)}
                      placeholder="Ketik keterangan di sini (contoh: Mati total, kabel power putus, kompresor tidak berfungsi normal, atau rusak)..."
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all resize-y"
                    />

                    {/* Quick reason badges */}
                    <div className="flex flex-wrap gap-1 pt-1.5">
                      <span className="text-[10.5px] text-slate-400 self-center">Pilihan cepat:</span>
                      {COMMON_DAMAGE_REASONS.slice(0, 4).map((reason) => (
                        <button
                          key={reason}
                          type="button"
                          onClick={() => handleItemChange(index, 'reason', reason)}
                          className="text-[10.5px] px-2 py-0.5 rounded bg-white hover:bg-amber-50 text-slate-600 hover:text-amber-800 border border-slate-200 transition-colors"
                        >
                          {reason.split('/')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Data Yang Menerima (Sarpras / IPSRS) */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
                4
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800">
                  Data Yang Menerima (Sarpras / IPSRS / Pengurus Barang)
                </h3>
                <p className="text-xs text-slate-500">Petugas yang menerima pengembalian alat di unit sarana/aset</p>
              </div>
            </div>
            <span className="text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
              Pihak II
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Penerima
              </label>
              <input
                type="text"
                value={formData.receiver.name}
                onChange={(e) => handleReceiverChange('name', e.target.value)}
                placeholder="Contoh: Muhammad Fadli, A.Md.T"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                NIP Penerima
              </label>
              <input
                type="text"
                value={formData.receiver.nip}
                onChange={(e) => handleReceiverChange('nip', e.target.value)}
                placeholder="Contoh: 19920815 201902 1 003"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-mono"
              />
            </div>

            {/* Receiver Signature Box */}
            <div className="sm:col-span-2 pt-1">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-slate-800">Tanda Tangan Penerima</span>
                  <p className="text-[11px] text-slate-500">
                    {formData.receiver.signature 
                      ? 'Tanda tangan digital penerima terpasang' 
                      : 'Bisa ditandatangani digital sekarang atau manual saat serah terima cetak'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {formData.receiver.signature ? (
                    <div className="flex items-center gap-2">
                      <img 
                        src={formData.receiver.signature} 
                        alt="TTD Penerima" 
                        className="h-9 w-20 object-contain bg-white rounded border border-slate-200 p-1"
                      />
                      <button
                        type="button"
                        onClick={() => handleReceiverChange('signature', '')}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                        title="Hapus tanda tangan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handleOpenSignature('receiver')}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <PenTool className="w-3.5 h-3.5 text-blue-600" />
                    <span>{formData.receiver.signature ? 'Ubah TTD' : 'Gores Tanda Tangan'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Status Pengajuan */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Status Pengajuan Dokumen
            </label>
            <p className="text-xs text-slate-500">Atur status pengawasan fisik alat dan tindak lanjut</p>
          </div>

          <div className="flex items-center gap-2">
            {(['Diajukan', 'Diterima', 'Proses Tindak Lanjut', 'Selesai'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => handleFieldChange('status', st)}
                className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all cursor-pointer ${
                  formData.status === st
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Floating Bar / Submit */}
        <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500 hidden sm:block">
            Pastikan nama unit dan alat sudah sesuai inventaris RSUD Siwa.
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onPreview}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Pratinjau Cetak</span>
            </button>

            <button
              type="submit"
              className="flex-1 sm:flex-initial px-6 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Formulir</span>
            </button>
          </div>
        </div>
      </form>

      {/* Signature Modal */}
      <SignaturePadModal
        isOpen={signatureModal.isOpen}
        onClose={() => setSignatureModal({ ...signatureModal, isOpen: false })}
        onSave={handleSaveSignature}
        title={signatureModal.title}
        initialSignature={
          signatureModal.target === 'submitter' 
            ? formData.submitter.signature 
            : formData.receiver.signature
        }
      />
    </div>
  );
};
