import React, { useState, useEffect } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [speed, setSpeed] = useState<'easy' | 'medium' | 'hard'>('medium');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const cycleSpeed = () => {
    setSpeed(prev => {
      if (prev === 'easy') return 'medium';
      if (prev === 'medium') return 'hard';
      return 'easy';
    });
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-black text-[#00fff9]' : 'bg-[#e0e0e0] text-[#ff0055]'} font-silk selection:bg-[#ff00ff]/30 overflow-hidden relative`}>
      <div className={`crt-overlay ${theme === 'light' ? 'opacity-20' : 'opacity-100'}`} />
      <div className="noise" />
      <div className={`scanline ${theme === 'light' ? 'opacity-5' : 'opacity-10'}`} />

      <main className="relative z-10 container mx-auto px-4 py-12 min-h-screen flex flex-col items-center justify-center gap-12">
        <header className="text-center relative w-full">
          <div className="absolute right-0 top-0 flex flex-col gap-4 z-50">
            <button 
              onClick={toggleTheme}
              className={`p-3 border-2 transition-all hover:scale-110 active:scale-95 font-pixel text-[10px] shadow-lg ${
                theme === 'dark' 
                ? 'bg-black border-[#00fff9] text-[#00fff9] hover:bg-[#00fff9] hover:text-black' 
                : 'bg-white border-[#ff0055] text-[#ff0055] hover:bg-[#ff0055] hover:text-white'
              }`}
            >
              {theme === 'dark' ? 'MODE: DARK' : 'MODE: LIGHT'}
            </button>
            <button 
              onClick={cycleSpeed}
              className={`p-3 border-2 transition-all hover:scale-110 active:scale-95 font-pixel text-[10px] shadow-lg ${
                theme === 'dark' 
                ? 'bg-black border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black' 
                : 'bg-white border-[#ff0055] text-[#ff0055] hover:bg-[#ff0055] hover:text-white'
              }`}
            >
              SPEED: {speed.toUpperCase()}
            </button>
          </div>

          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-5xl md:text-7xl font-pixel tracking-tighter uppercase glitch-tear`}
            data-text="NEON_VOID.SYS"
          >
            NEON_VOID.SYS
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={`${theme === 'dark' ? 'text-[#ff00ff]' : 'text-[#ff0055]'} text-[10px] font-pixel uppercase tracking-[0.2em] mt-4`}
          >
            [ STATUS: UNSTABLE ] • [ PROTOCOL: GLITCH ] • [ ENTROPY: HIGH ]
          </motion.div>
        </header>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 w-full max-w-6xl">
          {/* Game Section */}
          <motion.section 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex-1 flex justify-center"
          >
            <SnakeGame theme={theme} speedLevel={speed} />
          </motion.section>

          {/* Sidebar / Player Section */}
          <motion.section 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex flex-col gap-8 w-full max-w-md"
          >
            <div className={`border-2 p-6 relative overflow-hidden group ${theme === 'dark' ? 'border-[#ff00ff] bg-black/80' : 'border-[#ff0055] bg-white/80'}`}>
              <div className={`absolute top-0 left-0 w-full h-[1px] animate-pulse ${theme === 'dark' ? 'bg-[#ff00ff]' : 'bg-[#ff0055]'}`} />
              <h2 className={`text-[12px] font-pixel uppercase mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-[#ff00ff]' : 'text-[#ff0055]'}`}>
                <span className={`w-2 h-2 animate-ping ${theme === 'dark' ? 'bg-[#ff00ff]' : 'bg-[#ff0055]'}`} />
                SYSTEM_LOG.DAT
              </h2>
              <div className="space-y-4 font-mono text-[11px]">
                <div className={`flex justify-between items-center border-b pb-2 ${theme === 'dark' ? 'border-[#ff00ff]/20' : 'border-[#ff0055]/20'}`}>
                  <span className="opacity-50">CORE_ENGINE</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-[#00fff9]' : 'text-[#ff0055]'}`}>[ OVERCLOCKED ]</span>
                </div>
                <div className={`flex justify-between items-center border-b pb-2 ${theme === 'dark' ? 'border-[#ff00ff]/20' : 'border-[#ff0055]/20'}`}>
                  <span className="opacity-50">SIGNAL_DELAY</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-[#ff00ff]' : 'text-[#ff0055]'}`}>0.0003ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-50">NEURAL_LINK</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-[#00fff9]' : 'text-[#ff0055]'}`}>[ SYNCED ]</span>
                </div>
              </div>
            </div>

            <MusicPlayer theme={theme} />

            <div className="text-center font-pixel text-[8px] space-y-2 opacity-40">
              <p>INPUT: [SPACE] // INTERRUPT_PROCESS</p>
              <p>INPUT: [ARROWS] // VECTOR_CONTROL</p>
            </div>
          </motion.section>
        </div>

        <footer className="absolute bottom-6 left-0 w-full text-center">
          <p className={`text-[8px] font-pixel tracking-[0.4em] ${theme === 'dark' ? 'text-[#ff00ff]/30' : 'text-[#ff0055]/30'}`}>
            TERMINAL_ID: 4x5da3rq3r64vormcmq3tt • (C) 2026 VOID_CORP
          </p>
        </footer>
      </main>
    </div>
  );
}
