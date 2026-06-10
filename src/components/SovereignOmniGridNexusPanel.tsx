import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Activity, Clock, MapPin, Users, Target, HelpCircle, Settings, ArrowRight, Zap, Target as TargetIcon, Search, Database, Fingerprint, Network } from 'lucide-react';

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
  WHAT: { icon: TargetIcon, color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/30' },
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

type Node = {
  id: string;
  label: string;
  color: string;
  x: number;
  y: number;
};

type Link = {
  source: string;
  target: string;
};

const NODES: Node[] = [
  { id: 'MAR', label: 'M (Matter) - Compute', color: '#818cf8', x: 0, y: 0 },
  { id: 'MER', label: 'E (Info) - Datasets', color: '#34d399', x: 0, y: 0 },
  { id: 'MIR', label: 'I (Integration) - APIs', color: '#fbbf24', x: 0, y: 0 },
  { id: 'MOR', label: 'O (Opt) - Epoch Tuning', color: '#c084fc', x: 0, y: 0 },
  { id: 'MUR', label: 'U (Evolution) - Yield', color: '#22d3ee', x: 0, y: 0 }
];

const RADIUS = 140;
const CENTER_X = 250;
const CENTER_Y = 220;

NODES.forEach((node, i) => {
  const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
  node.x = CENTER_X + RADIUS * Math.cos(angle);
  node.y = CENTER_Y + RADIUS * Math.sin(angle);
});

const LINKS: Link[] = [
  { source: 'MAR', target: 'MER' },
  { source: 'MER', target: 'MIR' },
  { source: 'MIR', target: 'MOR' },
  { source: 'MOR', target: 'MUR' },
  { source: 'MUR', target: 'MAR' },
  { source: 'MAR', target: 'MIR' },
  { source: 'MER', target: 'MOR' },
  { source: 'MIR', target: 'MUR' },
  { source: 'MOR', target: 'MAR' },
  { source: 'MUR', target: 'MER' }
];

export default function SovereignOmniGridNexusPanel() {
  // Gamification HUD States
  const [level, setLevel] = useState(42);
  const [resonance, setResonance] = useState(99.4);
  const [stamina, setStamina] = useState(100);
  const [gpuLoad, setGpuLoad] = useState(45);
  
  // Contemplator States
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [howLinks, setHowLinks] = useState<WhatHowLink[]>([]);
  
  // Visualizer States
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeFacet, setActiveFacet] = useState<string>('MAR');
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(true);

  // Gamification loop
  useEffect(() => {
    const gameloop = setInterval(() => {
      setResonance(prev => Math.min(100, Math.max(0, prev + (Math.random() * 2 - 0.5))));
      setStamina(prev => Math.max(0, prev - Math.random() * 2));
      setGpuLoad(prev => Math.min(100, Math.max(10, prev + (Math.random() * 10 - 5))));
      
      if (Math.random() > 0.95) setStamina(100); // Stamina recharge event
    }, 1000);
    return () => clearInterval(gameloop);
  }, []);

  // Contemplator loop
  useEffect(() => {
    let logCounter = 0;
    const generateLog = () => {
      const categories: ContemplationCategory[] = ['WHY', 'WHEN', 'WHERE', 'WITH', 'WHO', 'WHAT'];
      const isWhat = Math.random() > 0.6;
      const category = isWhat ? 'WHAT' : categories[Math.floor(Math.random() * (categories.length - 1))];
      const vocab = MOCK_VOCAB[category];
      const content = vocab[Math.floor(Math.random() * vocab.length)];
      
      const newLog: LogEntry = {
        id: `log-${Date.now()}-${logCounter++}`,
        timestamp: new Date().toISOString().substring(11, 23),
        category,
        content
      };
      
      setLogs(prev => [newLog, ...prev].slice(0, 30));

      if (category === 'WHAT' && Math.random() > 0.3) {
        const statuses: ('ANALYZING' | 'EXECUTING' | 'OPTIMIZING' | 'RESOLVED')[] = ['ANALYZING', 'EXECUTING', 'OPTIMIZING'];
        const newHow: WhatHowLink = {
          id: `how-${Date.now()}-${logCounter++}`,
          whatContent: content,
          howContent: MOCK_VOCAB.HOW[Math.floor(Math.random() * MOCK_VOCAB.HOW.length)],
          status: statuses[Math.floor(Math.random() * statuses.length)],
          progress: Math.floor(Math.random() * 40)
        };
        setHowLinks(prev => [newHow, ...prev].slice(0, 6));
      }
    };
    const interval = setInterval(generateLog, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setHowLinks(prev => prev.map(link => {
        if (link.status === 'RESOLVED') return link;
        let nextProgress = link.progress + (Math.random() * 8 + 2);
        let nextStatus = link.status;
        if (nextProgress >= 100) {
            nextProgress = 100;
            if (link.status === 'ANALYZING') { nextProgress = 0; nextStatus = 'EXECUTING'; } 
            else if (link.status === 'EXECUTING') { nextProgress = 0; nextStatus = 'OPTIMIZING'; } 
            else if (link.status === 'OPTIMIZING') { nextStatus = 'RESOLVED'; }
        }
        return { ...link, progress: nextProgress, status: nextStatus };
      }));
    }, 250);
    return () => clearInterval(progressInterval);
  }, []);

  // Visualizer (D3) Effect
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    
    if (svg.selectAll('.static-layer').empty()) {
       svg.selectAll('*').remove();
       const staticLayer = svg.append('g').attr('class', 'static-layer');
       
       staticLayer.selectAll('line.link')
         .data(LINKS)
         .enter()
         .append('line')
         .attr('class', 'link transition-all duration-500 ease-in-out')
         .attr('x1', d => NODES.find(n => n.id === d.source)!.x)
         .attr('y1', d => NODES.find(n => n.id === d.source)!.y)
         .attr('x2', d => NODES.find(n => n.id === d.target)!.x)
         .attr('y2', d => NODES.find(n => n.id === d.target)!.y);

       const nodes = staticLayer.selectAll('g.node')
         .data(NODES)
         .enter()
         .append('g')
         .attr('class', 'node cursor-pointer')
         .attr('transform', d => `translate(${d.x},${d.y})`)
         .on('click', (event, d) => setActiveFacet(d.id));

       nodes.append('circle')
         .attr('class', 'node-circle')
         .attr('fill', '#0B0C10')
         .attr('style', 'transition: all 0.3s ease-in-out');

       nodes.append('text')
         .attr('class', 'node-label')
         .attr('text-anchor', 'middle')
         .attr('dy', 5)
         .attr('font-size', '14px')
         .attr('font-weight', 'bold')
         .attr('font-family', 'monospace')
         .text(d => d.id)
         .attr('style', 'pointer-events: none; transition: fill 0.3s ease');
    }

    svg.selectAll('line.link')
      .attr('stroke', (d: any) => {
        const activeNode = NODES.find(n => n.id === activeFacet);
        return (d.source === activeFacet || d.target === activeFacet) ? activeNode!.color : '#1f2937';
      })
      .attr('stroke-width', (d: any) => (d.source === activeFacet || d.target === activeFacet) ? 3 : 1)
      .attr('opacity', (d: any) => (d.source === activeFacet || d.target === activeFacet) ? 0.8 : 0.3);

    svg.selectAll('.node-circle')
      .attr('r', (d: any) => d.id === activeFacet ? 40 : 25)
      .attr('stroke', (d: any) => d.color)
      .attr('stroke-width', (d: any) => d.id === activeFacet ? 4 : 2);

    svg.selectAll('.node-label')
      .attr('fill', (d: any) => d.id === activeFacet ? '#fff' : '#9ca3af');

  }, [activeFacet]);

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll('.particles').remove();

    if (!isSimulationActive) return;
    const staticLayer = svg.select('.static-layer');
    if (staticLayer.empty()) return;

    const particlesGroup = staticLayer.insert('g', 'g.node').attr('class', 'particles');
    const activeLinks = LINKS.filter(l => l.source === activeFacet || l.target === activeFacet);
    if (activeLinks.length === 0) return;
    const activeNodeColor = NODES.find(n => n.id === activeFacet)?.color || '#fff';

    let animationId: number;
    let particles: {id: number, x: number, y: number, destX: number, destY: number, progress: number, speed: number, size: number}[] = [];
    let pIdCounter = 0;

    const spawnParticle = () => {
       const link = activeLinks[Math.floor(Math.random() * activeLinks.length)];
       const sourceNode = NODES.find(n => n.id === activeFacet)!;
       const targetNode = NODES.find(n => n.id === (link.source === activeFacet ? link.target : link.source))!;

       particles.push({
           id: pIdCounter++,
           x: sourceNode.x,
           y: sourceNode.y,
           destX: targetNode.x,
           destY: targetNode.y,
           progress: 0,
           speed: 0.005 + Math.random() * 0.015,
           size: Math.random() * 2 + 1.5,
       });
    };

    const animate = () => {
       if (Math.random() < 0.2) spawnParticle();

       particles.forEach(p => { p.progress += p.speed; });
       particles = particles.filter(p => p.progress < 1);

       const particleVisuals = particlesGroup.selectAll('circle.particle').data(particles, (d: any) => d.id);
       particleVisuals.enter()
           .append('circle')
           .attr('class', 'particle')
           .attr('fill', activeNodeColor)
           .merge(particleVisuals as any)
           .attr('r', d => d.size * (1 - d.progress))
           .attr('cx', d => d.x + (d.destX - d.x) * d.progress)
           .attr('cy', d => d.y + (d.destY - d.y) * d.progress)
           .attr('opacity', d => 1 - d.progress);

       particleVisuals.exit().remove();
       animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [activeFacet, isSimulationActive]);

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      {/* HUD HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Network className="h-5 w-5 text-brand-cyan" /> OMNI-GRID NEXUS
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            4D Topologic Simulator • Forge & Oracle Merged
          </p>
        </div>
        
        {/* GAMIFIED METRICS */}
        <div className="flex gap-4 font-mono">
            <div className="bg-black/50 border border-brand-cyan/30 px-3 py-1.5 rounded flex flex-col justify-center min-w-[100px]">
                <div className="flex justify-between items-center text-[9px] text-brand-cyan mb-1 font-bold">
                    <span>RESONANCE</span>
                    <span>{resonance.toFixed(1)}%</span>
                </div>
                <div className="h-1 bg-brand-cyan/20 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-cyan shadow-[0_0_8px_#66FCF1]" style={{width: `${resonance}%`}} />
                </div>
            </div>
            
            <div className="bg-black/50 border border-emerald-400/30 px-3 py-1.5 rounded flex flex-col justify-center min-w-[100px]">
                <div className="flex justify-between items-center text-[9px] text-emerald-400 mb-1 font-bold">
                    <span>STAMINA (LATENCY)</span>
                    <span>{Math.floor(stamina)}%</span>
                </div>
                <div className="h-1 bg-emerald-400/20 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400" style={{width: `${stamina}%`}} />
                </div>
            </div>

            <div className="bg-black/50 border border-amber-400/30 px-3 py-1.5 rounded flex flex-col justify-center min-w-[100px]">
                <div className="flex justify-between items-center text-[9px] text-amber-400 mb-1 font-bold">
                    <span>TPU COMPUTE</span>
                    <span>{Math.floor(gpuLoad)}%</span>
                </div>
                <div className="h-1 bg-amber-400/20 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400" style={{width: `${gpuLoad}%`}} />
                </div>
            </div>
            
            <div className="bg-indigo-900/40 border border-indigo-400/50 px-3 py-1.5 rounded flex items-center justify-center min-w-[60px]">
                <div className="text-center font-display font-black text-indigo-400">
                    LVL {level}
                </div>
            </div>
        </div>
      </div>

      {/* MAIN CONTENT SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-[500px]">
        
        {/* LEFT COLUMN: CONTEMPLATOR STREAM */}
        <div className="lg:col-span-4 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative shadow-lg">
           <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-brand-cyan to-transparent animate-pulse" />
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Activity className="h-3 w-3 text-brand-cyan" /> 6-W Contemplation Matrix
              </h3>
           </div>
           
           <div className="flex-1 overflow-y-auto p-2 space-y-2 scroller-custom bg-black/20">
               {logs.map((log, idx) => {
                   const config = CATEGORY_CONFIG[log.category];
                   const Icon = config.icon;
                   return (
                       <div key={`${log.id}-${idx}`} className={`flex items-start gap-2 p-2 rounded-sm border-l-2 border-y border-r ${config.bg} border-y-transparent border-r-transparent animate-in fade-in slide-in-from-left-2 duration-300`} style={{borderLeftColor: config.border.split('/')[0].replace('border-','') }}>
                           <div className="mt-0.5"><Icon className={`h-3 w-3 ${config.color}`} /></div>
                           <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-1.5 mb-0.5">
                                   <span className={`text-[9px] font-black tracking-widest uppercase ${config.color}`}>{log.category}</span>
                                   <span className="text-[8px] text-[#8892B0] font-mono flex-1">{log.timestamp}</span>
                               </div>
                               <div className="text-[10px] text-zinc-300 font-mono leading-tight break-words">
                                   {log.content}
                               </div>
                           </div>
                       </div>
                   );
               })}
           </div>
        </div>

        {/* MIDDLE COLUMN: THE FORGE / 4D SIMULATOR */}
        <div className="lg:col-span-5 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative shadow-lg">
            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30 flex justify-between items-center">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Database className="h-3 w-3 text-amber-400" /> The Forge & Kaggle Oracle
              </h3>
               <button 
                  onClick={() => setIsSimulationActive(!isSimulationActive)}
                  className={`text-[9px] font-mono px-2 py-1 rounded transition-colors ${isSimulationActive ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}
                >
                  {isSimulationActive ? 'PAUSE 4D ENGINE' : 'RESUME ENGINE'}
                </button>
            </div>
            <div className="flex-1 bg-black/40 relative flex items-center justify-center p-4">
                {/* Visualizer Grid Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: `linear-gradient(rgba(102, 252, 241, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(102, 252, 241, 0.2) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                    transform: 'perspective(500px) rotateX(60deg) scale(2)',
                    transformOrigin: 'top center'
                }} />
                
                <svg ref={svgRef} width="500" height="420" viewBox="0 0 500 420" className="max-w-full drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10" />
                
                <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/80 border border-zinc-800 p-3 rounded backdrop-blur z-20">
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400">
                      <div><span className="text-brand-cyan">M:</span> Physical Datasets / TPU Arrays</div>
                      <div><span className="text-amber-400">A:</span> API Ping / Value Vector</div>
                      <div><span className="text-emerald-400">E:</span> Leaderboards / Metrics</div>
                      <div><span className="text-indigo-400">I:</span> Bridge google-genai / Kaggle</div>
                      <div><span className="text-rose-400">O:</span> Hyperparam aero-tuning</div>
                      <div><span className="text-fuchsia-400">U:</span> Epoch Iteration & branching</div>
                    </div>
                </div>
            </div>
        </div>

        {/* RIGHT COLUMN: LOGIC EXECUTION / HOW INTERLINKS */}
        <div className="lg:col-span-3 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative shadow-lg">
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Fingerprint className="h-3 w-3 text-rose-400" /> WHAT ↔ HOW Executons
              </h3>
           </div>
           <div className="flex-1 overflow-y-auto p-2 space-y-2 scroller-custom bg-black/20">
              {howLinks.map((link, idx) => (
                  <div key={`${link.id}-${idx}`} className="border border-zinc-800 bg-zinc-900/40 rounded p-2 relative overflow-hidden transition-all duration-300">
                      {link.status !== 'RESOLVED' && (
                          <div className="absolute bottom-0 left-0 h-0.5 bg-brand-cyan/20 w-full">
                              <div className="h-full bg-brand-cyan shadow-[0_0_8px_rgba(102,252,241,0.5)] transition-all duration-200" style={{ width: `${link.progress}%` }} />
                          </div>
                      )}
                      <div className="space-y-1.5 flex flex-col h-full justify-center">
                          <div className="space-y-0.5">
                              <div className="text-[8px] font-black text-rose-400 tracking-wider uppercase">Target: WHAT</div>
                              <div className="text-[9px] text-zinc-300 font-mono leading-tight bg-rose-400/5 p-1 rounded">{link.whatContent}</div>
                          </div>
                          
                          <div className="flex justify-center -my-1 relative z-10"><ArrowRight className="h-3 w-3 text-brand-cyan" /></div>

                          <div className="space-y-0.5">
                              <div className="text-[8px] font-black text-brand-cyan tracking-wider uppercase flex justify-between">
                                  <span>Action: HOW</span>
                                  <span className={`px-1 rounded ${link.status === 'RESOLVED' ? 'bg-emerald-400/20 text-emerald-400' : 'bg-brand-cyan/20 text-brand-cyan'}`}>{link.status}</span>
                              </div>
                              <div className="text-[9px] text-zinc-300 font-mono leading-tight bg-brand-cyan/5 p-1 rounded">
                                  {link.howContent}
                              </div>
                          </div>
                      </div>
                  </div>
              ))}
              {howLinks.length === 0 && (
                  <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase tracking-widest text-center px-4 leading-relaxed">
                      Standby for execution bridge...
                  </div>
              )}
           </div>
        </div>

      </div>

      <style>{`
        .scroller-custom::-webkit-scrollbar { width: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(102, 252, 241, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(102, 252, 241, 0.6); }
      `}</style>
    </div>
  );
}
