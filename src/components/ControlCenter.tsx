import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bluetooth,
  Lock,
  Moon,
  Plane,
  Radio,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';

interface VerticalSliderProps {
  value: number; // 0..1
  min?: number;
  onChange: (val: number) => void;
  icon: React.ReactNode;
  ariaLabel: string;
}

const VerticalIOSPillSlider: React.FC<VerticalSliderProps> = ({
  value,
  min = 0,
  onChange,
  icon,
  ariaLabel,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const updateFromClientY = (clientY: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const raw = 1 - (clientY - rect.top) / rect.height;
    const clamped = Math.max(min, Math.min(1, raw));
    onChange(clamped);
  };

  const normalized = ((value - min) / (1 - min)) * 100;

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={Math.round(min * 100)}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      onPointerDown={(e) => {
        e.stopPropagation();
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        setDragging(true);
        updateFromClientY(e.clientY);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromClientY(e.clientY);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="relative h-36 rounded-[24px] bg-white/18 backdrop-blur-2xl border border-white/15 overflow-hidden select-none touch-none cursor-ns-resize"
    >
      <div
        className="absolute bottom-0 left-0 right-0 bg-white/90 transition-[height] duration-75"
        style={{ height: `${Math.max(0, Math.min(100, normalized))}%` }}
      />
      <div className="relative z-10 h-full flex items-end justify-center pb-4 pointer-events-none">
        {icon}
      </div>
    </div>
  );
};

export const ControlCenter: React.FC = () => {
  const {
    isControlCenterOpen,
    setControlCenterOpen,
    volume,
    setVolume,
    brightness,
    setBrightness,
  } = useGame();

  const [airplane, setAirplane] = useState(false);
  const [cellular, setCellular] = useState(true);
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [dnd, setDnd] = useState(false);
  const [orientLock, setOrientLock] = useState(false);

  return (
    <AnimatePresence>
      {isControlCenterOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setControlCenterOpen(false)}
          className="absolute inset-0 z-50 bg-black/55 backdrop-blur-3xl flex flex-col justify-start pt-14 px-5 pb-8 select-none"
        >
          <motion.div
            initial={{ y: -24, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -24, scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full space-y-4"
          >
            {/* Top Row: Connectivity 2x2 + Quick Media Tile */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-[24px] bg-white/14 backdrop-blur-2xl border border-white/15 p-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setAirplane((v) => !v);
                  }}
                  aria-label="Mode Pesawat"
                  className={`aspect-square rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    airplane ? 'bg-[#FF9500] text-white' : 'bg-white/18 text-white'
                  }`}
                >
                  <Plane className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setCellular((v) => !v);
                  }}
                  aria-label="Data Seluler"
                  className={`aspect-square rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    cellular && !airplane ? 'bg-[#34C759] text-white' : 'bg-white/18 text-white/75'
                  }`}
                >
                  <Radio className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setWifi((v) => !v);
                  }}
                  aria-label="Wi-Fi"
                  className={`aspect-square rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    wifi && !airplane ? 'bg-[#007AFF] text-white' : 'bg-white/18 text-white/75'
                  }`}
                >
                  <Wifi className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setBluetooth((v) => !v);
                  }}
                  aria-label="Bluetooth"
                  className={`aspect-square rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    bluetooth ? 'bg-[#007AFF] text-white' : 'bg-white/18 text-white/75'
                  }`}
                >
                  <Bluetooth className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-[24px] bg-white/14 backdrop-blur-2xl border border-white/15 p-3.5 flex flex-col justify-between text-white">
                <span className="text-[11px] font-medium text-white/55">Audio Sistem</span>
                <div>
                  <p className="text-[14px] font-semibold truncate">
                    {volume === 0 ? 'Bisu' : 'Suara Aktif'}
                  </p>
                  <p className="text-[12px] text-white/65 tabular-nums">
                    Volume {Math.round(volume * 100)}%
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                  <span className="w-2 h-2 rounded-full bg-[#34C759]" />
                  <span>iPhone</span>
                </div>
              </div>
            </div>

            {/* Middle Row: Quick Toggles + Brightness & Volume Vertical Sliders */}
            <div className="grid grid-cols-4 gap-3.5 items-stretch">
              <div className="col-span-2 grid grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setOrientLock((v) => !v);
                  }}
                  aria-label="Kunci Orientasi"
                  className={`rounded-[22px] border border-white/15 flex items-center justify-center transition-colors cursor-pointer ${
                    orientLock ? 'bg-white text-slate-950' : 'bg-white/14 text-white'
                  }`}
                >
                  <Lock className="w-6 h-6" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setDnd((v) => !v);
                  }}
                  aria-label="Jangan Ganggu"
                  className={`rounded-[22px] border border-white/15 flex items-center justify-center transition-colors cursor-pointer ${
                    dnd ? 'bg-[#5E5CE6] text-white' : 'bg-white/14 text-white'
                  }`}
                >
                  <Moon className="w-6 h-6" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setDnd((v) => !v);
                  }}
                  className="col-span-2 rounded-[22px] bg-white/14 border border-white/15 px-3.5 flex items-center gap-2.5 text-white text-left cursor-pointer"
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      dnd ? 'bg-[#5E5CE6]' : 'bg-white/18'
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-medium truncate">
                    {dnd ? 'Fokus Aktif' : 'Fokus'}
                  </span>
                </button>
              </div>

              <VerticalIOSPillSlider
                value={brightness}
                min={0.45}
                onChange={setBrightness}
                ariaLabel="Kecerahan Layar"
                icon={
                  <Sun
                    className={`w-5 h-5 ${
                      brightness > 0.62 ? 'text-slate-700' : 'text-white'
                    }`}
                  />
                }
              />

              <VerticalIOSPillSlider
                value={volume}
                min={0}
                onChange={setVolume}
                ariaLabel="Volume Suara"
                icon={
                  volume === 0 ? (
                    <VolumeX className="w-5 h-5 text-white" />
                  ) : (
                    <Volume2
                      className={`w-5 h-5 ${volume > 0.3 ? 'text-slate-700' : 'text-white'}`}
                    />
                  )
                }
              />
            </div>
          </motion.div>

          {/* Bottom swipe/tap dismiss area */}
          <div className="mt-auto flex justify-center pt-6">
            <span className="w-[134px] h-[5px] rounded-full bg-white/50" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
