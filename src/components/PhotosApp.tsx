import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';

interface PhotoArtifact {
  id: string;
  title: string;
  date: string;
  caption: string;
  minBabak: number;
  renderThumb: () => React.ReactNode;
}

export const PhotosApp: React.FC = () => {
  const { babak } = useGame();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const photos: PhotoArtifact[] = useMemo(() => {
    const items: PhotoArtifact[] = [
      {
        id: 'poster-aksi',
        title: 'Poster Digital Aksi Damai Warga',
        date: '26 Nov · 16:40',
        caption: 'Materi publikasi resmi Koalisi Gerak Mandiri untuk disebarkan setelah titik kumpul aman.',
        minBabak: 1,
        renderThumb: () => (
          <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 text-white p-3 flex flex-col justify-between">
            <div className="text-[8px] font-semibold tracking-widest text-amber-400 uppercase">
              Koalisi Gerak Mandiri
            </div>
            <div>
              <p className="text-[13px] font-bold leading-tight">
                AKSI DAMAI &amp; MIMBAR PUBLIK
              </p>
              <p className="text-[9px] text-slate-300 mt-0.5">
                Audit Anggaran Publik · Tolak Pembatasan Sipil
              </p>
            </div>
            <div className="text-[8px] text-white/70 border-t border-white/15 pt-1 flex justify-between">
              <span>Jumat, 27 Nov</span>
              <span>07.00 WIB</span>
            </div>
          </div>
        ),
      },
      {
        id: 'peta-kota',
        title: 'Peta Titik Jalur & Akses Lapangan',
        date: '26 Nov · 18:15',
        caption:
          'Skema jalur pertemuan di pusat kota: Taman Kota Timur (Gedung Arsip), Gerbang Selatan Taman Aspirasi, dan Belakang Gedung Kementerian.',
        minBabak: 1,
        renderThumb: () => (
          <svg viewBox="0 0 240 240" className="w-full h-full bg-[#eef2f6]">
            {/* Roads */}
            <path d="M20 120 H220 M120 20 V220" stroke="#cbd5e1" strokeWidth="10" />
            <path d="M40 50 L200 50" stroke="#e2e8f0" strokeWidth="6" />
            {/* Buildings */}
            <rect x="30" y="68" width="68" height="36" rx="4" fill="#64748b" />
            <text x="64" y="89" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="600">
              KEMENTERIAN
            </text>
            <rect x="138" y="68" width="66" height="36" rx="4" fill="#475569" />
            <text x="171" y="89" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="600">
              GED. ARSIP
            </text>
            <rect x="38" y="142" width="72" height="38" rx="4" fill="#334155" />
            <text x="74" y="164" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="600">
              TMN ASPIRASI
            </text>
            {/* Pins */}
            <circle cx="205" cy="95" r="7" fill="#dc2626" />
            <text x="184" y="114" textAnchor="middle" fill="#991b1b" fontSize="7" fontWeight="700">
              Taman Timur
            </text>
            <circle cx="64" cy="40" r="6" fill="#d97706" />
            <text x="64" y="28" textAnchor="middle" fill="#92400e" fontSize="7" fontWeight="700">
              Blkg Kementerian
            </text>
            <circle cx="74" cy="198" r="6" fill="#059669" />
            <text x="74" y="214" textAnchor="middle" fill="#065f46" fontSize="7" fontWeight="700">
              Gerbang Selatan
            </text>
          </svg>
        ),
      },
      {
        id: 'berkas-kajian',
        title: 'Lampiran Investigasi Anggaran Publik',
        date: '26 Nov · 15:22',
        caption: 'Ringkasan temuan selisih pos anggaran daerah & regulasi pembatasan ruang sipil.',
        minBabak: 1,
        renderThumb: () => (
          <div className="w-full h-full bg-[#fafaf9] text-slate-900 p-3 flex flex-col justify-between">
            <div className="space-y-0.5">
              <p className="text-[7.5px] font-semibold text-slate-400 uppercase">Dokumen Advokasi</p>
              <p className="text-[10.5px] font-bold leading-snug">
                Ringkasan Audit Kebijakan Publik &amp; Anggaran
              </p>
            </div>
            <div className="space-y-1 my-1">
              <div className="h-1.5 bg-slate-200 rounded w-full" />
              <div className="h-1.5 bg-slate-200 rounded w-5/6" />
              <div className="h-1.5 bg-amber-200 rounded w-4/5" />
              <div className="h-1.5 bg-slate-200 rounded w-3/4" />
            </div>
            <p className="text-[8px] text-slate-500">Tim Investigasi · Adrian M.</p>
          </div>
        ),
      },
      {
        id: 'barikade-subuh',
        title: 'Penyekatan Taman Kota Timur',
        date: '27 Nov · 06:16',
        caption: 'Foto kiriman relawan sektor dari dekat Gedung Arsip pukul 06.16 WIB.',
        minBabak: 2,
        renderThumb: () => (
          <div className="w-full h-full bg-gradient-to-b from-slate-800 via-slate-900 to-black text-white p-3 flex flex-col justify-between">
            <span className="text-[7.5px] font-semibold text-rose-400 uppercase">
              Laporan · 06:16
            </span>
            <div className="my-auto flex flex-col items-center gap-1.5">
              <div className="w-full h-5 border border-amber-400/80 bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_6px,#111827_6px,#111827_12px)] rounded opacity-90" />
              <p className="text-[8.5px] text-center text-slate-300 leading-tight">
                Akses Taman Kota Timur ditutup barikade
              </p>
            </div>
            <span className="text-[7.5px] text-white/50">Belakang Gedung Arsip</span>
          </div>
        ),
      },
    ];

    return items.filter((item) => babak >= item.minBabak);
  }, [babak]);

  const activePhoto = photos.find((p) => p.id === selectedId) || null;

  return (
    <div className="relative w-full h-full bg-white text-slate-950 flex flex-col pt-12 pb-8">
      {/* Tight iOS 18 Photos Grid */}
      <div className="w-full flex-1 overflow-y-auto ios-scroll">
        <div className="px-4 pt-1 pb-2.5 flex items-baseline justify-between">
          <h1 className="text-[33px] font-bold tracking-tight leading-tight">Photos</h1>
          <span className="text-[13px] text-[#8E8E93] tabular-nums">
            {photos.length} Item
          </span>
        </div>

        <div className="grid grid-cols-3 gap-[2px]">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setSelectedId(photo.id);
              }}
              className="relative aspect-square overflow-hidden bg-slate-100 active:opacity-80 active:scale-[0.98] transition-all text-left cursor-pointer"
            >
              {photo.renderThumb()}
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 z-30 bg-black text-white flex flex-col pt-12 pb-8"
          >
            <div className="px-3 py-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedId(null);
                }}
                className="flex items-center text-[#0A84FF] text-[16px] font-normal active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6 -ml-1" strokeWidth={2.3} />
                <span>Photos</span>
              </button>
              <span className="text-[13px] text-white/75 tabular-nums">{activePhoto.date}</span>
              <span className="w-16" />
            </div>

            <div className="flex-1 flex items-center justify-center">
              <div className="w-full aspect-square overflow-hidden">
                {activePhoto.renderThumb()}
              </div>
            </div>

            <div className="px-5 pt-4 text-center space-y-1">
              <p className="text-[15.5px] font-semibold text-white">{activePhoto.title}</p>
              <p className="text-[13px] text-white/70 leading-relaxed">{activePhoto.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
