import React, { useState, useEffect } from 'react';
import { PenarikanFormData } from './types';
import { 
  getSavedForms, 
  saveFormsToStorage, 
  createInitialForm 
} from './utils/formatters';
import { Navbar } from './components/Navbar';
import { FormInput } from './components/FormInput';
import { OfficialDocumentView } from './components/OfficialDocumentView';
import { HistoryList } from './components/HistoryList';
import { 
  FileText, 
  PenSquare, 
  History as HistoryIcon, 
  HelpCircle,
  Building2,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [forms, setForms] = useState<PenarikanFormData[]>([]);
  const [currentForm, setCurrentForm] = useState<PenarikanFormData>(createInitialForm());
  const [activeTab, setActiveTab] = useState<'form' | 'preview' | 'history'>('form');
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    const saved = getSavedForms();
    if (saved && saved.length > 0) {
      setForms(saved);
      // If there is existing saved data, we can start with the latest or fresh form
    }
  }, []);

  // Save changes to current form and add to storage
  const handleSaveForm = () => {
    const existingIndex = forms.findIndex(f => f.id === currentForm.id);
    let updatedForms: PenarikanFormData[];

    const updatedCurrent = {
      ...currentForm,
      updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      updatedForms = [...forms];
      updatedForms[existingIndex] = updatedCurrent;
    } else {
      updatedForms = [updatedCurrent, ...forms];
    }

    setForms(updatedForms);
    saveFormsToStorage(updatedForms);
    setCurrentForm(updatedCurrent);
  };

  const handleCreateNew = () => {
    const newForm = createInitialForm();
    setCurrentForm(newForm);
    setActiveTab('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectForm = (form: PenarikanFormData) => {
    setCurrentForm(form);
    setActiveTab('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditForm = (form: PenarikanFormData) => {
    setCurrentForm(form);
    setActiveTab('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteForm = (formId: string) => {
    const updated = forms.filter(f => f.id !== formId);
    setForms(updated);
    saveFormsToStorage(updated);
    if (currentForm.id === formId) {
      setCurrentForm(createInitialForm());
    }
  };

  const handleDuplicateForm = (form: PenarikanFormData) => {
    const duplicated: PenarikanFormData = {
      ...form,
      id: 'form-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [duplicated, ...forms];
    setForms(updated);
    saveFormsToStorage(updated);
    setCurrentForm(duplicated);
    setActiveTab('form');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNewForm={handleCreateNew}
        hasItemsInHistory={forms.length > 0}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === 'form' && (
          <FormInput
            formData={currentForm}
            onChange={setCurrentForm}
            onSave={handleSaveForm}
            onPreview={() => {
              handleSaveForm();
              setActiveTab('preview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'preview' && (
          <OfficialDocumentView
            formData={currentForm}
            onEdit={() => {
              setActiveTab('form');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'history' && (
          <HistoryList
            forms={forms}
            onSelectForm={handleSelectForm}
            onEditForm={handleEditForm}
            onDeleteForm={handleDeleteForm}
            onDuplicateForm={handleDuplicateForm}
            onCreateNew={handleCreateNew}
          />
        )}
      </main>

      {/* Footer (Hidden in Print) */}
      <footer className="no-print border-t border-slate-200 bg-white py-6 mt-12 text-slate-500 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>
              UPTD Rumah Sakit Umum Daerah Siwa • Dinas Kesehatan Kabupaten Wajo
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={() => setShowGuideModal(true)}
              className="hover:text-emerald-700 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Petunjuk Penggunaan</span>
            </button>
            <span>•</span>
            <span>Jln. Andi Djaja No. 01 Siwa</span>
          </div>
        </div>
      </footer>

      {/* Petunjuk Penggunaan Modal */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-800 text-base">
                  Petunjuk Penggunaan Form
                </h3>
              </div>
              <button
                onClick={() => setShowGuideModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200/70">
                <strong>Format Dokumen:</strong> Format surat dan tata letak kop dokumen disesuaikan 100% dengan standar surat resmi UPTD RSUD Siwa Kabupaten Wajo.
              </div>

              <ol className="list-decimal list-inside space-y-2 text-slate-700">
                <li>
                  <strong>Isi Data Pemohon:</strong> Masukkan Nama, NIP, serta Unit/Ruangan pengirim.
                </li>
                <li>
                  <strong>Rincian Alat:</strong> Tuliskan nama alat non-medis, merek/tipe, nomor seri (SN), dan alasan pengembalian/kerusakan.
                </li>
                <li>
                  <strong>Tanda Tangan Digital:</strong> Anda dapat langsung membubuhkan tanda tangan/paraf digital di layar smartphone atau mouse PC.
                </li>
                <li>
                  <strong>Cetak / Simpan PDF:</strong> Buka tab <em>Pratinjau & Cetak</em> lalu klik <strong>Cetak / Simpan PDF</strong> untuk mencetak dokumen format A4.
                </li>
                <li>
                  <strong>Ekspor Rekap:</strong> Pada tab <em>Riwayat Data</em>, seluruh rekaman penarikan alat dapat diekspor ke format Excel / CSV.
                </li>
              </ol>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowGuideModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors"
              >
                Mengerti & Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
