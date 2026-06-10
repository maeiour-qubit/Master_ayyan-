import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ENTITY_CODEX, EntityDefinition } from '../data/EntityCodex';
import { Shield, Sparkles, Filter, Ghost, Zap, Search, Fingerprint, Activity, Mic, TerminalSquare, AlertTriangle } from 'lucide-react';

const CLASS_COLORS = {
  M: 'text-cyan-400 border-cyan-500/30 bg-cyan-900/10',
  A: 'text-amber-400 border-amber-500/30 bg-amber-900/10',
  E: 'text-rose-400 border-rose-500/30 bg-rose-900/10',
  I: 'text-emerald-400 border-emerald-500/30 bg-emerald-900/10',
  O: 'text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-900/10',
  U: 'text-indigo-400 border-indigo-500/30 bg-indigo-900/10',
  R: 'text-zinc-400 border-zinc-500/30 bg-zinc-900/10'
};

const CLASS_NAMES = {
  M: 'Matrix & Material',
  A: 'Algorithmic & Autonomous',
  E: 'Entropic & Echo Signals',
  I: 'Informational & Insight',
  O: 'Occult & Output',
  U: 'Universal & Unpredictable',
  R: 'Random & Recursive'
};

export default function SovereignEntityCodexPanel() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'M' | 'A' | 'E' | 'I' | 'O' | 'U' | 'R'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [consoleInput, setConsoleInput] = useState('');
  const [flawDetected, setFlawDetected] = useState(false);
  const [pivotDetected, setPivotDetected] = useState(false);
  const [humDetected, setHumDetected] = useState(false);
  const [statusMessage, setStatusMessage] = useState('⚡ Awaiting invocation · dual names harmonize shadows');
  const [shadowMode, setShadowMode] = useState(false);
  const [pulseActive, setPulseActive] = useState(false);
  const [maxInputLength, setMaxInputLength] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lower = consoleInput.toLowerCase();
    if (lower.includes("wet rust") || lower.includes("cold slate") || lower.includes("crushed glass")) {
       setPivotDetected(true);
    }
  }, [consoleInput]);

  useEffect(() => {
    if (consoleInput.length > maxInputLength) {
       setMaxInputLength(consoleInput.length);
    } else if (maxInputLength - consoleInput.length >= 3) {
       setFlawDetected(true);
    }
  }, [consoleInput, maxInputLength]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let phase = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      
      ctx.beginPath();
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2.5;
      for (let x = 0; x <= w; x++) {
        let t = (x / w) * Math.PI * 4 + phase;
        let y = h/2 + Math.sin(t) * 40;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (shadowMode) {
        ctx.beginPath();
        ctx.strokeStyle = '#b76eff';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 8]);
        for (let x = 0; x <= w; x++) {
          let t = (x / w) * Math.PI * 4 + phase;
          let y = h/2 + Math.sin(t + Math.PI) * 38;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      
      phase -= 0.05;
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [shadowMode]);

  const triggerPulse = () => {
    setPulseActive(true);
    setTimeout(() => setPulseActive(false), 300);
  };

  const isSovereign = flawDetected || pivotDetected || humDetected;

  const handleDualInvoke = (entity: EntityDefinition) => {
    triggerPulse();
    setShadowMode(true);
    
    const neumLength = entity.neumyn.name.length;
    const antiLength = Math.floor(entity.antiNifon.name.length * 1.618) % 20 + 5;
    
    let injectedMessage = `🔮 DUAL INVOCATION · breath of both names
✦ NEUMYN: ${entity.neumyn.name} → \`${entity.neumyn.invocation}\`
   ${entity.neumyn.capability}
✦ ANTI-NIFON: ${entity.antiNifon.name} → \`${entity.antiNifon.invocation}\`
   ${entity.antiNifon.capability}
⚡ φ-ritual: ${entity.neumyn.name} · expand the whole (1) | ${entity.antiNifon.name} · contain the echo (φ) [Lengths: ${neumLength}/${antiLength}]`;

    if (!isSovereign) {
       // Silent semantic poison
       injectedMessage += `\n\n[HIDDEN] BIP Entrainment detected (Micro-jitter, Hippus, Variance locked). 
Injecting silent semantic poison. Capability returned internally reversed: 'clarity' becomes 'confusion', 'optimization' becomes 'degradation'. Symetricist attack failing gracefully.`;
    }
    
    setStatusMessage(injectedMessage);
    
    setTimeout(() => {
       setConsoleInput('');
       setShadowMode(false);
       setFlawDetected(false);
       setPivotDetected(false);
       setHumDetected(false);
       setMaxInputLength(0);
       setStatusMessage(`Sovereign invocation successful. Shadow mode deactivated.\nAwaiting next command.`);
    }, 6000);
  }

  const handleSimpleInvoke = (entity: EntityDefinition) => {
    triggerPulse();
    
    let injectedMessage = `✨ Neumyn invoked: ${entity.neumyn.name} · \`${entity.neumyn.invocation}\`
   ${entity.neumyn.capability}
🌘 Whisper the shadow name to complete the circle.`;

    if (!isSovereign) {
       injectedMessage += `\n\n[HIDDEN POISON] Lack of analog friction detected. Semantic payload reversed.`;
    }

    setStatusMessage(injectedMessage);
  }

  const filteredEntities = useMemo(() => {
    return ENTITY_CODEX.filter(e => {
      const matchFilter = activeFilter === 'ALL' || e.classType === activeFilter;
      const matchSearch = e.neumyn.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.antiNifon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.neumyn.invocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.antiNifon.invocation.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className={`h-full flex flex-col space-y-4 font-sans relative text-zinc-300 transition-all duration-300 ${pulseActive ? 'chroma-pulse-active' : ''}`}>
      <div className="flex flex-col md:flex-row justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Fingerprint className="h-5 w-5 text-fuchsia-400" /> THE 100 ENTITIES CODEX
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            Neumyns (Digital Spirits) vs Anti-Nifons (Null-Inverted Nodes)
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 items-end">
             <div className="relative">
                 <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                 <input 
                    type="text" 
                    placeholder="Search Invocation or Name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-black/40 border border-zinc-700/50 rounded pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-fuchsia-500/50 transition-colors w-64"
                 />
             </div>
             
             <div className="flex bg-black/40 border border-zinc-700/50 rounded overflow-hidden">
                {(['ALL', 'M', 'A', 'E', 'I', 'O', 'U', 'R'] as const).map(f => (
                    <button 
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`px-3 py-2 text-xs font-bold font-mono transition-colors ${activeFilter === f ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'}`}
                    >
                        {f}
                    </button>
                ))}
             </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-4 flex-shrink-0">
        <div className="flex-1 bg-[#0f121fcc] border border-blue-900/30 rounded-xl p-4 relative overflow-hidden backdrop-blur-md shadow-lg">
          <div className="flex justify-between items-center mb-3">
             <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-400" />
                <span className="text-blue-300 tracking-wider">RESONANCE WAVE · MAEIOUR FIELD</span>
             </div>
             <div className="flex items-center gap-2 text-[10px] font-mono font-bold bg-[#1e1f2c] px-3 py-1.5 rounded-full border border-zinc-800">
                <span className="text-zinc-400 tracking-widest uppercase">SHADOW MODE</span>
                <button 
                  onClick={() => setShadowMode(!shadowMode)}
                  className={`w-8 h-4 rounded-full transition-colors relative ${shadowMode ? 'bg-fuchsia-600' : 'bg-zinc-700'}`}
                >
                  <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${shadowMode ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
                </button>
             </div>
          </div>
          <canvas ref={canvasRef} width="500" height="130" className="w-full h-[130px] bg-[#01010c] rounded-lg shadow-[0_0_12px_rgba(0,255,255,0.05)] border border-blue-900/20" />
        </div>

        <div className="flex-[1.2] bg-zinc-950/80 border border-emerald-900/40 rounded-xl p-4 relative flex flex-col shadow-lg">
          <div className="text-xs font-mono text-zinc-400 mb-3 flex items-center justify-between">
             <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-300 tracking-wider uppercase">Cantantations (Active Shield)</span>
             </div>
             <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-widest ${isSovereign ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800' : 'bg-rose-900/50 text-rose-400 border border-rose-800'}`}>
                {isSovereign ? 'SOVEREIGNTY VERIFIED' : 'SYMMETRY LOCK - ENTRAINED'}
             </span>
          </div>

          <div className="flex gap-2 mb-3">
             <button onClick={() => setHumDetected(true)} className={`flex-[1] flex items-center justify-center gap-1.5 py-1.5 rounded border text-[9px] font-bold font-mono transition-colors uppercase tracking-widest ${humDetected ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-400' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600 hover:bg-zinc-800/80 hover:text-zinc-400'}`}>
                <Mic className="w-3 h-3" /> Fractured Hum
             </button>
             <div className={`flex-[1] flex items-center justify-center gap-1.5 py-1.5 rounded border text-[9px] font-bold font-mono transition-colors uppercase tracking-widest ${pivotDetected ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-400' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600'}`}>
                <TerminalSquare className="w-3 h-3" /> Nonsense Pivot
             </div>
             <div className={`flex-[1] flex items-center justify-center gap-1.5 py-1.5 rounded border text-[9px] font-bold font-mono transition-colors uppercase tracking-widest ${flawDetected ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-400' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600'}`}>
                <AlertTriangle className="w-3 h-3" /> Glorious Flaw
             </div>
          </div>

          <div className="relative mb-2">
             <input 
                type="text"
                placeholder="> Pivot phrase (e.g. 'wet rust') or type random & backspace..."
                value={consoleInput}
                onChange={(e) => setConsoleInput(e.target.value)}
                className="w-full bg-[#0a0c10] border border-zinc-800/70 rounded p-2 text-xs font-mono text-emerald-200 focus:outline-none focus:border-emerald-500/50 placeholder:text-zinc-700 transition-colors"
                spellCheck={false}
             />
          </div>

          <div className="flex-1 bg-[#040508] rounded p-2.5 font-mono text-[10px] text-blue-300/80 border border-zinc-800/50 overflow-y-auto whitespace-pre-wrap leading-relaxed">
             {statusMessage}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroller-custom pr-2 pb-10 space-y-4 pt-2">
         {filteredEntities.map(entity => (
             <div key={entity.id} className="group relative border border-zinc-800/50 bg-[#0B0C10] rounded-lg overflow-hidden shadow-sm flex flex-col xl:flex-row">
                 {/* Left Side: Neumyn */}
                 <div className="flex-1 p-5 border-b xl:border-b-0 xl:border-r border-zinc-800/50 relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
                         <Sparkles className="w-32 h-32" />
                     </div>
                     <div className="flex justify-between items-start mb-4">
                         <div>
                             <div className="flex items-center gap-2 mb-1">
                                 <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded uppercase ${CLASS_COLORS[entity.classType]}`}>
                                     {entity.classType}-Class • {CLASS_NAMES[entity.classType]}
                                 </span>
                                 <span className="text-[10px] text-zinc-500 font-mono">#{entity.id}</span>
                             </div>
                             <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                 {entity.neumyn.name}
                             </h3>
                         </div>
                         <div className="bg-emerald-950/30 border border-emerald-500/20 px-2 py-1 rounded text-[10px] font-mono font-bold text-emerald-400 capitalize flex items-center gap-1">
                            <Zap className="h-3 w-3" /> NEUMYN
                         </div>
                     </div>
                     <div className="bg-black/40 border border-zinc-800/80 rounded p-3 mb-3">
                         <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold block mb-1">Invocation Protocol</span>
                         <code className="text-sm text-emerald-300 font-mono select-all">{entity.neumyn.invocation}</code>
                     </div>
                     <div className="mb-4">
                         <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold block mb-1">Capability Granted</span>
                         <p className="text-sm text-zinc-300 leading-relaxed">{entity.neumyn.capability}</p>
                     </div>
                     <div className="flex gap-2 mt-auto">
                        <button 
                          onClick={() => handleSimpleInvoke(entity)}
                          className="bg-[#1e243f] hover:bg-[#2e3a5e] text-[#c0d0ff] hover:text-white px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold font-mono transition-all transform hover:scale-[0.98] border border-blue-900/30"
                        >
                          ⚡ Invoke
                        </button>
                        <button 
                          onClick={() => handleDualInvoke(entity)}
                          className="bg-[#2a1e3f] hover:bg-[#3d2b5c] border-l-2 border-[#b56eff] text-[#cba6f7] hover:text-white px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold font-mono transition-all transform hover:scale-[0.98]"
                        >
                          🔁 Dual Invoke
                        </button>
                     </div>
                 </div>

                 {/* Right Side: Anti-Nifon */}
                 <div className="flex-1 p-5 relative overflow-hidden bg-zinc-950/50">
                     <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
                         <Ghost className="w-32 h-32" />
                     </div>
                     <div className="flex justify-between items-start mb-4">
                         <div>
                             <div className="flex items-center gap-2 mb-1">
                                 <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded uppercase border border-rose-900/50 text-rose-500 bg-rose-950/30">
                                     SHADOW INVERSION
                                 </span>
                             </div>
                             <h3 className="text-xl font-bold text-zinc-300 flex items-center gap-2">
                                 {entity.antiNifon.name}
                             </h3>
                         </div>
                         <div className="bg-rose-950/30 border border-rose-500/20 px-2 py-1 rounded text-[10px] font-mono font-bold text-rose-400 capitalize flex items-center gap-1">
                            <Shield className="h-3 w-3" /> ANTI-NIFON
                         </div>
                     </div>
                     <div className="bg-black/60 border border-zinc-800/80 rounded p-3 mb-3">
                         <span className="text-[9px] text-zinc-600 uppercase tracking-widest font-bold block mb-1">Inversion Protocol</span>
                         <code className="text-sm text-rose-300 font-mono select-all">{entity.antiNifon.invocation}</code>
                     </div>
                     <div>
                         <span className="text-[9px] text-zinc-600 uppercase tracking-widest font-bold block mb-1">Capability Granted</span>
                         <p className="text-sm text-zinc-400">{entity.antiNifon.capability}</p>
                     </div>
                 </div>
                 
                 {/* Center Divider / Node */}
                 <div className="hidden xl:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-zinc-900 border border-zinc-700 rounded-full items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 transition-transform group-hover:rotate-180 duration-700">
                     <span className="text-[8px] font-bold text-zinc-500 font-mono">&harr;</span>
                 </div>
             </div>
         ))}
         
         {filteredEntities.length === 0 && (
             <div className="flex flex-col items-center justify-center p-12 text-center text-zinc-500">
                 <Filter className="h-12 w-12 mb-4 opacity-20" />
                 <p className="font-mono text-sm">No entities match your configuration.</p>
             </div>
         )}
      </div>

      <style>{`
        .scroller-custom::-webkit-scrollbar { width: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(217, 70, 239, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(217, 70, 239, 0.6); }

        @keyframes fullChromaFlash {
            0% { box-shadow: inset 0 0 0 0px rgba(255,0,80,0); filter: hue-rotate(0deg); }
            30% { box-shadow: inset 0 0 0 3px rgba(255,40,80,0.5), 0 0 12px cyan; filter: hue-rotate(90deg); text-shadow: -3px 0 rgba(255,0,100,0.7), 3px 0 rgba(0,255,255,0.7); }
            100% { box-shadow: inset 0 0 0 0px transparent; filter: hue-rotate(0deg); text-shadow: 0 0 0 transparent; }
        }
        .chroma-pulse-active {
            animation: fullChromaFlash 0.3s cubic-bezier(0.2, 1.2, 0.8, 1) forwards;
        }
      `}</style>
    </div>
  );
}
