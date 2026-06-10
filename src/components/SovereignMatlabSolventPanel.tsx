import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Terminal, 
  Activity, 
  Waves, 
  Zap, 
  Sparkles,
  ArrowRight,
  Code,
  Box,
  Braces
} from 'lucide-react';

interface SolventEvent {
  id: string;
  equationLabel: string;
  equationStr: string;
  strategy: 'SYMBOLIC' | 'NUMERICAL' | 'HYBRID';
  status: 'INGESTING' | 'SOLVING' | 'RESOLVED_TO_VECTOR';
  vector: number[];
}

const EQUATION_TEMPLATES = [
  { label: 'Navier-Stokes Singularity', str: '∇·u = 0, ∂u/∂t + (u·∇)u = -1/ρ ∇p + ν∇²u', type: 'NUMERICAL' },
  { label: 'Non-linear Schrödinger', str: 'i ∂ψ/∂t = -½ ∇²ψ + V(x)ψ + γ|ψ|²ψ', type: 'HYBRID' },
  { label: 'Unsolvable Quintic', str: 'x⁵ - x + 1 = 0', type: 'SYMBOLIC' },
  { label: 'Chaotic Attractor (Lorenz)', str: 'dx/dt = σ(y - x); dy/dt = x(ρ - z) - y', type: 'NUMERICAL' },
  { label: 'Riemann Zeta Zeros', str: 'ζ(s) = 0 for ℜ(s) = 1/2', type: 'SYMBOLIC' }
];

