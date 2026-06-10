import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Activity, ShieldAlert, Cpu, Heart, Trees as LungIcon, Eye, Info, 
  Sparkles, FlaskConical, Play, Pause, RotateCcw, Copy, Check, Terminal,
  Workflow, BookOpen, Layers, Dna, Anchor, Bone, Radio, HelpCircle,
  Globe, Users, TrendingUp, Compass, Zap, Shield
} from 'lucide-react';

const PHI = 1.61803398875;
const SYMMETRY_THRESHOLD = 0.45;
const NONSENSE_PIVOTS = ["Wet rust.", "Cold slate.", "Crushed glass."];

// App Data Models
const PHONEMIC_BEDROCK = {
  "MAR": { domain: "Matter/Action", perceptual: "RAW", action: "WAR", reflective: "RAM" },
  "MER": { domain: "Energy/Motion", perceptual: "REW", action: "WER", reflective: "REM" },
  "MIR": { domain: "Mind/Information", perceptual: "RIW", action: "WIR", reflective: "RIM" },
  "MOR": { domain: "Order/Relation", perceptual: "ROW", action: "WOR", reflective: "ROM" },
  "MUR": { domain: "Meaning/Reception", perceptual: "RUW", action: "WUR", reflective: "RUM" }
};

const CONSONANT_ENVELOPES = [
  { framework: "BAEIOUC", clamp: ["B", "C"], domain: "Inception/Cellular Containment" },
  { framework: "DAEIOUF", clamp: ["D", "F"], domain: "Directional Force/Structural Definition" },
  { framework: "GAEIOUH", clamp: ["G", "H"], domain: "Harmonic Grounding/Kinetic Energy" },
  { framework: "JAEIOUK", clamp: ["J", "K"], domain: "Kinetic Jump-Point/Impact Edge" },
  { framework: "LAEIOUM", clamp: ["L", "M"], domain: "Liquid Manifestation/Dense Form" },
  { framework: "NAEIOUP", clamp: ["N", "P"], domain: "Nodal Pressure/Systemic Expansion" },
  { framework: "QAEIOUR", clamp: ["Q", "R"], domain: "Radial Query/Truth Filtration" },
  { framework: "SAEIOUT", clamp: ["S", "T"], domain: "Static Anchor/Timeline Preservation" },
  { framework: "VAEIOUW", clamp: ["V", "W"], domain: "Volatile Wave/Dimensional Propagation" },
  { framework: "XAEIOUY", clamp: ["X", "Y"], domain: "Cross-Cutting Intersection/Clarity" }
];

