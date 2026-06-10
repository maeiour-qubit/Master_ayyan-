import React, { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import { Network, Zap } from 'lucide-react';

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
  { id: 'MAR', label: 'Matter & Action', color: '#818cf8', x: 0, y: 0 },
  { id: 'MER', label: 'Energy & Value', color: '#34d399', x: 0, y: 0 },
  { id: 'MIR', label: 'Information & Pattern', color: '#fbbf24', x: 0, y: 0 },
  { id: 'MOR', label: 'Organization & Structure', color: '#c084fc', x: 0, y: 0 },
  { id: 'MUR', label: 'User & Experience', color: '#22d3ee', x: 0, y: 0 }
];

// Pentagon layout radius
const RADIUS = 160;
const CENTER_X = 300;
const CENTER_Y = 250;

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

export default function SovereignRSEVisualizerPanel() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeFacet, setActiveFacet] = useState<string>('MAR');
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(false);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    // Only completely redraw static structure if not already initialized
    if (svg.selectAll('.static-layer').empty()) {
       svg.selectAll('*').remove();
       
       const staticLayer = svg.append('g').attr('class', 'static-layer');
       
       // Draw Links
       staticLayer.selectAll('line.link')
         .data(LINKS)
         .enter()
         .append('line')
         .attr('class', 'link transition-all duration-500 ease-in-out')
         .attr('x1', d => NODES.find(n => n.id === d.source)!.x)
         .attr('y1', d => NODES.find(n => n.id === d.source)!.y)
         .attr('x2', d => NODES.find(n => n.id === d.target)!.x)
         .attr('y2', d => NODES.find(n => n.id === d.target)!.y);

       // Draw Nodes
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

    // Update active states
    svg.selectAll('line.link')
      .attr('stroke', (d: any) => {
        const activeNode = NODES.find(n => n.id === activeFacet);
        return (d.source === activeFacet || d.target === activeFacet) ? activeNode!.color : '#1f2937';
      })
      .attr('stroke-width', (d: any) => (d.source === activeFacet || d.target === activeFacet) ? 3 : 1)
      .attr('opacity', (d: any) => (d.source === activeFacet || d.target === activeFacet) ? 0.8 : 0.3);

    svg.selectAll('.node-circle')
      .attr('r', (d: any) => d.id === activeFacet ? 45 : 30)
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
    let particles: {id: number, x: number, y: number, destX: number, destY: number, progress: number, speed: number, size: number, type: 'energy'|'info'}[] = [];
    let pIdCounter = 0;

    const spawnParticle = () => {
       const link = activeLinks[Math.floor(Math.random() * activeLinks.length)];
       const isOutgoing = true; // Particles flow organically out of active facet
       const sourceNode = NODES.find(n => n.id === activeFacet)!;
       const targetNode = NODES.find(n => n.id === (link.source === activeFacet ? link.target : link.source))!;

       particles.push({
           id: pIdCounter++,
           x: sourceNode.x,
           y: sourceNode.y,
           destX: targetNode.x,
           destY: targetNode.y,
           progress: 0,
           speed: 0.003 + Math.random() * 0.01,
           size: 2 + Math.random() * 3,
           type: Math.random() > 0.5 ? 'energy' : 'info'
       });
    };

    let pTimer = setInterval(spawnParticle, 150);

    const animate = () => {
        particles.forEach(p => {
           p.progress += p.speed;
        });

        particles = particles.filter(p => p.progress <= 1);

        const circles = particlesGroup.selectAll('circle').data(particles, (d: any) => d.id);
        
        circles.enter().append('circle')
            .attr('r', d => d.size)
            .attr('fill', d => d.type === 'energy' ? activeNodeColor : '#fff')
            .style('filter', `drop-shadow(0 0 5px ${activeNodeColor})`)
          .merge(circles as any)
            .attr('cx', d => d.x + (d.destX - d.x) * d.progress)
            .attr('cy', d => d.y + (d.destY - d.y) * d.progress)
            .attr('opacity', d => Math.min(1.5 - d.progress * 1.5, Math.sin(d.progress * Math.PI) * 2));

        circles.exit().remove();

        animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
       clearInterval(pTimer);
       cancelAnimationFrame(animationId);
    }
  }, [activeFacet, isSimulationActive]);

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Network className="h-6 w-6 text-brand-cyan" />
            Sovereign RSE Visualizer
          </h2>
          <p className="text-xs text-zinc-500 mt-1 max-w-2xl">
            Interactive D3.js topological mapping of the 5 Reality Synthesis Engineering (RSE) facets.
          </p>
        </div>
        
        <button
          onClick={() => setIsSimulationActive(!isSimulationActive)}
          className={`px-4 py-2 rounded uppercase font-bold text-xs tracking-wider transition-all border flex items-center gap-2 ${
            isSimulationActive 
              ? "bg-brand-cyan/20 border-brand-cyan/50 text-brand-cyan shadow-[0_0_15px_rgba(102,252,241,0.3)]"
              : "bg-black border-zinc-800 text-zinc-500 hover:bg-zinc-900"
          }`}
        >
          <Zap className={`h-4 w-4 ${isSimulationActive ? 'animate-pulse text-brand-cyan' : 'text-zinc-500'}`} />
          {isSimulationActive ? 'Simulation Active' : 'Start RSE Flow'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-[500px]">
        
        <div className="col-span-1 md:col-span-2 border border-brand-teal/20 bg-black/40 rounded-lg flex flex-col items-center justify-center p-4 relative overflow-hidden">
          <svg 
            ref={svgRef} 
            width={600} 
            height={500} 
            className="w-full max-w-[600px] h-auto drop-shadow-[0_0_15px_rgba(102,252,241,0.15)]"
            viewBox="0 0 600 500"
          />
        </div>

        <div className="col-span-1 border border-brand-teal/20 bg-black/40 p-6 rounded-lg flex flex-col gap-6">
          <h3 className="text-sm font-bold text-[#C5C6C7] tracking-widest uppercase border-b border-white/5 pb-2">
            Active RSE Facet
          </h3>
          
          <div className="flex flex-col gap-3">
            {NODES.map(node => (
               <button
                 key={node.id}
                 onClick={() => setActiveFacet(node.id)}
                 className={`p-3 rounded-lg border text-left transition-all ${
                   activeFacet === node.id 
                     ? 'bg-zinc-800/80 border-[color:var(--highlight)] text-[color:var(--highlight)]' 
                     : 'bg-black/40 border-zinc-800 text-zinc-500 hover:border-zinc-600'
                 }`}
                 style={{ '--highlight': node.color } as React.CSSProperties}
               >
                 <div className="text-xl font-black">{node.id}</div>
                 <div className="text-xs font-mono mt-1 opacity-80">{node.label}</div>
               </button>
            ))}
          </div>
          
          <div className="mt-auto p-4 border border-brand-cyan/20 bg-brand-cyan/5 rounded text-xs font-mono text-zinc-400">
            <span className="text-brand-cyan font-bold block mb-1">STATUS:</span>
            Topological resonance established for <span className="text-white font-bold">{activeFacet}</span>. Synthesizing adjacent dimensional projections.
            {isSimulationActive && (
              <div className="mt-2 text-[10px] text-emerald-400 animate-pulse uppercase tracking-[0.2em] font-bold">
                Energy/Information flow active...
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
