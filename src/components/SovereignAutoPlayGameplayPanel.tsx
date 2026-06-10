import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { 
  Play, Sparkles, Server, Cpu, Activity, Workflow, 
  Globe, Code, ShieldAlert, Orbit, Zap, AlignCenter,
  Network
} from 'lucide-react';

const CAPABILITIES = [
  { id: 'LLM_CORE', name: 'Generative AI Prompts (Gemini)', type: 'API', icon: Sparkles },
  { id: 'SPATIAL_D3', name: '4D Topology Rendering', type: 'UI_ENGINE', icon: Orbit },
  { id: 'AUTO_ROUTER', name: 'Autopoietic Logic Router', type: 'SERVICE', icon: Workflow },
  { id: 'MAEIOUR_VANGUARD', name: 'Vanguard Alignment Nodes', type: 'REPOS', icon: AlignCenter },
  { id: 'TPU_CLUSTER', name: 'Simulated TPU Acceleration', type: 'HARDWARE', icon: Cpu },
  { id: 'KAGGLE_ORACLE', name: 'Kaggle Dataset Oracles', type: 'API', icon: Database },
  { id: 'SOVEREIGN_LEDGER', name: 'Hybrid Equity Ledger', type: 'SERVICE', icon: Code },
  { id: 'GLOBAL_CDN', name: 'Airlock Terminal Cache', type: 'INFRA', icon: Globe },
];

const MOCK_EVENTS = [
  "Executing autonomous tensor allocation...",
  "Deploying Vanguard Agent to EU-West...",
  "Synthesizing latent topology for new prompt...",
  "Defeating Entropy boss in Datacenter Alpha...",
  "Scaling MAEIOUR Resonance to 99.8%...",
  "Mining Kaggle Oracles for empirical weights...",
  "Resolving semantic collapse in Dimension O...",
  "Recompiling grid assets into spatial visualizer..."
];

type SimNode = {
  id: string;
  group: number;
  radius: number;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
};

type SimLink = {
  source: string | SimNode;
  target: string | SimNode;
  value: number;
};

