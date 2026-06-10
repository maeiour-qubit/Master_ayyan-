import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Target, Binary, Network, Globe2, Activity, PlayCircle, PlusCircle, Database, Cpu } from 'lucide-react';

interface MaeiourSmartHeaderProps {
  viewMode: string;
  utcTimestamp: string;
  matrixDrift?: number;
}

export default function MaeiourSmartHeader({ viewMode, utcTimestamp, matrixDrift = 12.4 }: MaeiourSmartHeaderProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [agentsActive, setAgentsActive] = useState(true);
  const [builtModules, setBuiltModules] = useState(108);

  useEffect(() => {
    if (!agentsActive) return;
    const interval = setInterval(() => {
      setBuiltModules(prev => prev + Math.floor(Math.random() * 3));
    }, 3500);
    return () => clearInterval(interval);
  }, [agentsActive]);

  const branches = [
    { id: 'MAR', name: 'MAR', icon: <Database className="h-4 w-4" />, desc: 'Matter & Action', color: 'text-indigo-400', bgColor: 'bg-indigo-400/10' },
    { id: 'MER', name: 'MER', icon: <Globe2 className="h-4 w-4" />, desc: 'Energy & Value', color: 'text-emerald-400', bgColor: 'bg-emerald-400/10' },
    { id: 'MIR', name: 'MIR', icon: <Binary className="h-4 w-4" />, desc: 'Information & Pattern', color: 'text-amber-400', bgColor: 'bg-amber-400/10' },
    { id: 'MOR', name: 'MOR', icon: <Cpu className="h-4 w-4" />, desc: 'Organization & Structure', color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
    { id: 'MUR', name: 'MUR', icon: <Network className="h-4 w-4" />, desc: 'User & Experience', color: 'text-cyan-400', bgColor: 'bg-cyan-400/10' },
  ];

  return (
    <header className="border-b border-brand-cyan/15 bg-[#0B0C10]/95 backdrop-blur-md sticky top-0 z-50 flex flex-col items-center justify-center pt-8 pb-6 px-4 relative z-50 shadow-2xl">
      
      {/* Central Logo & Interaction Area */}
      <div 
        className="relative flex flex-col items-center cursor-pointer group z-20"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div 
          animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          className="h-20 w-20 bg-gradient-to-br from-brand-teal via-brand-cyan to-brand-slate rounded-xl flex items-center justify-center p-[2px] shadow-[0_0_30px_rgba(102,252,241,0.3)] mb-4"
        >
          <div className="h-full w-full bg-[#0B0C10] rounded-[10px] flex items-center justify-center relative overflow-hidden">
             {/* DNA Helix Pulse Effect */}
             <div className="absolute inset-0 bg-brand-cyan/10 animate-pulse" />
             <span className="font-display text-white font-black text-2xl tracking-tighter neon-text-cyan z-10">M</span>
          </div>
        </motion.div>

        <h1 className="text-2xl font-display font-extrabold tracking-widest text-white uppercase text-center w-full">
          MAEIOUR <span className="text-brand-cyan">R.S.E.</span>
        </h1>
        
        <p className="text-[10px] text-zinc-400 font-mono tracking-tight text-center max-w-2xl mt-3 leading-relaxed uppercase border-t border-brand-teal/20 pt-3">
          // Quantum Personal Statistical Ledger & Web5 Autonomous Synthesis Architecture. 
          A profoundly common linguistic codex structuring DNA-level ontological truth into a unified reality framework. 
          Building private semantic ecosystems dynamically without friction.
        </p>

        {/* Hover Branches Spread */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, staggerChildren: 0.1 }}
              className="absolute top-[110%] mt-4 left-1/2 -translate-x-1/2 flex gap-4 w-max p-4 bg-[#1F2833]/90 backdrop-blur-xl border border-brand-teal/30 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              {branches.map((branch, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={branch.id} 
                  className={`flex flex-col items-center p-4 rounded-lg border border-brand-teal/20 ${branch.bgColor} w-32`}
                >
                  <div className={`p-2 rounded-full bg-black/40 mb-2 border border-zinc-700/50 ${branch.color}`}>
                    {branch.icon}
                  </div>
                  <span className={`text-lg font-black ${branch.color} tracking-widest`}>{branch.name}</span>
                  <span className="text-[9px] text-[#C5C6C7] font-mono text-center uppercase mt-1 opacity-80">{branch.desc}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Autonomous Buildable Agency (Header Top Left & Right widgets) */}
      <div className="absolute top-4 right-6 flex items-center gap-6 text-xs font-mono">
        <div className="flex items-center gap-2 bg-[#1F2833]/80 px-3 py-1.5 rounded-lg border border-brand-teal/20">
          <span className="text-[#8892B0]">DRIFT:</span>
          <span className={`font-bold uppercase tracking-wider ${matrixDrift > 15 ? 'text-rose-500 animate-pulse' : 'text-emerald-400 font-extrabold'}`}>
            {matrixDrift.toFixed(1)}% {matrixDrift > 15 ? 'DRIFT' : 'ALIGN'}
          </span>
        </div>
        <div className="flex items-center gap-2 bg-[#1F2833]/80 px-3 py-1.5 rounded-lg border border-brand-teal/20">
          <span className="text-[#8892B0]">STATE:</span>
          <span className="text-brand-cyan font-bold uppercase tracking-widest">{viewMode}</span>
        </div>
        <div className="flex items-center gap-2 text-white/70">
          <span className="text-brand-teal">LCT:</span> 
          <span>{utcTimestamp}</span>
        </div>
      </div>

      <div className="absolute top-4 left-6 flex items-center gap-3">
        <div className="flex flex-col gap-1.5 p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/20 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${agentsActive ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]' : 'bg-zinc-600'}`} />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#C5C6C7]">
              Autonomous Agency Builder
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 mt-2 border-t border-emerald-500/20 pt-2">
             <div className="text-[9px] text-zinc-400 uppercase">Constructed Nodes: <strong className="text-emerald-400 text-sm ml-1">{builtModules.toLocaleString()}</strong></div>
             <button 
                onClick={() => setAgentsActive(!agentsActive)}
                className="text-[9px] uppercase px-2 py-1 bg-emerald-900/40 text-emerald-300 border border-emerald-500/30 rounded hover:bg-emerald-800 focus:outline-none transition-colors"
              >
               {agentsActive ? 'Suspend' : 'Resume'}
             </button>
          </div>
        </div>
      </div>
      
    </header>
  );
}
