import React, { useState, useEffect } from 'react';
import { 
  AudioWaveform,
  Activity,
  Zap,
  Music,
  Brain,
  Layers,
  Database,
  Cpu,
  Volume2,
  Droplet
} from 'lucide-react';

export default function SovereignExpandedTelemetryPanel() {
  const [isRunning, setIsRunning] = useState(false);
  const [cycleId, setCycleId] = useState<string>('AWAITING_INGESTION');
  
  const [sonicData, setSonicData] = useState<any>({
    current_track: "Resonance Cascade",
    tempo_bpm: 110,
    complexity_index: 0.85,
    vowel_vector_20band: [0.1, 0.4, 0.8, 0.2, 0.9, 0.3, 0.5, 0.7, 0.2, 0.1, 0.6, 0.8, 0.3, 0.4, 0.9, 0.1, 0.2, 0.5, 0.7, 0.6],
    emotional_valence: "Calming/Focus"
  });

  const [physicalData, setPhysicalData] = useState<any>({
    power_input_mw: 14.2,
    water_reserve_liters: 850000,
    yield_velocity_metric: "Optimal"
  });
  
  const [normalizedAnalytics, setNormalizedAnalytics] = useState<any>({
    power_ratio: 0.142,
    water_ratio: 0.425,
    yield_ratio: 1.0,
    tempo_ratio: 0.611,
    cognitive_focus_weight: 0.85,
    vowel_resonance_mean: 0.46
  });

  const [ledger, setLedger] = useState<any>({
    water_scarcity: 0.1,
    energy_balance: 0.142,
    human_cognitive_load: 0.85
  });
  
  const [humanPanel, setHumanPanel] = useState<string>('');

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const newPower = 12 + Math.random() * 5;
      const newWater = 800000 + Math.random() * 100000;
      
      const newBpm = 100 + Math.floor(Math.random() * 20);
      const newComplexity = 0.7 + Math.random() * 0.2;
      const trackOptions = ["Resonance Cascade", "Solar Drone", "Deep Aquifer", "Kinetic Shift", "Neural Canopy"];
      const newTrack = trackOptions[Math.floor(Math.random() * trackOptions.length)];
      
      setPhysicalData({
        power_input_mw: newPower,
        water_reserve_liters: newWater,
        yield_velocity_metric: "Optimal"
      });
      
      setSonicData((prev: any) => ({
        ...prev,
        current_track: newTrack,
        tempo_bpm: newBpm,
        complexity_index: newComplexity,
      }));
      
      const pRatio = Math.min(1.0, newPower / 100.0);
      const wRatio = Math.min(1.0, newWater / 2000000);
      const focusWt = newComplexity;
      const sonicMean = 0.46; 
      
      setNormalizedAnalytics({
        power_ratio: pRatio,
        water_ratio: wRatio,
        yield_ratio: 1.0,
        tempo_ratio: Math.min(1.0, newBpm / 180.0),
        cognitive_focus_weight: focusWt,
        vowel_resonance_mean: sonicMean
      });
      
      setLedger({
        water_scarcity: 0.1,
        energy_balance: pRatio,
        human_cognitive_load: focusWt
      });
      
      setHumanPanel(`📍 Sector: Circular_City_Sector_3
💧 Water ratio: ${wRatio.toFixed(2)} | ⚡ Power ratio: ${pRatio.toFixed(2)}
🎵 Active Track: ${newTrack} | 🧠 Focus Vector: ${focusWt.toFixed(2)}`);
      
      setCycleId(`CYC-${new Date().toISOString().split('T')[1].replace('Z', '')}`);

    }, 3000);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="flex flex-col gap-6 font-mono" id="expanded-telemetry-container">
      
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-indigo-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-indigo-500/10 text-indigo-400 text-[7px] tracking-widest border-b border-l border-indigo-500/20">
          TELEMETRY LOOP // EXPANDED
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-indigo-400" /> 
            Physical + Auditory Synthesis
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Feeding auditory semantics into the pipeline. The A-Zone maps sonic resonance alongside raw resource consumption metrics, balancing physical assets with human cognitive alignment.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10">
          <div className="text-center">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">CYCLE ID</div>
            <div className="text-indigo-400 font-bold uppercase text-[10px] tracking-wider w-24 truncate">
              {cycleId}
            </div>
          </div>
          <button 
            onClick={() => setIsRunning(!isRunning)}
            className={`px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 ${
              isRunning 
                ? 'bg-red-950/40 text-red-500 border-red-500/40 hover:bg-red-900/40' 
                : 'bg-indigo-950/40 text-indigo-400 border-indigo-500/40 hover:bg-indigo-900/40'
            }`}
          >
            <Activity className={`h-3 w-3 ${isRunning ? 'animate-pulse' : ''}`} />
            {isRunning ? 'HALT TELEMETRY' : 'ENGAGE INGESTION'}
          </button>
        </div>
      </section>

      {/* CORE COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT: Physical & Auditory Ingestion */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-4 flex flex-col shadow-xl">
            <h3 className="text-xs font-black text-amber-500 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-3 flex items-center gap-2">
              <Database className="h-4 w-4" /> Physical Ingestion (Sensors)
            </h3>
            <div className="space-y-2 text-[10px] font-mono">
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><Zap className="h-3 w-3" /> POWER_IN</span>
                <span className="text-amber-400 font-bold">{physicalData.power_input_mw.toFixed(2)} MW</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><Droplet className="h-3 w-3" /> H2O_RESERVE</span>
                <span className="text-blue-400 font-bold">{physicalData.water_reserve_liters.toFixed(0)} L</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><Activity className="h-3 w-3" /> YIELD_VELOCITY</span>
                <span className="text-emerald-400 font-bold">{physicalData.yield_velocity_metric}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-4 flex flex-col shadow-xl relative overflow-hidden">
            {isRunning && <div className="absolute inset-0 bg-indigo-500/5 animate-pulse pointer-events-none" />}
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-3 flex items-center gap-2">
              <Music className="h-4 w-4" /> Auditory Ingestion (YT)
            </h3>
            <div className="space-y-2 text-[10px] font-mono relative z-10">
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><AudioWaveform className="h-3 w-3" /> TRACK</span>
                <span className="text-indigo-300 font-bold truncate max-w-[120px]">{sonicData.current_track}</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">TEMPO</span>
                <span className="text-purple-400 font-bold">{sonicData.tempo_bpm} BPM</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">COMPLEXITY</span>
                <span className="text-pink-400 font-bold">{sonicData.complexity_index.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">EMOTIONAL VALENCE</span>
                <span className="text-teal-400 font-bold">{sonicData.emotional_valence}</span>
              </div>
            </div>
            
            <div className="mt-3">
              <div className="text-[8px] text-zinc-600 font-bold uppercase mb-1">20-Band Vector Matrix</div>
              <div className="flex gap-0.5 h-6 items-end">
                {sonicData.vowel_vector_20band.map((v: number, i: number) => (
                  <div key={i} className="flex-1 bg-indigo-500/50 transition-all duration-500" style={{ height: `${v * 100}%` }} />
                ))}
              </div>
            </div>
          </div>
          
        </div>

        {/* MIDDLE: Expanded A-Zone & Ledger */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col shadow-xl flex-1 justify-center relative">
            <h3 className="absolute top-4 left-4 right-4 text-xs font-black text-white uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2">
              <Layers className="h-4 w-4 text-emerald-500" /> Expanded A-Zone
            </h3>
            
            <div className="mt-8 space-y-4">
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900 relative">
                <div className="text-[8px] text-emerald-500 font-black tracking-widest absolute -top-2 left-3 bg-zinc-950 px-1 border border-zinc-900 rounded">PHYSICAL RATIOS</div>
                <div className="grid grid-cols-2 gap-2 text-[10px] mt-2">
                  <div className="flex flex-col">
                    <span className="text-zinc-500">POWER</span>
                    <span className="text-amber-400 font-bold">{normalizedAnalytics.power_ratio.toFixed(3)}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500">WATER</span>
                    <span className="text-blue-400 font-bold">{normalizedAnalytics.water_ratio.toFixed(3)}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900 relative">
                <div className="text-[8px] text-indigo-500 font-black tracking-widest absolute -top-2 left-3 bg-zinc-950 px-1 border border-zinc-900 rounded">COGNITIVE RATIOS</div>
                <div className="grid grid-cols-2 gap-2 text-[10px] mt-2">
                  <div className="flex flex-col">
                    <span className="text-zinc-500">FOCUS WT</span>
                    <span className="text-purple-400 font-bold">{normalizedAnalytics.cognitive_focus_weight.toFixed(3)}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500">TEMPO</span>
                    <span className="text-pink-400 font-bold">{normalizedAnalytics.tempo_ratio.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-zinc-900">
              <h4 className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mb-2">SYSTEM LEDGER</h4>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-zinc-400">Human Cognitive Load</span>
                <span className="text-white font-bold">{ledger.human_cognitive_load.toFixed(2)}</span>
              </div>
              <div className="w-full h-1 bg-zinc-900 mt-1 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-500" style={{ width: `${ledger.human_cognitive_load * 100}%` }} />
              </div>
            </div>
            
          </div>
          
        </div>

        {/* RIGHT: O-Zone & U-Zone Authorization */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl h-full relative">
            <h3 className="text-xs font-black text-rose-400 uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2 mb-2">
              <Brain className="h-4 w-4" /> O-Zone Cognitive Prompting
            </h3>
            
            <div className="bg-black/50 border border-zinc-800 p-3 rounded flex-1">
              {isRunning ? (
                <div className="animate-in fade-in duration-500">
                  <div className="text-[10px] text-zinc-400 leading-relaxed mb-3">
                    <span className="text-rose-400 font-bold">Proposed Adjustment:</span><br/>
                    "Ramp down industrial structural automation loads by 15% in Sector 3 grid to match user's ongoing 'Calming/Focus' cycle—preserving acoustic silence and system longevity simultaneously."
                  </div>
                  
                  <div className="bg-zinc-950 p-2 rounded border border-zinc-800 border-dashed">
                    <h5 className="text-[8px] text-zinc-500 uppercase tracking-widest mb-1 flex items-center gap-1">
                      <Cpu className="h-3 w-3" /> U-Zone Authorization Panel
                    </h5>
                    <pre className="text-[9px] text-emerald-300 font-mono whitespace-pre-wrap leading-relaxed">
                      {humanPanel}
                    </pre>
                  </div>
                  
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 bg-emerald-950/50 text-emerald-500 border border-emerald-900 rounded py-1.5 text-[9px] font-black tracking-widest hover:bg-emerald-900/50 transition-colors">
                      AUTHORIZE
                    </button>
                    <button className="flex-1 bg-rose-950/50 text-rose-500 border border-rose-900 rounded py-1.5 text-[9px] font-black tracking-widest hover:bg-rose-900/50 transition-colors">
                      DECLINE
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 uppercase font-bold tracking-widest text-center px-4">
                  Awaiting ingestion cycle to generate cognitive prompts...
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
