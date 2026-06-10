import React, { useState, useEffect } from 'react';
import { Cloud, Zap, Database, Workflow, Rocket, TrendingUp, ShieldCheck, ArrowUpCircle, Activity, Wind, ArrowDownCircle } from 'lucide-react';

const PROTOCOLS = [
  {
    id: 'M',
    title: 'MATTER: Virtualize the Heavy',
    action: 'Decouple from physical mass.',
    doable: 'Move "heavy" local files into floating cloud environments. Keep physical storage < 40% to prevent drag.',
    icon: Cloud,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/30'
  },
  {
    id: 'A',
    title: 'ENERGY: Zero-Resistance Momentum',
    action: 'Eradicate workflow drag.',
    doable: 'Set up continuous integrations. Route data packets directly to final databases without a touch.',
    icon: Zap,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/30'
  },
  {
    id: 'E',
    title: 'INFORMATION: Buoyant Data Structuring',
    action: 'Compress hierarchical weight.',
    doable: 'Flatten rigid folders into weightless, tag-based metadata. Information floats via search queries.',
    icon: Database,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/30'
  },
  {
    id: 'I',
    title: 'INTEGRATION: Autonomous Levitation',
    action: 'Abstract the governance layer.',
    doable: 'Program smart rules that execute maintenance automatically. Auto-pay, auto-update, auto-sync = True.',
    icon: Workflow,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/30'
  },
  {
    id: 'O',
    title: 'OPTIMIZATION: Frictionless Ascent',
    action: 'Achieve UI/UX weightlessness.',
    doable: 'Enforce the "Two-Tap Rule." The 5 most critical daily actions take no more than two physical taps.',
    icon: Rocket,
    color: 'text-fuchsia-400',
    bg: 'bg-fuchsia-400/10',
    border: 'border-fuchsia-400/30'
  },
  {
    id: 'U',
    title: 'EVOLUTION: Perpetual Upward Drift',
    action: 'Program autopoietic loops.',
    doable: 'Recursive "buoyancy script" clears caches, deletes unused weight. The system sheds its own dead weight.',
    icon: TrendingUp,
    color: 'text-rose-400',
    bg: 'bg-rose-400/10',
    border: 'border-rose-400/30'
  },
  {
    id: 'R',
    title: 'REPAIR: The Anti-Drop Matrix',
    action: 'Pre-emptive entropy reversal.',
    doable: 'Build invisible safety nets. Automated 3-2-1 backups suspend recoverable states before hitting ground.',
    icon: ShieldCheck,
    color: 'text-zinc-300',
    bg: 'bg-zinc-300/10',
    border: 'border-zinc-300/30'
  }
];

