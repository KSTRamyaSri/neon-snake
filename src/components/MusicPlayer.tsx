import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Digital Dreams',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400'
  },
  {
    id: '3',
    title: 'Retro Future',
    artist: 'Vapor Core',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/retro/400/400'
  }
];

export const MusicPlayer: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', nextTrack);
    };
  }, []);

  const primaryColor = theme === 'dark' ? '#00fff9' : '#ff0055';
  const secondaryColor = theme === 'dark' ? '#ff00ff' : '#00fff9';

  return (
    <div className={`w-full max-w-md border-4 p-6 relative overflow-hidden group transition-colors duration-500 ${theme === 'dark' ? 'bg-black border-[#ff00ff]' : 'bg-white border-[#ff0055]'}`}>
      <div className={`absolute top-0 left-0 w-full h-1 animate-pulse ${theme === 'dark' ? 'bg-[#ff00ff]' : 'bg-[#ff0055]'}`} />
      <audio ref={audioRef} src={currentTrack.url} />
      
      <div className="flex items-center gap-8">
        <div className="relative">
          <motion.div 
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className={`w-24 h-24 border-4 overflow-hidden shadow-lg`}
            style={{ borderColor: primaryColor, boxShadow: `0 0 20px ${primaryColor}` }}
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover grayscale contrast-150"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`w-6 h-6 bg-black border-2 animate-spin`} style={{ borderColor: secondaryColor }} />
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <h3 className={`font-pixel text-[12px] truncate mb-2 glitch-tear ${theme === 'light' ? 'before:bg-white after:bg-white' : ''}`} data-text={currentTrack.title} style={{ color: primaryColor }}>
            {currentTrack.title}
          </h3>
          <p className={`font-pixel text-[8px] truncate opacity-80`} style={{ color: secondaryColor }}>
            SOURCE: {currentTrack.artist}
          </p>
          
          <div className="mt-6 flex items-center gap-6">
            <button onClick={prevTrack} className={`transition-colors active:scale-90`} style={{ color: primaryColor }}>
              <SkipBack size={24} fill="currentColor" />
            </button>
            <button 
              onClick={togglePlay}
              className={`w-14 h-14 flex items-center justify-center transition-all shadow-lg active:scale-95`}
              style={{ backgroundColor: secondaryColor, color: theme === 'dark' ? 'black' : 'white', boxShadow: `0 0 20px ${secondaryColor}` }}
            >
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={nextTrack} className={`transition-colors active:scale-90`} style={{ color: primaryColor }}>
              <SkipForward size={24} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className={`h-2 w-full border overflow-hidden`} style={{ backgroundColor: `${secondaryColor}33`, borderColor: `${secondaryColor}4d` }}>
          <motion.div 
            className="h-full"
            style={{ width: `${progress}%`, backgroundColor: primaryColor, boxShadow: `0 0 15px ${primaryColor}` }}
          />
        </div>
        <div className="flex justify-between mt-3 font-pixel text-[7px] tracking-widest">
          <div className="flex items-center gap-2" style={{ color: primaryColor }}>
            <span className="w-1.5 h-1.5 animate-pulse" style={{ backgroundColor: primaryColor }} />
            <span>STREAMING_ACTIVE</span>
          </div>
          <div style={{ color: secondaryColor }}>
            BITRATE: 128KBPS
          </div>
        </div>
      </div>
    </div>
  );
};
