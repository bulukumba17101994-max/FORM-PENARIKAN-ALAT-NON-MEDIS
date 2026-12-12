import React from 'react';
import { PenarikanFormData } from '../types';
import { HeaderKop } from './HeaderKop';
import { Printer, Download, FileText, CheckCircle2, Edit3, Share2, Copy } from 'lucide-react';
import { LOGO_BASE64 } from '../assets/logoBase64';

interface OfficialDocumentViewProps {
  formData: PenarikanFormData;
  onEdit?: () => void;
}

export const OfficialDocumentView: React.FC<OfficialDocumentViewProps> = ({ formData, onEdit }) => {
  const handlePrint = () => {
    // Generate clean printable iframe document to ensure 100% fidelity in iframe & browser
    const printableElement = document.getElementById('printable-document');
    if (!printableElement) {
      window.print();
      return;
    }

    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    document.body.appendChild(printFrame);

    const frameDoc = printFrame.contentWindow?.document || printFrame.contentDocument;
    if (!frameDoc) {
      window.print();
      return;
    }

    frameDoc.open();
    frameDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${formData.formTitle || 'Form Penarikan Alat'} - ${formData.submitter.unit || 'RSUD Siwa'}</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 1.5cm 2cm 2cm 2cm;
            }
            * {
              box-sizing: border-box;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
              color-adjust: exact !important;
            }
            body {
              margin: 0;
              padding: 0;
              color: #000000;
              background: #ffffff;
              font-family: 'Times New Roman', Times, serif;
              line-height: 1.4;
            }
            .kop-container {
              width: 100%;
              text-align: center;
              margin-bottom: 8px;
            }
            .kop-table {
              width: 100%;
              border-collapse: collapse;
            }
            .kop-logo {
              width: 85px;
              text-align: center;
              vertical-align: middle;
            }
            .kop-text {
              text-align: center;
              vertical-align: middle;
              font-family: Arial, Helvetica, sans-serif;
            }
            .kop-t1 {
              font-size: 13pt;
              font-weight: bold;
              text-transform: uppercase;
              line-height: 1.15;
            }
            .kop-t2 {
              font-size: 13pt;
              font-weight: bold;
              text-transform: uppercase;
              line-height: 1.15;
              margin-top: 2px;
            }
            .kop-t3 {
              font-size: 14.5pt;
              font-weight: bold;
              text-transform: uppercase;
              line-height: 1.15;
              margin-top: 2px;
            }
            .kop-t4 {
              font-size: 7.2pt;
              font-weight: bold;
              font-style: italic;
              line-height: 1.15;
              margin-top: 3px;
              white-space: nowrap;
            }
            .kop-t5 {
              font-size: 7.0pt;
              font-weight: bold;
              font-style: italic;
              line-height: 1.15;
              margin-top: 1.5px;
              white-space: nowrap;
            }
            .kop-lines {
              margin-top: 6px;
              margin-bottom: 20px;
            }
            .line-thin {
              width: 100%;
              border-top: 0.75pt solid #000000;
              height: 0;
            }
            .line-thick {
              width: 100%;
              border-top: 2.5pt solid #000000;
              height: 0;
              margin-top: 1.5pt;
              margin-bottom: 1.5pt;
            }
            .doc-title {
              text-align: center;
              font-size: 13pt;
              font-weight: bold;
              text-transform: uppercase;
              margin-top: 16px;
              margin-bottom: 22px;
              font-family: 'Times New Roman', Times, serif;
            }
            .section-label {
              font-size: 11pt;
              margin-bottom: 6px;
              font-weight: normal;
            }
            .data-table {
              width: 100%;
              border-collapse: collapse;
              margin-left: 20px;
              margin-bottom: 12px;
              font-size: 11pt;
            }
            .data-table td {
              padding: 2px 0;
              vertical-align: top;
            }
            .col-label {
              width: 130px;
            }
            .col-colon {
              width: 18px;
            }
            .item-block {
              margin-bottom: 12px;
            }
            .item-num {
              font-weight: bold;
              font-size: 10.5pt;
              margin-bottom: 4px;
            }
            .reason-label {
              font-size: 11pt;
              margin-top: 6px;
              margin-bottom: 4px;
            }
            .closing-text {
              font-size: 11pt;
              margin-top: 18px;
              margin-bottom: 20px;
            }
            .date-place {
              text-align: right;
              font-size: 11pt;
              margin-bottom: 16px;
              padding-right: 20px;
            }
            .sig-table {
              width: 100%;
              text-align: center;
              font-size: 11pt;
              margin-top: 10px;
            }
            .sig-table td {
              width: 50%;
              vertical-align: top;
            }
            .sig-img-container {
              height: 70px;
              display: flex;
              align-items: flex-end;
              justify-content: center;
              margin: 4px 0;
            }
            .sig-name {
              font-weight: bold;
              text-decoration: underline;
              text-transform: uppercase;
              font-size: 9.5pt;
              line-height: 1.2;
            }
            .sig-nip {
              font-size: 8.5pt;
              margin-top: 2px;
            }
          </style>
        </head>
        <body>
          <div class="kop-container">
            <table class="kop-table">
              <tr>
                <td class="kop-logo">
                  <img src="${LOGO_BASE64}" width="80" height="80" alt="Logo RSUD Siwa" />
                </td>
                <td class="kop-text">
                  <div class="kop-t1">PEMERINTAH KABUPATEN WAJO</div>
                  <div class="kop-t2">DINAS KESEHATAN</div>
                  <div class="kop-t3">UPTD RUMAH SAKIT UMUM DAERAH SIWA</div>
                  <div class="kop-t4">Jln. Andi Djaja Nomor 01 Siwa Kec. Pitumpanua Kabupaten Wajo Provinsi  SUL-SEL</div>
                  <div class="kop-t5">Tlp/Fax 0472-321003 Kode Pos 90992 E-mail: <u>rumahsakitsiwa@yahoo.co.id</u>  Website: <u>www.rsudsiwa-wajokab.go.id</u></div>
                </td>
                <td style="width: 80px;"></td>
              </tr>
            </table>
            <div class="kop-lines">
              <div class="line-thin"></div>
              <div class="line-thick"></div>
              <div class="line-thin"></div>
            </div>
          </div>

          <div class="doc-title">${formData.formTitle || 'FORM PENARIKAN ALAT NON MEDIS'}</div>

          <div class="section-label">Yang bertanda tangan dibawah ini :</div>
          <table class="data-table">
            <tr>
              <td class="col-label">Nama</td>
              <td class="col-colon">:</td>
              <td style="font-weight: bold; text-transform: uppercase;">${formData.submitter.name || '..................................................................'}</td>
            </tr>
            <tr>
              <td class="col-label">NIP</td>
              <td class="col-colon">:</td>
              <td>${formData.submitter.nip || '..................................................................'}</td>
            </tr>
            <tr>
              <td class="col-label">Unit</td>
              <td class="col-colon">:</td>
              <td>${formData.submitter.unit || '..................................................................'}</td>
            </tr>
          </table>

          <div class="section-label">Dengan ini mengembalikan alat, antara lain :</div>
          ${formData.items.map((item, idx) => `
            <div class="item-block">
              ${formData.items.length > 1 ? `<div class="item-num">Alat #${idx + 1}:</div>` : ''}
              <table class="data-table">
                <tr>
                  <td class="col-label">Nama Alat</td>
                  <td class="col-colon">:</td>
                  <td style="font-weight: bold;">${item.toolName || '..................................................................'}</td>
                </tr>
                <tr>
                  <td class="col-label">Merek</td>
                  <td class="col-colon">:</td>
                  <td>${item.brand || '..................................................................'}</td>
                </tr>
                <tr>
                  <td class="col-label">Nomor Seri</td>
                  <td class="col-colon">:</td>
                  <td>${item.serialNumber || '..................................................................'}</td>
                </tr>
              </table>
              
              <div class="reason-label">Dikarenakan alat non-medis tersebut :</div>
              <table class="data-table">
                <tr>
                  <td class="col-label">Keterangan</td>
                  <td class="col-colon">:</td>
                  <td>${item.reason || '..................................................................'}</td>
                </tr>
              </table>
            </div>
          `).join('')}

          <div class="closing-text">Demikian Form ini dibuat dengan sebenar-benarnya, agar segera ditindaklanjuti.</div>

          <div class="date-place">${formData.formattedDate || 'Siwa, ............................................'}</div>

          <table class="sig-table">
            <tr>
              <td>
                <div>Yang Menerima,</div>
                ${formData.receiver.position ? `<div style="font-size: 9.5pt; color: #444;">(${formData.receiver.position})</div>` : ''}
              </td>
              <td>
                <div>Yang Menyerahkan,</div>
                ${formData.submitter.unit ? `<div style="font-size: 9.5pt; color: #444;">(${formData.submitter.unit})</div>` : ''}
              </td>
            </tr>
            <tr style="height: 75px;">
              <td style="vertical-align: bottom;">
                ${formData.receiver.signature ? `<img src="${formData.receiver.signature}" style="max-height: 65px; max-width: 140px; object-fit: contain;" />` : '<div style="height: 55px;"></div>'}
              </td>
              <td style="vertical-align: bottom;">
                ${formData.submitter.signature ? `<img src="${formData.submitter.signature}" style="max-height: 65px; max-width: 140px; object-fit: contain;" />` : '<div style="height: 55px;"></div>'}
              </td>
            </tr>
            <tr>
              <td>
                <div class="sig-name">(&nbsp;${formData.receiver.name || '......................................'}&nbsp;)</div>
                <div class="sig-nip">NIP. ${formData.receiver.nip || '......................................'}</div>
              </td>
              <td>
                <div class="sig-name">(&nbsp;${formData.submitter.name || '.....................................'}&nbsp;)</div>
                <div class="sig-nip">NIP. ${formData.submitter.nip || '......................................'}</div>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `);
    frameDoc.close();

    setTimeout(() => {
      printFrame.contentWindow?.focus();
      printFrame.contentWindow?.print();
      setTimeout(() => {
        document.body.removeChild(printFrame);
      }, 2000);
    }, 300);
  };

  const handleDownloadWord = () => {
    const kopHtml = `
      <div style="font-family: Arial, sans-serif; text-align: center; color: #000000;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 0;">
          <tr>
            <td style="width: 85px; text-align: center; vertical-align: middle;">
              <img src="${LOGO_BASE64}" width="80" height="80" alt="Logo" />
            </td>
            <td style="text-align: center; vertical-align: middle;">
              <div style="font-size: 13pt; font-weight: bold; font-family: Arial, sans-serif; text-transform: uppercase; line-height: 1.15;">PEMERINTAH KABUPATEN WAJO</div>
              <div style="font-size: 13pt; font-weight: bold; font-family: Arial, sans-serif; text-transform: uppercase; line-height: 1.15; margin-top: 2px;">DINAS KESEHATAN</div>
              <div style="font-size: 14.5pt; font-weight: bold; font-family: Arial, sans-serif; text-transform: uppercase; line-height: 1.15; margin-top: 2px;">UPTD RUMAH SAKIT UMUM DAERAH SIWA</div>
              <div style="font-size: 7.2pt; font-weight: bold; font-style: italic; font-family: Arial, sans-serif; margin-top: 3px; line-height: 1.15; white-space: nowrap;">Jln. Andi Djaja Nomor 01 Siwa Kec. Pitumpanua Kabupaten Wajo Provinsi  SUL-SEL</div>
              <div style="font-size: 7.0pt; font-weight: bold; font-style: italic; font-family: Arial, sans-serif; line-height: 1.15; margin-top: 1.5px; white-space: nowrap;">Tlp/Fax 0472-321003 Kode Pos 90992 E-mail: <u>rumahsakitsiwa@yahoo.co.id</u>  Website: <u>www.rsudsiwa-wajokab.go.id</u></div>
            </td>
            <td style="width: 85px;"></td>
          </tr>
        </table>
        
        <!-- Garis 3 Baris Resmi Kop Surat (Kecil - Besar - Kecil) -->
        <table style="width: 100%; border-collapse: collapse; margin-top: 6px; margin-bottom: 20px;">
          <tr>
            <td style="border-bottom: 0.75pt solid #000000; padding: 0; font-size: 1px; line-height: 1px; height: 1px;">&nbsp;</td>
          </tr>
          <tr>
            <td style="border-bottom: 2.5pt solid #000000; padding-top: 1.5pt; font-size: 1px; line-height: 1px; height: 1px;">&nbsp;</td>
          </tr>
          <tr>
            <td style="border-bottom: 0.75pt solid #000000; padding-top: 1.5pt; font-size: 1px; line-height: 1px; height: 1px;">&nbsp;</td>
          </tr>
        </table>
      </div>
    `;

    const itemsHtml = formData.items.map((item, idx) => `
      <div style="margin-bottom: 14px;">
        ${formData.items.length > 1 ? `<div style="font-weight: bold; margin-bottom: 4px;">Alat #${idx + 1}:</div>` : ''}
        <table style="width: 100%; border-collapse: collapse; margin-left: 20px; font-size: 12pt; margin-bottom: 6px;">
          <tr>
            <td style="width: 140px; vertical-align: top;">Nama Alat</td>
            <td style="width: 20px; vertical-align: top;">:</td>
            <td style="font-weight: bold;">${item.toolName || '...................................................'}</td>
          </tr>
          <tr>
            <td style="vertical-align: top;">Merek</td>
            <td style="vertical-align: top;">:</td>
            <td>${item.brand || '...................................................'}</td>
          </tr>
          <tr>
            <td style="vertical-align: top;">Nomor Seri</td>
            <td style="vertical-align: top;">:</td>
            <td>${item.serialNumber || '...................................................'}</td>
          </tr>
        </table>
        <p style="margin-top: 8px; margin-bottom: 4px;">Dikarenakan alat non-medis tersebut :</p>
        <table style="width: 100%; border-collapse: collapse; margin-left: 20px; font-size: 12pt;">
          <tr>
            <td style="width: 140px; vertical-align: top;">Keterangan</td>
            <td style="width: 20px; vertical-align: top;">:</td>
            <td>${item.reason || '...................................................'}</td>
          </tr>
        </table>
      </div>
    `).join('');

    const contentHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>${formData.formTitle} - ${formData.submitter.unit || 'RSUD Siwa'}</title>
        <style>
          @page Section1 {
            size: 210mm 297mm;
            margin: 20mm 20mm 20mm 20mm;
            mso-header-margin: 35.4pt;
            mso-footer-margin: 35.4pt;
            mso-paper-source: 0;
          }
          div.Section1 { page: Section1; }
          body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.4; color: #000000; }
          .title { text-align: center; font-size: 13.5pt; font-weight: bold; text-transform: uppercase; margin-top: 14px; margin-bottom: 24px; }
        </style>
      </head>
      <body>
        <div class="Section1">
          ${kopHtml}
          
          <div class="title">${formData.formTitle}</div>
          
          <p style="margin-bottom: 12px;">Yang bertanda tangan dibawah ini :</p>
          <table style="width: 100%; border-collapse: collapse; margin-left: 20px; margin-bottom: 18px; font-size: 12pt;">
            <tr>
              <td style="width: 140px; vertical-align: top;">Nama</td>
              <td style="width: 20px; vertical-align: top;">:</td>
              <td style="font-weight: bold; text-transform: uppercase;">${formData.submitter.name || '...................................................'}</td>
            </tr>
            <tr>
              <td style="vertical-align: top;">NIP</td>
              <td style="vertical-align: top;">:</td>
              <td>${formData.submitter.nip || '...................................................'}</td>
            </tr>
            <tr>
              <td style="vertical-align: top;">Unit</td>
              <td style="vertical-align: top;">:</td>
              <td>${formData.submitter.unit || '...................................................'}</td>
            </tr>
          </table>

          <p style="margin-bottom: 12px;">Dengan ini mengembalikan alat, antara lain :</p>
          ${itemsHtml}

          <p style="margin-top: 18px; margin-bottom: 24px;">Demikian Form ini dibuat dengan sebenar-benarnya, agar segera ditindaklanjuti.</p>

          <div style="margin-top: 25px; text-align: right; margin-bottom: 15px; padding-right: 15px;">
            ${formData.formattedDate || 'Siwa, ......................................'}
          </div>

          <table style="width: 100%; text-align: center; font-size: 12pt; margin-top: 10px;">
            <tr>
              <td style="width: 50%;">
                <div>Yang Menerima,</div>
                ${formData.receiver.position ? `<div style="font-size: 10pt; color: #333;">(${formData.receiver.position})</div>` : ''}
              </td>
              <td style="width: 50%;">
                <div>Yang Menyerahkan,</div>
                ${formData.submitter.unit ? `<div style="font-size: 10pt; color: #333;">(${formData.submitter.unit})</div>` : ''}
              </td>
            </tr>
            <tr style="height: 85px;">
              <td style="vertical-align: bottom;">
                ${formData.receiver.signature ? `<img src="${formData.receiver.signature}" width="140" height="70" style="object-fit: contain;" />` : '<div style="height: 65px;"></div>'}
              </td>
              <td style="vertical-align: bottom;">
                ${formData.submitter.signature ? `<img src="${formData.submitter.signature}" width="140" height="70" style="object-fit: contain;" />` : '<div style="height: 65px;"></div>'}
              </td>
            </tr>
            <tr>
              <td style="font-size: 9.5pt; line-height: 1.2;">( <u><b>${formData.receiver.name || '......................................'}</b></u> )</td>
              <td style="font-size: 9.5pt; line-height: 1.2;">( <u><b>${formData.submitter.name || '.....................................'}</b></u> )</td>
            </tr>
            <tr>
              <td style="font-size: 8.5pt; padding-top: 2px;">NIP. ${formData.receiver.nip || '......................................'}</td>
              <td style="font-size: 8.5pt; padding-top: 2px;">NIP. ${formData.submitter.nip || '......................................'}</td>
            </tr>
          </table>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + contentHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Form_Penarikan_Alat_${formData.submitter.unit.replace(/[^a-zA-Z0-9]/g, '_') || 'RSUD_Siwa'}_${formData.date}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = () => {
    const text = `
PEMERINTAH KABUPATEN WAJO
DINAS KESEHATAN
UPTD RUMAH SAKIT UMUM DAERAH SIWA
Jln. Andi Djaja Nomor 01 Siwa Kec. Pitumpanua Kabupaten Wajo Provinsi SUL-SEL

${formData.formTitle}

Yang bertanda tangan dibawah ini :
Nama  : ${formData.submitter.name || '-'}
NIP   : ${formData.submitter.nip || '-'}
Unit  : ${formData.submitter.unit || '-'}

Dengan ini mengembalikan alat, antara lain :
${formData.items.map((item, i) => `
Alat #${i+1}:
- Nama Alat   : ${item.toolName}
- Merek       : ${item.brand}
- Nomor Seri  : ${item.serialNumber}
Dikarenakan alat non-medis tersebut :
- Keterangan  : ${item.reason}
`).join('')}

Demikian Form ini dibuat dengan sebenar-benarnya, agar segera ditindaklanjuti.

${formData.formattedDate}

Yang Menerima,                           Yang Menyerahkan,

( ${formData.receiver.name || '......................................'} )        ( ${formData.submitter.name || '.....................................'} )
NIP. ${formData.receiver.nip || '-'}                  NIP. ${formData.submitter.nip || '-'}
    `.trim();

    navigator.clipboard.writeText(text);
    alert('Teks formulir berhasil disalin ke clipboard!');
  };

  return (
    <div className="flex flex-col gap-5 max-w-4xl mx-auto">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/60">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800 text-sm">Pratinjau Dokumen Resmi</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                {formData.status}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {formData.submitter.unit || 'RSUD Siwa'} • {formData.formattedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {onEdit && (
            <button
              onClick={onEdit}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Isian</span>
            </button>
          )}

          <button
            onClick={handleCopyText}
            className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1.5 shadow-2xs"
            title="Salin teks lengkap"
          >
            <Copy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Salin Teks</span>
          </button>

          <button
            onClick={handleDownloadWord}
            className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-xl transition-colors flex items-center gap-1.5"
            title="Unduh file dokumen Microsoft Word"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Word (.doc)</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* Official Document Sheet (A4 Proportion) */}
      <div 
        id="printable-document" 
        className="bg-white text-black p-8 sm:p-12 md:p-14 shadow-lg border border-slate-200 print:border-none print:shadow-none print:p-0 mx-auto w-full max-w-[210mm] min-h-[297mm] font-serif leading-relaxed text-slate-900 rounded-sm"
      >
        {/* Kop Surat Resmi */}
        <HeaderKop />

        {/* Form Title */}
        <div className="text-center my-6">
          <h2 className="text-base sm:text-lg font-bold tracking-wide uppercase text-black inline-block font-serif">
            {formData.formTitle || 'FORM PENARIKAN ALAT NON MEDIS'}
          </h2>
        </div>

        {/* Bagian I: Data Penyerah */}
        <div className="space-y-2 text-sm sm:text-[14.5px] leading-relaxed mb-5">
          <p className="font-medium text-gray-900">Yang bertanda tangan dibawah ini :</p>
          <div className="pl-4 sm:pl-6 space-y-1.5">
            <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
              <span className="text-gray-900">Nama</span>
              <span>:</span>
              <span className="font-semibold text-black uppercase">
                {formData.submitter.name || '..................................................................'}
              </span>
            </div>
            <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
              <span className="text-gray-900">NIP</span>
              <span>:</span>
              <span className="text-black">
                {formData.submitter.nip || '..................................................................'}
              </span>
            </div>
            <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
              <span className="text-gray-900">Unit</span>
              <span>:</span>
              <span className="font-medium text-black">
                {formData.submitter.unit || '..................................................................'}
              </span>
            </div>
          </div>
        </div>

        {/* Bagian II: Data Pengembalian Alat */}
        <div className="space-y-3 text-sm sm:text-[14.5px] leading-relaxed mb-6">
          <p className="font-medium text-gray-900">Dengan ini mengembalikan alat, antara lain :</p>
          
          {formData.items.map((item, idx) => (
            <div 
              key={item.id || idx} 
              className={
                formData.items.length > 1 ? 'pt-2 pb-3 border-l-2 border-slate-200 pl-3 my-2' : ''
              }
            >
              {formData.items.length > 1 && (
                <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
                  Alat Ke-{idx + 1}
                </p>
              )}
              <div className="pl-4 sm:pl-6 space-y-1.5 mb-3">
                <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
                  <span className="text-gray-900">Nama Alat</span>
                  <span>:</span>
                  <span className="font-bold text-black text-[15px]">
                    {item.toolName || '..................................................................'}
                  </span>
                </div>
                <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
                  <span className="text-gray-900">Merek</span>
                  <span>:</span>
                  <span className="text-black">
                    {item.brand || '..................................................................'}
                  </span>
                </div>
                <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
                  <span className="text-gray-900">Nomor Seri</span>
                  <span>:</span>
                  <span className="text-black">
                    {item.serialNumber || '..................................................................'}
                  </span>
                </div>
              </div>

              {/* Dikarenakan alat non-medis tersebut : sejajar lurus dengan "Dengan ini mengembalikan alat, antara lain :" */}
              <div className="space-y-1.5">
                <p className="font-medium text-gray-900">Dikarenakan alat non-medis tersebut :</p>
                <div className="pl-4 sm:pl-6">
                  <div className="grid grid-cols-[110px_16px_1fr] sm:grid-cols-[130px_20px_1fr] items-baseline">
                    <span className="text-gray-900">Keterangan</span>
                    <span>:</span>
                    <span className="text-black">
                      {item.reason || '..................................................................'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bagian III: Kalimat Penutup */}
        <p className="text-sm sm:text-[14.5px] leading-relaxed my-6">
          Demikian Form ini dibuat dengan sebenar-benarnya, agar segera ditindaklanjuti.
        </p>

        {/* Bagian IV: Tempat, Tanggal, & Tanda Tangan */}
        <div className="mt-8 pt-4">
          <div className="text-right text-sm sm:text-[14.5px] mb-4 pr-4 sm:pr-8">
            <span>{formData.formattedDate || 'Siwa, ............................................'}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-12 text-center text-sm sm:text-[14.5px]">
            {/* Pihak Penerima */}
            <div className="flex flex-col items-center justify-between min-h-[140px]">
              <div>
                <p className="font-medium text-gray-900">Yang Menerima,</p>
                {formData.receiver.position && (
                  <p className="text-xs text-gray-600">({formData.receiver.position})</p>
                )}
              </div>

              {/* Signature Canvas Area / Slot */}
              <div className="my-2 h-16 sm:h-20 flex items-center justify-center">
                {formData.receiver.signature ? (
                  <img
                    src={formData.receiver.signature}
                    alt="Tanda Tangan Penerima"
                    className="max-h-16 sm:max-h-20 max-w-[150px] sm:max-w-[180px] object-contain"
                  />
                ) : (
                  <div className="h-14 w-32 border-b border-dotted border-gray-300 flex items-end justify-center pb-1">
                    <span className="text-[10px] text-gray-400 italic print:hidden">Tanda Tangan</span>
                  </div>
                )}
              </div>

              <div className="w-full px-1">
                <p className="font-bold text-black uppercase underline tracking-tight text-xs sm:text-[12.5px] md:text-[13px] leading-snug">
                  (&nbsp;{formData.receiver.name || '......................................'}&nbsp;)
                </p>
                <p className="text-[11px] sm:text-xs text-gray-700 mt-0.5">
                  NIP. {formData.receiver.nip || '......................................'}
                </p>
              </div>
            </div>

            {/* Pihak Penyerah */}
            <div className="flex flex-col items-center justify-between min-h-[140px]">
              <div>
                <p className="font-medium text-gray-900">Yang Menyerahkan,</p>
                {formData.submitter.unit && (
                  <p className="text-xs text-gray-600 truncate max-w-[180px]">({formData.submitter.unit})</p>
                )}
              </div>

              {/* Signature Canvas Area / Slot */}
              <div className="my-2 h-16 sm:h-20 flex items-center justify-center">
                {formData.submitter.signature ? (
                  <img
                    src={formData.submitter.signature}
                    alt="Tanda Tangan Penyerah"
                    className="max-h-16 sm:max-h-20 max-w-[150px] sm:max-w-[180px] object-contain"
                  />
                ) : (
                  <div className="h-14 w-32 border-b border-dotted border-gray-300 flex items-end justify-center pb-1">
                    <span className="text-[10px] text-gray-400 italic print:hidden">Tanda Tangan</span>
                  </div>
                )}
              </div>

              <div className="w-full px-1">
                <p className="font-bold text-black uppercase underline tracking-tight text-xs sm:text-[12.5px] md:text-[13px] leading-snug">
                  (&nbsp;{formData.submitter.name || '.....................................'}&nbsp;)
                </p>
                <p className="text-[11px] sm:text-xs text-gray-700 mt-0.5">
                  NIP. {formData.submitter.nip || '......................................'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Verification Stamp Note (No Dokumen ID) */}
        <div className="mt-12 pt-3 border-t border-slate-200 text-[10px] text-gray-500 flex items-center justify-between font-sans">
          <span>UPTD Rumah Sakit Umum Daerah Siwa</span>
          <span>Formulir Penarikan Alat Non-Medis</span>
        </div>
      </div>
    </div>
  );
};