export default function SovereignAntiGravityProtocolPanel() {
  const [metrics, setMetrics] = useState({
    weight: 99.9,
    friction: 50.0,
    buoyancy: 10.0,
    velocity: 0.0
  });

  const [activeProtocol, setActiveProtocol] = useState('M');

  useEffect(() => {
    // Gamloop to simulate shedding weight and gaining buoyancy
    let activeIndex = 0;
    const interval = setInterval(() => {
      setMetrics(prev => ({
        weight: Math.max(0, prev.weight - (Math.random() * 2)),
        friction: Math.max(0, prev.friction - (Math.random() * 1.5)),
        buoyancy: Math.min(100, prev.buoyancy + (Math.random() * 2.5)),
        velocity: Math.min(9999, prev.velocity + (Math.random() * 50))
      }));

      // Switch active protocol highlight every few seconds
      if (Math.random() > 0.7) {
        activeIndex = (activeIndex + 1) % PROTOCOLS.length;
        setActiveProtocol(PROTOCOLS[activeIndex].id);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      {/* HEADER OVERVIEW */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Wind className="h-5 w-5 text-brand-cyan" /> ANTI-GRAVITY 2.0
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            Systemic Eradication of Weight, Friction, and Drag
          </p>
        </div>
        
        {/* TOPOLOGY METRICS - ERADICATING WEIGHT */}
        <div className="flex gap-3 font-mono">
            <div className="bg-black/50 border border-rose-500/30 px-3 py-1.5 rounded flex flex-col justify-center min-w-[90px]">
                <div className="flex justify-between items-center text-[9px] text-rose-400 mb-1 font-bold">
                    <span className="flex items-center gap-1"><ArrowDownCircle className="h-3 w-3" /> WEIGHT</span>
                    <span>{metrics.weight.toFixed(1)}%</span>
                </div>
                <div className="h-1 bg-rose-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 transition-all duration-500" style={{width: `${metrics.weight}%`}} />
                </div>
            </div>
            
            <div className="bg-black/50 border border-fuchsia-500/30 px-3 py-1.5 rounded flex flex-col justify-center min-w-[90px]">
                <div className="flex justify-between items-center text-[9px] text-fuchsia-400 mb-1 font-bold">
                    <span className="flex items-center gap-1"><Activity className="h-3 w-3" /> FRICTION</span>
                    <span>{metrics.friction.toFixed(1)}%</span>
                </div>
                <div className="h-1 bg-fuchsia-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-fuchsia-500 transition-all duration-500" style={{width: `${metrics.friction}%`}} />
                </div>
            </div>

            <div className="bg-black/50 border border-cyan-400/30 px-3 py-1.5 rounded flex flex-col justify-center min-w-[90px]">
                <div className="flex justify-between items-center text-[9px] text-cyan-400 mb-1 font-bold">
                    <span className="flex items-center gap-1"><ArrowUpCircle className="h-3 w-3" /> BUOYANCY</span>
                    <span>{metrics.buoyancy.toFixed(1)}%</span>
                </div>
                <div className="h-1 bg-cyan-400/20 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] transition-all duration-500" style={{width: `${metrics.buoyancy}%`}} />
                </div>
            </div>
            
            <div className="hidden lg:flex bg-emerald-900/40 border border-emerald-400/50 px-3 py-1.5 rounded items-center justify-center min-w-[100px]">
                <div className="text-center font-display font-black text-emerald-400 flex flex-col">
                    <span className="text-[8px] uppercase font-mono tracking-widest text-emerald-400/70">Ascent Velocity</span>
                    <span>{metrics.velocity.toFixed(0)} u/s</span>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-[500px]">
        {/* LEFT COMP: PROTOCOL DEFINITIONS */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative shadow-lg">
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Workflow className="h-3 w-3 text-brand-cyan" /> EXECUTION PROTOCOLS
              </h3>
           </div>
           
           <div className="flex-1 overflow-y-auto p-3 space-y-3 scroller-custom bg-black/20">
               {PROTOCOLS.map((protocol) => {
                   const isActive = activeProtocol === protocol.id;
                   const Icon = protocol.icon;
                   return (
                       <div 
                          key={protocol.id} 
                          className={`flex items-start gap-3 p-3 rounded-md border transition-all duration-500 ${isActive ? `${protocol.bg} ${protocol.border} shadow-[0_0_15px_rgba(255,255,255,0.05)] transform -translate-y-1` : 'border-zinc-800 bg-zinc-900/30 opacity-70'}`}
                        >
                           <div className={`mt-0.5 p-1.5 rounded ${isActive ? 'bg-black/50' : 'bg-transparent'}`}>
                               <Icon className={`h-4 w-4 ${isActive ? protocol.color : 'text-zinc-500'}`} />
                           </div>
                           <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-2 mb-1">
                                   <span className={`text-[10px] font-black tracking-widest uppercase ${isActive ? protocol.color : 'text-zinc-400'}`}>
                                     {protocol.title}
                                   </span>
                               </div>
                               <div className="text-[11px] text-zinc-300 font-sans leading-relaxed mb-1 font-semibold">
                                   ACTION: {protocol.action}
                               </div>
                               <div className="text-[10px] text-[#8892B0] font-mono leading-tight">
                                   <span className="text-zinc-500 mr-1">&gt;</span>{protocol.doable}
                               </div>
                           </div>
                       </div>
                   );
               })}
           </div>
        </div>

        {/* RIGHT COMP: FLOATING GRAPHICS VISUALIZER */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden relative shadow-lg">
            <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30 flex justify-between items-center">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Cloud className="h-3 w-3 text-cyan-400" /> STRUCTURAL WEIGHTLESSNESS
              </h3>
            </div>
            
            <div className="flex-1 bg-black/40 relative flex items-center justify-center p-4 overflow-hidden group">
                {/* Visual Background */}
                <div className="absolute inset-0 pointer-events-none" style={{
                    background: 'radial-gradient(circle at center, rgba(34, 211, 238, 0.05) 0%, transparent 70%)'
                }} />

                {/* Floating Elements corresponding to BUOYANCY */}
                <div className="relative w-full h-full flex items-end justify-center perspective-1000">
                    <div className="absolute inset-0 pointer-events-none opacity-20" style={{
                        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                        backgroundSize: '30px 30px',
                        transform: `translateY(${(metrics.velocity * 0.1) % 30}px)`
                    }} />
                    
                    {/* The Core Anti-Gravity Sphere */}
                    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
                       {/* Drop shadows pushing down representing shed weight */}
                       <div 
                         className="absolute bottom-10 w-48 h-8 rounded-[100%] bg-brand-cyan/20 blur-xl transition-all duration-1000"
                         style={{ transform: `scaleX(${1 + (metrics.buoyancy / 100)})`, opacity: 1 - (metrics.weight / 100) }}
                       />

                       <div 
                         className="relative w-40 h-40 rounded-full border-2 transition-all duration-1000 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                         style={{
                             borderColor: `rgba(34, 211, 238, ${metrics.buoyancy / 100})`,
                             transform: `translateY(-${Math.min(150, metrics.buoyancy * 1.5)}px)`,
                             boxShadow: `0 ${metrics.buoyancy / 2}px ${metrics.buoyancy}px rgba(34, 211, 238, 0.2), inset 0 0 ${metrics.buoyancy / 2}px rgba(34, 211, 238, 0.1)`
                         }}
                       >
                           <Rocket className="h-12 w-12 text-cyan-400 absolute opacity-50 animate-pulse" />
                           <div className="absolute flex flex-col items-center">
                               <span className="text-[10px] font-mono text-cyan-400 tracking-widest mb-1 shadow-[0_0_10px_#22d3ee]">LEV DATA</span>
                               <span className="text-xl font-display font-black text-white">{metrics.buoyancy.toFixed(1)}%</span>
                           </div>
                       </div>
                       
                       {/* Dropping blocks indicating weight shedding */}
                       {metrics.weight > 5 && (
                           <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-rose-500/20 border border-rose-500/40 rounded animate-fall backdrop-blur-sm flex items-center justify-center">
                               <div className="text-[8px] text-rose-400 font-mono">DRAG</div>
                           </div>
                       )}
                       {metrics.friction > 10 && (
                           <div className="absolute top-1/3 right-1/4 w-10 h-10 bg-fuchsia-500/20 border border-fuchsia-500/40 rounded animate-fall delay-150 backdrop-blur-sm flex items-center justify-center">
                               <div className="text-[8px] text-fuchsia-400 font-mono">MASS</div>
                           </div>
                       )}
                       {metrics.weight > 15 && (
                           <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-rose-500/20 border border-rose-500/40 rounded animate-fall delay-300 backdrop-blur-sm" />
                       )}
                    </div>
                </div>
                
                <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/80 border border-zinc-800 p-3 rounded backdrop-blur z-20">
                    <div className="text-[9px] font-mono text-zinc-400 text-center uppercase tracking-widest leading-relaxed">
                        "The physics of absolute structural weightlessness.<br/>
                        Energy must flow upward, unaided."
                    </div>
                </div>
            </div>
        </div>

      </div>

      <style>{`
        .scroller-custom::-webkit-scrollbar { width: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(34, 211, 238, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(34, 211, 238, 0.6); }

        @keyframes fall {
          0% { transform: translateY(-50px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(400px) rotate(45deg); opacity: 0; }
        }
        .animate-fall {
            animation: fall 3s linear infinite;
        }
        .delay-150 {
            animation-delay: 1.5s;
        }
        .delay-300 {
            animation-delay: 0.8s;
        }
      `}</style>
    </div>
  );
}
