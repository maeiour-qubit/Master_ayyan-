import React, { useState, useEffect } from 'react';
import { 
  Globe2, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Vote, 
  Users, 
  Scale, 
  ShieldCheck,
  Zap,
  Network,
  BarChart
} from 'lucide-react';

interface LedgerReceipt {
  id: string;
  timestamp: string;
  inputSource: string;
  friction: number;
  richness: number;
  debt: number;
  actionTaken: string;
  status: 'ADVISORY' | 'VOTED' | 'PENDING';
}

export default function SovereignCommonsTrustPanel() {
  const [cosmicDebt, setCosmicDebt] = useState(0.35);
  const [richnessIndex, setRichnessIndex] = useState(7.2);
  const [trustScore, setTrustScore] = useState(94.5);
  const [receipts, setReceipts] = useState<LedgerReceipt[]>([]);
  
  const [isSimulating, setIsSimulating] = useState(false);
  const [votingActive, setVotingActive] = useState(false);
  const [selectedVote, setSelectedVote] = useState<string | null>(null);

  const isAccused = cosmicDebt > 0.60;

  useEffect(() => {
    if (!isSimulating) return;
    if (votingActive) return; // Pause telemetry while a vote is active

    const interval = setInterval(() => {
      // Simulate real-time internet telemetry
      const isOutrageSpike = Math.random() > 0.8;
      
      const newFriction = isOutrageSpike ? 60 + Math.random() * 30 : 20 + Math.random() * 20;
      const newDebt = Math.max(0.1, Math.min(1.0, cosmicDebt + (isOutrageSpike ? 0.15 : -0.05)));
      
      // Calculate richness (inversely proportional to friction/debt)
      const M = newFriction / 100;
      const denominator = M * 0.85 * 0.55 + 0.00000001; 
      const newRichness = Math.min(10.0, (0.80 * 0.60 * 0.70 * 0.65) / denominator);

      setCosmicDebt(newDebt);
      setRichnessIndex(newRichness);
      setTrustScore(prev => Math.max(70, Math.min(99.9, prev + (isOutrageSpike ? -1.2 : 0.5))));

      if (newDebt > 0.60) {
        setVotingActive(true);
      } else {
        // Auto advisory mode entry
        const receipt: LedgerReceipt = {
          id: `TRX-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
          timestamp: new Date().toISOString().split('T')[1].substring(0, 8),
          inputSource: "Distributed Agrinomics Node",
          friction: newFriction,
          richness: newRichness,
          debt: newDebt,
          actionTaken: "Optimize allocation elasticity",
          status: 'ADVISORY'
        };
        setReceipts(prev => [receipt, ...prev].slice(0, 5));
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isSimulating, votingActive, cosmicDebt]);

  const handleVote = (path: string) => {
    setSelectedVote(path);
    setTimeout(() => {
      const receipt: LedgerReceipt = {
        id: `TRX-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
        timestamp: new Date().toISOString().split('T')[1].substring(0, 8),
        inputSource: "Systemic Outrage Threshold Breached",
        friction: 85,
        richness: richnessIndex,
        debt: cosmicDebt,
        actionTaken: path,
        status: 'VOTED'
      };
      setReceipts(prev => [receipt, ...prev].slice(0, 5));
      
      // Vote resolves the crisis
      setCosmicDebt(0.40);
      setTrustScore(prev => Math.min(99.9, prev + 2.5));
      setVotingActive(false);
      setSelectedVote(null);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 font-mono text-zinc-300">
      
      {/* HEADER SECTION */}
      <section className="bg-[#050A0F] border border-blue-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 p-1 bg-blue-500/10 text-blue-400 text-[7px] tracking-widest border-b border-l border-blue-500/20 z-10">
          STRUCTURALIGILITY FRAMEWORK
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Globe2 className="h-5 w-5 text-blue-500" /> 
            Global Commons Trust Dashboard
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Transforming MAEIOUR into a Cosmic Client Stewardship Layer. The universe provides entropy metrics; human operators control all economic levers. UI is designed for non-technical transparency and liquid democratic consent.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10">
          <div className="text-center px-4">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">PEOPLE'S TRUST SCORE</div>
            <div className="text-emerald-400 font-bold uppercase text-lg tracking-wider flex items-center justify-center gap-2">
              <ShieldCheck className="h-4 w-4" /> {trustScore.toFixed(1)}%
            </div>
          </div>
          <button 
            onClick={() => setIsSimulating(!isSimulating)}
            disabled={votingActive}
            className={`px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 ${
              votingActive ? 'opacity-50 cursor-not-allowed bg-zinc-900 border-zinc-800 text-zinc-500' :
              isSimulating 
                ? 'bg-rose-950/40 text-rose-500 border-rose-500/40 hover:bg-rose-900/40' 
                : 'bg-blue-950/40 text-blue-400 border-blue-500/40 hover:bg-blue-900/40'
            }`}
          >
            <Activity className={`h-3 w-3 ${isSimulating && !votingActive ? 'animate-pulse' : ''}`} />
            {isSimulating ? 'HALT TELEMETRY' : 'ENGAGE ORCHESTRATOR'}
          </button>
        </div>
      </section>

      {/* CORE COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COMPONENT: Simple Dials & Gauges */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col shadow-xl flex-1 relative">
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center gap-2">
              <Scale className="h-4 w-4" /> Cosmic & Economic Health
            </h3>

            <div className="space-y-6 flex-1 flex flex-col justify-center">
              
              {/* Cosmic Friction Debt (CFD) */}
              <div className="bg-black border border-zinc-900 p-4 rounded-lg relative overflow-hidden">
                <div className={`absolute top-0 right-0 h-full w-1 ${isAccused ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                <div className="flex justify-between items-end mb-2">
                  <div className="text-[10px] text-zinc-500 font-bold tracking-widest">COSMIC FRICTION DEBT (CFD)</div>
                  <div className={`text-xl font-black ${isAccused ? 'text-rose-500' : 'text-emerald-400'}`}>
                    {cosmicDebt.toFixed(2)}
                  </div>
                </div>
                <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden flex">
                  <div 
                    className={`h-full transition-all duration-1000 ${isAccused ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${Math.min(100, cosmicDebt * 100)}%` }} 
                  />
                  <div className="absolute left-[60%] top-0 bottom-0 w-0.5 bg-red-500/50 z-10" title="Accusation Threshold (0.60)"></div>
                </div>
                <div className="flex justify-between text-[8px] text-zinc-600 mt-1 uppercase font-bold tracking-widest">
                  <span>0.0 (Harmony)</span>
                  <span className="text-red-900">0.6 Tipping Point</span>
                  <span>1.0 (Crisis)</span>
                </div>
              </div>

              {/* Content Richness Index (R_ct) */}
              <div className="bg-black border border-zinc-900 p-4 rounded-lg">
                <div className="flex justify-between items-end mb-2">
                  <div className="text-[10px] text-zinc-500 font-bold tracking-widest">CONTENT RICHNESS (R_ct)</div>
                  <div className="text-xl font-black text-cyan-400">{richnessIndex.toFixed(2)}</div>
                </div>
                <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cyan-500 transition-all duration-1000" 
                    style={{ width: `${Math.min(100, (richnessIndex / 10) * 100)}%` }} 
                  />
                </div>
                <div className="text-[8px] text-zinc-600 mt-2 uppercase font-bold tracking-widest flex items-center gap-1">
                  <Network className="h-3 w-3" /> Market valuation multiplier
                </div>
              </div>

            </div>

            <div className="mt-4 p-3 bg-blue-950/20 border border-blue-900/30 rounded flex items-start gap-3">
               {isAccused ? (
                 <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0" />
               ) : (
                 <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
               )}
               <div>
                 <div className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${isAccused ? 'text-rose-500' : 'text-emerald-500'}`}>
                   System Status
                 </div>
                 <div className="text-[10px] leading-relaxed text-zinc-400">
                   {isAccused 
                     ? "Cosmic accusation generated. Human voting checkpoint engaged. Automated market allocation paused."
                     : "System within safe boundaries. Operating in Advisory Mode. No human intervention required."}
                 </div>
               </div>
            </div>

          </div>
        </div>

        {/* MIDDLE & RIGHT: Human Gating / The Voting Panel / Receipt Trace */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* THE DEMOCRATIC VOTING PANEL (Conditionally Active) */}
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col shadow-xl relative min-h-[250px]">
            <h3 className={`text-xs font-black uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center gap-2 ${votingActive ? 'text-rose-500' : 'text-zinc-500'}`}>
              <Users className="h-4 w-4" /> 
              {votingActive ? "Human Democratic Override Checkpoint" : "Human Override Panel (Inactive)"}
            </h3>

            {votingActive ? (
              <div className="animate-in fade-in zoom-in-95 duration-500 flex flex-col gap-4 flex-1">
                <div className="bg-rose-950/20 border border-rose-900/50 p-4 rounded text-center">
                  <AlertTriangle className="h-8 w-8 text-rose-500 mx-auto mb-2 animate-bounce" />
                  <h4 className="text-white font-bold mb-1 uppercase tracking-widest">Cosmic Friction Debt Exceeded</h4>
                  <p className="text-[10px] text-rose-300/80">The system has been paused. Please select a restorative path to execute on the hybrid ledger.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button 
                    onClick={() => handleVote("Initiate Global Restorative Pause")}
                    disabled={selectedVote !== null}
                    className={`p-3 rounded border text-left flex flex-col gap-2 transition-all ${
                      selectedVote === "Initiate Global Restorative Pause" 
                        ? 'bg-rose-900/50 border-rose-400 text-white' 
                        : selectedVote !== null 
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-600 opacity-50' 
                          : 'bg-black border-zinc-800 hover:border-rose-500/50 hover:bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <div className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Path 1</div>
                    <div className="text-[10px] leading-tight">Global Restorative Pause & Space Comms Throttle</div>
                  </button>

                  <button 
                    onClick={() => handleVote("Deploy Compute Subsidies")}
                    disabled={selectedVote !== null}
                    className={`p-3 rounded border text-left flex flex-col gap-2 transition-all ${
                      selectedVote === "Deploy Compute Subsidies" 
                        ? 'bg-cyan-900/50 border-cyan-400 text-white' 
                        : selectedVote !== null 
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-600 opacity-50' 
                          : 'bg-black border-zinc-800 hover:border-cyan-500/50 hover:bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Path 2</div>
                    <div className="text-[10px] leading-tight">Deploy Compute Subsidies to Low-Bandwidth Nodes</div>
                  </button>

                  <button 
                    onClick={() => handleVote("Enact Automated Friction Tariffs")}
                    disabled={selectedVote !== null}
                    className={`p-3 rounded border text-left flex flex-col gap-2 transition-all ${
                      selectedVote === "Enact Automated Friction Tariffs" 
                        ? 'bg-amber-900/50 border-amber-400 text-white' 
                        : selectedVote !== null 
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-600 opacity-50' 
                          : 'bg-black border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Path 3</div>
                    <div className="text-[10px] leading-tight">Enact Friction Tariffs on Outrage Aggregators</div>
                  </button>
                </div>

                {selectedVote && (
                  <div className="text-center mt-2 text-[10px] text-emerald-400 font-bold uppercase tracking-widest animate-pulse">
                    Consensus reached. Executing to Ledger...
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center opacity-40">
                <ShieldCheck className="h-12 w-12 text-zinc-600 mb-3" />
                <div className="text-xs uppercase tracking-widest font-bold text-zinc-500 mb-1">Safety Shield: Advisory Mode Active</div>
                <div className="text-[10px] text-zinc-600 max-w-sm text-center">
                  Any individual can voluntarily initiate a /pause. Broad consensus required for global halts.
                </div>
              </div>
            )}
          </div>

          {/* PUBLIC LEDGER TRACE */}
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col shadow-xl flex-1 max-h-[300px]">
            <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest border-b border-zinc-900 pb-2 mb-4 flex items-center gap-2">
              <BarChart className="h-4 w-4 text-emerald-500" /> Public Action Trace (Immutable)
            </h3>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
              {receipts.length === 0 ? (
                <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 uppercase font-bold tracking-widest">
                  Awaiting ecosystem actions...
                </div>
              ) : (
                receipts.map((rx) => (
                  <div key={rx.id} className="bg-zinc-950 border border-zinc-800 p-3 rounded flex items-center justify-between text-[10px] animate-in slide-in-from-top-2">
                    <div className="flex flex-col gap-1 max-w-[50%]">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 font-bold tracking-widest">{rx.id}</span>
                        <span className="text-zinc-600">|</span>
                        <span className="text-zinc-400">{rx.timestamp}</span>
                      </div>
                      <div className="text-cyan-400/80 truncate" title={rx.inputSource}>{rx.inputSource}</div>
                      <div className="text-zinc-300 font-bold mt-1">
                        ↳ Action: {rx.actionTaken}
                      </div>
                    </div>

                    <div className="flex gap-4 items-center">
                      <div className="text-right hidden sm:block">
                        <div className="text-zinc-600 tracking-widest mb-1">R_ct / CFD</div>
                        <div className="text-zinc-400 font-bold">{rx.richness.toFixed(2)} / {rx.debt.toFixed(2)}</div>
                      </div>
                      <div className={`px-2 py-1 rounded font-bold tracking-widest border ${
                        rx.status === 'VOTED' ? 'bg-amber-950/50 text-amber-500 border-amber-900' : 
                        rx.status === 'ADVISORY' ? 'bg-emerald-950/50 text-emerald-500 border-emerald-900' :
                        'bg-zinc-900 text-zinc-500 border-zinc-800'
                      }`}>
                        {rx.status}
                      </div>
                    </div>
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
