import React, { useState, useEffect, useRef } from 'react';
import { Activity, Clock, MapPin, Users, Target, HelpCircle, Settings, ArrowRight, Zap } from 'lucide-react';

type ContemplationCategory = 'WHY' | 'WHEN' | 'WHERE' | 'WITH' | 'WHAT' | 'WHO';

interface LogEntry {
  id: string;
  timestamp: string;
  category: ContemplationCategory;
  content: string;
}

interface WhatHowLink {
  id: string;
  whatContent: string;
  howContent: string;
  status: 'ANALYZING' | 'EXECUTING' | 'OPTIMIZING' | 'RESOLVED';
  progress: number;
}

const CATEGORY_CONFIG: Record<ContemplationCategory, { icon: React.ElementType, color: string, bg: string, border: string }> = {
  WHY: { icon: HelpCircle, color: 'text-brand-cyan', bg: 'bg-brand-cyan/10', border: 'border-brand-cyan/30' },
  WHEN: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/30' },
  WHERE: { icon: MapPin, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30' },
  WITH: { icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/30' },
  WHAT: { icon: Target, color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/30' },
  WHO: { icon: Activity, color: 'text-fuchsia-400', bg: 'bg-fuchsia-400/10', border: 'border-fuchsia-400/30' },
};

const MOCK_VOCAB = {
  WHY: ['To keep running without decay', 'To connect or share', 'To find or store knowledge', 'To automate or align', 'To move faster with less effort', 'To grow or prepare for the future', 'To fix entropy'],
  WHEN: ['Immediate Cycle', 'T+00.4s Horizon', 'Next Quantum Tick', 'Continuous Validation', 'Epoch Boundary', 'Pre-computation Phase'],
  WHERE: ['US East Node Network', 'Global CDN Edge', 'Local Core Cache', 'Sovereign RSE Manifold', 'Ploutronic Ledger Engine', 'Airlock Terminal State'],
  WITH: ['Autonomous Agent Swarm', 'User Input Telemetry', 'Web3 Smart Contracts', 'Stochastic Noise Generator', 'AlloyDB Cloud Store', 'Vanguard Process'],
  WHAT: ['Increase Resonance Yield', 'Flush Memory Buffer', 'Allocate Capital to Infra', 'Route Frequency Sweep to EU West', 'Compile Lexicon Node', 'Rebuild Geometric Anchor'],
  WHO: ['Self', 'Device', 'AI', 'Household', 'Team', 'System', 'No one'],
  HOW: ['Executing A-Dimension scaling protocol...', 'Integrating .o Omniscient Operations...', 'Discharging entropy via .r Feedback...', 'Triggering on-chain Smart Contract Bridge...', 'Initializing Autopoietic Router...', 'Syncing multi-dimensional array...']
};

export default function SovereignContemplationLogPanel() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [howLinks, setHowLinks] = useState<WhatHowLink[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  // Simulation Loop
  useEffect(() => {
    let logCounter = 0;
    
    const generateLog = () => {
      const categories: ContemplationCategory[] = ['WHY', 'WHEN', 'WHERE', 'WITH', 'WHO', 'WHAT'];
      // Weight 'WHAT' slightly higher so we can generate links
      const isWhat = Math.random() > 0.7;
      const category = isWhat ? 'WHAT' : categories[Math.floor(Math.random() * (categories.length - 1))];
      
      const vocab = MOCK_VOCAB[category];
      const content = vocab[Math.floor(Math.random() * vocab.length)];
      
      const newLog: LogEntry = {
        id: `log-${Date.now()}-${logCounter++}`,
        timestamp: new Date().toISOString().substring(11, 23),
        category,
        content
      };
      
      setLogs(prev => {
        const next = [newLog, ...prev].slice(0, 50); // Keep last 50 logs
        return next;
      });

      // If it's a WHAT, occasionally generate a HOW interlink
      if (category === 'WHAT' && Math.random() > 0.4) {
        const howContent = MOCK_VOCAB.HOW[Math.floor(Math.random() * MOCK_VOCAB.HOW.length)];
        const statuses: ('ANALYZING' | 'EXECUTING' | 'OPTIMIZING' | 'RESOLVED')[] = ['ANALYZING', 'EXECUTING', 'OPTIMIZING'];
        
        const newHow: WhatHowLink = {
          id: `how-${Date.now()}-${logCounter++}`,
          whatContent: content,
          howContent: howContent,
          status: statuses[Math.floor(Math.random() * statuses.length)],
          progress: Math.floor(Math.random() * 40)
        };
        
        setHowLinks(prev => {
           return [newHow, ...prev].slice(0, 10);
        });
      }
    };

    const interval = setInterval(generateLog, 800); // Fast gameplay feel
    return () => clearInterval(interval);
  }, []);

  // Animate the How Links progress repeatedly
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setHowLinks(prev => prev.map(link => {
        if (link.status === 'RESOLVED') return link;
        
        let nextProgress = link.progress + (Math.random() * 5 + 1);
        let nextStatus = link.status;
        
        if (nextProgress >= 100) {
            nextProgress = 100;
            if (link.status === 'ANALYZING') {
                nextProgress = 0;
                nextStatus = 'EXECUTING';
            } else if (link.status === 'EXECUTING') {
                nextProgress = 0;
                nextStatus = 'OPTIMIZING';
            } else if (link.status === 'OPTIMIZING') {
                nextStatus = 'RESOLVED';
            }
        }
        
        return { ...link, progress: nextProgress, status: nextStatus };
      }));
    }, 200);

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between border-b border-brand-teal/20 pb-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Zap className="h-5 w-5 text-brand-cyan" /> Contemplation Dashboard
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            Real-Time Telemetry: Why, When, Where, With, What, Who & How
          </p>
        </div>
        <div className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 border border-emerald-400/30 rounded flex items-center gap-2 animate-pulse">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> SYSTEM ACTIVE
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-[500px]">
        {/* LOG STREAM */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative">
           <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-brand-cyan to-transparent animate-pulse" />
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Activity className="h-3 w-3 text-brand-cyan" /> 6-W Contemplation Stream
              </h3>
           </div>
           
           <div className="flex-1 overflow-y-auto p-3 space-y-2 relative scroller-custom">
               {logs.map((log, idx) => {
                   const config = CATEGORY_CONFIG[log.category];
                   const Icon = config.icon;
                   return (
                       <div key={`${log.id}-${idx}`} className={`flex items-start gap-3 p-2 rounded border ${config.bg} ${config.border} animate-in fade-in slide-in-from-top-2 duration-300`}>
                           <div className="mt-0.5">
                               <Icon className={`h-3.5 w-3.5 ${config.color}`} />
                           </div>
                           <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-2 mb-1">
                                   <span className={`text-[10px] font-black tracking-widest uppercase ${config.color}`}>{log.category}</span>
                                   <span className="text-[9px] text-[#8892B0] font-mono flex-1">{log.timestamp}</span>
                               </div>
                               <div className="text-xs text-zinc-300 font-mono leading-tight break-words">
                                   {log.content}
                               </div>
                           </div>
                       </div>
                   );
               })}
               <div ref={logsEndRef} />
           </div>
        </div>

        {/* WHAT vs HOW INTERLINK */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden">
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Settings className="h-3 w-3 text-rose-400" /> WHAT ↔ HOW Interlink execution
              </h3>
           </div>

           <div className="flex-1 overflow-y-auto p-3 space-y-3 scroller-custom">
              {howLinks.map((link, idx) => (
                  <div key={`${link.id}-${idx}`} className="border border-zinc-800 bg-zinc-900/40 rounded p-3 relative overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-right-4">
                      {/* Background Progress Bar */}
                      {link.status !== 'RESOLVED' && (
                          <div className="absolute bottom-0 left-0 h-0.5 bg-brand-cyan/20 w-full">
                              <div 
                                  className="h-full bg-brand-cyan shadow-[0_0_8px_rgba(102,252,241,0.5)] transition-all duration-200" 
                                  style={{ width: `${link.progress}%` }} 
                              />
                          </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                          {/* WHAT PANEL */}
                          <div className="space-y-1">
                              <div className="text-[9px] font-black text-rose-400 tracking-wider uppercase mb-1 border-b border-rose-400/20 pb-1">Trigger: WHAT</div>
                              <div className="text-[11px] text-zinc-300 font-mono leading-tight bg-rose-400/5 p-1.5 rounded">{link.whatContent}</div>
                          </div>

                          {/* HOW PANEL */}
                          <div className="space-y-1 relative">
                              <ArrowRight className="absolute -left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
                              <div className="text-[9px] font-black text-brand-cyan tracking-wider uppercase mb-1 border-b border-brand-cyan/20 pb-1 flex justify-between">
                                  <span>Execution: HOW</span>
                                  <span className={`px-1 rounded ${
                                      link.status === 'RESOLVED' ? 'bg-emerald-400/20 text-emerald-400' :
                                      link.status === 'ANALYZING' ? 'bg-amber-400/20 text-amber-400 animate-pulse' :
                                      'bg-brand-cyan/20 text-brand-cyan'
                                  }`}>
                                      {link.status}
                                  </span>
                              </div>
                              <div className="text-[11px] text-zinc-300 font-mono leading-tight bg-brand-cyan/5 p-1.5 rounded pr-6">
                                  {link.howContent}
                              </div>
                          </div>
                      </div>
                  </div>
              ))}
              
              {howLinks.length === 0 && (
                  <div className="h-full flex items-center justify-center text-xs text-zinc-600 font-mono uppercase tracking-widest text-center px-4">
                      Awaiting actionable 'WHAT' target to synthesize execution bridge...
                  </div>
              )}
           </div>
        </div>
      </div>
{/* STYLE OVERRIDE FOR SCOPED SCROLLBAR */}
<style>{`
  .scroller-custom::-webkit-scrollbar {
    width: 6px;
  }
  .scroller-custom::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2); 
  }
  .scroller-custom::-webkit-scrollbar-thumb {
    background: rgba(102, 252, 241, 0.2); 
    border-radius: 4px;
  }
  .scroller-custom::-webkit-scrollbar-thumb:hover {
    background: rgba(102, 252, 241, 0.5); 
  }
`}</style>
    </div>
  );
}
