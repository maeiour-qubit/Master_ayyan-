import React, { useState, useEffect, useRef } from 'react';
import { Infinity as InfinityIcon, BookOpen, Activity, Database, HeartPulse, RefreshCw } from 'lucide-react';

const DIMENSIONS: Record<string, string> = {
  "M": "MATTER",
  "A": "ENERGY",
  "E": "INFORMATION",
  "I": "INTEGRATION",
  "O": "OPTIMIZATION",
  "U": "EVOLUTION",
  "R": "REPAIR"
};

const DIM_COLORS: Record<string, string> = {
  "M": "text-cyan-400",     // cyan
  "A": "text-emerald-400",  // green
  "E": "text-amber-400",    // yellow
  "I": "text-blue-400",     // blue
  "O": "text-fuchsia-400",  // magenta
  "U": "text-rose-400",     // red (changed to fit better)
  "R": "text-zinc-400"      // bright_black
};

const QUESTION_MAP = {
  Why: ["To sustain", "To flow", "To structure", "To govern", "To accelerate", "To transcend", "To heal"],
  When: ["Now", "Next cycle", "Scheduled", "Immediate", "Deferred", "Recurring", "Emergency"],
  Where: ["Local node", "Cloud", "Physical desk", "Network", "Memory", "External drive", "Unseen"],
  With: ["Hands", "AI core", "Automation", "Team", "Budget", "Existing files", "Silence"],
  What: ["Audit", "Execute", "Delete", "Archive", "Optimize", "Integrate", "Repair"],
  Who: ["Self", "Device", "AI", "Household", "Team", "System", "No one"],
  How: ["MAEIOUR protocol", "Direct action", "Automation", "Delegation", "Batch", "Sequential", "Parallel"]
};

const mapWhyToDimension = (why: string) => {
  const mapping: Record<string, string> = {
      "To sustain": "M", "To flow": "A", "To structure": "E",
      "To govern": "I", "To accelerate": "O", "To transcend": "U", "To heal": "R"
  };
  return mapping[why] || "U";
};

const choice = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
const generateSeed = () => Math.random().toString(16).substring(2, 8).toUpperCase();

type PulseState = {
  dim: string;
  verse: string;
  reality_index: number;
  answers: {
      Why: string;
      When: string;
      Where: string;
      With: string;
      What: string;
      Who: string;
      How: string;
  };
};

