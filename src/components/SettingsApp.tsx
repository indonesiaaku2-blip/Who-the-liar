import React from 'react';
import { Volume2, VolumeX, RotateCcw, Smartphone, Bell } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { CHARACTERS } from '../data/story';
import { soundEngine } from '../utils/sound';

export const SettingsApp: React.FC = () => {
  const { isMuted, toggleMute, volume, setVolume, resetGame } = useGame();

  const handlePreviewTriTone = () => {
    soundEngine.unlock();
    if (isMuted || volume <= 0) return;
    soundEngine.playMessageTone();
  };

  return (
    <div className="w-full h-full bg-[#F2F2F7] text-slate-950 flex flex-col pt-12 pb-8">
      <div className="w-full flex-1 overflow-y-auto ios-scroll px-4 pt-1 space-y-5">
        <h1 className="text-[33px] font-bold tracking-tight">Settings</h1>

        {/* Apple ID Profile Card */}
        <div className="rounded-2xl bg-white p-4 flex items-center gap-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <img
            src={CHARACTERS.adrian.avatar}
            alt="Adrian Maheswara"
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-full object-cover shrink-0 bg-slate-200"
          />
          <div className="min-w-0">
            <p className="text-[17px] font-semibold text-slate-950 truncate">
              Adrian Maheswara
            </p>
            <p className="text-[13px] text-[#8E8E93] truncate">
              Akun Apple · iCloud+, Media &amp; Pembelian
            </p>
          </div>
        </div>

        {/* Sound & Volume Controls */}
        <div className="rounded-2xl bg-white divide-y divide-slate-100 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-[#FF3B30] text-white flex items-center justify-center">
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </span>
              <div>
                <p className="text-[15px] font-medium text-slate-950">Suara &amp; Haptik</p>
                <p className="text-[12px] text-[#8E8E93]">
                  {isMuted ? 'Mode Hening' : 'Efek suara & notifikasi aktif'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-label="Ubah status suara"
              className={`w-12 h-7 rounded-full p-0.5 transition-colors cursor-pointer ${
                !isMuted ? 'bg-[#34C759]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${
                  !isMuted ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="px-4 py-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-slate-950">Volume Sistem</span>
              <span className="text-[13px] text-[#8E8E93] tabular-nums">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume Sistem"
              className="w-full accent-[#007AFF] cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={handlePreviewTriTone}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-[#34C759] text-white flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </span>
              <span className="text-[15px] font-medium text-slate-950">Nada Pesan</span>
            </div>
            <span className="text-[13.5px] text-[#007AFF] font-medium">
              {isMuted ? 'Dibisukan' : 'Tri-tone'}
            </span>
          </button>
        </div>

        {/* Device Info & Reset */}
        <div className="rounded-2xl bg-white divide-y divide-slate-100 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-slate-600 text-white flex items-center justify-center">
                <Smartphone className="w-4 h-4" />
              </span>
              <span className="text-[15px] font-medium text-slate-950">Versi iOS</span>
            </div>
            <span className="text-[14px] text-[#8E8E93] tabular-nums">18.2</span>
          </div>

          <button
            type="button"
            onClick={resetGame}
            className="w-full px-4 py-3.5 flex items-center gap-3 text-left text-[#FF3B30] hover:bg-rose-50/60 transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-rose-100 text-[#FF3B30] flex items-center justify-center">
              <RotateCcw className="w-4 h-4" />
            </span>
            <span className="text-[15px] font-semibold">Atur Ulang Perangkat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
