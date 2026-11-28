import React, { useRef } from 'react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';

interface StatusBarProps {
  theme: 'light' | 'dark';
}

export const StatusBar: React.FC<StatusBarProps> = ({ theme }) => {
  const { clockTime, setControlCenterOpen } = useGame();
  const isLightText = theme === 'dark';
  const dragStartY = useRef<number | null>(null);

  return (
    <div
      className={`relative z-40 w-full flex items-center justify-between px-6 pt-3 pb-2 select-none shrink-0 transition-colors duration-200 ${
        isLightText ? 'text-white' : 'text-slate-950'
      }`}
    >
      {/* Left: Real-time clock */}
      <span className="text-[15.5px] font-semibold tracking-tight tabular-nums leading-none">
        {clockTime}
      </span>

      {/* Right: Strictly 3 precision iOS vector icons (4-bar Cellular, Wi-Fi, Battery with level fill bar inside) */}
      <button
        type="button"
        aria-label="Buka Control Center"
        onClick={() => {
          soundEngine.unlock();
          soundEngine.playTap();
          setControlCenterOpen(true);
        }}
        onPointerDown={(e) => {
          dragStartY.current = e.clientY;
        }}
        onPointerUp={(e) => {
          if (dragStartY.current !== null && e.clientY - dragStartY.current > 12) {
            soundEngine.unlock();
            setControlCenterOpen(true);
          }
          dragStartY.current = null;
        }}
        className="pointer-events-auto flex items-center gap-[6px] py-1 -my-1 pl-3 cursor-pointer active:scale-95 transition-transform focus:outline-none"
      >
        {/* 4 Cellular signal bars */}
        <svg className="w-[17px] h-[11.5px]" viewBox="0 0 17 12" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="2.8" height="4" rx="0.9" />
          <rect x="4.6" y="5.5" width="2.8" height="6.5" rx="0.9" />
          <rect x="9.2" y="3" width="2.8" height="9" rx="0.9" />
          <rect x="13.8" y="0.5" width="2.8" height="11.5" rx="0.9" opacity="0.35" />
        </svg>

        {/* Wi-Fi icon */}
        <svg className="w-[15.5px] h-[11.5px]" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
          <path d="M8 9.6a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm-3.1-1.9a4.4 4.4 0 0 1 6.2 0 .7.7 0 0 1-.98 1 3 3 0 0 0-4.24 0 .7.7 0 0 1-.98-1Zm-2.4-2.4a7.8 7.8 0 0 1 11 0 .7.7 0 0 1-.99.99 6.4 6.4 0 0 0-9.02 0 .7.7 0 0 1-.99-.99ZM.2 2.9a11.1 11.1 0 0 1 15.6 0 .7.7 0 0 1-.99.99 9.7 9.7 0 0 0-13.62 0 .7.7 0 0 1-.99-.99Z" />
        </svg>

        {/* Clean iOS Battery with internal level fill bar */}
        <div className="flex items-center gap-[1.5px]">
          <div
            className={`w-[25px] h-[12px] rounded-[3.8px] border-[1.3px] p-[1.5px] flex items-center ${
              isLightText ? 'border-white/50' : 'border-slate-900/45'
            }`}
          >
            <div
              className={`h-full w-[82%] rounded-[2px] ${
                isLightText ? 'bg-white' : 'bg-slate-950'
              }`}
            />
          </div>
          <div
            className={`w-[1.5px] h-[4px] rounded-r-sm ${
              isLightText ? 'bg-white/50' : 'bg-slate-900/45'
            }`}
          />
        </div>
      </button>
    </div>
  );
};
