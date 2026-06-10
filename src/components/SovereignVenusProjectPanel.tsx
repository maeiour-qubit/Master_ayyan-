import React, { useState, useEffect } from 'react';
import { 
  Leaf,
  Activity,
  Database,
  Map,
  Cpu,
  MonitorSmartphone,
  BarChart4,
  TreePine,
  Zap,
  Droplet,
  Users
} from 'lucide-react';

interface TelemetryData {
  nodeId: string;
  powerInputMw: number;
  waterReserveLiters: number;
  yieldVelocityMetric: string;
  predictedDemandSurge: string;
}

export default function SovereignVenusProjectPanel() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const simulatedTelemetry: TelemetryData = {
    nodeId: "Circular_City_Sector_3_Hydroponics",
    powerInputMw: 14.2,
    waterReserveLiters: 850000,
    yieldVelocityMetric: "Optimal",
    predictedDemandSurge: "12% increase expected over next 48 hours relative to transit arrival"
  };

  const handleSimulateAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    setTimeout(() => {
      setAnalysisResult({
        resource_allocation_discrepancy_index: 8.5,
        automated_grid_rerouting_strategy: {
          action: "Increase solar capture routing to Sector 3 by 1.8MW",
          timeline: "Next 4 hours",
          status: "BACKGROUND_EXECUTING"
        },
        human_authority_panel: {
          decision_required: "Approve 4% water reserve diversion from Sector 2 buffer.",
          impact: "Ensures 100% yield stability without noticeable supply drop.",
          options: ["APPROVE", "MAINTAIN_CURRENT", "MODIFY_PARAMETERS"]
        }
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6 font-mono" id="venus-project-container">
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-emerald-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-emerald-500/10 text-emerald-400 text-[7px] tracking-widest border-b border-l border-emerald-500/20">
          VENUS-MAEIOUR AXIOM // ENGAGED
        </div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <TreePine className="h-5 w-5 text-emerald-400" /> 
            Cybernated Resource Allocation
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            A hybrid structural blueprint bridging the Venus Project's Resource-Based Economy with the MAEIOUR Framework. Turning the digital pipeline into frictionless physical-spatial reality.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800 z-10">
          <div className="text-center">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">ECO-SYSTEM</div>
            <div className="text-emerald-400 font-black uppercase tracking-widest">
              HOMEOSTASIS
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: The 7 Zones Mapping */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col relative overflow-hidden shadow-xl h-full">
            <h3 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-widest border-b border-zinc-900 pb-3 mb-4">
              <Map className="h-4 w-4 text-emerald-500" /> Architectural Mapping
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ZONE M */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900 col-span-1 md:col-span-2">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <BarChart4 className="h-3 w-3 text-rose-400" /> M-ZONE: SOVEREIGN DIRECTIVE
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  Defines macroeconomic and ecological intents without self-executing major systemic adjustments. Ultimate locus of control is human.
                </p>
              </div>

              {/* ZONE A */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <Activity className="h-3 w-3 text-indigo-400" /> A-ZONE: TELEMETRY
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  Sensory nervous system analyzing dynamic physical inputs (aquifer levels, energy production) to catch anomalies.
                </p>
              </div>

              {/* ZONE R */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <Database className="h-3 w-3 text-blue-400" /> R-ZONE: CARRYING CAPACITY
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  Physical Energy Capital ledger. Calculates thermodynamic cost of manufacturing, optimizing closed-loop recycling pathways.
                </p>
              </div>

              {/* ZONE E */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <Leaf className="h-3 w-3 text-cyan-400" /> E-ZONE: CIRCULAR CITIES
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  Contextually aware geometry organizing industrial and residential space to match human movement vectors.
                </p>
              </div>

              {/* ZONE O */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <Cpu className="h-3 w-3 text-emerald-400" /> O-ZONE: CYBERNATION
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  Quiet, serverless automation protocols managing internal friction (mag-levs, vertical farming) out of sight.
                </p>
              </div>

              {/* ZONE U */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <MonitorSmartphone className="h-3 w-3 text-amber-400" /> U-ZONE: HUMAN INTERFACE
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  The semantic filter eliminating cognitive burnout. Delivering relevant data without distracting systems chatter.
                </p>
              </div>

              {/* ZONE I */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                <h4 className="text-[10px] text-zinc-400 font-bold tracking-widest flex items-center gap-2 mb-1">
                  <Database className="h-3 w-3 text-purple-400" /> I-ZONE: UNIVERSAL LEDGER
                </h4>
                <p className="text-[9px] text-zinc-500 uppercase leading-relaxed">
                  Open, encrypted database storing blueprints and formulations while keeping personal profiles secure and offline.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Cybernated Balance Script Simulator */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl h-full relative">
            <h3 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-widest border-b border-zinc-900 pb-3">
              <Activity className="h-4 w-4 text-emerald-400" /> Core Ingestion Layer
            </h3>
            
            <div className="bg-black border border-zinc-800 p-3 rounded mb-2">
              <h4 className="text-[10px] text-zinc-500 font-bold tracking-widest mb-2 flex items-center gap-2">
                <Zap className="h-3 w-3 text-amber-400" /> SENSOR TELEMETRY (LIVE)
              </h4>
              <div className="space-y-1.5 font-mono text-[10px] text-zinc-300">
                <div className="flex justify-between">
                  <span className="text-zinc-500">NODE_ID:</span>
                  <span className="text-cyan-400">{simulatedTelemetry.nodeId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">POWER_IN:</span>
                  <span className="text-amber-400">{simulatedTelemetry.powerInputMw} MW</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">H2O_RESERVE:</span>
                  <span className="text-blue-400">{simulatedTelemetry.waterReserveLiters.toLocaleString()} L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">YIELD_VELOCITY:</span>
                  <span className="text-emerald-400">{simulatedTelemetry.yieldVelocityMetric}</span>
                </div>
                <div className="mt-2 text-zinc-500 italic">
                  DEMAND SURGE WARN: {simulatedTelemetry.predictedDemandSurge}
                </div>
              </div>
            </div>

            <button 
              onClick={handleSimulateAnalysis}
              disabled={isAnalyzing}
              className={`w-full py-3 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center justify-center gap-2 ${
                isAnalyzing 
                  ? 'bg-zinc-900 text-zinc-500 border-zinc-800 cursor-not-allowed' 
                  : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40 hover:bg-emerald-900/40'
              }`}
            >
              {isAnalyzing ? (
                <><Activity className="h-4 w-4 animate-spin text-zinc-500" /> ANALYZING...</>
              ) : (
                <><Cpu className="h-4 w-4" /> EXECUTE VENUS EQUILIBRIUM</>
              )}
            </button>

            {analysisResult && (
              <div className="mt-2 bg-emerald-950/20 border border-emerald-900/50 p-4 rounded animate-in fade-in slide-in-from-bottom-2 duration-300 flex-1 overflow-y-auto">
                <h4 className="text-[10px] text-emerald-500 font-bold tracking-widest mb-3 flex items-center gap-2 border-b border-emerald-900/50 pb-2">
                  <SparklesIcon className="h-3 w-3" /> SYNTHESIS MATRIX OUTPUT
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] text-zinc-500 block mb-1 tracking-widest">DISCREPANCY INDEX</span>
                    <span className="text-xs text-white bg-black px-2 py-1 rounded inline-block border border-zinc-800">
                      {analysisResult.resource_allocation_discrepancy_index} / 100
                    </span>
                  </div>

                  <div>
                    <span className="text-[9px] text-zinc-500 block mb-1 tracking-widest">BACKGROUND REROUTING</span>
                    <div className="bg-black border border-zinc-800 p-2 rounded">
                      <div className="text-[10px] text-teal-400 mb-1">{analysisResult.automated_grid_rerouting_strategy.action}</div>
                      <div className="flex justify-between text-[8px] text-zinc-500 mt-2">
                        <span>ETA: {analysisResult.automated_grid_rerouting_strategy.timeline}</span>
                        <span className="text-emerald-500">{analysisResult.automated_grid_rerouting_strategy.status}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] text-amber-500 block mb-1 tracking-widest flex items-center gap-1">
                      <Users className="h-3 w-3" /> HUMAN AUTHORITY PANEL
                    </span>
                    <div className="bg-amber-950/20 border border-amber-900/30 p-2 rounded">
                      <p className="text-[10px] text-amber-200 mb-2 leading-relaxed">
                        {analysisResult.human_authority_panel.decision_required}
                      </p>
                      <p className="text-[9px] text-amber-500/70 mb-3 italic">
                        {analysisResult.human_authority_panel.impact}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.human_authority_panel.options.map((opt: string, i: number) => (
                          <button key={i} className="text-[8px] font-bold tracking-wider px-2 py-1 rounded bg-black/50 text-琥珀-400 border border-amber-500/30 hover:bg-amber-900/50 transition-colors">
                            {opt.replace(/_/g, ' ')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </svg>
  );
}
