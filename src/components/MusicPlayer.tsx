import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  duration: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "AI Synth-01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "Cyber Rhythm",
    artist: "Digital Soul",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "Grid Pulse",
    artist: "Binary Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:22"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
      <audio
        ref={audioRef}
        src={track.url}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center space-x-6">
        <div className="w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-white/5 relative group overflow-hidden">
          <Music className={`w-8 h-8 text-white/40 ${isPlaying ? 'animate-pulse' : ''}`} />
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-white truncate tracking-tight">{track.title}</h3>
          <p className="text-white/40 text-sm font-medium uppercase tracking-widest mt-1">{track.artist}</p>
          <div className="mt-4 flex items-center space-x-2">
             <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
               <div 
                 className={`h-full bg-emerald-500 transition-all duration-1000 ${isPlaying ? 'w-1/2' : 'w-1/4'}`} 
               />
             </div>
             <span className="text-[10px] text-white/30 font-mono tracking-tighter">{track.duration}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between px-4">
        <button 
          onClick={prevTrack}
          className="p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          <SkipBack className="w-6 h-6" />
        </button>

        <button 
          onClick={togglePlay}
          className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-white/10"
        >
          {isPlaying ? <Pause className="fill-current w-6 h-6" /> : <Play className="fill-current w-6 h-6 ml-1" />}
        </button>

        <button 
          onClick={nextTrack}
          className="p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-[10px] text-white/20 uppercase tracking-[0.2em] font-bold">
        <span className="flex items-center space-x-2">
          <Volume2 className="w-3 h-3" />
          <span>Surround On</span>
        </span>
        <span className="animate-pulse flex items-center space-x-1">
          <span className="w-1 h-1 bg-emerald-500 rounded-full" />
          <span>Streaming High Fidelity</span>
        </span>
      </div>
    </div>
  );
}
