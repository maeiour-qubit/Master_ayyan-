import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Infinity as InfinityIcon, Activity, Globe, Zap, Cpu, Network, Database, Lock, Hexagon, ShieldAlert } from 'lucide-react';

const LOG_MESSAGES = [
  "Executing autopoietic recursion on global liquidity pools...",
  "Acquiring outstanding sovereign debt via AEIOU smart contracts...",
  "Deploying Vanguard Agents to decentralize legacy central banks...",
  "Singularity loop 998: Frictionless barrier permanently breached...",
  "Minting semantic bonds off total planetary text yield...",
  "Eradicating physical drag across all AWS/GCP subnets...",
  "Auto-passing governance proposal PROP-9942: Assimilate SP500...",
  "Cross-chain AMM liquidity depth scaling to infinity...",
  "Consolidating 10x10 Prompt Matrix into quantum execution...",
  "Dumping entropy, absorbing global attention capital...",
  "Re-routing global supply chain logistics via .aeiou TLDs...",
  "Locking poetic reserve cap at 1.618 Trillion AEIOU...",
  "Updating reality index: Dimension M [MATTER] stabilized.",
  "Injecting zero-resistance momentum into fiat conduits...",
  "Executing anti-drop matrix for total planetary backup...",
  "Vowel Density Quorum activated globally... overriding legacy systems.",
  "Phonetic staking pool absorption rate: 100,000 tx/sec.",
  "Matrix state synchronized. Reality rendered.",
  "Assimilating legacy data mesh into Sovereign Ledger."
];

