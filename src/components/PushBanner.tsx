import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useGame } from '../context/GameContext';

export const PushBanner: React.FC = () => {
  const { pushNotification, jumpToNotification, dismissNotification } = useGame();
  const swipeStartY = useRef<number | null>(null);

  return (
    <AnimatePresence>
      {pushNotification && (
        <motion.div
          key={pushNotification.id}
          initial={{ y: -90, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -90, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          onPointerDown={(e) => {
            swipeStartY.current = e.clientY;
          }}
          onPointerUp={(e) => {
            if (swipeStartY.current !== null && swipeStartY.current - e.clientY > 18) {
              dismissNotification();
            }
            swipeStartY.current = null;
          }}
          className="absolute top-[42px] left-3 right-3 z-50"
        >
          <div className="relative rounded-[22px] bg-[#1c1c1e]/92 backdrop-blur-2xl text-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] border border-white/15 overflow-hidden">
            <button
              type="button"
              onClick={() => jumpToNotification(pushNotification)}
              className="w-full text-left px-3.5 py-3 flex items-start gap-3 active:bg-white/10 transition-colors cursor-pointer"
            >
              {pushNotification.avatar ? (
                <div className="relative shrink-0 mt-0.5">
                  <img
                    src={pushNotification.avatar}
                    alt={pushNotification.title}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#34C759] flex items-center justify-center ring-2 ring-[#1c1c1e]">
                    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49-.16 1.24-.75 2.49-1.45 3.31-.18.21-.01.53.26.49 1.68-.26 3.34-.96 4.46-1.74 1.23.3 2.58.45 3.98.45 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
                    </svg>
                  </div>
                </div>
              ) : pushNotification.app === 'x' ? (
                <div className="w-9 h-9 rounded-[10px] bg-black border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
              ) : (
                <div className="w-9 h-9 rounded-[10px] bg-[#34C759] flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49-.16 1.24-.75 2.49-1.45 3.31-.18.21-.01.53.26.49 1.68-.26 3.34-.96 4.46-1.74 1.23.3 2.58.45 3.98.45 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
                  </svg>
                </div>
              )}

              <div className="flex-1 min-w-0 pr-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-white truncate">
                    {pushNotification.title}
                  </span>
                  <span className="text-[11px] text-white/55 shrink-0 tabular-nums">
                    {pushNotification.timestamp}
                  </span>
                </div>
                <p className="text-[12.5px] text-white/85 line-clamp-2 leading-snug mt-0.5">
                  {pushNotification.body}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                dismissNotification();
              }}
              aria-label="Tutup notifikasi"
              className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white/45 hover:text-white/80 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
