import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GameProvider, useGame } from './context/GameContext';
import { StatusBar } from './components/StatusBar';
import { PushBanner } from './components/PushBanner';
import { ControlCenter } from './components/ControlCenter';
import { LockScreen } from './components/LockScreen';
import { HomeScreen } from './components/HomeScreen';
import { MessagesApp } from './components/MessagesApp';
import { XApp } from './components/XApp';
import { PhoneApp } from './components/PhoneApp';
import { SafariApp } from './components/SafariApp';
import { PhotosApp } from './components/PhotosApp';
import { NotesApp } from './components/NotesApp';
import { WeatherApp } from './components/WeatherApp';
import { SettingsApp } from './components/SettingsApp';

const FullScreenIOS: React.FC = () => {
  const { isLocked, activeApp, appOrigin, goHome, brightness, isControlCenterOpen } = useGame();
  const swipeStartY = useRef<number | null>(null);

  const isDarkStatus =
    isLocked ||
    activeApp === 'home' ||
    activeApp === 'x' ||
    activeApp === 'weather' ||
    isControlCenterOpen;

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (swipeStartY.current !== null) {
      const deltaY = swipeStartY.current - e.clientY;
      swipeStartY.current = null;
      if (deltaY > 14 && activeApp !== 'home') {
        goHome();
      }
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] bg-[#050507] flex justify-center overflow-hidden select-none">
      {/* Full-bleed iOS screen on mobile; centered bezel-less ergonomic screen on desktop */}
      <main
        aria-label="Layar iOS"
        data-ios-viewport="true"
        className="relative w-full md:max-w-[430px] h-[100dvh] bg-black overflow-hidden flex flex-col md:shadow-[0_0_80px_rgba(0,0,0,0.9)]"
      >
        {/* Persistent Top iOS Status Bar */}
        <div className="absolute top-0 left-0 right-0 z-40 pointer-events-none">
          <StatusBar theme={isDarkStatus ? 'dark' : 'light'} />
        </div>

        {/* Interactive iOS Push Notification Banner */}
        <PushBanner />

        {/* Lock Screen or Unlocked Home + Spring-Zoom Apps */}
        <AnimatePresence mode="wait">
          {isLocked ? (
            <LockScreen key="lockscreen" />
          ) : (
            <div key="unlocked" className="relative flex-1 w-full h-full overflow-hidden bg-black">
              {/* Persistent Home Screen underneath for authentic iOS icon zoom */}
              <motion.div
                animate={{
                  scale: activeApp === 'home' ? 1 : 0.93,
                  opacity: activeApp === 'home' ? 1 : 0.65,
                }}
                transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
                className="absolute inset-0 z-0"
              >
                <HomeScreen />
              </motion.div>

              {/* Active App Spring/Bezier Zoom from/to Icon Origin */}
              <AnimatePresence>
                {activeApp !== 'home' && (
                  <motion.div
                    key={activeApp}
                    style={{ transformOrigin: appOrigin }}
                    initial={{ scale: 0.16, opacity: 0, borderRadius: '44px' }}
                    animate={{ scale: 1, opacity: 1, borderRadius: '0px' }}
                    exit={{ scale: 0.16, opacity: 0, borderRadius: '44px' }}
                    transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
                    className="absolute inset-0 z-20 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                  >
                    {activeApp === 'messages' && <MessagesApp />}
                    {activeApp === 'x' && <XApp />}
                    {activeApp === 'phone' && <PhoneApp />}
                    {activeApp === 'safari' && <SafariApp />}
                    {activeApp === 'photos' && <PhotosApp />}
                    {activeApp === 'notes' && <NotesApp />}
                    {activeApp === 'weather' && <WeatherApp />}
                    {activeApp === 'settings' && <SettingsApp />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>

        {/* Frosted-glass iOS Control Center */}
        <ControlCenter />

        {/* Screen Brightness Dimmer controlled via Control Center */}
        {brightness < 1 && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[60] bg-black pointer-events-none transition-opacity duration-100"
            style={{ opacity: Math.max(0, 1 - brightness) }}
          />
        )}

        {/* Persistent Bottom iOS Home Indicator Bar when unlocked */}
        {!isLocked && !isControlCenterOpen && (
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="absolute bottom-0 left-0 right-0 z-40 h-7 flex items-end justify-center pb-2 pointer-events-none"
          >
            <button
              type="button"
              onClick={() => {
                if (activeApp !== 'home') goHome();
              }}
              aria-label="Home"
              className={`pointer-events-auto group px-8 py-2 -mb-1 flex items-center justify-center ${
                activeApp !== 'home' ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                className={`block w-[134px] h-[5px] rounded-full transition-all duration-150 ${
                  activeApp === 'home' || activeApp === 'x' || activeApp === 'weather'
                    ? 'bg-white/80 group-hover:bg-white'
                    : 'bg-slate-900/75 group-hover:bg-slate-900'
                } ${activeApp !== 'home' ? 'group-hover:w-[148px]' : ''}`}
              />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <FullScreenIOS />
    </GameProvider>
  );
}
