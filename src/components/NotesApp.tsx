import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';

interface NoteItem {
  id: string;
  title: string;
  updatedAt: string;
  preview: string;
  body: string[];
}

export const NotesApp: React.FC = () => {
  const { babak } = useGame();
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  const notes: NoteItem[] = useMemo(() => {
    const base: NoteItem[] = [
      {
        id: 'note-tuntutan',
        title: '4 Poin Pernyataan Sikap & Tuntutan Publik',
        updatedAt: 'Kemarin, 18:10',
        preview: '1. Audit terbuka realokasi anggaran publik & transparansi pengadaan...',
        body: [
          '1. Audit terbuka rincian realokasi anggaran publik dan pengadaan strategis kepada masyarakat sipil.',
          '2. Penundaan pemberlakuan aturan pembatasan ruang berkumpul dan penyampaian pendapat di muka umum.',
          '3. Pembukaan ruang dengar pendapat resmi lintas sektor tanpa tekanan hukum maupun intimidasi.',
          '4. Jaminan aksi damai warga berlangsung tertib, terukur, dan bebas provokasi.',
        ],
      },
      {
        id: 'note-logistik',
        title: 'Koordinasi Tim Inti Koalisi Gerak',
        updatedAt: 'Kemarin, 19:05',
        preview: 'Wira · Adrian · Nirmala · Nugraha (Pergerakan Independen)...',
        body: [
          '• Wira Pradana — Mengoordinasikan relawan tiga sektor kota & barisan lapangan.',
          '• Adrian Maheswara (Saya) — Penyusunan draf investigasi kebijakan publik & pemetaan jalur aman.',
          '• Nirmala Kusumajati — Jaringan lintas koalisi sipil & penyelarasan rilis pers.',
          '• Nugraha Soeryaatmadja — Perlengkapan lapangan (spanduk, megaphone cadangan, air mineral, P3K).',
        ],
      },
    ];

    if (babak >= 2) {
      base.unshift({
        id: 'note-kecurigaan',
        title: 'Catatan Kronologi Kebocoran Pagi Ini',
        updatedAt: babak === 2 ? '06:25' : babak === 3 ? '06:36' : '07:03',
        preview:
          babak === 2
            ? 'Taman Kota Timur disekat sebelum massa datang. Siapa yang tahu?'
            : babak === 3
            ? 'Uji dua titik: Wira (Gerbang Selatan) vs Nugraha (Belakang Kementerian).'
            : 'Terbukti: Aparat hanya mengepung Belakang Kementerian (info khusus Nugraha).',
        body:
          babak === 2
            ? [
                '05:30 WIB — Taman Kota Timur Belakang Gedung Arsip sudah disekat barikade aparat.',
                '05:50 WIB — Koordinator sektor baru diberi tahu Wira, artinya lokasi bocor SEBELUM itu.',
                'Yang tahu sejak semalam hanya 4 orang: Saya, Wira, Nirmala, dan Nugraha.',
              ]
            : babak === 3
            ? [
                'Rencana uji kepercayaan bersama Nirmala:',
                '• Wira -> Gerbang Selatan Taman Aspirasi',
                '• Nugraha -> Pelataran Parkir Belakang Gedung Kementerian',
                'Jangan sampai salah satu tahu ada dua titik berbeda. Pantau X & laporan jaringan Nirmala.',
              ]
            : [
                '06:47 WIB — Aparat mengepung Pelataran Parkir Belakang Gedung Kementerian (lokasi yang hanya dikirim ke Nugraha).',
                'Gerbang Selatan Taman Aspirasi aman terkendali tanpa penjagaan.',
                'Nugraha mengakui membocorkan lokasi karena tekanan izin usaha keluarga & pemeriksaan dana operasional.',
              ],
      });
    }

    return base;
  }, [babak]);

  const activeNote = notes.find((n) => n.id === openNoteId) || null;

  return (
    <div className="w-full h-full bg-[#FAF8F3] text-slate-950 flex flex-col pt-12 pb-8">
      <div className="w-full flex-1 flex flex-col min-h-0">
        {activeNote ? (
          <div className="flex-1 bg-[#FFFDF8] flex flex-col min-h-0">
            <div className="px-3 py-2.5 border-b border-amber-900/10 flex items-center justify-between bg-[#FAF8F3]/88 backdrop-blur-2xl saturate-150">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setOpenNoteId(null);
                }}
                className="flex items-center text-[#D49A00] text-[15px] font-medium active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 -ml-1" />
                <span>Notes</span>
              </button>
              <span className="text-[12px] text-slate-400 tabular-nums">{activeNote.updatedAt}</span>
            </div>

            <div className="flex-1 overflow-y-auto ios-scroll px-5 py-5 space-y-4">
              <h2 className="text-[22px] font-bold tracking-tight text-slate-950 leading-snug">
                {activeNote.title}
              </h2>
              <div className="space-y-3 text-[15px] text-slate-800 leading-relaxed">
                {activeNote.body.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto ios-scroll px-4 pt-2">
            <div className="flex items-baseline justify-between mb-3">
              <h1 className="text-[32px] font-bold tracking-tight text-slate-950">Notes</h1>
              <span className="text-[12.5px] text-slate-500 tabular-nums">
                {notes.length} Catatan
              </span>
            </div>

            <div className="rounded-2xl bg-white divide-y divide-slate-100 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)] border border-amber-900/8">
              {notes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setOpenNoteId(note.id);
                  }}
                  className="w-full text-left px-4 py-3.5 hover:bg-amber-50/40 active:bg-amber-50/80 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[15.5px] font-semibold text-slate-950 truncate">
                      {note.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 text-[13px] text-slate-500">
                      <span className="shrink-0 tabular-nums">{note.updatedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{note.preview}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