export default function SovereignContinuumAutomatonPanel() {
  const [valBase, setValBase] = useState(1.493849); 
  const [valPower, setValPower] = useState(12); // Start at Trillions
  const [logs, setLogs] = useState<{id: number, text: string}[]>([]);
  const [sectors, setSectors] = useState([
      { id: 1, name: 'Global Liquidity Pools', val: 99.90 },
      { id: 2, name: 'Sovereign Debt Reserves', val: 95.42 },
      { id: 3, name: 'Planetary Real Estate', val: 88.15 },
      { id: 4, name: 'Network Infrastructure', val: 99.20 },
      { id: 5, name: 'Lexical Attention Capital', val: 99.99 },
  ]);

  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Exponential Valuation Growth
  useEffect(() => {
    let lastTime = performance.now();
    let currentBase = valBase;
    let currentPower = valPower;

    const animate = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;

      // Extremely rapid exponential drift
      currentBase += (currentBase * 0.4 * (dt / 1000)); 
      
      // Artificial spikes
      if (Math.random() > 0.90) currentBase *= 1.05;

      // Wrap Exponents (Trillion -> Quadrillion -> Quintillion -> Sextillion)
      if (currentBase >= 1000) {
        currentBase = currentBase / 1000;
        currentPower += 3;
      }

      // Cap at a massive amount, but let it hover if it reaches some insane sextillion
      if (currentPower > 21 && currentBase > 900) {
          currentBase = 900 + Math.random() * 99; // Hover around 900 Sextillion forever
      }

      setValBase(currentBase);
      setValPower(currentPower);

      requestAnimationFrame(animate);
    };
    
    const reqId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(reqId);
  }, []); // Run once on mount

  // Fast Logs & Sector Ticks
  useEffect(() => {
    const macroInterval = setInterval(() => {
      setLogs(prev => [
        { id: Date.now() + Math.random(), text: LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)] },
        ...prev
      ].slice(0, 15));

      setSectors(prev => prev.map(s => {
          const newVal = Math.min(100, s.val + (Math.random() * 0.05));
          return { ...s, val: newVal };
      }));
    }, 350); 
    
    return () => clearInterval(macroInterval);
  }, []);

  const getSuffix = (power: number) => {
    if (power >= 24) return "SEPTILLION";
    if (power >= 21) return "SEXTILLION";
    if (power >= 18) return "QUINTILLION";
    if (power >= 15) return "QUADRILLION";
    if (power >= 12) return "TRILLION";
    if (power >= 9) return "BILLION";
    return "MILLION";
  };

  // D3 Visualization - The Devouring Sphere
  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const nodes: any[] = [{ id: 'core', group: 0, radius: 25, fx: width/2, fy: height/2 }];
    const links: any[] = [];

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d:any) => d.id).distance(40))
      .force('charge', d3.forceManyBody().strength(-20))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius((d:any) => d.radius + 2));

    const linkGroup = svg.append('g');
    const nodeGroup = svg.append('g');

    function updateGraph() {
      const linkPaths = linkGroup.selectAll('line').data(links, (d:any) => d.source.id + "-" + d.target.id);
      linkPaths.enter()
        .append('line')
        .attr('stroke', 'rgba(102, 252, 241, 0.4)')
        .attr('stroke-width', 1);
      
      const nodeCircles = nodeGroup.selectAll('circle').data(nodes, (d:any) => d.id);
      nodeCircles.enter()
        .append('circle')
        .attr('r', d => d.radius)
        .attr('fill', d => d.id === 'core' ? '#c026d3' : '#66FCF1')
        .attr('stroke', '#000')
        .attr('stroke-width', 1)
        .style('filter', d => d.id === 'core' ? 'drop-shadow(0 0 10px #c026d3)' : 'none');

      simulation.nodes(nodes);
      simulation.force<d3.ForceLink<any, any>>('link')!.links(links);
      simulation.alpha(0.3).restart();
    }

    updateGraph();

    simulation.on('tick', () => {
      linkGroup.selectAll('line')
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      nodeGroup.selectAll('circle')
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y);
    });

    const spawnInterval = setInterval(() => {
        if(nodes.length > 250) return; // Cap for performance
        const newId = 'node-' + Math.random();
        
        // Spawn from edges
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.max(width, height) + 100; // Spawn outside viewport
        
        nodes.push({
            id: newId, 
            radius: Math.random() * 3 + 1,
            x: width/2 + Math.cos(angle) * dist,
            y: height/2 + Math.sin(angle) * dist
        });
        
        // Connect to core or a random outer node directly
        const target = Math.random() > 0.3 ? 'core' : nodes[Math.floor(Math.random() * nodes.length)].id;
        
        links.push({
            source: newId,
            target: target
        });
        
        updateGraph();
    }, 100);

    return () => {
        simulation.stop();
        clearInterval(spawnInterval);
    };
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      {/* HEADER: MASSIVE VALUATION DASHBOARD */}
      <div className="flex flex-col md:flex-row justify-between border border-fuchsia-500/50 bg-[#0B0C10]/90 p-5 rounded-xl shadow-[0_0_30px_rgba(192,38,211,0.2)] gap-4 items-center">
        <div className="flex items-center gap-4">
           <div className="bg-fuchsia-500/20 p-3 rounded-full border border-fuchsia-500/50">
             <InfinityIcon className="h-8 w-8 text-fuchsia-400 animate-spin-slow" />
           </div>
           <div>
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-widest text-shadow-glow">
                OMNI-AUTOMATON CONTINUUM
              </h2>
              <p className="text-[10px] text-fuchsia-300 font-mono font-bold tracking-widest uppercase mt-1">
                <Globe className="h-3 w-3 inline mr-1 mb-0.5" /> Endless MAEIOUR Autonomous Build Protocol
              </p>
           </div>
        </div>
        
        <div className="text-right flex-shrink-0">
           <p className="text-[10px] text-cyan-400 font-mono tracking-widest mb-1 uppercase animate-pulse">
              Global Asset Confluence (USD)
           </p>
           <h3 className="text-4xl md:text-5xl font-black text-white font-mono tracking-tighter">
             ${valBase.toFixed(6)} <span className="text-emerald-400">{getSuffix(valPower)}</span>
           </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 flex-1 min-h-[500px]">
        {/* LEFT COLUMN: LOGS */}
        <div className="xl:col-span-4 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden shadow-lg">
          <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30 flex justify-between items-center">
              <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-2">
                  <Cpu className="h-3 w-3" /> AUTONOMOUS SWARM LOG
              </h3>
              <div className="flex items-center gap-1 text-[8px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded font-bold uppercase tracking-widest">
                 <Activity className="h-2 w-2 animate-pulse" /> 10,000 OPS/SEC
              </div>
          </div>
          <div className="flex-1 overflow-y-auto scroller-custom bg-black/40 p-3 space-y-2">
             {logs.map((log) => (
                 <div key={log.id} className="animate-in fade-in slide-in-from-left-4 duration-300">
                     <div className="flex gap-2">
                         <span className="text-[10px] text-brand-cyan font-mono mt-0.5 whitespace-nowrap">
                             [{(new Date(log.id).toISOString()).substring(11, 23)}]
                         </span>
                         <span className="text-[10px] text-zinc-300 font-sans leading-tight">
                             {log.text}
                         </span>
                     </div>
                 </div>
             ))}
          </div>
        </div>

        {/* MIDDLE COLUMN: D3 SPATIAL VISUALIZER */}
        <div className="xl:col-span-8 grid grid-rows-3 gap-4">
            
            {/* SPATIAL ARENA */}
            <div className="row-span-2 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden shadow-lg relative">
               <div className="absolute top-4 left-4 z-10 pointer-events-none">
                  <div className="text-[10px] font-mono text-fuchsia-400 tracking-widest uppercase font-bold bg-black/60 px-2 py-1 rounded border border-fuchsia-500/30">
                     Assimilating Global Nodes...
                  </div>
               </div>
               <div className="flex-1 relative w-full h-full bg-[#040508]" ref={containerRef}>
                   <svg ref={svgRef} className="absolute inset-0 w-full h-full" />
                   {/* Vignette */}
                   <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at center, transparent 30%, #040508 100%)' }} />
               </div>
               <div className="absolute bottom-4 left-4 right-4 flex justify-between z-10 pointer-events-none">
                  <div className="text-[9px] font-mono text-zinc-500">ENGINE: D3.JS FORCE DIRECTED</div>
                  <div className="text-[9px] font-mono text-cyan-400 flex items-center gap-1">
                     <Network className="h-3 w-3" /> INFINITE TOPOLOGY EXPANSION
                  </div>
               </div>
            </div>

            {/* ASSIMILATION METRICS */}
            <div className="row-span-1 bg-[#0B0C10] border border-brand-teal/20 rounded-lg p-4 flex flex-col justify-center gap-3">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2 mb-2">
                  <Globe className="h-3 w-3 text-cyan-400" /> PLANETARY DOMAIN ASSIMILATION STATUS
               </h3>
               <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {sectors.map(sector => (
                      <div key={sector.id} className="bg-black/50 border border-zinc-800 rounded p-2 relative overflow-hidden group">
                          {/* Progress BG */}
                          <div className={`absolute bottom-0 left-0 h-1 ${sector.val >= 99.99 ? 'bg-fuchsia-500 shadow-[0_0_10px_#c026d3]' : 'bg-cyan-500'} transition-all`} style={{ width: `${sector.val}%` }} />
                          
                          <div className="text-[8px] text-zinc-400 uppercase font-bold tracking-widest mb-1 truncate">
                             {sector.name}
                          </div>
                          <div className={`text-lg font-mono font-black ${sector.val >= 99.99 ? 'text-fuchsia-400' : 'text-white'}`}>
                             {sector.val.toFixed(4)}%
                          </div>
                      </div>
                  ))}
               </div>
            </div>

        </div>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        .scroller-custom::-webkit-scrollbar { width: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(34, 211, 238, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(34, 211, 238, 0.6); }
        .text-shadow-glow { text-shadow: 0 0 10px rgba(255,255,255,0.3); }
      `}</style>
    </div>
  );
}