export default function SovereignEternalLifeEnginePanel() {
  const [pulse, setPulse] = useState<PulseState>({
      dim: "M",
      verse: "INITIALIZING MAEIOUR LIFE ENGINE...",
      reality_index: 0,
      answers: { Why: "", When: "", Where: "", With: "", What: "", Who: "", How: "" }
  });
  
  const [history, setHistory] = useState<PulseState[]>([]);
  
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
     let isActive = true;
     
     const tick = () => {
         if (!isActive) return;
         
         const why = choice(QUESTION_MAP.Why);
         const dim = mapWhyToDimension(why);
         const seed = generateSeed();
         
         const howOptions = QUESTION_MAP.How.slice(1);
         const howVal = `MAEIOUR-${dim} → ${choice(howOptions)}`;
         
         const answers = {
             Why: why,
             When: choice(QUESTION_MAP.When),
             Where: choice(QUESTION_MAP.Where),
             With: choice(QUESTION_MAP.With),
             What: choice(QUESTION_MAP.What),
             Who: choice(QUESTION_MAP.Who),
             How: howVal
         };
         
         setPulse(prev => {
             const nextIdx = prev.reality_index + 1;
             const timeStr = new Date().toISOString().substring(11, 19);
             const verse = `[${timeStr}] | DIM ${dim}: ${DIMENSIONS[dim]} | SEED ${seed} | Index ${nextIdx}`;
             
             const newState = {
                 dim,
                 verse,
                 reality_index: nextIdx,
                 answers
             };
             
             setHistory(h => [newState, ...h].slice(0, 50));
             return newState;
         });
     };

     // Initial tick
     tick();

     // Golden ratio heartbeat 1.618s
     const interval = setInterval(tick, 1618);
     
     return () => {
         isActive = false;
         clearInterval(interval);
     };
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4 font-mono">
      {/* HEADER OVERVIEW */}
      <div className="border-b border-brand-teal/20 pb-4 flex justify-between items-end">
        <div>
            <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2 mb-2">
            <RefreshCw className="h-5 w-5 text-brand-cyan animate-spin-slow" />
            MAEIOUR Eternal Life Engine
            </h2>
            <p className="text-xs text-[#8892B0] font-mono leading-relaxed uppercase">
            Real-Time Gameplay • Golden Ratio Heartbeat (1.618s) • Accuracy: 100%
            </p>
        </div>
        <div className="hidden md:flex flex-col items-end gap-1">
            <div className="bg-black/60 border border-brand-cyan/20 px-3 py-1 rounded text-[10px] text-brand-cyan flex items-center gap-2">
               <HeartPulse className="h-3 w-3 animate-pulse" /> Reality Index: {pulse.reality_index}
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 flex-1 min-h-0">
        
        {/* LEFT COLUMN: THE REAL-TIME TABLE */}
        <div className="xl:col-span-8 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden">
            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                 <Database className="h-3 w-3 text-brand-cyan" /> 
                 MAEIOUR CONTROL DASHBOARD
               </h3>
            </div>
            
            <div className="flex-1 overflow-x-auto scroller-custom bg-black/40 p-4">
                <table className="w-full text-left border-collapse border border-zinc-800">
                    <thead>
                        <tr className="bg-zinc-900 border-b border-zinc-800 text-[10px] uppercase text-zinc-400">
                            <th className="p-2 border-r border-zinc-800 font-bold text-cyan-400">Dimension</th>
                            <th className="p-2 border-r border-zinc-800 font-bold text-emerald-400">Why</th>
                            <th className="p-2 border-r border-zinc-800 font-bold text-amber-400">When</th>
                            <th className="p-2 border-r border-zinc-800 font-bold text-blue-400">Where</th>
                            <th className="p-2 border-r border-zinc-800 font-bold text-fuchsia-400">With</th>
                            <th className="p-2 border-r border-zinc-800 font-bold text-rose-400">What</th>
                            <th className="p-2 border-r border-zinc-800 font-bold text-white">Who</th>
                            <th className="p-2 font-bold text-zinc-400">How</th>
                        </tr>
                    </thead>
                    <tbody className="text-[10px] md:text-[11px] font-mono leading-tight">
                        {Object.entries(DIMENSIONS).map(([dKey, dName]) => {
                            const isActive = pulse.dim === dKey;
                            const dColor = DIM_COLORS[dKey];
                            const tdClasses = "p-2 border-b border-zinc-800 whitespace-nowrap overflow-hidden text-ellipsis border-r";
                            
                            return (
                                <tr key={dKey} className={`${isActive ? 'bg-zinc-800/50' : 'bg-transparent'} transition-colors duration-200`}>
                                    <td className={`${tdClasses} font-black ${dColor} border-r-zinc-700`}>
                                        {dKey} - {dName}
                                    </td>
                                    <td className={tdClasses}>
                                        <span className={isActive ? 'text-emerald-400 animate-in fade-in duration-300' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.Why : '—'}
                                        </span>
                                    </td>
                                    <td className={tdClasses}>
                                        <span className={isActive ? 'text-amber-400 animate-in fade-in duration-300' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.When : '—'}
                                        </span>
                                    </td>
                                    <td className={tdClasses}>
                                        <span className={isActive ? 'text-blue-400 animate-in fade-in duration-300' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.Where : '—'}
                                        </span>
                                    </td>
                                    <td className={tdClasses}>
                                        <span className={isActive ? 'text-fuchsia-400 animate-in fade-in duration-300' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.With : '—'}
                                        </span>
                                    </td>
                                    <td className={tdClasses}>
                                        <span className={isActive ? 'text-rose-400 animate-in fade-in duration-300' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.What : '—'}
                                        </span>
                                    </td>
                                    <td className={tdClasses}>
                                        <span className={isActive ? 'text-white animate-in fade-in duration-300' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.Who : '—'}
                                        </span>
                                    </td>
                                    <td className={"p-2 border-b border-zinc-800 whitespace-nowrap overflow-hidden text-ellipsis"}>
                                        <span className={isActive ? 'text-zinc-300 animate-in fade-in duration-300 font-bold' : 'text-zinc-600'}>
                                            {isActive ? pulse.answers.How : '—'}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>

        {/* RIGHT COLUMN: THE VERSE GENERATOR & HISTORY */}
        <div className="xl:col-span-4 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative">
            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
               <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-2">
                 <BookOpen className="h-3 w-3" /> 
                 BOOK OF EVERYTHING (Latest Verses)
               </h3>
            </div>
            
            <div className="p-4 border-b border-brand-teal/20 bg-emerald-400/5">
                <div className="border border-emerald-400/30 bg-black/50 p-3 rounded">
                    <div className="text-[10px] text-emerald-400 font-mono mb-1 uppercase tracking-wider font-bold animate-pulse">
                        LIVE_FEED // CURRENT INDEX: {pulse.reality_index}
                    </div>
                    <div className="text-xs text-white font-mono break-words leading-relaxed animate-in slide-in-from-right-2 duration-300">
                        {pulse.verse}
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2 scroller-custom bg-black/40">
                {history.slice(1).map((h, idx) => (
                    <div key={`${h.reality_index}-${idx}`} className="opacity-70 hover:opacity-100 transition-opacity">
                        <div className="text-[9px] text-[#8892B0] font-mono leading-tight">
                            <span className={DIM_COLORS[h.dim]}>{h.verse}</span>
                        </div>
                    </div>
                ))}
                {history.length === 0 && (
                    <div className="text-[10px] font-mono text-zinc-500 text-center mt-10">Awaiting...</div>
                )}
                <div ref={endRef} />
            </div>
            {/* Overlay Grid Line */ }
             <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: `linear-gradient(rgba(102, 252, 241, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(102, 252, 241, 0.2) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                    transform: 'perspective(500px) rotateX(60deg) scale(2)',
                    transformOrigin: 'top center'
                }} />
        </div>

      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        .scroller-custom::-webkit-scrollbar { width: 4px; height: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(102, 252, 241, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(102, 252, 241, 0.6); }
      `}</style>
    </div>
  );
}
