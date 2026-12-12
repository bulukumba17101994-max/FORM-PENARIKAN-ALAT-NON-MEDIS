import React, { useState, useMemo } from 'react';
import { PenarikanFormData, FormStatus } from '../types';
import { exportToCSV } from '../utils/formatters';
import { 
  Search, 
  Filter, 
  FileText, 
  Printer, 
  Trash2, 
  Edit3, 
  Copy, 
  Download, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Building2,
  Calendar,
  Layers,
  ChevronRight,
  Plus
} from 'lucide-react';

interface HistoryListProps {
  forms: PenarikanFormData[];
  onSelectForm: (form: PenarikanFormData) => void;
  onEditForm: (form: PenarikanFormData) => void;
  onDeleteForm: (formId: string) => void;
  onDuplicateForm: (form: PenarikanFormData) => void;
  onCreateNew: () => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({
  forms,
  onSelectForm,
  onEditForm,
  onDeleteForm,
  onDuplicateForm,
  onCreateNew
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  // Extract unique units for filter
  const uniqueUnits = useMemo(() => {
    const set = new Set<string>();
    forms.forEach(f => {
      if (f.submitter.unit) set.add(f.submitter.unit);
    });
    return Array.from(set).sort();
  }, [forms]);

  // Filtered list
  const filteredForms = useMemo(() => {
    return forms.filter(form => {
      const q = searchQuery.toLowerCase();
      const matchSearch = 
        !searchQuery ||
        form.submitter.name.toLowerCase().includes(q) ||
        form.submitter.unit.toLowerCase().includes(q) ||
        form.items.some(it => 
          it.toolName.toLowerCase().includes(q) || 
          it.brand.toLowerCase().includes(q) || 
          it.serialNumber.toLowerCase().includes(q) ||
          it.reason.toLowerCase().includes(q)
        );

      const matchUnit = selectedUnit === 'ALL' || form.submitter.unit === selectedUnit;
      const matchStatus = selectedStatus === 'ALL' || form.status === selectedStatus;

      return matchSearch && matchUnit && matchStatus;
    });
  }, [forms, searchQuery, selectedUnit, selectedStatus]);

  // Statistics
  const stats = useMemo(() => {
    const total = forms.length;
    const diajukan = forms.filter(f => f.status === 'Diajukan').length;
    const proses = forms.filter(f => f.status === 'Proses Tindak Lanjut' || f.status === 'Diterima').length;
    const selesai = forms.filter(f => f.status === 'Selesai').length;
    return { total, diajukan, proses, selesai };
  }, [forms]);

  const getStatusBadge = (status: FormStatus) => {
    switch (status) {
      case 'Selesai':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Selesai
          </span>
        );
      case 'Proses Tindak Lanjut':
      case 'Diterima':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3" />
            {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            <AlertCircle className="w-3 h-3" />
            Diajukan
          </span>
        );
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header & Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Total Arsip Form</span>
            <Layers className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{stats.total}</p>
          <span className="text-[11px] text-slate-400">Seluruh dokumen penarikan</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Menunggu Respon</span>
            <AlertCircle className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-blue-700">{stats.diajukan}</p>
          <span className="text-[11px] text-slate-400">Pengajuan baru unit</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Dalam Proses</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-amber-700">{stats.proses}</p>
          <span className="text-[11px] text-slate-400">Pemeriksaan / Servis IPSRS</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Selesai / Tuntas</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700">{stats.selesai}</p>
          <span className="text-[11px] text-slate-400">Selesai ditindaklanjuti</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari no form, unit, nama alat, pegawai..."
              className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
            <button
              onClick={() => exportToCSV(forms)}
              disabled={forms.length === 0}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Excel/CSV</span>
            </button>

            <button
              onClick={onCreateNew}
              className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Input Form Baru</span>
            </button>
          </div>
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-400 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>

          <select
            value={selectedUnit}
            onChange={(e) => setSelectedUnit(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
          >
            <option value="ALL">Semua Unit ({forms.length})</option>
            {uniqueUnits.map(unit => (
              <option key={unit} value={unit}>{unit}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
          >
            <option value="ALL">Semua Status</option>
            <option value="Diajukan">Diajukan</option>
            <option value="Diterima">Diterima</option>
            <option value="Proses Tindak Lanjut">Proses Tindak Lanjut</option>
            <option value="Selesai">Selesai</option>
          </select>

          {(searchQuery || selectedUnit !== 'ALL' || selectedStatus !== 'ALL') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedUnit('ALL');
                setSelectedStatus('ALL');
              }}
              className="text-emerald-700 hover:text-emerald-900 text-xs font-medium ml-auto"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* List / Table of Forms */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        {filteredForms.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Belum Ada Formulir Terdata</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                {forms.length === 0 
                  ? 'Mulai input form penarikan alat non-medis untuk unit RSUD Siwa sekarang.'
                  : 'Tidak ditemukan dokumen yang cocok dengan filter pencarian.'}
              </p>
            </div>
            {forms.length === 0 && (
              <button
                onClick={onCreateNew}
                className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Buat Form Pertama</span>
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredForms.map((form) => (
              <div
                key={form.id}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Left details */}
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {getStatusBadge(form.status)}
                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      {form.formattedDate}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900 pt-0.5">
                    <Building2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span className="truncate">{form.submitter.unit || 'Unit Tidak Ditentukan'}</span>
                    <span className="text-slate-400 font-normal">• Penyerah: {form.submitter.name || '-'}</span>
                  </div>

                  {/* Items summary */}
                  <div className="text-xs text-slate-600 bg-slate-50/70 p-2 rounded-lg border border-slate-100">
                    <span className="font-medium text-slate-700">Daftar Alat: </span>
                    {form.items.map((it, idx) => (
                      <span key={it.id || idx}>
                        {idx > 0 && ', '}
                        <strong className="text-slate-900">{it.toolName || 'Alat'}</strong>
                        {it.brand ? ` (${it.brand})` : ''}
                        {it.reason ? ` - Keterangan: ${it.reason}` : ''}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => onSelectForm(form)}
                    className="px-3.5 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                    title="Buka dan Cetak Dokumen"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak</span>
                  </button>

                  <button
                    onClick={() => onEditForm(form)}
                    className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 rounded-xl transition-colors"
                    title="Edit Dokumen"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDuplicateForm(form)}
                    className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 rounded-xl transition-colors"
                    title="Duplikasi Dokumen"
                  >
                    <Copy className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`Yakin ingin menghapus form dari unit ${form.submitter.unit || 'terpilih'}?`)) {
                        onDeleteForm(form.id);
                      }
                    }}
                    className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors"
                    title="Hapus Form"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
