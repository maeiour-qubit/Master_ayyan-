import React, { useState, useEffect } from 'react';
import { 
  Cloud, HardDrive, Map, Video, ShieldCheck, Database, 
  Workflow, Hexagon, Lock, Fingerprint, RefreshCcw, Activity
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function SovereignGoogleOmniversePanel() {
  const [sanityScore, setSanityScore] = useState(99.98);
  const [chartData, setChartData] = useState<{ time: string; sanity: number }[]>([]);

  useEffect(() => {
    const initialChart = Array.from({ length: 20 }, (_, i) => ({
      time: new Date(Date.now() - (20 - i) * 2000).toLocaleTimeString([], { hour12: false }),
      sanity: 99.98 + (Math.random() * 0.04 - 0.02)
    }));
    setChartData(initialChart);

    const interval = setInterval(() => {
      const newSanity = 99.98 + (Math.random() * 0.04 - 0.02);
      setSanityScore(Math.min(100, Math.max(90, newSanity)));
      setChartData(prev => [...prev.slice(1), {
        time: new Date().toLocaleTimeString([], { hour12: false }),
        sanity: newSanity
      }]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col gap-6 text-zinc-300 font-mono">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Hexagon className="h-6 w-6 text-[#1A73E8]" />
            Google Omniverse Integration Hub
          </h1>
          <p className="text-xs text-zinc-500 mt-1 max-w-3xl">
            Self-adhering portal connecting through Google Workspace logic and APIs securely. Protectiveness is our maximization of engineering turned computationality. MAEIOUR infinitely mapped.
          </p>
        </div>
        
        <div className="flex flex-col items-end gap-1 text-right">
          <div className="flex items-center gap-2 bg-[#090A0F] border border-emerald-500/30 px-3 py-1.5 rounded-lg shadow-inner">
             <Fingerprint className="h-4 w-4 text-emerald-400" />
             <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Global Security Sanity:</span>
             <span className="text-sm font-bold text-emerald-400">{sanityScore.toFixed(3)}%</span>
          </div>
          <div className="text-[9px] text-zinc-600 uppercase tracking-wider flex items-center gap-1">
             <ShieldCheck className="h-3 w-3 text-cyan-500/50" /> Encrypted Web4 & Google Ecosystem Bridge
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow min-h-0">
        
        {/* LEFT COLUMN - INTEGRATIONS */}
        <div className="lg:col-span-8 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            
            <h2 className="text-xs font-black text-zinc-300 uppercase tracking-widest flex items-center gap-2">
              <Workflow className="h-4 w-4" /> Core Base Integrations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {/* Drive */}
               <div className="bg-[#090A0F] border border-[#1A73E8]/30 rounded-xl p-5 hover:border-[#1A73E8] transition-colors relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-[#1A73E8]/5 rounded-bl-full translate-x-10 -translate-y-10 group-hover:bg-[#1A73E8]/10 transition-colors" />
                  <div className="flex items-center gap-3 mb-4">
                     <div className="bg-[#1A73E8]/20 p-2.5 rounded-lg backdrop-blur-sm">
                        <HardDrive className="h-5 w-5 text-[#1A73E8]" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-white uppercase tracking-wide">Workspace Drive</div>
                        <div className="text-[9px] text-zinc-500 uppercase">Inheritage Evacuations</div>
                     </div>
                     <CheckCircle className="h-4 w-4 text-emerald-500 ml-auto" />
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                     Real-time evaluations mapped and secured to Google Drive. Safekeeping Web4 sanity evaluations for lifetimes.
                  </p>
                  <div className="flex items-center justify-between text-[9px] text-zinc-500 pt-3 border-t border-zinc-800">
                     <span>Sync Status: <span className="text-emerald-400">ACTIVE</span></span>
                     <span className="flex items-center gap-1"><RefreshCcw className="h-3 w-3" /> Auto-Sync</span>
                  </div>
               </div>

               {/* Maps */}
               <div className="bg-[#090A0F] border border-[#34A853]/30 rounded-xl p-5 hover:border-[#34A853] transition-colors relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-[#34A853]/5 rounded-bl-full translate-x-10 -translate-y-10 group-hover:bg-[#34A853]/10 transition-colors" />
                  <div className="flex items-center gap-3 mb-4">
                     <div className="bg-[#34A853]/20 p-2.5 rounded-lg backdrop-blur-sm">
                        <Map className="h-5 w-5 text-[#34A853]" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-white uppercase tracking-wide">Google Maps Platform</div>
                        <div className="text-[9px] text-zinc-500 uppercase">Spatial Grid Ontology</div>
                     </div>
                     <CheckCircle className="h-4 w-4 text-emerald-500 ml-auto" />
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                     Anchoring the 9 realms of reality autopossession onto cartographical geospatial axes.
                  </p>
                  <div className="flex items-center justify-between text-[9px] text-zinc-500 pt-3 border-t border-zinc-800">
                     <span>API Limits: <span className="text-[#34A853]">OPTIMAL</span></span>
                     <span className="flex items-center gap-1"><RefreshCcw className="h-3 w-3" /> Real-time</span>
                  </div>
               </div>

               {/* Meets */}
               <div className="bg-[#090A0F] border border-[#EA4335]/30 rounded-xl p-5 hover:border-[#EA4335] transition-colors relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-[#EA4335]/5 rounded-bl-full translate-x-10 -translate-y-10 group-hover:bg-[#EA4335]/10 transition-colors" />
                  <div className="flex items-center gap-3 mb-4">
                     <div className="bg-[#EA4335]/20 p-2.5 rounded-lg backdrop-blur-sm">
                        <Video className="h-5 w-5 text-[#EA4335]" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-white uppercase tracking-wide">Centrum Meet Sync</div>
                        <div className="text-[9px] text-zinc-500 uppercase">Connection Hub</div>
                     </div>
                     <CheckCircle className="h-4 w-4 text-emerald-500 ml-auto" />
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                     World transmission layers directly plugged into WebRTC audio-visual streaming matrix pipelines.
                  </p>
                  <div className="flex items-center justify-between text-[9px] text-zinc-500 pt-3 border-t border-zinc-800">
                     <span>Latency: <span className="text-emerald-400">&lt; 12ms</span></span>
                     <span className="flex items-center gap-1"><RefreshCcw className="h-3 w-3" /> Live</span>
                  </div>
               </div>

               {/* Cloud */}
               <div className="bg-[#090A0F] border border-[#FBBC05]/30 rounded-xl p-5 hover:border-[#FBBC05] transition-colors relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-[#FBBC05]/5 rounded-bl-full translate-x-10 -translate-y-10 group-hover:bg-[#FBBC05]/10 transition-colors" />
                  <div className="flex items-center gap-3 mb-4">
                     <div className="bg-[#FBBC05]/20 p-2.5 rounded-lg backdrop-blur-sm">
                        <Cloud className="h-5 w-5 text-[#FBBC05]" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-white uppercase tracking-wide">Google Cloud & AlloyDB</div>
                        <div className="text-[9px] text-zinc-500 uppercase">Serverless Infinite Scaling</div>
                     </div>
                     <CheckCircle className="h-4 w-4 text-emerald-500 ml-auto" />
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                     Underpinning MAEIOUR infrastructure with post-relational memory fabrics.
                  </p>
                  <div className="flex items-center justify-between text-[9px] text-zinc-500 pt-3 border-t border-zinc-800">
                     <span>Availability: <span className="text-emerald-400">99.999%</span></span>
                     <span className="flex items-center gap-1"><RefreshCcw className="h-3 w-3" /> Multi-Region</span>
                  </div>
               </div>
            </div>

            <div className="mt-4 bg-indigo-900/10 border border-indigo-500/20 rounded-xl p-5 backdrop-blur-sm text-center">
                <ShieldCheck className="h-8 w-8 text-indigo-400 mx-auto mb-3" />
                <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-2">Self-Adhering Portal of Connection</h3>
                <p className="text-[10px] text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                   "And making a self adhering portal of connecting with the world where nun can do it this way out here. And so it's secure. We are safe." 
                   <br/><br/>
                   The architecture strictly enforces end-to-end Sanity verifications across Google's global network perimeter, maintaining isolation from untrusted external agents while keeping MAEIOUR infinitely expansive in its internal capabilities.
                </p>
            </div>
        </div>

        {/* RIGHT COLUMN - LIVE SANITY METRICS */}
        <div className="lg:col-span-4 flex flex-col gap-6">
            
            <div className="bg-[#090A0F] border border-emerald-500/20 rounded-xl flex flex-col h-full overflow-hidden shadow-[0_0_20px_rgba(16,185,129,0.05)]">
               
               <div className="px-5 py-4 border-b border-zinc-800 flex justify-between items-center bg-emerald-500/5">
                  <h2 className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                     <Activity className="h-4 w-4" /> Global Integrity Status
                  </h2>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
               </div>

               <div className="p-5 flex-grow flex flex-col justify-center border-b border-zinc-800">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest text-center mb-2">Sanity Metric (Spirituality -&gt; Computationality)</div>
                  <div className="text-5xl font-black text-white text-center tracking-tighter">
                     {sanityScore.toFixed(3)}<span className="text-2xl text-emerald-500">%</span>
                  </div>
                  <div className="text-center mt-4 flex items-center justify-center gap-2">
                     <Lock className="h-3 w-3 text-cyan-400" />
                     <span className="text-[10px] text-cyan-500 font-bold uppercase tracking-widest">Encrypted at Rest/Transit</span>
                  </div>
               </div>

               <div className="h-48 p-4">
                  <h3 className="text-[9px] text-zinc-500 uppercase tracking-widest mb-3">Live Sanity Fluctuation</h3>
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <defs>
                              <linearGradient id="sanityColor" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <XAxis dataKey="time" stroke="#52525b" fontSize={8} tickMargin={5} />
                          <YAxis stroke="#52525b" fontSize={8} domain={[99.9, 100]} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#090A0F', border: '1px solid #27272a', borderRadius: '4px', fontSize: '10px' }}
                          />
                          <Area type="monotone" dataKey="sanity" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#sanityColor)" isAnimationActive={false} />
                      </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

        </div>

      </div>
    </div>
  );
}

function CheckCircle({ className }: { className?: string }) {
  return <ShieldCheck className={className} />;
}
