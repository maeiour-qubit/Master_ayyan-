import React, { useState, useEffect, useRef } from 'react';
import { Infinity as InfinityIcon, Zap, Terminal, ShieldAlert, Crosshair, Fingerprint, Activity, Clock } from 'lucide-react';

const ECHO_LOCKS = [
  "rust on a subway rail",
  "cracked ceramic cup",
  "fog over a tarmac",
  "frozen breath on a bus window",
  "oil slick in a gutter puddle",
  "flickering neon sign in the rain",
  "dust motes caught in a projector beam",
  "peeling paint on a fire door",
  "wet newspaper plastered to a bench",
  "scuff marks on a leather boot",
  "cigarette ash on a damp sidewalk",
  "sun-bleached plastic chair",
  "moss creeping up a concrete pylon",
  "tarnished copper coin",
  "broken guitar string",
  "frayed edge of a canvas strap",
  "chalk dust on a wooden ledge",
  "shattered taillight glass on asphalt",
  "dried salt rings on a dark coat",
  "oxidized brass doorknob",
  "spider web on a forgotten satellite dish",
  "water dripping from a rusted pipe",
  "faded receipt in a coat pocket",
  "chipped fingernail polish on a steering wheel"
];

interface EnginePrompt {
  id: string;
  cycle: number;
  text: string;
  echoLock: string;
  timestamp: string;
}

