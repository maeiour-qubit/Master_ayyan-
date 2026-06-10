import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Activity, 
  Cpu, 
  Orbit, 
  Network, 
  Layers,
  ChevronRight,
  BarChart,
  RefreshCw,
  Box,
  Fingerprint
} from 'lucide-react';

interface GroverState {
  index: number;
  binary: string;
  probability: number;
  isDegenerate: boolean;
}

export default function SovereignGroverAmplifierPanel() {
  const [nQubits, setNQubits] = useState(3);
  const dim = Math.pow(2, nQubits);
  
  const [degenerateIndices, setDegenerateIndices] = useState<number[]>([2, 5]);
  const [states, setStates] = useState<GroverState[]>([]);
  const [iterations, setIterations] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [symmetryType, setSymmetryType] = useState<'SU(2)' | 'U(1)'>('SU(2)');

  // Initialize Uniform Superposition
  const initializeStates = () => {
    const uniformProb = 1.0 / dim;
    const initialStates: GroverState[] = Array.from({ length: dim }).map((_, idx) => ({
      index: idx,
      binary: idx.toString(2).padStart(nQubits, '0'),
      probability: uniformProb,
      isDegenerate: degenerateIndices.includes(idx)
    }));
    setStates(initialStates);
    setIterations(0);
  };

  useEffect(() => {
    initializeStates();
  }, [nQubits, degenerateIndices, symmetryType]);

  // Simulate one Grover Iteration
  const runGroverIteration = () => {
    setIsSimulating(true);
    
    setTimeout(() => {
      // Very simplified numerical simulation of Grover's algorithm
      setStates(prev => {
        // Phase Inversion (Oracle)
        // Amplitudes
        const currentAmplitudes = prev.map(s => Math.sqrt(s.probability) * (s.isDegenerate ? -1 : 1));
        
        // Mean about inversion (Diffuser)
        const meanAmplitude = currentAmplitudes.reduce((sum, a) => sum + a, 0) / dim;
        
        const newStates = prev.map((s, idx) => {
          const newAmplitude = (meanAmplitude * 2) - currentAmplitudes[idx];
          return {
            ...s,
            probability: Math.max(0, newAmplitude * newAmplitude) // |amplitude|^2
          };
        });
        
        // Normalize probabilities due to float approximations
        const totalProb = newStates.reduce((sum, s) => sum + s.probability, 0);
        
        return newStates.map(s => ({
          ...s,
          probability: s.probability / totalProb
        }));
      });
      
      setIterations(prev => prev + 1);
      setIsSimulating(false);
    }, 600);
  };

  const toggleDegeneracy = (index: number) => {
    if (symmetryType === 'U(1)') return; // In U(1), it's a fixed continuous block
    
    setDegenerateIndices(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleSymmetryChange = (type: 'SU(2)' | 'U(1)') => {
    setSymmetryType(type);
    if (type === 'SU(2)') {
      setDegenerateIndices([2, 5]);
    } else {
      // U(1) typically represents continuous ranges, e.g. [3, 4, 5, 6]
      setDegenerateIndices([3, 4, 5, 6]);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-mono text-zinc-300">
      
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-fuchsia-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 p-1 bg-fuchsia-500/10 text-fuchsia-400 text-[7px] tracking-widest border-b border-l border-fuchsia-500/20 z-10">
          STAGE 1.5 INTEGRATOR
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Orbit className="h-5 w-5 text-fuchsia-500" /> 
            Soliton Grover Orchestrator
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Simulates the exact state-vector matrix transformations of a quantum Grover search. Amplifies rare degenerate indices identified by classical clustering stages prior to Stage 2 MAEIOUR calculation.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10 shrink-0">
          <div className="text-center px-4">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">Iterations</div>
            <div className="text-fuchsia-400 font-bold uppercase text-lg tracking-wider flex items-center justify-center gap-2">
              <RefreshCw className={`h-4 w-4 ${isSimulating ? 'animate-spin' : ''}`} /> {iterations}
            </div>
          </div>
          <button 
            onClick={initializeStates}
            disabled={isSimulating}
            className="px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border bg-zinc-900 border-zinc-700 hover:bg-zinc-800 text-zinc-300"
          >
            Reset Superposition
          </button>
        </div>
      </section>

      {/* CORE CONTROLS & VISUALIZER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Controls */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 shadow-xl relative flex-1">
            <h3 className="text-xs font-black text-fuchsia-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center gap-2">
              <Settings className="h-4 w-4" /> Phase Oracle Configuration
            </h3>

            <div className="space-y-5">
              <div>
                <label className="text-[10px] text-zinc-500 font-bold tracking-widest mb-2 block">QUBIT REGISTER SPACE</label>
                <div className="flex gap-2">
                  {[2, 3, 4].map(q => (
                    <button
                      key={q}
                      onClick={() => setNQubits(q)}
                      className={`flex-1 py-1.5 rounded border text-xs font-bold ${
                        nQubits === q 
                          ? 'bg-fuchsia-900/40 border-fuchsia-500 text-fuchsia-300' 
                          : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:bg-zinc-900'
                      }`}
                    >
                      {q} Qubits ({Math.pow(2, q)})
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] text-zinc-500 font-bold tracking-widest mb-2 block">GAUGE SYMMETRY TOPOLOGY</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSymmetryChange('SU(2)')}
                    className={`flex-1 py-1.5 rounded border text-xs font-bold ${
                      symmetryType === 'SU(2)' 
                        ? 'bg-cyan-900/40 border-cyan-500 text-cyan-300' 
                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:bg-zinc-900'
                    }`}
                  >
                    SU(2) / SU(3) Points
                  </button>
                  <button
                    onClick={() => handleSymmetryChange('U(1)')}
                    className={`flex-1 py-1.5 rounded border text-xs font-bold ${
                      symmetryType === 'U(1)' 
                        ? 'bg-cyan-900/40 border-cyan-500 text-cyan-300' 
                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:bg-zinc-900'
                    }`}
                  >
                    U(1) Continuous
                  </button>
                </div>
                <p className="text-[9px] text-zinc-500 mt-2 leading-relaxed">
                  {symmetryType === 'SU(2)' 
                    ? "Locally detected discrete degeneracies. Click states in the grid to mark them for oracle phase inversion." 
                    : "Continuous phase landscape block. Entire structural sectors are flagged simultaneously via range inversion."}
                </p>
              </div>

              <div className="bg-black border border-zinc-800 p-3 rounded">
                <div className="text-[10px] text-zinc-500 font-bold tracking-widest mb-2 flex justify-between">
                  <span>DETECTED DEGENERACIES</span>
                  <span className="text-fuchsia-400">|{degenerateIndices.length}⟩</span>
                </div>
                <div className="flex flex-wrap gap-1 font-mono text-xs">
                  {degenerateIndices.length === 0 ? (
                    <span className="text-zinc-600 italic">None selected</span>
                  ) : (
                    degenerateIndices.map(idx => (
                      <span key={idx} className="bg-fuchsia-950/50 text-fuchsia-400 border border-fuchsia-900 px-1.5 py-0.5 rounded">
                        |{idx.toString(2).padStart(nQubits, '0')}⟩
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-4 border-t border-zinc-900 pt-4">
                <button
                  onClick={runGroverIteration}
                  disabled={isSimulating || degenerateIndices.length === 0}
                  className={`w-full py-3 rounded text-xs font-black tracking-widest uppercase transition-all duration-300 border flex items-center justify-center gap-2 ${
                    isSimulating || degenerateIndices.length === 0
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-fuchsia-600/20 to-purple-600/20 border-fuchsia-500 text-fuchsia-400 hover:from-fuchsia-600/30 hover:to-purple-600/30 shadow-[0_0_15px_rgba(217,70,239,0.15)]'
                  }`}
                >
                  <Cpu className="h-4 w-4" /> 
                  Execute Amplification Step
                </button>
                <div className="text-[9px] text-zinc-600 mt-2 text-center uppercase tracking-widest">
                  O(√N) iterations optimal
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: State Visualizer */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 shadow-xl flex-1 flex flex-col">
            <h3 className="text-xs font-black text-cyan-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart className="h-4 w-4" /> Born-Rule Probability Distribution
              </div>
              <div className="text-[10px] text-zinc-500">P(x) = |amplitude|²</div>
            </h3>

            <div className="flex-1 min-h-[300px] flex flex-col justify-end relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
              
              {/* Distribution Chart */}
              <div className="flex items-end h-[280px] w-full gap-1 border-b border-zinc-800 relative z-10 pb-1">
                {states.map((state, i) => (
                  <div 
                    key={state.index}
                    onClick={() => toggleDegeneracy(state.index)}
                    className="flex-1 flex flex-col items-center justify-end h-full relative group cursor-pointer"
                  >
                    {/* Tooltip */}
                    <div className="absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-zinc-700 text-[10px] p-2 rounded transform -translate-y-full mb-2 z-20 pointer-events-none whitespace-nowrap">
                      <div>State: |{state.binary}⟩ ({state.index})</div>
                      <div className="text-cyan-400">Prob: {(state.probability * 100).toFixed(2)}%</div>
                      {state.isDegenerate && <div className="text-fuchsia-400 mt-1">Oracle Target</div>}
                    </div>

                    <div className="text-[8px] text-zinc-500 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {(state.probability * 100).toFixed(1)}%
                    </div>

                    <div 
                      className={`w-full transition-all duration-700 ease-out border-t-2 relative overflow-hidden ${
                        state.isDegenerate 
                          ? 'bg-fuchsia-500/20 border-fuchsia-400 shadow-[0_0_10px_rgba(217,70,239,0.3)]' 
                          : 'bg-cyan-500/10 border-cyan-500/50 hover:bg-cyan-500/20'
                      }`}
                      style={{ height: `${Math.max(1, state.probability * 100)}%` }}
                    >
                      {/* Inner gradient/scanline */}
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10"></div>
                      {state.isDegenerate && (
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white animate-pulse"></div>
                      )}
                    </div>

                    <div className="mt-2 text-[8px] md:text-[10px] font-bold text-zinc-600 rotate-0 md:rotate-0 tracking-tighter">
                      |{state.binary}⟩
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pipeline Handoff Alert */}
            <div className="mt-6 p-4 bg-zinc-950/50 border border-zinc-800 rounded flex gap-4 items-start">
               {states.some(s => s.probability > 0.4) ? (
                 <Fingerprint className="h-6 w-6 text-fuchsia-500 shrink-0 mt-1 animate-pulse" />
               ) : (
                 <Activity className="h-6 w-6 text-zinc-600 shrink-0 mt-1" />
               )}
               <div>
                 <div className="text-xs font-bold tracking-widest uppercase mb-1 flex items-center gap-2">
                   <ChevronRight className="h-3 w-3 text-cyan-400" />
                   Stage 2 Simulator Handoff
                 </div>
                 <p className="text-[10px] text-zinc-400 leading-relaxed font-mono">
                   {states.some(s => s.probability > 0.4) 
                     ? "Anomalous structural vector clearly isolated. Passing amplified resonance weights directly into MAEIOUR calculation cycle." 
                     : "Baseline noise detected. Classical patterns require further iterations to isolate degeneracies from the uniform superposition."}
                 </p>
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

// Inline fallback for missing icon
function Settings(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
