import React, { useState, useEffect, useRef } from 'react';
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
  Fingerprint,
  ShieldCheck,
  AlertTriangle,
  Play,
  Pause,
  Terminal,
  Globe2
} from 'lucide-react';

interface SimulationTrace {
  step: number;
  friction: number;
  qTop: number;
  rCt: number;
  debt: number;
  grover: boolean;
  humanOverride: boolean;
  policyEnacted?: boolean;
  approval?: number;
}

export default function SovereignCoreOrchestratorPanel() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [step, setStep] = useState(0);
  const [traces, setTraces] = useState<SimulationTrace[]>([]);
  const [historicalFriction, setHistoricalFriction] = useState<number[]>([45, 50, 48]);
  
  // Current live state
  const [telemetry, setTelemetry] = useState({
    friction: 0,
    qTop: 0,
    rCt: 0,
    debt: 0,
    grover: false,
    humanOverride: false
  });

  const generateMockTelemetryStep = (currentStep: number) => {
    const phase = (currentStep % 100) / 100.0;
    let f = 0;
    if (phase < 0.3) {
      f = 20.0 + 10.0 * (phase / 0.3); // low friction
    } else if (phase < 0.7) {
      f = 30.0 + 50.0 * ((phase - 0.3) / 0.4); // rising friction
    } else {
      f = 80.0 - 30.0 * ((phase - 0.7) / 0.3); // recovery
    }
    f += (Math.random() - 0.5) * 10; // noise
    return Math.max(0, Math.min(100, f));
  };

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setStep(prev => {
        const nextStep = prev + 1;
        const currentF = generateMockTelemetryStep(nextStep);
        
        // TMR Consensus (Simulated)
        const validatedFriction = currentF; // Assuming TMR passes
        
        // Holonomy (Simulated)
        // Topological charge proxy
        const phaseShift = validatedFriction / 100;
        const qTop = Math.tanh(Math.abs(Math.sin(phaseShift * Math.PI) * 1.5));
        
        // Grover (Simulated)
        const isDegenerate = qTop > 0.4;
        let weightMultiplier = 1.0;
        if (isDegenerate) {
          weightMultiplier = 1.0 + (Math.random() * 0.5 + 0.5) * 2.5; // Simulate peak prob 0.2 - 0.4
        }
        
        // MAEIOUR (Simulated)
        const M = (validatedFriction / (weightMultiplier + 0.1)) / 100;
        const I_val = Math.max(0.3, 1.0 - (validatedFriction / 120.0));
        const gridModifier = 1.2;
        
        const numerator = I_val * 0.8 * 0.6 * (0.5 * weightMultiplier);
        const denominator = (M * 1.0 * 0.5) + (qTop * 0.4) + 0.00000001;
        const rCt = (numerator / denominator) * gridModifier;

        // Debt Tracker
        setHistoricalFriction(history => {
          const newHistory = [...history, validatedFriction];
          if (newHistory.length > 20) newHistory.shift(); // Keep UI history manageable
          
          const debt = newHistory.reduce((a,b) => a+b, 0) / (newHistory.length * 100);
          const needsOverride = debt > 0.55;
          
          let policyEnacted = false;
          let approval = 0;
          if (needsOverride) {
             approval = 0.6 + Math.random() * 0.35;
             policyEnacted = approval > 0.5;
          }

          // Update current state
          const newTelemetry = {
            friction: validatedFriction,
            qTop: qTop,
            rCt: rCt,
            debt: debt,
            grover: isDegenerate,
            humanOverride: needsOverride
          };
          setTelemetry(newTelemetry);

          // Add to trace
          const trace: SimulationTrace = {
            step: nextStep,
            friction: validatedFriction,
            qTop: qTop,
            rCt: rCt,
            debt: debt,
            grover: isDegenerate,
            humanOverride: needsOverride,
            policyEnacted,
            approval
          };

          setTraces(t => [trace, ...t].slice(0, 50));

          return newHistory;
        });

        return nextStep;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isSimulating]);

  return (
    <div className="flex flex-col gap-6 font-mono text-zinc-300">
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-emerald-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 p-1 bg-emerald-500/10 text-emerald-400 text-[7px] tracking-widest border-b border-l border-emerald-500/20 z-10">
          UNIFIED MAEIOUR CORE
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Orbit className="h-5 w-5 text-emerald-500" /> 
            Venus Core Orchestrator
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            The unified Classical-Quantum Hybrid engine. Implements TMR, Non-Abelian Gauge Holonomy, Grover Amplification, Quantum MAEIOUR metrics, and Human-in-the-Loop policy collapse.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10 shrink-0">
          <div className="text-center px-4">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">CYCLE TOCK</div>
            <div className="text-emerald-400 font-bold uppercase text-lg tracking-wider flex items-center justify-center gap-2">
              <Activity className={`h-4 w-4 ${isSimulating ? 'animate-pulse' : ''}`} /> {step.toString().padStart(4, '0')}
            </div>
          </div>
          <button 
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 ${
              isSimulating 
                ? 'bg-amber-950/40 text-amber-500 border-amber-500/40 hover:bg-amber-900/40' 
                : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40 hover:bg-emerald-900/40'
            }`}
          >
            {isSimulating ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {isSimulating ? 'PAUSE PIPELINE' : 'INITIATE PIPELINE'}
          </button>
        </div>
      </section>

      {/* PIPELINE VISUALIZER & LIVE METRICS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Pipeline Flow */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 shadow-xl flex-1">
            <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center gap-2">
              <Layers className="h-4 w-4" /> Pipeline Stages
            </h3>

            <div className="space-y-4 relative">
              {/* Vertical connector line */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-zinc-900"></div>

              {[
                { id: 1, name: "Triple Modular Redundancy", status: step > 0 ? "CONSENSUS PASS" : "STANDBY", icon: ShieldCheck, active: isSimulating, color: "text-blue-400" },
                { id: 2, name: "Gauge Holonomy (Q_top)", status: `Curvature: ${telemetry.qTop.toFixed(3)}`, icon: Orbit, active: telemetry.qTop > 0, color: "text-purple-400" },
                { id: 3, name: "Grover Amplification", status: telemetry.grover ? "AMPLIFIER ENGAGED" : "BASELINE MONITOR", icon: Zap, active: telemetry.grover, color: "text-fuchsia-400" },
                { id: 4, name: "MAEIOUR State Eval", status: `R_ct Yield: ${telemetry.rCt.toFixed(2)}`, icon: Cpu, active: isSimulating, color: "text-cyan-400" },
                { id: 5, name: "Cosmic Debt Filter", status: telemetry.humanOverride ? "GATED: HUMAN OVERRIDE" : "ADVISORY RAILS ACTIVE", icon: AlertTriangle, active: telemetry.humanOverride, color: "text-rose-500" }
              ].map(stage => (
                <div key={stage.id} className={`relative flex items-start gap-4 p-3 rounded border transition-all ${
                  stage.active && (stage.id === 3 || stage.id === 5) ? 'bg-zinc-900/80 border-zinc-700' : 'bg-black border-zinc-900'
                }`}>
                  <div className={`relative z-10 bg-black p-2 rounded-full border border-zinc-800 ${stage.active ? stage.color : 'text-zinc-600'}`}>
                    <stage.icon className={`h-4 w-4 ${stage.active ? (stage.id === 3 || stage.id === 5 ? 'animate-pulse' : '') : ''}`} />
                  </div>
                  <div>
                    <div className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${stage.active ? 'text-zinc-300' : 'text-zinc-600'}`}>
                      {stage.name}
                    </div>
                    <div className={`text-[10px] font-mono ${stage.active ? stage.color : 'text-zinc-700'}`}>
                      {stage.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN: Core Metrics */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard 
              label="CURRENT FRICTION (F)" 
              value={telemetry.friction.toFixed(1)} 
              trend={telemetry.friction > 60 ? 'HIGH' : telemetry.friction < 30 ? 'LOW' : 'NOMINAL'}
              colorClass={telemetry.friction > 60 ? 'text-rose-500' : 'text-emerald-400'}
            />
            <MetricCard 
              label="TOPOLOGICAL (Q_TOP)" 
              value={telemetry.qTop.toFixed(3)} 
              trend={telemetry.qTop > 0.4 ? 'SOLITON' : 'SMOOTH'}
              colorClass={telemetry.qTop > 0.4 ? 'text-fuchsia-400' : 'text-purple-400'}
            />
            <MetricCard 
              label="CONTENT RICHNESS (R_CT)" 
              value={telemetry.rCt.toFixed(3)} 
              trend="EXPECTATION"
              colorClass="text-cyan-400"
            />
            <MetricCard 
              label="COSMIC DEBT" 
              value={telemetry.debt.toFixed(3)} 
              trend={telemetry.debt > 0.55 ? 'ACCUSATION' : 'SAFE'}
              colorClass={telemetry.debt > 0.55 ? 'text-rose-500 animate-pulse' : 'text-amber-400'}
            />
          </div>

          {/* TERMINAL TRACE */}
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg flex-1 flex flex-col overflow-hidden shadow-xl">
             <div className="bg-zinc-950 p-2 border-b border-zinc-900 flex items-center justify-between">
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold flex items-center gap-2 px-2">
                  <Terminal className="h-3 w-3" /> Live Execution Stream
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-rose-500/50"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-500/50"></div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500/50"></div>
                </div>
             </div>
             
             <div className="flex-1 p-4 overflow-y-auto font-mono text-[10px] space-y-1 h-[350px] scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-[#0b0c10]">
                {traces.length === 0 ? (
                  <div className="text-zinc-700 italic">Waiting for simulation to begin...</div>
                ) : (
                  traces.map((trace, i) => (
                    <div key={i} className="animate-in slide-in-from-bottom-2 fade-in duration-300">
                      <div className="flex items-center gap-3 py-1 border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors">
                        <span className="text-zinc-600 shrink-0 w-16">[Step {trace.step.toString().padStart(3, ' ')}]</span>
                        <span className="shrink-0">
                          {trace.humanOverride ? '⚠️' : '✅'}
                        </span>
                        <span className="text-zinc-400 shrink-0 w-16">F={trace.friction.toFixed(1)}</span>
                        <span className="text-purple-400 shrink-0 w-20">Q_top={trace.qTop.toFixed(3)}</span>
                        <span className="text-cyan-400 shrink-0 w-20">R_ct={trace.rCt.toFixed(3)}</span>
                        <span className={`shrink-0 w-20 ${trace.debt > 0.55 ? 'text-rose-500 font-bold' : 'text-amber-400'}`}>Debt={trace.debt.toFixed(3)}</span>
                        <span className={`shrink-0 ${trace.grover ? 'text-fuchsia-400 font-bold' : 'text-zinc-600'}`}>
                          Grover={trace.grover.toString()}
                        </span>
                      </div>
                      
                      {/* Sub-line for human override event */}
                      {trace.humanOverride && (
                        <div className="bg-rose-950/20 text-rose-300 py-1.5 pl-24 border-b border-zinc-800/50 flex flex-col gap-1">
                           <div className="flex items-center gap-2">
                             <Globe2 className="h-3 w-3 text-rose-500" />
                             <span className="font-bold tracking-widest">HUMAN GATE:</span>
                             <span className="text-zinc-400">Policy 'Compute reallocation' →</span>
                             <span className={trace.policyEnacted ? 'text-emerald-400 font-bold' : 'text-rose-500 font-bold'}>
                               {trace.policyEnacted ? 'ENACTED' : 'REJECTED'}
                             </span>
                             <span className="text-zinc-500">(approval {((trace.approval || 0) * 100).toFixed(1)}%)</span>
                           </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function MetricCard({ label, value, trend, colorClass }: { label: string, value: string, trend: string, colorClass: string }) {
  return (
    <div className="bg-black border border-zinc-900 rounded p-4 flex flex-col justify-between h-24 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="text-[10px] font-bold tracking-widest text-zinc-500 z-10">{label}</div>
      <div className="flex items-end justify-between z-10">
        <div className={`text-2xl font-black ${colorClass}`}>{value}</div>
        <div className={`text-[8px] tracking-widest uppercase font-bold ${colorClass} opacity-70`}>{trend}</div>
      </div>
    </div>
  );
}
