import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Flashlight, Camera, X } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { LOCK_SCREEN_NOTIFICATIONS, WALLPAPER_URL } from '../data/story';
import { soundEngine } from '../utils/sound';

export const LockScreen: React.FC = () => {
  const { clockTime, dateLabel, unlockToHome, unlockToChat } = useGame();
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraFlash, setCameraFlash] = useState(false);
  const swipeStartY = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (swipeStartY.current !== null) {
      const deltaY = swipeStartY.current - e.clientY;
      swipeStartY.current = null;
      if (deltaY > 18) {
        unlockToHome();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ scale: 1.08, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="absolute inset-0 z-30 flex flex-col justify-between overflow-hidden select-none bg-[#0b101b]"
    >
      {/* Aesthetic Mesh/Depth Wallpaper */}
      <div className="absolute inset-0 z-0">
        <img
          src={WALLPAPER_URL}
          alt="Wallpaper Lock Screen"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom scale-[1.48] origin-bottom opacity-92"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090e18] via-[#0c1322]/72 to-transparent h-[55%]" />
        <div className="absolute inset-0 bg-black/20" />
        {flashlightOn && (
          <div className="absolute inset-0 bg-amber-100/18 backdrop-brightness-125 pointer-events-none transition-opacity duration-300" />
        )}
      </div>

      {/* Lock Screen Content */}
      <div className="relative z-10 flex-1 w-full flex flex-col justify-between px-5 pt-14 pb-2">
        {/* Top Lock Icon + Compact Date + Large Rounded iOS Clock */}
        <div className="flex flex-col items-center text-center pt-1">
          <Lock className="w-4 h-4 text-white/80 mb-2" strokeWidth={2.2} />
          <p className="text-[17px] font-medium text-white/88 tracking-tight">
            {dateLabel}
          </p>
          <p className="text-[82px] font-semibold text-white tracking-[-0.03em] leading-none mt-1 tabular-nums drop-shadow-sm">
            {clockTime}
          </p>
        </div>

        {/* Bottom Stack: Frosted Glass Notifications + Flashlight/Camera + Home Indicator */}
        <div className="space-y-4 mt-auto">
          <div className="space-y-2">
            {LOCK_SCREEN_NOTIFICATIONS.map((notif, idx) => (
              <motion.button
                key={notif.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.25 }}
                onClick={() => unlockToChat(notif.chatId)}
                className="w-full text-left rounded-[20px] bg-white/15 hover:bg-white/22 active:scale-95 backdrop-blur-2xl saturate-150 border border-white/18 px-4 py-3.5 flex items-start gap-3 shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all cursor-pointer"
              >
                <div className="relative shrink-0 mt-0.5">
                  <img
                    src={notif.avatar}
                    alt={notif.title}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#34C759] flex items-center justify-center ring-2 ring-black/40">
                    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49-.16 1.24-.75 2.49-1.45 3.31-.18.21-.01.53.26.49 1.68-.26 3.34-.96 4.46-1.74 1.23.3 2.58.45 3.98.45 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
                    </svg>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-white truncate">
                      {notif.title}
                    </span>
                    <span className="text-[11.5px] text-white/60 shrink-0 tabular-nums">
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-[13px] text-white/88 line-clamp-2 leading-snug mt-0.5">
                    {notif.body}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="flex items-center justify-between px-4 pt-1">
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                setFlashlightOn((v) => !v);
              }}
              aria-label="Senter"
              className={`w-12 h-12 rounded-full backdrop-blur-2xl saturate-150 border flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                flashlightOn
                  ? 'bg-white text-slate-950 border-white shadow-[0_0_24px_rgba(255,255,255,0.55)]'
                  : 'bg-white/14 text-white border-white/18 hover:bg-white/22'
              }`}
            >
              <Flashlight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                setCameraOpen(true);
              }}
              aria-label="Kamera"
              className="w-12 h-12 rounded-full bg-white/14 hover:bg-white/22 active:scale-95 backdrop-blur-2xl saturate-150 border border-white/18 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Camera className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={unlockToHome}
            aria-label="Buka Kunci"
            className="w-full flex items-center justify-center pt-1 pb-1.5 cursor-pointer group"
          >
            <span className="block w-[134px] h-[5px] rounded-full bg-white/85 group-hover:w-[148px] transition-all" />
          </button>
        </div>
      </div>

      {/* Quick Lock Screen Camera Viewfinder */}
      <AnimatePresence>
        {cameraOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="absolute inset-0 z-50 bg-black text-white flex flex-col justify-between p-6 pt-14"
          >
            {cameraFlash && (
              <div className="absolute inset-0 bg-white/80 z-40 pointer-events-none" />
            )}
            <div className="flex items-center justify-between w-full">
              <span className="text-[12px] font-medium text-amber-400">FOTO · 1x</span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setCameraOpen(false);
                }}
                aria-label="Tutup kamera"
                className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 my-4 w-full rounded-2xl border border-white/15 bg-gradient-to-b from-slate-900/80 via-slate-950 to-black flex items-center justify-center relative overflow-hidden">
              <div className="w-20 h-20 border border-amber-400/60" />
              <span className="absolute bottom-4 text-[12px] text-white/45">
                Ruang Kerja · Pencahayaan Rendah
              </span>
            </div>
            <div className="flex items-center justify-center pb-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playKeyTap();
                  setCameraFlash(true);
                  window.setTimeout(() => setCameraFlash(false), 90);
                }}
                aria-label="Ambil foto"
                className="w-16 h-16 rounded-full border-4 border-white p-1 flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
              >
                <span className="w-full h-full rounded-full bg-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