// Simple Database icon since it's not exported above
function Database(props: any) {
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
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

export default function SovereignAutoPlayGameplayPanel() {
  const [logs, setLogs] = useState<{id: number, text: string, type: string}[]>([]);
  const [metrics, setMetrics] = useState({
    resonance: 50,
    entropy: 50,
    epoch: 1,
    nodesActive: 0
  });

  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-Play Gameplay Loop
  useEffect(() => {
    let tickCount = 0;
    const interval = setInterval(() => {
      tickCount++;
      
      // Update Metrics
      setMetrics(prev => ({
        resonance: Math.min(100, Math.max(0, prev.resonance + (Math.random() * 4 - 1.5))),
        entropy: Math.max(0, prev.entropy - (Math.random() * 2)),
        epoch: tickCount % 50 === 0 ? prev.epoch + 1 : prev.epoch,
        nodesActive: Math.floor(Math.random() * 200) + 50
      }));

      // Add Logs
      if (Math.random() > 0.4) {
        setLogs(prev => [
          {
            id: Date.now(),
            text: MOCK_EVENTS[Math.floor(Math.random() * MOCK_EVENTS.length)],
            type: Math.random() > 0.8 ? 'CRITICAL' : 'ROUTINE'
          },
          ...prev
        ].slice(0, 15));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Spatial Visualizer 
  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 600;
    const height = containerRef.current.clientHeight || 400;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Generate random nodes
    const nodes: SimNode[] = Array.from({ length: 60 }, (_, i) => ({
      id: `node-${i}`,
      group: Math.floor(Math.random() * 5),
      radius: Math.random() * 15 + 5
    }));

    // Generate random links
    const links: SimLink[] = [];
    for (let i = 0; i < 80; i++) {
        links.push({
            source: nodes[Math.floor(Math.random() * nodes.length)].id,
            target: nodes[Math.floor(Math.random() * nodes.length)].id,
            value: Math.random()
        });
    }

    const colors = ['#66FCF1', '#45A29E', '#fb7185', '#c084fc', '#facc15'];

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink<SimNode, SimLink>(links).id(d => d.id).distance(50))
      .force('charge', d3.forceManyBody().strength(-100))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius((d: any) => d.radius + 2));

    const linkPaths = svg.append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', '#ffffff')
      .attr('stroke-opacity', 0.2)
      .attr('stroke-width', d => Math.max(1, d.value * 3));

    const nodeCircles = svg.append('g')
      .selectAll('circle')
      .data(nodes)
      .enter()
      .append('circle')
      .attr('r', d => d.radius)
      .attr('fill', d => colors[d.group])
      .attr('stroke', '#000')
      .attr('stroke-width', 1.5)
      .call(d3.drag<SVGCircleElement, SimNode>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any);

    // Occasional pulse effect simulation
    const pulseInterval = setInterval(() => {
        const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
        svg.append('circle')
           .attr('cx', randomNode.x!)
           .attr('cy', randomNode.y!)
           .attr('r', randomNode.radius)
           .attr('fill', 'none')
           .attr('stroke', colors[randomNode.group])
           .attr('stroke-width', 2)
           .attr('opacity', 1)
           .transition()
           .duration(1000)
           .attr('r', randomNode.radius * 4)
           .attr('opacity', 0)
           .remove();
    }, 500);

    simulation.on('tick', () => {
      linkPaths
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      nodeCircles
        .attr('cx', d => d.x!)
        .attr('cy', d => d.y!);
    });

    function dragstarted(event: any, d: SimNode) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.vx = d.x;
      d.vy = d.y;
    }
    function dragged(event: any, d: SimNode) {
      d.x = event.x;
      d.y = event.y;
    }
    function dragended(event: any, d: SimNode) {
      if (!event.active) simulation.alphaTarget(0);
      d.vx = null;
      d.vy = null;
    }

    return () => {
        simulation.stop();
        clearInterval(pulseInterval);
    };
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* HEADER OVERVIEW */}
      <div className="border-b border-brand-teal/20 pb-4">
        <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2 mb-2">
          <Play className="h-5 w-5 text-fuchsia-400 fill-fuchsia-400" />
          Auto-Play Singularity Gameplay
        </h2>
        <p className="text-xs text-[#8892B0] font-mono leading-relaxed">
          Self-playing architectural topology leveraging active APIs, 
          repositories, metrics rendering engines, and autopoietic routing.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 flex-1 min-h-0">
        
        {/* LEFT COLUMN: CAPABILITY MANIFEST */}
        <div className="xl:col-span-3 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden">
            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                 <Server className="h-3 w-3 text-brand-cyan" /> 
                 Asset Manifest
               </h3>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2 scroller-custom">
                {CAPABILITIES.map((cap, i) => {
                    const Icon = cap.icon;
                    return (
                        <div key={cap.id} className="bg-black/40 border border-brand-teal/10 rounded p-2 flex items-center gap-3 relative overflow-hidden group">
                           {/* scanner effect */}
                           <div 
                              className="absolute top-0 bottom-0 left-0 w-1 bg-brand-cyan shadow-[0_0_10px_#66FCF1] opacity-0 group-hover:opacity-100 transition-opacity"
                           />
                           <div className="p-1.5 bg-brand-cyan/10 rounded">
                              <Icon className="h-4 w-4 text-brand-cyan" />
                           </div>
                           <div>
                               <div className="text-[10px] font-black text-white uppercase">{cap.name}</div>
                               <div className="text-[8px] text-brand-teal font-mono tracking-widest uppercase">{cap.type} | ACTIVE</div>
                           </div>
                        </div>
                    )
                })}
            </div>
        </div>

        {/* MIDDLE COLUMN: THE SPATIAL ARENA */}
        <div className="xl:col-span-6 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative group">
            {/* HUD OVERLAYS */}
            <div className="absolute top-4 left-4 right-4 flex justify-between z-10 pointer-events-none">
                <div className="bg-black/60 backdrop-blur border border-fuchsia-400/40 p-2 rounded text-center min-w-[80px]">
                    <div className="text-[8px] text-fuchsia-400 font-mono mb-1 uppercase font-bold">Resonance</div>
                    <div className="text-sm font-black text-white">{metrics.resonance.toFixed(1)}%</div>
                </div>
                <div className="bg-black/60 backdrop-blur border border-rose-400/40 p-2 rounded text-center min-w-[80px]">
                    <div className="text-[8px] text-rose-400 font-mono mb-1 uppercase font-bold">Entropy</div>
                    <div className="text-sm font-black text-white">{metrics.entropy.toFixed(1)}%</div>
                </div>
                <div className="bg-black/60 backdrop-blur border border-amber-400/40 p-2 rounded text-center min-w-[80px]">
                    <div className="text-[8px] text-amber-400 font-mono mb-1 uppercase font-bold">Epoch</div>
                    <div className="text-sm font-black text-white">{metrics.epoch}</div>
                </div>
            </div>

            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30 z-10 relative">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                 <Network className="h-3 w-3 text-emerald-400" /> 
                 Live Gameplay Arena
               </h3>
            </div>
            
            <div className="flex-1 w-full relative bg-[#040508]" ref={containerRef}>
                <svg ref={svgRef} className="absolute inset-0 w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 text-[10px] font-mono text-zinc-500 uppercase">
                    Nodes Instantiated: {metrics.nodesActive}<br/>
                    Engine: D3.Js Physics Simulator
                </div>
            </div>
        </div>

        {/* RIGHT COLUMN: ACTION LOG */}
        <div className="xl:col-span-3 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden">
            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                 <ShieldAlert className="h-3 w-3 text-rose-400" /> 
                 Execution Log
               </h3>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2 scroller-custom bg-black/40">
                {logs.map((log, idx) => (
                    <div key={`${log.id}-${idx}`} className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[8px] text-[#8892B0] font-mono">{new Date(log.id).toISOString().substring(11,23)}</span>
                            <span className={`text-[8px] font-black tracking-widest px-1 rounded ${
                                log.type === 'CRITICAL' ? 'bg-rose-400/20 text-rose-400' : 'bg-brand-cyan/20 text-brand-cyan'
                            }`}>
                                {log.type}
                            </span>
                        </div>
                        <div className="text-[10px] text-zinc-300 font-mono leading-tight">
                            {log.text}
                        </div>
                    </div>
                ))}
                {logs.length === 0 && (
                    <div className="text-[10px] font-mono text-zinc-500 text-center mt-10">Awaiting initial cycles...</div>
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
