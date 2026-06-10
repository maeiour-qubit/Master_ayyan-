import React, { useState, useEffect } from 'react';
import { Bot, Terminal, Activity, Zap, Server, Network } from 'lucide-react';

export default function SovereignAutonomousAgencyPanel() {
  const [isActive, setIsActive] = useState(false);
  const [nodesBuilt, setNodesBuilt] = useState(1337);
  const [uptime, setUptime] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] Agency initialized. Waiting for activation...",
  ]);

  const agentNames = [
    "Alpha-Lexis", "Beta-Scribe", "Gamma-Weaver", "Delta-Architect", "Omega-Forge"
  ];

  const taskPool = [
    "Synthesizing MARology structural nodes...",
    "Recompiling MERology energetic pathways...",
    "Validating MIRology informational integrity...",
    "Optimizing MORology organizational lattices...",
    "Polishing MURology user resonance cavities...",
    "Deploying autonomous sub-agents to node cluster 7...",
    "Establishing Web5 decentralized handshake...",
    "Allocating synthetic attention units...",
    "Generating autopoietic UI facets..."
  ];

  useEffect(() => {
    if (!isActive) return;

    // Simulate uptime
    const uptimeTimer = setInterval(() => setUptime(prev => prev + 1), 1000);

    // Simulate logs & node building
    const taskTimer = setInterval(() => {
      const agent = agentNames[Math.floor(Math.random() * agentNames.length)];
      const task = taskPool[Math.floor(Math.random() * taskPool.length)];
      const timestamp = new Date().toISOString().split('T')[1].slice(0, -1);
      
      setLogs(prev => {
        const newLogs = [`[${timestamp}] [${agent}] ${task}`, ...prev];
        return newLogs.slice(0, 50); // Keep last 50 logs
      });
      
      setNodesBuilt(prev => prev + Math.floor(Math.random() * 5) + 1);
    }, 2000);

    return () => {
      clearInterval(uptimeTimer);
      clearInterval(taskTimer);
    };
  }, [isActive]);

  const formatUptime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Bot className="h-6 w-6 text-brand-cyan" />
            Autonomous Agent Agency
          </h2>
          <p className="text-xs text-zinc-500 mt-1 max-w-2xl">
            Self-directing cluster of MAEIOUR agentic instances operating continuously to build, refine, and expand the Reality Synthesis Architecture.
          </p>
        </div>
        
        <button
          onClick={() => setIsActive(!isActive)}
          className={`px-4 py-2 rounded uppercase font-bold text-xs tracking-wider transition-all border flex items-center gap-2 ${
            isActive 
              ? "bg-red-900/20 border-red-500/50 text-red-400 hover:bg-red-900/40"
              : "bg-brand-cyan/10 border-brand-cyan/50 text-brand-cyan hover:bg-brand-cyan/20"
          }`}
        >
          {isActive ? <Zap className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
          {isActive ? "Suspend Agency" : "Activate Builders"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Metrics */}
        <div className="col-span-1 border border-brand-teal/20 bg-black/40 p-4 rounded-lg flex flex-col gap-4">
          <div className="pb-2 border-b border-white/5 flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-400" />
            <h3 className="text-xs font-bold text-[#C5C6C7] tracking-widest uppercase">Live Telemetry</h3>
          </div>
          
          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between items-center">
              <span className="text-zinc-500">Status</span>
              <span className={`font-bold ${isActive ? 'text-emerald-400 animate-pulse' : 'text-zinc-400'}`}>
                {isActive ? 'ACTIVE / GENERATING' : 'SUSPENDED'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-zinc-500">Nodes Built</span>
              <span className="text-brand-cyan font-bold">{nodesBuilt.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-zinc-500">Active Agents</span>
              <span className="text-white font-bold">{isActive ? agentNames.length : 0} / {agentNames.length}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-500">Session Uptime</span>
              <span className="text-amber-400 font-bold">{formatUptime(uptime)}</span>
            </div>
          </div>

          <div className="mt-auto pt-4">
             <div className="h-2 w-full bg-zinc-900 rounded overflow-hidden relative">
               <div className={`h-full bg-brand-cyan transition-all duration-1000 ${isActive ? 'w-full origin-left animate-[pulse_2s_ease-in-out_infinite]' : 'w-0'}`} />
             </div>
          </div>
        </div>

        {/* Live Terminal */}
        <div className="col-span-1 md:col-span-2 border border-brand-teal/20 bg-black/60 p-4 rounded-lg flex flex-col">
          <div className="pb-2 border-b border-white/5 flex items-center gap-2 mb-3">
            <Terminal className="h-4 w-4 text-brand-teal" />
            <h3 className="text-xs font-bold text-[#C5C6C7] tracking-widest uppercase">Agent Construction Log</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto max-h-[300px] font-mono pr-2 custom-scrollbar">
            {logs.map((log, i) => (
              <div 
                key={i} 
                className={`text-[10px] sm:text-xs mb-1.5 font-mono ${
                  i === 0 && isActive ? 'text-white font-bold' : 'text-zinc-400'
                }`}
              >
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Node Visualization Grid Map Placeholder */}
      <div className="flex-1 border border-brand-teal/20 bg-[#0B0C10] p-4 rounded-lg flex items-center justify-center relative overflow-hidden min-h-[200px]">
         {isActive && (
           <div className="absolute inset-0 bg-[linear-gradient(rgba(102,252,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(102,252,241,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
         )}
         <div className="flex flex-col items-center justify-center text-center z-10">
            <Network className={`h-12 w-12 mb-4 ${isActive ? 'text-brand-cyan animate-pulse' : 'text-zinc-700'}`} />
            <h3 className="text-sm tracking-widest font-bold uppercase text-white mb-2">Synthesis Matrix</h3>
            <p className="text-xs text-zinc-500 max-w-sm">
              Visually representing {nodesBuilt.toLocaleString()} semantic nodes structured by autonomous agents across MAR, MER, MIR, MOR, and MUR domains.
            </p>
         </div>
      </div>
    </div>
  );
}

// Icon placeholder if missing
function PlayCircle(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
}
