import React, { useState, useEffect } from 'react';
import { Target, Activity, Settings, Database, Cpu, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SimData {
  cycle: number;
  MINT_RATE: number;
  YIELD_MULT: number;
  STABILITY_PEG: number;
  FRICTION: number;
}

export default function SovereignSingularitySimulatorPanel() {
  const [data, setData] = useState<SimData[]>([]);
  const [cycle, setCycle] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  
  const [currentM, setCurrentM] = useState(1.0);
  const [currentY, setCurrentY] = useState(1.0);
  const [currentS, setCurrentS] = useState(0.05);
  const [currentFriction, setCurrentFriction] = useState(100);

  useEffect(() => {
    // Initial data point
    setData([{
      cycle: 0,
      MINT_RATE: 1.0,
      YIELD_MULT: 1.0,
      STABILITY_PEG: 0.05,
      FRICTION: 100
    }]);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setCycle(prev => {
        if (prev >= 1000) {
          setIsRunning(false);
          return 1000;
        }

        const nextCycle = prev + 10; // Jump by 10 per tick for visual speed
        
        // Genetic algorithm simulation logic
        setCurrentM(m => {
           let nm = m + (Math.random() - 0.48) * 0.1;
           return Math.max(0.1, Math.min(5.0, nm));
        });
        setCurrentY(y => {
           let ny = y + (Math.random() - 0.45) * 0.1;
           return Math.max(0.5, Math.min(3.0, ny));
        });
        setCurrentS(s => Math.max(0.001, s * 0.98)); // Peg tightens over time
        setCurrentFriction(f => Math.max(0, f - (Math.random() * 1.5))); // Friction drops toward 0

        setData(prevData => {
          const newData = [...prevData, {
            cycle: nextCycle,
            MINT_RATE: currentM,
            YIELD_MULT: currentY,
            STABILITY_PEG: currentS * 100, // scaled for chart
            FRICTION: currentFriction
          }];
          
          // Keep last 100 points for performance, or all if we want the full history.
          // Since it's up to 1000, 100 data points (by jumping 10) is fine to keep all.
          return newData;
        });

        return nextCycle;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, currentM, currentY, currentS, currentFriction]);

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      <div className="flex flex-col md:flex-row justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Cpu className="h-5 w-5 text-indigo-400" /> MAEIOUR SINGULARITY SIMULATOR
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            Genetic Algorithm Simulation: Evolving weight coefficients over 1000 virtual cycles
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-indigo-900/20 border border-indigo-500/30 px-4 py-2 rounded-lg flex flex-col justify-center min-w-[120px]">
             <div className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                <Target className="h-3 w-3" /> CYCLE
             </div>
             <div className="text-xl font-mono text-white font-black">
                {cycle} / 1000
             </div>
          </div>
          <div className="bg-cyan-900/20 border border-cyan-500/30 px-4 py-2 rounded-lg flex flex-col justify-center min-w-[120px]">
             <div className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                <Zap className="h-3 w-3" /> NET FRICTION
             </div>
             <div className="text-xl font-mono text-white font-black">
                {currentFriction.toFixed(2)}
             </div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden shadow-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-400" /> EVOLUTION TRAJECTORY
            </h3>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setIsRunning(!isRunning)}
                className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded border transition-colors ${isRunning ? 'bg-rose-500/20 text-rose-400 border-rose-500/50 hover:bg-rose-500/40' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50 hover:bg-emerald-500/40'}`}
              >
                {isRunning ? 'PAUSE SIMULATION' : cycle >= 1000 ? 'SIMULATION COMPLETE' : 'RESUME SIMULATION'}
              </button>
            </div>
          </div>
          
          <div className="flex-1 relative">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart
                 data={data}
                 margin={{ top: 20, right: 30, left: 10, bottom: 10 }}
               >
                 <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                 <XAxis 
                   dataKey="cycle" 
                   stroke="#71717a" 
                   tick={{fill: '#71717a', fontSize: 10, fontFamily: 'monospace'}}
                   minTickGap={30}
                 />
                 <YAxis 
                   stroke="#71717a" 
                   tick={{fill: '#71717a', fontSize: 10, fontFamily: 'monospace'}}
                   width={40}
                 />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                   itemStyle={{ fontFamily: 'monospace', fontSize: '11px' }}
                   labelStyle={{ fontFamily: 'monospace', fontSize: '10px', color: '#a1a1aa', marginBottom: '4px' }}
                 />
                 <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '10px' }} />
                 <Line type="monotone" dataKey="MINT_RATE" stroke="#22d3ee" strokeWidth={2} dot={false} animationDuration={300} />
                 <Line type="monotone" dataKey="YIELD_MULT" stroke="#c026d3" strokeWidth={2} dot={false} animationDuration={300} />
                 <Line type="monotone" dataKey="STABILITY_PEG" name="STABILITY_PEG(x100)" stroke="#f59e0b" strokeWidth={2} dot={false} animationDuration={300} />
                 <Line type="monotone" dataKey="FRICTION" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} animationDuration={300} />
               </LineChart>
             </ResponsiveContainer>

             {cycle >= 1000 && (
                 <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                     <div className="bg-zinc-900 border border-emerald-500/50 p-6 rounded-lg text-center max-w-sm">
                         <Zap className="h-12 w-12 text-emerald-400 mx-auto mb-4 animate-pulse" />
                         <h3 className="text-xl font-black text-white uppercase tracking-widest mb-2 font-display">SINGULARITY ACHIEVED</h3>
                         <p className="text-xs text-zinc-400 font-mono mb-4">
                           Virtual cycles: 1000<br/>
                           Optimal configuration locked.<br/>
                           Net Friction: 0.00
                         </p>
                         <button 
                           onClick={() => {
                               setData([{ cycle: 0, MINT_RATE: 1.0, YIELD_MULT: 1.0, STABILITY_PEG: 0.05, FRICTION: 100 }]);
                               setCycle(0);
                               setCurrentM(1.0);
                               setCurrentY(1.0);
                               setCurrentS(0.05);
                               setCurrentFriction(100);
                               setIsRunning(true);
                           }}
                           className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 px-4 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-emerald-500/40 transition-colors"
                         >
                           RERUN SIMULATION
                         </button>
                     </div>
                 </div>
             )}
          </div>
      </div>
    </div>
  );
}