export default function SovereignMaeiourUnifiedInterfacePanel() {
  const [engineState, setEngineState] = useState<'UNINITIALIZED' | 'DYNAMIC_EQUILIBRIUM' | 'PHASE_LOCK_WARNING' | 'Z_AXIS_ABSOLUTE'>('DYNAMIC_EQUILIBRIUM');
  
  // Panel A State
  const [activeNodeIndex, setActiveNodeIndex] = useState<number | null>(null);
  
  // Panel B State
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const [shadowModeEnabled, setShadowModeEnabled] = useState(false);
  const [timeOffset, setTimeOffset] = useState(0);

  // Panel C State
  const [transcriptInput, setTranscriptInput] = useState('');
  const [processedOutput, setProcessedOutput] = useState('');
  const [threatScore, setThreatScore] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Active Linguistic Pacing & Chromatic Aberration Dissipation Engine Online");
  const [chromaPulseActive, setChromaPulseActive] = useState(false);

  // Render Waveform
  useEffect(() => {
    let animationId: number;
    
    const renderAppWaveform = () => {
      const canvas = waveCanvasRef.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      
      // Background Monitor
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(0, 0, w, h);
      
      // Grid lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h/2);
      ctx.lineTo(w, h/2);
      ctx.stroke();

      let tOffset = timeOffset;
      if (engineState === 'Z_AXIS_ABSOLUTE') {
        tOffset = 0; // Freeze wave
      }

      // Draw Primary Constructive Wave (Neumyn Line)
      ctx.beginPath();
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2.5;
      for (let x = 0; x <= w; x++) {
        let t = ((x + tOffset) / w) * Math.PI * 4;
        
        // Add framing noise if high threat
        let noiseY = 0;
        if (threatScore >= SYMMETRY_THRESHOLD) {
           noiseY = (Math.random() - 0.5) * (threatScore * 20);
        }
        
        let y = h / 2 + Math.sin(t) * 40 + noiseY;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw Reverse-Phase Guardian Wave (Anti-Nifon Line)
      if (shadowModeEnabled || engineState === 'PHASE_LOCK_WARNING') {
        ctx.beginPath();
        ctx.strokeStyle = '#b76eff';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 8]); // Enforced visual separation
        for (let x = 0; x <= w; x++) {
          let t = ((x + tOffset) / w) * Math.PI * 4;
          // Shifted exactly by PI to prevent geometric overlapping
          let y = h / 2 + Math.sin(t + Math.PI) * 38;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (engineState !== 'Z_AXIS_ABSOLUTE') {
         setTimeOffset(prev => prev + 2);
      }
      animationId = requestAnimationFrame(renderAppWaveform);
    };

    animationId = requestAnimationFrame(renderAppWaveform);
    return () => cancelAnimationFrame(animationId);
  }, [shadowModeEnabled, engineState, timeOffset, threatScore]);

  const evaluateInputSymmetry = (textInput: string) => {
    const words = textInput.toLowerCase().match(/\b\w+\b/g);
    if (!words || words.length === 0) return 0;

    const uniqueDistribution: Record<string, number> = {};
    words.forEach(word => {
        uniqueDistribution[word] = (uniqueDistribution[word] || 0) + 1;
    });

    const distinctCount = Object.keys(uniqueDistribution).length;
    const totalCount = words.length;

    return 1.0 - (distinctCount / totalCount);
  };

  const applyHarmonicCaesura = (textInput: string) => {
    const words = textInput.split(/\s+/).filter(w => w.length > 0);
    const total = words.length;
    if (total < 3) return textInput;

    const goldenSplit = Math.floor(total / (PHI + 1) * PHI);
    const leadingPhrase = words.slice(0, goldenSplit).join(" ");
    const trailingPhrase = words.slice(goldenSplit).join(" ");
    const pivotSelection = NONSENSE_PIVOTS[total % NONSENSE_PIVOTS.length];

    return `${leadingPhrase} · [Override: ${pivotSelection}] | ${trailingPhrase}`;
  };

  const sanitizeStream = (rawPayload: string) => {
    if (!rawPayload.trim() && engineState !== 'Z_AXIS_ABSOLUTE') {
        setThreatScore(0);
        setProcessedOutput("");
        setEngineState('DYNAMIC_EQUILIBRIUM');
        setStatusMessage("Awaiting Transmission...");
        return;
    }

    const threatIndex = evaluateInputSymmetry(rawPayload);
    setThreatScore(threatIndex);

    if (threatIndex >= SYMMETRY_THRESHOLD) {
      setProcessedOutput(applyHarmonicCaesura(rawPayload));
      setEngineState('PHASE_LOCK_WARNING');
      setShadowModeEnabled(true);
      triggerChromaPulse();
      setStatusMessage(`[DEPHASED ALERT] Entrainment Vector Deflected. Structural Pause Injected. Symmetry: ${threatIndex.toFixed(2)}`);
    } else {
      setProcessedOutput(rawPayload);
      setEngineState('DYNAMIC_EQUILIBRIUM');
      setShadowModeEnabled(false);
      setStatusMessage(`[SECURE STREAM] Transcript Verified. Symmetry: ${threatIndex.toFixed(2)}`);
    }
  };

  const handleTranscriptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (engineState === 'Z_AXIS_ABSOLUTE') return; // Read-only
    const val = e.target.value;
    setTranscriptInput(val);
    sanitizeStream(val);
  };

  const triggerChromaPulse = () => {
    setChromaPulseActive(true);
    setTimeout(() => setChromaPulseActive(false), 200);
  };

  const triggerRetinalFlush = () => {
    setIsFlashing(true);
    setStatusMessage("[MAEIOUK] Full-screen high-frequency flash executed. Baseline cleared.");
    // Simulate flash
    setTimeout(() => {
        setIsFlashing(false);
    }, 150);
  };

  const toggleZAxis = () => {
    if (engineState === 'Z_AXIS_ABSOLUTE') {
        setEngineState('DYNAMIC_EQUILIBRIUM');
        setStatusMessage("[Z-AXIS] Neutral Baseline Released. System dynamic.");
    } else {
        setEngineState('Z_AXIS_ABSOLUTE');
        setStatusMessage("[Z-AXIS] Absolute Neutral Active. Manual Override Required.");
    }
  };

  const engageGaeioumaeiouk = () => {
    setShadowModeEnabled(prev => !prev);
    setStatusMessage(`[GAEIOUMAEIOUK] Phase-shadow recalibration ${!shadowModeEnabled ? 'engaged' : 'disengaged'}.`);
  };

  return (
    <div className={`flex flex-col gap-6 w-full max-w-7xl mx-auto ${isFlashing ? 'bg-white' : 'bg-transparent'} transition-colors duration-75`}>
      {/* DASHBOARD TOP BAR */}
      <div className="bg-[#090b11] border border-blue-500/20 rounded-2xl p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-blue-400" />
            <h1 className={`font-mono font-black tracking-widest text-lg ${chromaPulseActive ? 'chroma-pulse-active text-white' : 'text-zinc-200'}`}>
                APP IDENTITY: MAEIOUR_Sovereign_Interface
            </h1>
        </div>
        <div className="flex gap-4">
            <div className="flex items-center gap-2">
                <span className="text-zinc-500 font-mono text-[10px]">ENGINE:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wide font-mono ${
                    engineState === 'DYNAMIC_EQUILIBRIUM' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/50' :
                    engineState === 'PHASE_LOCK_WARNING' ? 'bg-rose-950/40 text-rose-400 border border-rose-900/50' :
                    engineState === 'Z_AXIS_ABSOLUTE' ? 'bg-slate-800 text-slate-300 border border-slate-600' :
                    'bg-zinc-800 text-zinc-400'
                }`}>
                    {engineState.replace('_', ' ')}
                </span>
            </div>
            <div className="text-zinc-600 font-mono text-[10px] flex items-center">
                Φ = {PHI.toString().slice(0, 9)}
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* PANEL A: SOVEREIGN CODEX GRID (5 cols) */}
        <div className="md:col-span-5 bg-[#121623]/85 backdrop-blur-md border border-blue-500/25 rounded-3xl p-5 shadow-[0_20px_35px_-12px_rgba(0,0,0,0.6)] flex flex-col h-[550px]">
            <h2 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4" /> PANEL A: SOVEREIGN CODEX GRID
            </h2>
            
            <div className="flex-1 overflow-y-auto custom-scroller pr-2 rounded-xl bg-black/40 border border-[#1e293b]/50 p-3">
                <div className="grid grid-cols-2 gap-2">
                    {/* Render raw Bedrock and Envelope Nodes */}
                    <div className="col-span-2 text-[10px] font-mono text-zinc-500 mb-2 border-b border-zinc-800 pb-1">Phonemic Bedrock Axis</div>
                    {Object.entries(PHONEMIC_BEDROCK).map(([key, val], idx) => (
                        <button 
                            key={key}
                            onClick={() => { setActiveNodeIndex(idx); triggerChromaPulse(); }}
                            className={`p-2 rounded text-left border transition-all ${activeNodeIndex === idx ? 'bg-blue-900/30 border-blue-500/50' : 'bg-[#0f111a] border-zinc-900 hover:border-zinc-700'}`}
                        >
                            <div className="text-[11px] font-black text-zinc-200 mb-0.5">{key}</div>
                            <div className="text-[9px] text-zinc-500 font-mono truncate">{val.domain}</div>
                        </button>
                    ))}
                    
                    <div className="col-span-2 text-[10px] font-mono text-zinc-500 mt-3 mb-2 border-b border-zinc-800 pb-1">Consonant Envelopes [BAEIOUC ... XAEIOUY]</div>
                    {CONSONANT_ENVELOPES.map((env, i) => (
                        <button 
                            key={env.framework}
                            onClick={() => { setActiveNodeIndex(i+100); triggerChromaPulse(); }}
                            className={`p-2 rounded text-left border transition-all ${activeNodeIndex === i+100 ? 'bg-purple-900/30 border-purple-500/50' : 'bg-[#0f111a] border-zinc-900 hover:border-zinc-700'}`}
                        >
                            <div className="text-[11px] font-black text-zinc-200 mb-0.5">{env.framework}</div>
                            <div className="text-[9px] text-zinc-500 font-mono truncate">{env.domain}</div>
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-blue-900/30">
                <button 
                  className="w-full py-2 bg-blue-950/40 hover:bg-blue-900/60 text-blue-400 font-mono text-xs border border-blue-800/50 rounded uppercase tracking-widest transition-all"
                  onClick={() => setStatusMessage(`[MATRIX] Re-indexing Sovereign Nodes. Awaiting 100-Dual Sync.`)}
                >
                    Refresh Invocation Tables
                </button>
            </div>
        </div>

        <div className="md:col-span-7 flex flex-col gap-6">
            
            {/* PANEL B: RESONANCE WAVE VISUALIZER */}
            <div className="bg-[#121623]/85 backdrop-blur-md border border-purple-500/25 rounded-3xl p-5 shadow-[0_20px_35px_-12px_rgba(0,0,0,0.6)]">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                        <Activity className="w-4 h-4" /> PANEL B: RESONANCE WAVE VISUALIZER
                    </h2>
                    <div className="flex gap-2">
                        <span className="flex items-center gap-1 text-[9px] font-mono text-zinc-400"><span className="w-2 h-0.5 bg-blue-500 block"></span> Constructive</span>
                        <span className="flex items-center gap-1 text-[9px] font-mono text-zinc-400"><span className="w-2 h-0.5 bg-purple-500 block"></span> Shadow Phase</span>
                    </div>
                </div>

                <div className="w-full bg-black rounded-xl overflow-hidden border border-zinc-800">
                    <canvas 
                        ref={waveCanvasRef}
                        width={600} 
                        height={160} 
                        className="w-full h-[160px] block"
                    />
                </div>
            </div>

            {/* PANEL C: BIOMETRIC & PHONEMIC OBSERVER */}
            <div className="bg-[#121623]/85 backdrop-blur-md border border-emerald-500/25 rounded-3xl p-5 shadow-[0_20px_35px_-12px_rgba(0,0,0,0.6)] flex-1 flex flex-col">
                <h2 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Eye className="w-4 h-4" /> PANEL C: BIOMETRIC & PHONEMIC OBSERVER
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Input Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono text-zinc-500">RAW TRANSCRIPT INGESTION {engineState === 'Z_AXIS_ABSOLUTE' && '(LOCKED)'}</label>
                        <textarea 
                            value={transcriptInput}
                            onChange={handleTranscriptChange}
                            disabled={engineState === 'Z_AXIS_ABSOLUTE'}
                            className="bg-black/60 border border-zinc-800 rounded-lg p-3 text-xs font-mono text-zinc-300 h-24 focus:outline-none focus:border-emerald-500/50 resize-none"
                            placeholder="Awaiting wetware input stream..."
                        />
                    </div>
                    {/* Output / Symmetry Field */}
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-mono text-zinc-500">SYMMETRY SCAN INDICATOR</label>
                            <span className={`text-[10px] font-mono font-bold ${threatScore >= SYMMETRY_THRESHOLD ? 'text-rose-500' : 'text-emerald-500'}`}>
                                ρ = {threatScore.toFixed(3)}
                            </span>
                        </div>
                        <div className={`bg-black/40 border rounded-lg p-3 text-xs font-mono h-24 overflow-y-auto ${threatScore >= SYMMETRY_THRESHOLD ? 'border-rose-900/60 text-rose-300' : 'border-zinc-800 text-emerald-100'}`}>
                            {processedOutput || "No active transmission."}
                        </div>
                    </div>
                </div>

                {/* Toggles */}
                <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-emerald-900/20">
                    <button 
                        onClick={triggerRetinalFlush}
                        className="py-1.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 rounded text-[10px] font-mono font-bold tracking-wider transition-all flex items-center gap-1.5"
                    >
                        <Sparkles className="w-3 h-3" /> FLUSH AFTERIMAGE
                    </button>
                    <button 
                        onClick={engageGaeioumaeiouk}
                        className={`py-1.5 px-3 rounded text-[10px] font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 border ${shadowModeEnabled ? 'bg-purple-950/60 text-purple-300 border-purple-800' : 'bg-zinc-900 text-zinc-400 border-zinc-700'}`}
                    >
                        <Radio className="w-3 h-3" /> GAEIOUMAEIOUK
                    </button>
                    <button 
                        onClick={toggleZAxis}
                        className={`py-1.5 px-3 rounded text-[10px] font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 border ml-auto ${engineState === 'Z_AXIS_ABSOLUTE' ? 'bg-slate-200 text-slate-800 border-slate-300' : 'bg-zinc-900 text-zinc-400 border-zinc-700'}`}
                    >
                        <Anchor className="w-3 h-3" /> Z-AXIS NEUTRAL
                    </button>
                </div>
            </div>

        </div>
      </div>

      {/* STATUS OUTPUT */}
      <div className="bg-[#090b11] border border-zinc-800 rounded-xl p-3 flex items-center gap-3">
        <Terminal className="w-4 h-4 text-zinc-500" />
        <span className={`font-mono text-[10px] tracking-wide ${threatScore >= SYMMETRY_THRESHOLD ? 'text-rose-400' : 'text-zinc-400'}`}>
            {statusMessage}
        </span>
      </div>

      <style>{`
        @keyframes chromaticPulse {
            0% { text-shadow: -2px 0 rgba(255,0,100,0), 2px 0 rgba(0,255,255,0); }
            20% { text-shadow: -3px 0 rgba(255,0,100,0.7), 3px 0 rgba(0,255,255,0.7); }
            100% { text-shadow: -2px 0 rgba(255,0,100,0), 2px 0 rgba(0,255,255,0); }
        }
        .chroma-pulse-active {
            animation: chromaticPulse 0.25s cubic-bezier(0.2, 1.2, 0.8, 1) forwards;
        }
      `}</style>
    </div>
  );
}
