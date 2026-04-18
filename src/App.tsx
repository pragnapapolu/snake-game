import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Trophy, Activity } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30 overflow-x-hidden font-sans">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <nav className="relative z-10 px-8 py-6 flex items-center justify-between border-b border-white/5 backdrop-blur-sm bg-black/20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
            <Activity className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tighter uppercase">Neon Snake</h1>
            <p className="text-[10px] text-emerald-500/70 uppercase tracking-widest font-bold">System Status: Active</p>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
          <a href="#" className="hover:text-emerald-500 transition-colors">Arcade</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Audio</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Stats</a>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-1">Session Score</p>
            <p className="text-4xl font-mono tabular-nums leading-none tracking-tighter glitch text-emerald-500">
              {score.toString().padStart(4, '0')}
            </p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex items-center space-x-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <Trophy className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-bold font-mono">{highScore}</span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Section - Game Info */}
        <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">Controls</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-center">
                <p className="text-[10px] text-white/30 uppercase mb-1">Move</p>
                <p className="text-xs font-bold">ARROWS</p>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-center">
                <p className="text-[10px] text-white/30 uppercase mb-1">Pause</p>
                <p className="text-xs font-bold">SPACE</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-white/5 border border-white/5 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Activity className="w-12 h-12" />
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-4">Live Metrics</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Speed Level</span>
                <span className="text-lg font-mono">{(score / 10 + 1).toFixed(0)}</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-emerald-500" 
                  animate={{ width: `${Math.min(100, (score / 2 + 5))}%` }}
                />
              </div>
              <p className="text-[9px] text-white/30 leading-relaxed italic">
                Advanced neural feedback loop active. Speed increases every food cycle.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Center Section - Game Canvas */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-emerald-500/10 blur-2xl rounded-full animate-pulse pointer-events-none" />
            <SnakeGame onScoreChange={handleScoreChange} />
          </motion.div>
          
          <div className="mt-8 flex items-center space-x-4">
             <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] bg-neutral-900 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="user" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
             </div>
             <p className="text-xs text-white/40 font-medium">32 Players online now</p>
          </div>
        </div>

        {/* Right Section - Music Player */}
        <div className="lg:col-span-3 space-y-8 order-3 lg:order-3">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-500">Audio Terminal</h4>
            <MusicPlayer />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 border border-white/5 rounded-3xl bg-black/40 backdrop-blur-sm"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Global Top Score</h4>
            </div>
            <div className="space-y-3">
              {[
                { name: 'X_CYBER', score: 1450 },
                { name: 'NEON_RUNNER', score: 1220 },
                { name: 'VOID_PLAYER', score: 980 }
              ].map((entry, idx) => (
                <div key={idx} className="flex justify-between items-center group">
                  <span className="text-xs font-mono text-white/60 group-hover:text-white transition-colors uppercase">{entry.name}</span>
                  <span className="text-xs font-bold text-emerald-500/80">{entry.score}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="relative z-10 py-12 border-t border-white/5 mt-12 bg-black/40">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-30 gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Integrated Synth Systems &copy; 2026</p>
          <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-widest">
            <span className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              <span>Core Stable</span>
            </span>
            <span>Latency: 12ms</span>
            <span>Region: NEO-TYO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