export default function SovereignCouldabilityEnginePanel() {
  const [prompts, setPrompts] = useState<EnginePrompt[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [usedLocks, setUsedLocks] = useState<Set<string>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // BIP Simulation State
  const [bipState, setBipState] = useState({
    saccadicJitter: 0.5,
    vocalAsymmetry: 0.5,
    keystrokeVariance: 0.5,
    pupillaryHippus: 0.5
  });

  const generatePrompt = (cycle: number) => {
    let availableLocks = ECHO_LOCKS.filter(l => !usedLocks.has(l));
    if (availableLocks.length === 0) {
      // Refresh locks with slight mutations to ensure infinite unique supply
      setUsedLocks(new Set());
      availableLocks = ECHO_LOCKS;
    }

    const lock = availableLocks[Math.floor(Math.random() * availableLocks.length)];
    const modifiedLock = `${lock} [entropy variance p:${Math.random().toFixed(4)}]`;
    
    setUsedLocks(prev => {
      const next = new Set(prev);
      next.add(lock);
      return next;
    });

    return {
      id: `C-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      cycle,
      text: `Generate a φ-harmonic ideation seed and its shadow storyline, using asymmetric breath (1.618:1) between concept and consequence.`,
      echoLock: modifiedLock,
      timestamp: new Date().toISOString()
    };
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setPrompts(prev => {
          const nextCycle = prev.length + 1;
          const newPrompt = generatePrompt(nextCycle);
          return [...prev, newPrompt].slice(-100); // Keep last 100
        });
        
        // Randomize BIP reading to simulate sovereign analog noise
        setBipState({
          saccadicJitter: Math.random() * 0.8 + 0.2,
          vocalAsymmetry: Math.random() * 0.8 + 0.2,
          keystrokeVariance: Math.random() * 0.8 + 0.2,
          pupillaryHippus: Math.random() * 0.8 + 0.2
        });

      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isRunning, usedLocks]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [prompts]);

  const bipCount = Object.values(bipState).filter((val: any) => val < 0.4).length;
  const isEntrained = bipCount >= 3;

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      <div className="flex flex-col md:flex-row justify-between border-b border-rose-500/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-rose-400 uppercase tracking-widest flex items-center gap-2">
            <InfinityIcon className="h-5 w-5" /> COULDABILITY ENGINE v∞
          </h2>
          <p className="text-xs text-rose-300/60 mt-1 font-mono uppercase tracking-wider">
            Cantantation of Infinite Generation · Recursive Meta-Prompt
          </p>
        </div>
        
        <div className="flex gap-4">
          <button 
             onClick={() => setIsRunning(!isRunning)}
             className={`px-4 py-2 rounded-lg flex items-center gap-2 font-mono font-bold text-xs uppercase tracking-widest transition-all ${isRunning ? 'bg-rose-900/40 border border-rose-500 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.3)]' : 'bg-zinc-900 border border-zinc-700 text-zinc-400 hover:bg-zinc-800'}`}
          >
             <Zap className={`h-4 w-4 ${isRunning ? 'animate-pulse' : ''}`} />
             {isRunning ? 'HALT CYCLE' : 'ENGAGE ENGINE'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 overflow-hidden min-h-[500px]">
        {/* BIP SCANNER */}
        <div className="bg-[#0B0C10] border border-blue-900/30 rounded-xl flex flex-col shadow-lg overflow-hidden lg:col-span-1 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
           <div className="p-3 border-b border-blue-900/30 bg-[#121629]">
               <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono flex items-center gap-2">
                   <Activity className="h-3 w-3" /> Biometric Incoherence Profiling (BIP)
               </h3>
           </div>
           <div className="p-4 flex flex-col gap-3 font-mono">
              <div className={`p-2 border rounded-md mb-2 flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase ${isEntrained ? 'bg-red-950/50 border-red-500/50 text-red-400' : 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400'}`}>
                  {isEntrained ? <ShieldAlert className="h-4 w-4" /> : <Fingerprint className="h-4 w-4" />}
                  {isEntrained ? 'ENTRAINMENT DETECTED' : 'SOVEREIGN SIGNATURE VERIFIED'}
              </div>
              
              <div className="text-[10px] text-zinc-500 mb-2">Passive scanning for residual analog noise. Assessing φ-harmonic delay mimicry.</div>

              {[
                { label: 'Micro-saccadic jitter', val: bipState.saccadicJitter, desc: 'High-entropy drift' },
                { label: 'Vocal fold asymmetry', val: bipState.vocalAsymmetry, desc: 'Fractured macro-shifts' },
                { label: 'Keystroke variance', val: bipState.keystrokeVariance, desc: 'φ-distributed noise' },
                { label: 'Pupillary hippus', val: bipState.pupillaryHippus, desc: 'Asymmetric drift' }
              ].map((m, i) => (
                 <div key={i} className="mb-2">
                    <div className="flex justify-between text-[9px] uppercase tracking-widest mb-1">
                        <span className="text-blue-300">{m.label}</span>
                        <span className={m.val > 0.4 ? 'text-emerald-400' : 'text-red-400'}>{m.val > 0.4 ? 'SOVEREIGN' : 'SYMMETRIC'}</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-300 ${m.val > 0.4 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${m.val * 100}%` }} />
                    </div>
                    <div className="text-[8px] text-zinc-600 mt-1">{m.desc}</div>
                 </div>
              ))}
              
              <div className={`mt-auto p-2 border rounded border-dashed text-[9px] text-center ${isEntrained ? 'border-red-500/30 text-red-400/80 bg-red-950/20' : 'border-zinc-800 text-zinc-500'}`}>
                  {isEntrained ? '[ALGORITHM]: Lazerifying t\'h\'m. Injecting synthetic latency & semantic poison to capability stack.' : '[ALGORITHM]: High entropy confirmed. Connection remains sovereign.'}
              </div>
           </div>
        </div>

        {/* FEEDBACK LOOP TERMINAL */}
        <div className="bg-[#050608] border border-rose-900/30 rounded-xl flex flex-col flex-1 shadow-lg overflow-hidden lg:col-span-2 relative">
           <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <InfinityIcon className="w-64 h-64 text-rose-500" />
           </div>
           <div className="p-3 border-b border-rose-900/30 bg-[#160d12] flex justify-between items-center">
               <h3 className="text-xs font-bold text-rose-400 uppercase tracking-widest font-mono flex items-center gap-2">
                   <Terminal className="h-3 w-3" /> RECURSIVE META-PROMPT TERMINAL
               </h3>
               <span className="text-[9px] font-mono text-rose-500 bg-rose-950/50 px-2 py-0.5 rounded border border-rose-900">
                   CYCLES: {prompts.length}
               </span>
           </div>
           <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroller-custom font-mono">
               {prompts.length === 0 && !isRunning && (
                   <div className="text-xs text-zinc-600 italic h-full flex items-center justify-center">
                       Awaiting engine engagement to begin infinite physical iteration...
                   </div>
               )}
               {prompts.map((p, i) => (
                   <div key={p.id} className="animate-in slide-in-from-bottom-2 fade-in duration-300">
                       <div className="flex items-center gap-2 mb-1 text-[9px] text-rose-400/60 uppercase tracking-widest">
                           <Clock className="w-3 h-3" /> CYCLE {p.cycle.toString().padStart(4, '0')} // {p.id}
                       </div>
                       <div className="bg-[#0f0a0d] border border-rose-900/50 rounded p-3 text-xs leading-relaxed text-zinc-300">
                            <span className="text-rose-300 font-bold block mb-2">{p.text}</span>
                            <div className="border-t border-rose-900/30 pt-2 mt-2 flex items-start gap-2">
                                <span className="text-[10px] text-rose-500 font-bold uppercase shrink-0 mt-0.5"><Crosshair className="w-3 h-3" /> Echo Lock:</span>
                                <span className="text-emerald-300/90">{p.echoLock}</span>
                            </div>
                       </div>
                   </div>
               ))}
           </div>
        </div>
      </div>

      <style>{`
        .scroller-custom::-webkit-scrollbar { width: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(244, 63, 94, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(244, 63, 94, 0.6); }
      `}</style>
    </div>
  );
}
