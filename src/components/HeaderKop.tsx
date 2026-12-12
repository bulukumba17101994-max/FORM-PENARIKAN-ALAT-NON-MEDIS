import React from 'react';
import { RsudLogo } from './RsudLogo';

interface HeaderKopProps {
  compact?: boolean;
}

export const HeaderKop: React.FC<HeaderKopProps> = ({ compact = false }) => {
  return (
    <div className="w-full text-black select-none">
      <div className={`flex items-center justify-between gap-2 sm:gap-4 ${compact ? 'pb-1.5' : 'pb-2.5'}`}>
        {/* Logo Pemkab Wajo / RSUD Siwa dari Google Doc */}
        <div className="flex-shrink-0 flex items-center justify-center pl-1">
          <RsudLogo 
            size={compact ? 'sm' : 'lg'} 
            className={compact ? '!w-14 !h-14 sm:!w-16 sm:!h-16' : '!w-20 !h-20 sm:!w-24 sm:!h-24'} 
          />
        </div>

        {/* Kop Text persis seperti di Dokumen Resmi (Font Arial, Bold, Italic) */}
        <div className="flex-1 text-center font-sans">
          <h3 className={`${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base lg:text-[17px]'} font-bold tracking-normal uppercase leading-tight text-black`}>
            PEMERINTAH KABUPATEN WAJO
          </h3>
          <h2 className={`${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base lg:text-[17px]'} font-bold tracking-normal uppercase leading-tight text-black mt-0.5`}>
            DINAS KESEHATAN
          </h2>
          <h1 className={`${compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg lg:text-[19px]'} font-bold tracking-normal uppercase leading-tight text-black mt-0.5`}>
            UPTD RUMAH SAKIT UMUM DAERAH SIWA
          </h1>
          <p className={`${compact ? 'text-[7.5px] sm:text-[8.5px]' : 'text-[8.5px] sm:text-[9.5px] md:text-[10px]'} font-bold italic leading-tight text-black mt-1 whitespace-normal sm:whitespace-nowrap`}>
            Jln. Andi Djaja Nomor 01 Siwa Kec. Pitumpanua Kabupaten Wajo Provinsi  SUL-SEL
          </p>
          <p className={`${compact ? 'text-[7px] sm:text-[8px]' : 'text-[8px] sm:text-[9px] md:text-[9.5px]'} font-bold italic leading-tight text-black mt-0.5 whitespace-normal sm:whitespace-nowrap`}>
            Tlp/Fax 0472-321003 Kode Pos 90992 E-mail:{' '}
            <span className="underline">rumahsakitsiwa@yahoo.co.id</span>  Website:{' '}
            <span className="underline">www.rsudsiwa-wajokab.go.id</span>
          </p>
        </div>

        {/* Spacer penyeimbang di kanan agar posisi teks persis di tengah */}
        <div className={`flex-shrink-0 ${compact ? 'w-14 sm:w-16' : 'w-20 sm:w-24'} hidden sm:block print:block`} aria-hidden="true" />
      </div>

      {/* Garis 3 Baris Resmi: Kecil - Besar - Kecil */}
      <div className="w-full flex flex-col items-center mt-1.5 mb-3.5 print:my-2">
        <div className="w-full border-t-[0.75px] border-black h-0" />
        <div className="w-full border-t-[2.5px] border-black h-0 mt-[1.5px]" />
        <div className="w-full border-t-[0.75px] border-black h-0 mt-[1.5px]" />
      </div>
    </div>
  );
};

