import React, { useState, useEffect, useRef } from 'react';
import { 
  AudioWaveform, 
  Search, 
  History, 
  Activity, 
  RadioTower, 
  Music, 
  Globe2, 
  Settings, 
  KeyRound,
  Play,
  Square,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';

interface EngineState {
  cycle: number;
  status: 'IDLE' | 'INGESTING' | 'ORCHESTRATING' | 'STREAMING' | 'SLEEPING';
  lastSearch: string;
  historyQueue: string[];
  searchSnippets: string[];
  lyriaPrompt: string;
  dominantBand: string;
  phiMeta: number;
}

export default function SovereignPerpetualEnginePanel() {
  const [isRunning, setIsRunning] = useState(false);
  const [engineState, setEngineState] = useState<EngineState>({
    cycle: 0,
    status: 'IDLE',
    lastSearch: 'emerging ambient audio synthesis 2026',
    historyQueue: [],
    searchSnippets: [],
    lyriaPrompt: 'Awaiting initialization...',
    dominantBand: 'MUR',
    phiMeta: 0.98,
  });

  const [vowelVector, setVowelVector] = useState<number[]>(Array(20).fill(0.5));

  // Simulated Engine Loop
  useEffect(() => {
    if (!isRunning) return;

    let cancel = false;

    const runCycle = async () => {
      while (!cancel && isRunning) {
        // 1. INGESTING
        setEngineState(prev => ({ ...prev, cycle: prev.cycle + 1, status: 'INGESTING' }));
        await new Promise(r => setTimeout(r, 2000));
        if (cancel) break;

        const fakeHistory = [
          'Ambient Drone C-Sharp',
          'Solar Resonance 432Hz',
          'Deep Sea Tomography'
        ];
        const fakeSnippets = [
          'Latest trends show a shift towards generative structural noise.',
          'Quantum stochastic routing applied to modular synth arrays.'
        ];
        
        setEngineState(prev => ({ 
          ...prev, 
          historyQueue: fakeHistory,
          searchSnippets: fakeSnippets
        }));

        // 2. ORCHESTRATING
        setEngineState(prev => ({ ...prev, status: 'ORCHESTRATING' }));
        await new Promise(r => setTimeout(r, 2500));
        if (cancel) break;

        const bands = ['MAR', 'MER', 'MIR', 'MOR', 'MUR'];
        const randomBand = bands[Math.floor(Math.random() * bands.length)];
        
        // Randomize 20-band vector (summing roughly to 10 for display)
        const newVector = Array.from({ length: 20 }, () => Math.random());
        const sum = newVector.reduce((a, b) => a + b, 0);
        const normalizedVector = newVector.map(v => (v / sum) * 10);
        
        setVowelVector(normalizedVector);
        
        setEngineState(prev => ({ 
          ...prev, 
          status: 'STREAMING',
          dominantBand: randomBand,
          lyriaPrompt: `Continuous low-frequency ${randomBand}-phase drone transitioning into crisp physical sequences.`,
          lastSearch: `resonance ${randomBand.toLowerCase()} telemetry drift`
        }));

        // 3. STREAMING & SLEEPING
        await new Promise(r => setTimeout(r, 3000));
        if (cancel) break;
        
        setEngineState(prev => ({ ...prev, status: 'SLEEPING' }));
        await new Promise(r => setTimeout(r, 4000)); // Sleep before next cycle
      }
    };

    runCycle();

    return () => {
      cancel = true;
    };
  }, [isRunning]);

  return (
    <div className="flex flex-col gap-6 font-mono" id="perpetual-engine-container">
      
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-fuchsia-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-fuchsia-500/10 text-fuchsia-400 text-[7px] tracking-widest border-b border-l border-fuchsia-500/20">
          TECHNICAL SURFING // PERPETUAL ENGINE
        </div>
        
        <div className="space-y-2 max-w-2xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <RadioTower className="h-5 w-5 text-fuchsia-400" /> 
            Perpetual MAEIOUR Feedback Engine
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            A continuous execution loop processing background telemetry, YouTube Music history, and Google Search trends into a real-time WebSocket audio stream via Lyria.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10">
          <div className="text-center">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">ENGINE STATE</div>
            <div className={`text-md font-black uppercase ${
              engineState.status === 'IDLE' ? 'text-zinc-500' :
              engineState.status === 'INGESTING' ? 'text-blue-400 animate-pulse' :
              engineState.status === 'ORCHESTRATING' ? 'text-purple-400 animate-pulse' :
              engineState.status === 'STREAMING' ? 'text-emerald-400' : 'text-amber-500'
            }`}>
              {engineState.status}
            </div>
          </div>
          <button 
            onClick={() => setIsRunning(!isRunning)}
            className={`px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 ${
              isRunning 
                ? 'bg-red-950/40 text-red-500 border-red-500/40 hover:bg-red-900/40' 
                : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40 hover:bg-emerald-900/40'
            }`}
          >
            {isRunning ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {isRunning ? 'HALT ENGINE' : 'ENGAGE LOOP'}
          </button>
        </div>
      </section>

      {/* THREE-COLUMN ARCHITECTURE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COL 1: Ingest & Surf */}
        <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 relative overflow-hidden">
          {engineState.status === 'INGESTING' && <div className="absolute inset-0 bg-blue-500/5 animate-pulse pointer-events-none" />}
          
          <h3 className="text-sm font-black text-blue-400 uppercase tracking-widest border-b border-zinc-900 pb-3 flex items-center gap-2">
            <Globe2 className="h-4 w-4" /> 1. Ingest & Surf (Async)
          </h3>
          
          <div className="space-y-4 flex-1">
            <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
              <h4 className="text-[10px] text-zinc-500 font-bold tracking-widest flex items-center gap-1.5 mb-2">
                <Music className="h-3 w-3" /> YT MUSIC HISTORY
              </h4>
              {engineState.historyQueue.length > 0 ? (
                <ul className="text-xs text-zinc-300 space-y-1">
                  {engineState.historyQueue.map((track, i) => <li key={i}>• {track}</li>)}
                </ul>
              ) : <div className="text-xs text-zinc-600 italic">Waiting for telemetry...</div>}
            </div>

            <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
              <h4 className="text-[10px] text-zinc-500 font-bold tracking-widest flex items-center gap-1.5 mb-2">
                <Search className="h-3 w-3" /> CURRENT SEARCH VECTOR
              </h4>
              <div className="text-xs text-blue-300 bg-blue-950/20 p-2 rounded border border-blue-900/30">
                "{engineState.lastSearch}"
              </div>
              <div className="mt-2 space-y-1">
                {engineState.searchSnippets.map((snip, i) => (
                  <p key={i} className="text-[10px] text-zinc-400 leading-relaxed truncate">› {snip}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COL 2: Parse Kernel */}
        <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 relative overflow-hidden">
          {engineState.status === 'ORCHESTRATING' && <div className="absolute inset-0 bg-purple-500/5 animate-pulse pointer-events-none" />}
          
          <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest border-b border-zinc-900 pb-3 flex items-center gap-2">
            <Cpu className="h-4 w-4" /> 2. Parse Kernel (Gemini)
          </h3>
          
          <div className="space-y-4 flex-1 flex flex-col">
            <div className="flex justify-between items-center bg-zinc-950 p-3 rounded border border-zinc-900">
              <span className="text-[10px] text-zinc-500 font-bold tracking-widest">DOMINANT BAND</span>
              <span className="text-sm font-black text-purple-400">{engineState.dominantBand}</span>
            </div>

            <div className="bg-zinc-950 p-3 rounded border border-zinc-900 flex-1 flex flex-col">
              <h4 className="text-[10px] text-zinc-500 font-bold tracking-widest flex items-center gap-1.5 mb-3">
                <Layers className="h-3 w-3" /> 20-BAND VOWEL MATRIX
              </h4>
              <div className="flex-1 grid grid-cols-5 gap-1.5 items-end h-32 pt-2">
                {vowelVector.map((val, i) => (
                  <div key={i} className="w-full bg-zinc-900 rounded-t relative group flex flex-col justify-end h-full">
                    <div 
                      className="w-full bg-purple-500/80 rounded-t transition-all duration-500 ease-out"
                      style={{ height: `${Math.max(5, (val / 1) * 10)}%` }}
                    />
                    {/* Tooltip on hover */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-[8px] text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none z-20">
                      {val.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-[8px] text-zinc-600 font-bold uppercase">
                <span>A</span>
                <span>E</span>
                <span>I</span>
                <span>O</span>
                <span>U</span>
              </div>
            </div>
          </div>
        </div>

        {/* COL 3: Lyria Output Stream */}
        <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 relative overflow-hidden">
          {engineState.status === 'STREAMING' && <div className="absolute inset-0 bg-emerald-500/5 animate-pulse pointer-events-none" />}
          
          <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest border-b border-zinc-900 pb-3 flex items-center gap-2">
            <AudioWaveform className="h-4 w-4" /> 3. Stream Output
          </h3>
          
          <div className="space-y-4 flex-1">
            <div className="bg-zinc-950 p-3 rounded border border-zinc-900 h-24 flex items-center justify-center relative overflow-hidden">
              {engineState.status === 'STREAMING' ? (
                <div className="flex items-center gap-1">
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-1.5 bg-emerald-400 rounded-full animate-pulse"
                      style={{ 
                        height: `${Math.random() * 40 + 10}px`,
                        animationDuration: `${Math.random() * 0.5 + 0.3}s`
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-xs text-zinc-700 italic">Streaming Offline...</div>
              )}
            </div>

            <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
              <h4 className="text-[10px] text-zinc-500 font-bold tracking-widest flex items-center gap-1.5 mb-2">
                <Sparkles className="h-3 w-3" /> LYRIA DSP PROMPT
              </h4>
              <p className="text-xs text-emerald-200 leading-relaxed italic">
                "{engineState.lyriaPrompt}"
              </p>
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono border-t border-zinc-900 pt-3">
              <span>TARGET: wss://api.google.deepmind/v1/lyria</span>
              <span className="text-emerald-500">CYCLE: {engineState.cycle}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Configuration Settings Box */}
      <div className="bg-[#050A0F] border border-zinc-900 rounded-lg p-5 shadow-inner mt-2">
        <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2 mb-4">
          <Settings className="h-3 w-3" /> Technical Surfing Credentials
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] text-zinc-400 uppercase tracking-widest">GEMINI_API_KEY</label>
            <div className="flex items-center bg-black border border-zinc-800 rounded px-3 py-2">
              <KeyRound className="h-3 w-3 text-zinc-600 mr-2" />
              <input type="password" value="••••••••••••••••" readOnly className="bg-transparent text-xs text-zinc-300 w-full outline-none" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] text-zinc-400 uppercase tracking-widest">CSE_API_KEY</label>
            <div className="flex items-center bg-black border border-zinc-800 rounded px-3 py-2">
              <KeyRound className="h-3 w-3 text-zinc-600 mr-2" />
              <input type="password" value="••••••••••••••••" readOnly className="bg-transparent text-xs text-zinc-300 w-full outline-none" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] text-zinc-400 uppercase tracking-widest">CSE_ID</label>
            <div className="flex items-center bg-black border border-zinc-800 rounded px-3 py-2">
              <History className="h-3 w-3 text-zinc-600 mr-2" />
              <input type="text" value="surf_engine_77x9" readOnly className="bg-transparent text-xs text-zinc-300 w-full outline-none" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] text-zinc-400 uppercase tracking-widest">YT_HEADERS_AUTH</label>
            <div className="flex items-center bg-black border border-zinc-800 rounded px-3 py-2">
              <Activity className="h-3 w-3 text-zinc-600 mr-2" />
              <span className="text-xs text-emerald-500 font-bold uppercase">Configured</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
