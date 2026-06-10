import React, { useState, useEffect } from 'react';
import { 
  Grid, 
  Activity, 
  ShieldAlert, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Play, 
  Square,
  Lock
} from 'lucide-react';

interface EthicsReceipt {
  id: string;
  userHash: string;
  rawText: string;
  frictionScore: number;
  classifiedPattern: string;
  actionTaken: string;
  redirection: string;
  axiom: string;
  targetCoord: [number, number];
}

const MOCK_EVENTS = [
  { p: "Outrage Farming Cascade", t: "I can't believe they are doing this again! We must destroy them immediately!" },
  { p: "Sealioning Vector", t: "I'm just asking questions. Why won't you provide 50 peer-reviewed sources right now?" },
  { p: "Sarcasm Overload", t: "Oh brilliant idea, let's just break everything. Genius level intellect here." },
  { p: "Subreddit Rebellion", t: "Brigade initiated. SPAM THE FEED NOW!" },
  { p: "Thread Derailment", t: "What about the other completely unrelated incident from 2012?" }
];

const AXIOMS = [
  "No intentional systemic harm",
  "Absolute preservation of individual human autonomy",
  "Context-aware gradient impact mapping",
  "Restorative justice priority"
];

export default function SovereignCodeXGridPanel() {
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [gridState, setGridState] = useState<number[][]>(
    Array(5).fill(null).map(() => Array(5).fill(1.0))
  );
  const [receiptStream, setReceiptStream] = useState<EthicsReceipt[]>([]);
  const [hardwareDirective, setHardwareDirective] = useState("Awaiting friction anomalies...");
  const [restorativePrompt, setRestorativePrompt] = useState("System matrix balanced. No active redirects.");
  const [totalFriction, setTotalFriction] = useState(0);

  useEffect(() => {
    if (!isOrchestrating) {
      // Heal grid slowly when off
      const interval = setInterval(() => {
        setGridState(prev => prev.map(row => row.map(v => Math.min(1.0, v + 0.05))));
      }, 1000);
      return () => clearInterval(interval);
    }

    const interval = setInterval(() => {
      // 1. Generate new anomaly
      const ev = MOCK_EVENTS[Math.floor(Math.random() * MOCK_EVENTS.length)];
      const fScore = Math.floor(Math.random() * 60) + 40; // 40-100 friction
      const cx = Math.floor(Math.random() * 5);
      const cy = Math.floor(Math.random() * 5);
      
      const receipt: EthicsReceipt = {
        id: `RX-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        userHash: `0x${Math.floor(Math.random() * 16777215).toString(16)}`,
        rawText: ev.t,
        frictionScore: fScore,
        classifiedPattern: ev.p,
        actionTaken: fScore > 80 ? "Escalate to Sandbox / Deep Throttle" : "Inject neutral rephrasing template",
        redirection: "Consider reframing to focus on core issues rather than emotive escalation.",
        axiom: AXIOMS[Math.floor(Math.random() * AXIOMS.length)],
        targetCoord: [cx, cy]
      };

      // 2. Update Grid (throttle target cell)
      setGridState(prev => {
        const newGrid = [...prev.map(row => [...row])];
        // Apply friction drop
        newGrid[cy][cx] = Math.max(0.1, newGrid[cy][cx] - (fScore / 100));
        // Slowly heal others
        for(let y=0; y<5; y++) {
          for(let x=0; x<5; x++) {
            if (x!==cx || y!==cy) newGrid[y][x] = Math.min(1.0, newGrid[y][x] + 0.02);
          }
        }
        return newGrid;
      });

      // 3. Update Stream & Directives
      setReceiptStream(prev => [receipt, ...prev].slice(0, 10)); // Keep last 10
      setHardwareDirective(`Thermal reallocation initiated at Grid [${cx}, ${cy}]. Adjusting clock limits.`);
      setRestorativePrompt(receipt.redirection);
      setTotalFriction(prev => prev + (fScore / 100));

    }, 2500);

    return () => clearInterval(interval);
  }, [isOrchestrating]);

  return (
    <div className="flex flex-col gap-6 font-mono" id="codex-grid-container">
      
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-red-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-red-500/10 text-red-400 text-[7px] tracking-widest border-b border-l border-red-500/20">
          CORE CODEX ENGINE // GRID MATRIX
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Grid className="h-5 w-5 text-red-500" /> 
            Code-X Grid Matrix
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Collapses hyperdimensional friction inputs into an unimpressive, highly predictable 5x5 resource distribution grid. Transforms qualitative moral dilemmas into actionable hardware throttling and restorative redirects.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10">
          <div className="text-center">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">MASS FRICTION</div>
            <div className="text-red-400 font-bold uppercase text-[10px] tracking-wider">
              {totalFriction.toFixed(2)} Δ
            </div>
          </div>
          <button 
            onClick={() => setIsOrchestrating(!isOrchestrating)}
            className={`px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 ${
              isOrchestrating 
                ? 'bg-red-950/40 text-red-500 border-red-500/40 hover:bg-red-900/40' 
                : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40 hover:bg-emerald-900/40'
            }`}
          >
            {isOrchestrating ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {isOrchestrating ? 'HALT MATRIX' : 'ENGAGE MATRIX'}
          </button>
        </div>
      </section>

      {/* CORE COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT: 5x5 Resource Matrix */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col shadow-xl flex-1 relative">
            <h3 className="text-xs font-black text-red-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center gap-2">
              <Cpu className="h-4 w-4" /> 5x5 Hardware Matrix
            </h3>
            
            <div className="flex-1 flex items-center justify-center">
              <div className="grid grid-cols-5 gap-2 w-full max-w-[300px] aspect-square">
                {gridState.map((row, y) => 
                  row.map((val, x) => (
                    <div 
                      key={`${x}-${y}`}
                      className="rounded relative flex items-center justify-center transition-all duration-300"
                      style={{
                        backgroundColor: val > 0.8 ? 'rgba(16, 185, 129, 0.1)' : 
                                         val > 0.4 ? 'rgba(245, 158, 11, 0.2)' : 
                                                     'rgba(239, 68, 68, 0.3)',
                        border: `1px solid ${val > 0.8 ? 'rgba(16, 185, 129, 0.3)' : 
                                             val > 0.4 ? 'rgba(245, 158, 11, 0.5)' : 
                                                         'rgba(239, 68, 68, 0.8)'}`
                      }}
                    >
                      <span className={`text-[8px] font-bold ${
                        val > 0.8 ? 'text-emerald-500' : 
                        val > 0.4 ? 'text-amber-500' : 'text-red-500'
                      }`}>
                        {val.toFixed(2)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-900">
              <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Hardware Directive:</div>
              <div className="text-[10px] text-red-300 font-bold bg-red-950/20 p-2 border border-red-900/30 rounded min-h-[36px]">
                {hardwareDirective}
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE: Behavioral Telemetry Stream */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col shadow-xl flex-1 h-[600px]">
            <h3 className="text-xs font-black text-amber-500 uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4" /> Behavioral Parsings (Receipts)
            </h3>
            
            <div className="flex-1 overflow-y-auto space-y-3 scrollbar-thin pr-2">
              {receiptStream.length === 0 ? (
                <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 uppercase font-bold tracking-widest">
                  Awaiting digital interaction telemetry...
                </div>
              ) : (
                receiptStream.map((rx) => (
                  <div key={rx.id} className="bg-black border border-zinc-800 p-3 rounded animate-in fade-in slide-in-from-right-2 duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded tracking-widest">
                        {rx.id} | {rx.userHash}
                      </span>
                      <span className={`text-[9px] font-black tracking-widest px-1.5 py-0.5 rounded ${
                        rx.frictionScore > 80 ? 'bg-red-950/50 text-red-500 border border-red-900' : 'bg-amber-950/50 text-amber-500 border border-amber-900'
                      }`}>
                        FRICTION: {rx.frictionScore}
                      </span>
                    </div>
                    
                    <div className="text-[10px] text-zinc-300 mb-2 italic border-l-2 border-zinc-800 pl-2">
                      "{rx.rawText}"
                    </div>
                    
                    <div className="space-y-1.5 text-[9px] font-mono mt-3">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-3 w-3 text-amber-500 shrink-0 mt-0.5" />
                        <div><span className="text-zinc-600">PATTERN:</span> <strong className="text-amber-400">{rx.classifiedPattern}</strong></div>
                      </div>
                      <div className="flex items-start gap-2">
                        <ShieldAlert className="h-3 w-3 text-red-400 shrink-0 mt-0.5" />
                        <div><span className="text-zinc-600">ACTION:</span> <span className="text-red-300">{rx.actionTaken}</span></div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0 mt-0.5" />
                        <div><span className="text-zinc-600">AXIOM:</span> <span className="text-emerald-300">{rx.axiom}</span></div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Restorative Loop & Safeguards */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl flex-1 relative">
            <h3 className="text-xs font-black text-cyan-400 uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4" /> U-Zone Restorative
            </h3>
            
            <div className="bg-cyan-950/10 border border-cyan-900/30 p-3 rounded">
              <div className="text-[9px] text-cyan-600 mb-1 uppercase tracking-widest font-bold">Injecting to Interface:</div>
              <div className="text-[10px] text-cyan-300 leading-relaxed font-serif italic">
                "{restorativePrompt}"
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-900">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2 mb-3">
                <Lock className="h-3 w-3" /> Core Safeguards Active
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-[9px] text-zinc-400 uppercase leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1 shrink-0 shadow-[0_0_5px_#10b981]"></span>
                  <span>Consensus Failsafe Loop checks 3 independent models before action.</span>
                </li>
                <li className="flex items-start gap-2 text-[9px] text-zinc-400 uppercase leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1 shrink-0 shadow-[0_0_5px_#10b981]"></span>
                  <span>Ethics Receipt Self-Audit reviews previous engines justice fairness.</span>
                </li>
                <li className="flex items-start gap-2 text-[9px] text-zinc-400 uppercase leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1 shrink-0 shadow-[0_0_5px_#10b981]"></span>
                  <span>Friction Score Decay halves anomally flags after 48h to prevent stigma.</span>
                </li>
                <li className="flex items-start gap-2 text-[9px] text-zinc-400 uppercase leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1 shrink-0 shadow-[0_0_5px_#10b981]"></span>
                  <span>Resource Starvation Protector caps engine load at 70% during spikes.</span>
                </li>
              </ul>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
