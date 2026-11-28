import React, { useState } from 'react';
import { Lock, RotateCw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';

type SafariTab = 'publik' | 'pemerintah';

export const SafariApp: React.FC = () => {
  const { babak } = useGame();
  const [tab, setTab] = useState<SafariTab>('publik');

  const urlText =
    tab === 'publik' ? 'suarapublik.id/kajian-kebijakan' : 'portal.pemerintah.go.id/siaran-pers';

  return (
    <div className="w-full h-full bg-white text-slate-950 flex flex-col pt-12 pb-0">
      {/* Page Switcher Tabs */}
      <div className="border-b border-black/[0.08] bg-slate-50/90 shrink-0">
        <div className="w-full px-4 py-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setTab('publik');
            }}
            className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-all active:scale-95 cursor-pointer ${
              tab === 'publik'
                ? 'bg-white text-slate-950 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Suara Publik
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setTab('pemerintah');
            }}
            className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-all active:scale-95 cursor-pointer ${
              tab === 'pemerintah'
                ? 'bg-white text-slate-950 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Portal Resmi
          </button>
        </div>
      </div>

      {/* Article Viewport */}
      <div className="flex-1 overflow-y-auto ios-scroll bg-white">
        <div className="w-full px-5 py-5 space-y-5">
          {tab === 'publik' ? (
            <article className="space-y-4">
              <div className="space-y-1.5">
                <p className="text-[12px] font-semibold text-rose-600">
                  Liputan Khusus · Kebijakan Publik
                </p>
                <h1 className="text-[22px] font-bold tracking-tight leading-snug text-slate-950">
                  Koalisi Sipil Siapkan Aksi Damai Tuntut Audit Anggaran dan Kebebasan Ruang Sipil
                </h1>
                <p className="text-[12.5px] text-slate-500 tabular-nums">
                  Redaksi Suara Publik · Diperbarui {babak >= 2 ? 'Hari ini, 06:22 WIB' : '26 November'}
                </p>
              </div>

              {babak >= 2 && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-[13.5px] text-rose-950 leading-relaxed">
                  <span className="font-semibold">Pembaruan Lapangan:</span> Sejumlah akses menuju Taman Kota Timur di belakang Gedung Arsip Nasional terpantau disekat aparat gabungan sejak pukul 05.30 WIB.
                  {babak >= 4 &&
                    ' Pada pukul 07.00 WIB, ratusan peserta aksi berhasil berkumpul tertib di Gerbang Selatan Taman Aspirasi.'}
                </div>
              )}

              <p className="text-[14.5px] text-slate-800 leading-relaxed">
                Laporan investigasi independen yang dirilis koalisi masyarakat sipil menyoroti ketertutupan rincian realokasi anggaran publik serta pasal pembatasan penyampaian pendapat di ruang terbuka. Hingga malam menjelang aksi, belum ada jadwal dialog terbuka dari pihak kementerian terkait.
              </p>
              <p className="text-[14.5px] text-slate-800 leading-relaxed">
                Perwakilan organisasi menegaskan seluruh rangkaian aksi akan berlangsung damai, tertib, dan hanya berfokus pada penyampaian empat poin tuntutan publik.
              </p>
            </article>
          ) : (
            <article className="space-y-4">
              <div className="space-y-1.5">
                <p className="text-[12px] font-semibold text-blue-700">
                  Siaran Pers Resmi · Hubungan Masyarakat
                </p>
                <h1 className="text-[21px] font-bold tracking-tight leading-snug text-slate-950">
                  Imbauan Ketertiban Umum &amp; Penataan Lalu Lintas Kawasan Protokol Timur
                </h1>
                <p className="text-[12.5px] text-slate-500 tabular-nums">
                  Biro Informasi Publik · 26 November
                </p>
              </div>

              <p className="text-[14.5px] text-slate-800 leading-relaxed">
                Sehubungan dengan agenda pengamanan objek vital negara, aparat gabungan akan melakukan penyekatan terbatas dan pemeriksaan akses di beberapa titik kawasan protokol mulai pukul 05.00 WIB.
              </p>
              <p className="text-[14.5px] text-slate-800 leading-relaxed">
                Masyarakat serta pelaku usaha diimbau mematuhi arahan petugas lapangan demi menjaga kelancaran aktivitas publik dan ketertiban umum.
              </p>
            </article>
          )}
        </div>
      </div>

      {/* Authentic iOS Safari Bottom Address Bar */}
      <div className="shrink-0 bg-[#F7F7F7]/88 backdrop-blur-2xl saturate-150 border-t border-black/[0.08] px-4 pt-2.5 pb-7">
        <div className="w-full flex items-center justify-between bg-white border border-slate-200/90 rounded-xl px-3.5 h-10 shadow-sm">
          <span className="text-[12px] text-slate-400 font-semibold">AA</span>
          <div className="flex items-center gap-1.5 text-[13px] text-slate-800 font-medium truncate px-2">
            <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{urlText}</span>
          </div>
          <button
            type="button"
            onClick={() => soundEngine.playTap()}
            aria-label="Muat ulang halaman"
            className="text-slate-500 hover:text-slate-900 active:scale-95 transition-transform cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
