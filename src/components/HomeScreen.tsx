import React, { useMemo, useState } from 'react';
import { Cloud, CloudMoon, Search, Sun, X as CloseIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { CHARACTERS, WALLPAPER_URL } from '../data/story';
import { AppScreen } from '../types';
import { soundEngine } from '../utils/sound';

const SEARCHABLE_APPS: Array<{ id: AppScreen; name: string }> = [
  { id: 'messages', name: 'Messages' },
  { id: 'x', name: 'X' },
  { id: 'notes', name: 'Catatan' },
  { id: 'photos', name: 'Photos' },
  { id: 'weather', name: 'Cuaca' },
  { id: 'settings', name: 'Pengaturan' },
  { id: 'phone', name: 'Telepon' },
  { id: 'safari', name: 'Safari' },
];

export const HomeScreen: React.FC = () => {
  const {
    babak,
    openApp,
    totalUnreadMessages,
    unreadXCount,
    unreadPhoneCount,
  } = useGame();

  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState('');

  const isNight = babak === 1;
  const WeatherWidgetIcon = isNight ? CloudMoon : Sun;

  const filteredSpotlightApps = useMemo(() => {
    const q = spotlightQuery.trim().toLowerCase();
    if (!q) return SEARCHABLE_APPS;
    return SEARCHABLE_APPS.filter((a) => a.name.toLowerCase().includes(q));
  }, [spotlightQuery]);

  const handleOpenFromElement = (app: AppScreen, e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const container = target.closest('[data-ios-viewport="true"]');
    if (container) {
      const cRect = container.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      const xPct = (((tRect.left + tRect.width / 2 - cRect.left) / cRect.width) * 100).toFixed(1);
      const yPct = (((tRect.top + tRect.height / 2 - cRect.top) / cRect.height) * 100).toFixed(1);
      openApp(app, `${xPct}% ${yPct}%`);
      return;
    }
    openApp(app);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden select-none">
      {/* Full-Bleed Wallpaper */}
      <div className="absolute inset-0 z-0 bg-[#0b101b]">
        <img
          src={WALLPAPER_URL}
          alt="Wallpaper iPhone"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom scale-[1.48] origin-bottom opacity-92"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090e18] via-[#0c1322]/70 to-transparent h-[55%]" />
        <div className="absolute inset-0 bg-black/12" />
      </div>

      {/* Main iOS Home Screen (2x2 Widgets + Label-less Large Icons + Search + Dock) */}
      <div className="relative z-10 flex-1 w-full flex flex-col justify-between px-5 pt-15 pb-8">
        <div className="space-y-5">
          {/* Top 2x2 Side-by-Side Widgets (No Labels) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Left 2x2 Weather Widget */}
            <button
              type="button"
              aria-label="Cuaca Jakarta"
              onClick={(e) => handleOpenFromElement('weather', e)}
              className={`aspect-square w-full text-left rounded-[24px] p-3.5 text-white flex flex-col justify-between ring-1 ring-inset ring-white/18 shadow-[0_14px_32px_rgba(0,0,0,0.34)] transition-transform duration-150 active:scale-95 cursor-pointer ${
                isNight
                  ? 'bg-gradient-to-b from-[#1F58A8] via-[#1B4A8E] to-[#15366B]'
                  : 'bg-gradient-to-b from-[#1E6AC8] via-[#1B5EB8] to-[#284F8E]'
              }`}
            >
              <div>
                <p className="text-[15px] font-semibold text-white leading-tight">
                  Jakarta
                </p>
                <p className="text-[44px] font-light tracking-[-0.04em] leading-none mt-0.5 tabular-nums">
                  {isNight ? '28°' : '25°'}
                </p>
              </div>

              <div className="pt-1">
                <WeatherWidgetIcon
                  className={`w-[18px] h-[18px] ${
                    isNight ? 'text-[#FFD60A]' : 'text-[#FFD60A] fill-[#FFD60A]'
                  }`}
                  strokeWidth={2}
                />
                <p className="text-[12.5px] font-semibold text-white leading-tight mt-1">
                  {isNight ? 'Berawan' : 'Cerah'}
                </p>
                <p className="text-[12px] font-medium text-white/90 tabular-nums leading-tight mt-0.5">
                  {isNight ? 'T:32°  R:25°' : 'T:33°  R:24°'}
                </p>
              </div>
            </button>

            {/* Right 2x2 Map / Location Widget */}
            <button
              type="button"
              aria-label="Lokasi Menteng, Jakarta"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
              }}
              className="aspect-square w-full text-left rounded-[24px] overflow-hidden relative bg-[#EEF1EA] ring-1 ring-inset ring-black/10 shadow-[0_14px_32px_rgba(0,0,0,0.34)] transition-transform duration-150 active:scale-95 cursor-pointer"
            >
              {/* Crisp Stylized Vector Street Map */}
              <svg
                viewBox="0 0 180 180"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <rect width="180" height="180" fill="#EFF2EB" />
                {/* Park green blocks */}
                <path d="M0 78 L64 62 L82 118 L18 148 L0 135 Z" fill="#CBE7BA" />
                <path d="M98 118 L156 108 L180 154 L112 180 Z" fill="#D5ECC6" />
                {/* River / Water */}
                <path d="M138 0 L180 0 L180 86 Q150 62 142 36 Z" fill="#A5D8F3" />
                {/* Secondary roads */}
                <path d="M22 0 L84 180" stroke="#E0E4DB" strokeWidth="5" fill="none" />
                <path d="M0 44 L152 14" stroke="#E0E4DB" strokeWidth="4.5" fill="none" />
                <path d="M0 108 L180 76" stroke="#FFFFFF" strokeWidth="7" fill="none" />
                <path d="M58 0 L122 180" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                <path d="M134 38 L108 180" stroke="#FFFFFF" strokeWidth="6" fill="none" />
                {/* Subtle map road labels */}
                <text
                  x="22"
                  y="34"
                  fill="#8B9186"
                  fontSize="6.5"
                  fontWeight="600"
                  transform="rotate(71 22 34)"
                >
                  JL. THAMRIN
                </text>
                <text x="143" y="22" fill="#4C7D9B" fontSize="6.5" fontWeight="600">
                  Ciliwung
                </text>
              </svg>

              {/* Floating Circular Avatar Pin */}
              <div className="relative z-10 flex flex-col items-center justify-center pt-5 pl-6">
                <div className="relative">
                  <div className="w-[54px] h-[54px] rounded-full bg-white p-[3px] shadow-[0_6px_16px_rgba(0,0,0,0.22)]">
                    <img
                      src={CHARACTERS.adrian.avatar}
                      alt={CHARACTERS.adrian.shortName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#34C759] ring-2 ring-white shadow-sm" />
                </div>
              </div>

              {/* Bottom Street & City Overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white/95 via-white/75 to-transparent pt-5 pb-3 px-3.5">
                <p className="text-[13px] font-semibold text-slate-900 leading-tight truncate">
                  Jl. Menteng
                </p>
                <p className="text-[12px] text-slate-600 leading-tight truncate">
                  Jakarta
                </p>
              </div>
            </button>
          </div>

          {/* 4-Column Label-less Large iOS Icons */}
          <div className="grid grid-cols-4 gap-x-4 gap-y-[18px] pt-0.5 justify-items-center">
            {/* Row 1: Messages, X, Notes, Photos */}
            <button
              type="button"
              aria-label="Messages"
              onClick={(e) => handleOpenFromElement('messages', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="relative w-[64px] h-[64px] rounded-[15px] bg-gradient-to-b from-[#65F278] to-[#1EC337] ring-1 ring-inset ring-white/25 shadow-[0_8px_18px_rgba(0,0,0,0.34)] flex items-center justify-center">
                <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49-.16 1.24-.75 2.49-1.45 3.31-.18.21-.01.53.26.49 1.68-.26 3.34-.96 4.46-1.74 1.23.3 2.58.45 3.98.45 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
                </svg>
                {totalUnreadMessages > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#FF3B30] text-white text-[12px] font-bold flex items-center justify-center shadow-md tabular-nums">
                    {totalUnreadMessages}
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              aria-label="X"
              onClick={(e) => handleOpenFromElement('x', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="relative w-[64px] h-[64px] rounded-[15px] bg-gradient-to-b from-[#1e1f23] to-[#050507] ring-1 ring-inset ring-white/18 shadow-[0_8px_18px_rgba(0,0,0,0.4)] flex items-center justify-center">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                {unreadXCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#FF3B30] text-white text-[12px] font-bold flex items-center justify-center shadow-md tabular-nums">
                    {unreadXCount}
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              aria-label="Notes"
              onClick={(e) => handleOpenFromElement('notes', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="w-[64px] h-[64px] rounded-[15px] bg-white ring-1 ring-inset ring-black/5 shadow-[0_8px_18px_rgba(0,0,0,0.34)] overflow-hidden flex flex-col">
                <div className="h-[18px] bg-gradient-to-b from-[#FFD60A] to-[#F5C400] w-full shrink-0 border-b border-dashed border-amber-700/30" />
                <div className="flex-1 flex flex-col justify-evenly px-0 py-1 bg-white">
                  <span className="h-[1px] w-full bg-slate-200" />
                  <span className="h-[1px] w-full bg-slate-200" />
                  <span className="h-[1px] w-full bg-slate-200" />
                </div>
              </div>
            </button>

            <button
              type="button"
              aria-label="Photos"
              onClick={(e) => handleOpenFromElement('photos', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="w-[64px] h-[64px] rounded-[15px] bg-white ring-1 ring-inset ring-black/5 shadow-[0_8px_18px_rgba(0,0,0,0.34)] flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-11 h-11">
                  <ellipse cx="20" cy="11" rx="4.2" ry="7.5" fill="#FF3B30" opacity="0.88" />
                  <ellipse cx="26.5" cy="13.5" rx="4.2" ry="7.5" fill="#FF9500" opacity="0.88" transform="rotate(45 26.5 13.5)" />
                  <ellipse cx="29" cy="20" rx="7.5" ry="4.2" fill="#FFCC00" opacity="0.9" />
                  <ellipse cx="26.5" cy="26.5" rx="4.2" ry="7.5" fill="#34C759" opacity="0.88" transform="rotate(-45 26.5 26.5)" />
                  <ellipse cx="20" cy="29" rx="4.2" ry="7.5" fill="#32ADE6" opacity="0.88" />
                  <ellipse cx="13.5" cy="26.5" rx="4.2" ry="7.5" fill="#007AFF" opacity="0.88" transform="rotate(45 13.5 26.5)" />
                  <ellipse cx="11" cy="20" rx="7.5" ry="4.2" fill="#AF52DE" opacity="0.88" />
                  <ellipse cx="13.5" cy="13.5" rx="4.2" ry="7.5" fill="#FF2D55" opacity="0.88" transform="rotate(-45 13.5 13.5)" />
                </svg>
              </div>
            </button>

            {/* Row 2: Weather, Settings, Safari, Phone */}
            <button
              type="button"
              aria-label="Weather"
              onClick={(e) => handleOpenFromElement('weather', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="w-[64px] h-[64px] rounded-[15px] bg-gradient-to-b from-[#4597E8] to-[#1D5CA8] ring-1 ring-inset ring-white/25 shadow-[0_8px_18px_rgba(0,0,0,0.34)] flex items-center justify-center relative overflow-hidden">
                <Sun className="w-6 h-6 text-[#FFD60A] fill-[#FFD60A] translate-x-2 -translate-y-1.5" />
                <Cloud className="w-8 h-8 text-white fill-white/95 absolute bottom-2 left-2.5 drop-shadow-sm" />
              </div>
            </button>

            <button
              type="button"
              aria-label="Settings"
              onClick={(e) => handleOpenFromElement('settings', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="w-[64px] h-[64px] rounded-[15px] bg-gradient-to-b from-[#D2D5DC] to-[#8A8F99] ring-1 ring-inset ring-white/30 shadow-[0_8px_18px_rgba(0,0,0,0.34)] flex items-center justify-center">
                <svg viewBox="0 0 36 36" className="w-11 h-11 text-[#26282D]">
                  <circle cx="18" cy="18" r="12" fill="none" stroke="currentColor" strokeWidth="3.2" strokeDasharray="3 2.5" />
                  <circle cx="18" cy="18" r="9" fill="#32353C" stroke="#E2E5EC" strokeWidth="1.2" />
                  <path d="M18 11V25M11.9 14.5L24.1 21.5M24.1 14.5L11.9 21.5" stroke="#B6BBC4" strokeWidth="1.6" />
                  <circle cx="18" cy="18" r="3.4" fill="#9A9FA8" stroke="#26282D" strokeWidth="1" />
                </svg>
              </div>
            </button>

            <button
              type="button"
              aria-label="Safari"
              onClick={(e) => handleOpenFromElement('safari', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="w-[64px] h-[64px] rounded-[15px] bg-white ring-1 ring-inset ring-black/5 shadow-[0_8px_18px_rgba(0,0,0,0.34)] flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#2EB6FF] to-[#007AFF] flex items-center justify-center relative">
                  <svg viewBox="0 0 24 24" className="w-8 h-8">
                    <polygon points="14.5,9.5 18,6 10.5,13.5" fill="#FF3B30" />
                    <polygon points="9.5,14.5 6,18 13.5,10.5" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            </button>

            <button
              type="button"
              aria-label="Phone"
              onClick={(e) => handleOpenFromElement('phone', e)}
              className="focus:outline-none cursor-pointer active:scale-92 transition-transform duration-150"
            >
              <div className="relative w-[64px] h-[64px] rounded-[15px] bg-gradient-to-b from-[#65F278] to-[#1EC337] ring-1 ring-inset ring-white/25 shadow-[0_8px_18px_rgba(0,0,0,0.34)] flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {unreadPhoneCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#FF3B30] text-white text-[12px] font-bold flex items-center justify-center shadow-md tabular-nums">
                    {unreadPhoneCount}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>

        <div className="space-y-4 mt-auto">
          {/* Authentic iOS Search Pill above Dock */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setIsSpotlightOpen(true)}
              className="px-3.5 py-1.5 rounded-full bg-white/22 hover:bg-white/30 active:scale-95 backdrop-blur-2xl saturate-150 border border-white/18 text-white/95 text-[12px] font-medium flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Search className="w-3 h-3 text-white/95" strokeWidth={2.4} />
              <span>Search</span>
            </button>
          </div>

          {/* Frosted Glass Bottom Dock */}
          <div className="rounded-[30px] bg-white/24 backdrop-blur-2xl saturate-150 border border-white/20 px-4 py-3 grid grid-cols-4 gap-3 justify-items-center shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
            <button
              type="button"
              onClick={(e) => handleOpenFromElement('phone', e)}
              aria-label="Phone"
              className="cursor-pointer focus:outline-none active:scale-92 transition-transform duration-150"
            >
              <div className="relative w-[60px] h-[60px] rounded-[15px] bg-gradient-to-b from-[#65F278] to-[#1EC337] ring-1 ring-inset ring-white/30 shadow-md flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {unreadPhoneCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#FF3B30] text-white text-[11px] font-bold flex items-center justify-center shadow tabular-nums">
                    {unreadPhoneCount}
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={(e) => handleOpenFromElement('safari', e)}
              aria-label="Safari"
              className="cursor-pointer focus:outline-none active:scale-92 transition-transform duration-150"
            >
              <div className="w-[60px] h-[60px] rounded-[15px] bg-white ring-1 ring-inset ring-black/5 shadow-md flex items-center justify-center">
                <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#2EB6FF] to-[#007AFF] flex items-center justify-center relative">
                  <svg viewBox="0 0 24 24" className="w-7 h-7">
                    <polygon points="14.5,9.5 18,6 10.5,13.5" fill="#FF3B30" />
                    <polygon points="9.5,14.5 6,18 13.5,10.5" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={(e) => handleOpenFromElement('messages', e)}
              aria-label="Messages"
              className="cursor-pointer focus:outline-none active:scale-92 transition-transform duration-150"
            >
              <div className="relative w-[60px] h-[60px] rounded-[15px] bg-gradient-to-b from-[#65F278] to-[#1EC337] ring-1 ring-inset ring-white/30 shadow-md flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49-.16 1.24-.75 2.49-1.45 3.31-.18.21-.01.53.26.49 1.68-.26 3.34-.96 4.46-1.74 1.23.3 2.58.45 3.98.45 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
                </svg>
                {totalUnreadMessages > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#FF3B30] text-white text-[11px] font-bold flex items-center justify-center shadow tabular-nums">
                    {totalUnreadMessages}
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={(e) => handleOpenFromElement('photos', e)}
              aria-label="Photos"
              className="cursor-pointer focus:outline-none active:scale-92 transition-transform duration-150"
            >
              <div className="w-[60px] h-[60px] rounded-[15px] bg-white ring-1 ring-inset ring-black/5 shadow-md flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-10 h-10">
                  <ellipse cx="20" cy="11" rx="4.2" ry="7.5" fill="#FF3B30" opacity="0.88" />
                  <ellipse cx="26.5" cy="13.5" rx="4.2" ry="7.5" fill="#FF9500" opacity="0.88" transform="rotate(45 26.5 13.5)" />
                  <ellipse cx="29" cy="20" rx="7.5" ry="4.2" fill="#FFCC00" opacity="0.9" />
                  <ellipse cx="26.5" cy="26.5" rx="4.2" ry="7.5" fill="#34C759" opacity="0.88" transform="rotate(-45 26.5 26.5)" />
                  <ellipse cx="20" cy="29" rx="4.2" ry="7.5" fill="#32ADE6" opacity="0.88" />
                  <ellipse cx="13.5" cy="26.5" rx="4.2" ry="7.5" fill="#007AFF" opacity="0.88" transform="rotate(45 13.5 26.5)" />
                  <ellipse cx="11" cy="20" rx="7.5" ry="4.2" fill="#AF52DE" opacity="0.88" />
                  <ellipse cx="13.5" cy="13.5" rx="4.2" ry="7.5" fill="#FF2D55" opacity="0.88" transform="rotate(-45 13.5 13.5)" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Spotlight Search Overlay */}
      <AnimatePresence>
        {isSpotlightOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              setIsSpotlightOpen(false);
              setSpotlightQuery('');
            }}
            className="absolute inset-0 z-30 bg-black/55 backdrop-blur-2xl saturate-150 pt-16 px-4 flex flex-col"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="flex-1 h-10 rounded-2xl bg-white/18 border border-white/20 px-3 flex items-center gap-2">
                  <Search className="w-4 h-4 text-white/75 shrink-0" />
                  <input
                    autoFocus
                    type="text"
                    value={spotlightQuery}
                    onChange={(e) => setSpotlightQuery(e.target.value)}
                    placeholder="Search"
                    className="w-full bg-transparent text-[15px] text-white placeholder:text-white/60 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsSpotlightOpen(false);
                    setSpotlightQuery('');
                  }}
                  className="text-[14px] font-medium text-white/90 px-2 py-1 cursor-pointer active:scale-95"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl bg-white/15 border border-white/15 divide-y divide-white/10 overflow-hidden">
                {filteredSpotlightApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      setIsSpotlightOpen(false);
                      setSpotlightQuery('');
                      openApp(app.id);
                    }}
                    className="w-full px-4 py-3 text-left text-[15px] font-medium text-white hover:bg-white/10 active:bg-white/15 cursor-pointer"
                  >
                    {app.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