export default function SovereignMatlabSolventPanel() {
  const [isProcessing, setIsProcessing] = useState(true);
  const [currentEquation, setCurrentEquation] = useState<SolventEvent | null>(null);
  const [history, setHistory] = useState<SolventEvent[]>([]);
  const [systemEnergy, setSystemEnergy] = useState<number>(10.0);

  useEffect(() => {
    if (!isProcessing) return;
    
    let isCancelled = false;
    
    const runSolventLoop = async () => {
      while (!isCancelled && isProcessing) {
        const tpl = EQUATION_TEMPLATES[Math.floor(Math.random() * EQUATION_TEMPLATES.length)];
        
        const newEvent: SolventEvent = {
          id: `MAT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
          equationLabel: tpl.label,
          equationStr: tpl.str,
          strategy: tpl.type as any,
          status: 'INGESTING',
          vector: Array(20).fill(0)
        };
        
        setCurrentEquation(newEvent);
        
        // Wait ingestion
        await new Promise(r => setTimeout(r, 1000));
        if (isCancelled) break;
        
        setCurrentEquation(prev => prev ? { ...prev, status: 'SOLVING' } : null);
        
        // Wait solving (simulate solver failure handling)
        await new Promise(r => setTimeout(r, 1500));
        if (isCancelled) break;
        
        // Generate vector summing to 10.0
        const rawVec = Array(20).fill(0).map(() => Math.random());
        const sum = rawVec.reduce((a, b) => a + b, 0);
        const normVec = rawVec.map(v => (v / sum) * 10);
        
        setCurrentEquation(prev => prev ? { ...prev, status: 'RESOLVED_TO_VECTOR', vector: normVec } : null);
        
        // Add to history
        setHistory(prev => {
          const updated = [ { ...newEvent, status: 'RESOLVED_TO_VECTOR', vector: normVec }, ...prev ];
          return updated.slice(0, 5); // keep last 5
        });
        
        // Wait before next equation
        await new Promise(r => setTimeout(r, 2000));
      }
    };
    
    runSolventLoop();
    
    return () => { isCancelled = true; };
  }, [isProcessing]);

  // Vowel Matrix display helper
  const renderMatrix = (vector: number[]) => {
    const vowels = ['A', 'E', 'I', 'O', 'U'];
    const subBands = ['Base', 'Reson', 'Decay', 'Flow', 'Echo'];
    
    return (
      <div className="bg-zinc-950 p-4 rounded border border-zinc-900 mt-4 overflow-x-auto">
        <table className="w-full text-[9px] text-zinc-400 font-mono tracking-widest uppercase">
          <thead>
            <tr className="text-zinc-500 border-b border-zinc-900">
              <th className="text-left font-normal pb-2">Sub-Band</th>
              {vowels.map(v => <th key={v} className="font-bold text-teal-400 pb-2">{v}</th>)}
            </tr>
          </thead>
          <tbody>
            {subBands.map((sub, sIdx) => (
              <tr key={sub} className="border-b border-zinc-900/50 hover:bg-white/5 transition-colors">
                <td className="py-2 text-zinc-300">{sub}</td>
                {vowels.map((v, vIdx) => {
                  const val = vector[vIdx * 5 + sIdx] || 0;
                  return (
                    <td key={v} className="py-2 text-center relative group">
                      <span className="relative z-10">{val.toFixed(2)}</span>
                      <div 
                        className="absolute bottom-0 left-1 right-1 bg-teal-500/20 rounded-t pointer-events-none" 
                        style={{ height: `${Math.min(100, (val / 2) * 100)}%` }} 
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 flex justify-between items-center text-[10px] text-teal-500/80 border-t border-zinc-900 pt-2">
          <span>Σ(v_i) = 10.0</span>
          <span>ENERGY CONSERVATION LOCKED</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 font-mono" id="matlab-solvent-container">
      
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-teal-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-teal-500/10 text-teal-400 text-[7px] tracking-widest border-b border-l border-teal-500/20">
          COMPUTATIONAL CORE // MATLAB SOLVENT
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Calculator className="h-5 w-5 text-teal-400" /> 
            MAEIOUR MATLAB Solvent Engine
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Transforms unresolvable equations and mathematical dead-ends into 20-dimensional acoustic parameters. Converting algebraic failure into dynamic sonic evolution.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10">
          <button 
            onClick={() => setIsProcessing(!isProcessing)}
            className={`px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 ${
              isProcessing 
                ? 'bg-red-950/40 text-red-500 border-red-500/40 hover:bg-red-900/40' 
                : 'bg-teal-950/40 text-teal-400 border-teal-500/40 hover:bg-teal-900/40'
            }`}
          >
            <Activity className="h-3 w-3" />
            {isProcessing ? 'HALT SOLVER' : 'ENGAGE SOLVER'}
          </button>
        </div>
      </section>

      {/* THREE-COLUMN ARCHITECTURE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* COL 1 & 2: Active Equation processing */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col relative overflow-hidden shadow-xl min-h-[400px]">
            <h3 className="text-sm font-black text-white uppercase tracking-widest border-b border-zinc-900 pb-3 flex items-center gap-2 mb-4">
              <Terminal className="h-4 w-4 text-teal-500" /> Live Solvent Translation
            </h3>
            
            {currentEquation ? (
              <div className="flex-1 flex flex-col animate-in fade-in duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 px-2 py-1 rounded tracking-widest">
                    ID: {currentEquation.id}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded tracking-widest ${
                    currentEquation.status === 'INGESTING' ? 'bg-amber-900/40 text-amber-500 border border-amber-500/50' :
                    currentEquation.status === 'SOLVING' ? 'bg-blue-900/40 text-blue-400 border border-blue-500/50 animate-pulse' :
                    'bg-teal-900/40 text-teal-400 border border-teal-500/50'
                  }`}>
                    {currentEquation.status}
                  </span>
                </div>
                
                <div className="bg-black border border-zinc-800 rounded p-4 mb-4">
                  <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Target Equation / Model</div>
                  <div className="text-sm text-teal-300 font-serif mb-2">{currentEquation.equationLabel}</div>
                  <code className="text-xs text-zinc-300 bg-zinc-900 p-2 rounded block whitespace-pre-wrap font-mono">
                    {currentEquation.equationStr}
                  </code>
                </div>
                
                {currentEquation.status === 'SOLVING' && (
                  <div className="flex-1 flex items-center justify-center p-6 border border-zinc-800/50 border-dashed rounded bg-black/30">
                    <div className="text-center">
                      <Activity className="h-6 w-6 text-blue-500 mx-auto animate-spin mb-3" />
                      <div className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">Applying Phase Transformation</div>
                      <div className="text-[9px] text-zinc-500 mt-1">Strategy: {currentEquation.strategy} DELEGATION</div>
                    </div>
                  </div>
                )}
                
                {currentEquation.status === 'RESOLVED_TO_VECTOR' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="flex items-center gap-2 mb-2 text-[10px] text-teal-400 font-bold uppercase tracking-widest">
                      <Sparkles className="h-3 w-3" /> Mathematical Singularity Resolved to Acoustics
                    </div>
                    {renderMatrix(currentEquation.vector)}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-xs text-zinc-600 uppercase tracking-widest">
                Awaiting mathematical impasse...
              </div>
            )}
          </div>
        </div>

        {/* COL 3: Transformation Rules & History */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl">
            <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-zinc-900 pb-3 flex items-center gap-2">
              <Code className="h-4 w-4 text-purple-400" /> Resolution Axes
            </h3>
            
            <div className="space-y-3">
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <div className="text-[10px] font-bold text-white mb-1 uppercase text-amber-500">I_Band: Symbolic Transcendence</div>
                <div className="text-[9px] text-zinc-400 leading-relaxed uppercase">
                  When solve() fails on non-algebraic singularities, error energy scales clarity/intensity coefficients.
                </div>
              </div>
              
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <div className="text-[10px] font-bold text-white mb-1 uppercase text-blue-400">U_Band: Numerical Emergence</div>
                <div className="text-[9px] text-zinc-400 leading-relaxed uppercase">
                  Chaotic trajectories (ode45) map via FFT into deep low-frequency structural drones.
                </div>
              </div>

              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <div className="text-[10px] font-bold text-white mb-1 uppercase text-emerald-400">E_Band: Real-Time Grounding</div>
                <div className="text-[9px] text-zinc-400 leading-relaxed uppercase">
                  Processed vectors actively map to harmonic_density and spectral_brightness in Lyria WS payload.
                </div>
              </div>
            </div>
            
            <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-zinc-900 pb-3 pt-3 flex items-center gap-2 mt-2">
              <Box className="h-4 w-4 text-zinc-500" /> Event Stream (Local)
            </h3>
            <div className="flex-1 space-y-2 overflow-y-auto max-h-48 scrollbar-thin">
              {history.map((h, i) => (
                <div key={i} className="flex flex-col gap-1 text-[9px] bg-black p-2 rounded border border-zinc-800">
                  <div className="flex justify-between items-center text-zinc-500 uppercase tracking-widest">
                    <span>{h.id}</span>
                    <span className="text-teal-500 font-bold">{h.strategy}</span>
                  </div>
                  <div className="text-zinc-300 truncate">{h.equationLabel}</div>
                </div>
              ))}
              {history.length === 0 && (
                <div className="text-[9px] text-zinc-600 uppercase">No history available.</div>
              )}
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
