import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  Settings2, 
  Zap, 
  TrendingUp, 
  Thermometer, 
  ShieldCheck, 
  BarChart, 
  Globe2, 
  Eye, 
  Users 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceArea
} from 'recharts';

const ReferenceAreaAny = ReferenceArea as any;

// --- Types ---
type AdaptabilityLog = {
  timestamp: string;
  domain: string;
  type: 'INFO' | 'WARNING' | 'REGRESSION' | 'ADAPTATION' | 'HUMAN_OVERRIDE';
  message: string;
};

type MetricPoint = {
  cycle: number;
  frictionDebt: number;
  qTop: number;
  resonanceVelocity: number;
  isRegressionZone: boolean;
};

export default function SovereignAdaptabilityEnginePanel() {
  const [isEngineActive, setIsEngineActive] = useState(true);
  const [groverMultiplier, setGroverMultiplier] = useState(1.0);
  const [humanLockoutThreshold, setHumanLockoutThreshold] = useState(0.85); // Between 0 and 1
  
  // Real-time data streams
  const [cycleCount, setCycleCount] = useState(12800);
  const [metrics, setMetrics] = useState<MetricPoint[]>([]);
  const [logs, setLogs] = useState<AdaptabilityLog[]>([
    { timestamp: new Date().toISOString(), domain: 'SYSTEM', type: 'INFO', message: 'MAEIOUR Adaptability Engine Initialized.' },
    { timestamp: new Date(Date.now() - 50000).toISOString(), domain: 'MUR', type: 'INFO', message: 'Experiential Entity Tracker online.' }
  ]);
  
  const [isHumanIntervening, setIsHumanIntervening] = useState(false);
  const [regressionState, setRegressionState] = useState<'NOMINAL' | 'WARNING' | 'REGRESSION'>('NOMINAL');

  // Simulator Engine Effect
  useEffect(() => {
    if (!isEngineActive) return;

    // Seed initial data
    const initialData: MetricPoint[] = [];
    let currentFriction = 0.4;
    let currentQTop = 1.2;
    let currentResVelocity = 0.8;

    for (let i = 0; i < 40; i++) {
        currentFriction += (Math.random() - 0.45) * 0.1; // Slow drift upwards
        currentQTop += (Math.random() - 0.5) * 0.05;
        currentResVelocity = 1.0 - (currentFriction * 0.8) + (Math.random() * 0.1);
        
        const isReg = currentFriction > 0.7;

        initialData.push({
            cycle: i,
            frictionDebt: Math.max(0, Math.min(1, currentFriction)),
            qTop: currentQTop,
            resonanceVelocity: Math.max(0, currentResVelocity),
            isRegressionZone: isReg
        });
    }
    setMetrics(initialData);

    // Live Evolution
    const intervalId = setInterval(() => {
      setCycleCount(c => c + 1);
      
      setMetrics(prev => {
        const last = prev[prev.length - 1];
        
        let frictionDelta = (Math.random() - 0.46) * 0.08; 
        
        // If human intervened or grover multiplier is high, forcibly lower friction
        if (isHumanIntervening) {
           frictionDelta -= 0.15;
        } else if (groverMultiplier > 1.5) {
           frictionDelta -= 0.05 * groverMultiplier;
        }

        const nextFriction = Math.max(0, Math.min(1.0, last.frictionDebt + frictionDelta));
        const nextQTop = last.qTop + (Math.random() - 0.5) * 0.05;
        const nextRegVelocity = 1.0 - (nextFriction * 0.8) + (Math.random() * 0.1);
        
        const isRegression = nextFriction > 0.75;

        // Threshold detection and alerting
        setRegressionState(currS => {
            if (nextFriction > 0.85) return 'REGRESSION';
            if (nextFriction > 0.6) return 'WARNING';
            return 'NOMINAL';
        });

        // Trigger spontaneous adaptations if needed and we are not in human intervention
        if (isRegression && !isHumanIntervening && Math.random() > 0.7) {
            setLogs(l => [{
                timestamp: new Date().toISOString(),
                domain: ['MAR', 'MER', 'MIR', 'MOR', 'MUR'][Math.floor(Math.random() * 5)],
                type: 'REGRESSION',
                message: `Rolling systemic friction debt exceeded 0.75 (${nextFriction.toFixed(2)}).`
            }, {
                timestamp: new Date().toISOString(),
                domain: 'SYSTEM',
                type: 'ADAPTATION',
                message: `Spontaneous SolitonGroverOrchestrator adaptation triggered. Boosting multiplier.`
            }, ...l].slice(0, 50));
            setGroverMultiplier(prevM => Math.min(3.0, prevM + 0.5));
        }

        const newPoint = {
            cycle: last.cycle + 1,
            frictionDebt: nextFriction,
            qTop: nextQTop,
            resonanceVelocity: nextRegVelocity,
            isRegressionZone: isRegression
        };

        return [...prev.slice(1), newPoint];
      });

    }, 2000);

    return () => clearInterval(intervalId);
  }, [isEngineActive, isHumanIntervening, groverMultiplier]);

  // Recovery mechanisms
  useEffect(() => {
    if (groverMultiplier > 1.0) {
        // Decay the multiplier over time back to 1.0
        const decayId = setInterval(() => {
             setGroverMultiplier(m => Math.max(1.0, m - 0.05));
        }, 1000);
        return () => clearInterval(decayId);
    }
  }, [groverMultiplier]);

  const handleCitizenJuryOverride = () => {
      setIsHumanIntervening(true);
      setGroverMultiplier(4.0); // Massive boost
      setLogs(l => [{
        timestamp: new Date().toISOString(),
        domain: 'MUR',
        type: 'HUMAN_OVERRIDE',
        message: 'CITIZEN JURY OVERRIDE AUTHORIZED. Applying 4.0x Grover Mult to collapsing wave function.'
      }, ...l].slice(0, 50));

      setTimeout(() => {
          setIsHumanIntervening(false);
          setLogs(l => [{
            timestamp: new Date().toISOString(),
            domain: 'MUR',
            type: 'INFO',
            message: 'Manual override complete. Returning to autonomous parameter modulation.'
          }, ...l].slice(0, 50));
      }, 8000);
  };

  const getStatusColor = () => {
      if (regressionState === 'REGRESSION') return 'text-red-500 shadow-[0_0_15px_#ef4444]';
      if (regressionState === 'WARNING') return 'text-amber-500 shadow-[0_0_15px_#f59e0b]';
      return 'text-emerald-400 shadow-[0_0_15px_#34d399]';
  };

  return (
    <div className="h-full flex flex-col gap-6 text-zinc-300">
      
      {/* HEADER TRAY */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Activity className="h-5 w-5 text-indigo-400" />
            Adaptability & Regression Engine
          </h1>
          <p className="text-xs text-zinc-500 font-mono mt-1">
            Systemic Topological Charge & Friction Debt Simulator // MAEIOURIAN Quantum-Classical Hybrid
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg flex items-center gap-3">
             <div className={`h-3 w-3 rounded-full ${regressionState === 'NOMINAL' ? 'bg-emerald-500 animate-pulse' : regressionState === 'WARNING' ? 'bg-amber-500' : 'bg-red-500 animate-ping'}`} />
             <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-400">
                STATE: <span className={getStatusColor()}>{regressionState}</span>
             </span>
          </div>
          <button 
            onClick={() => setIsEngineActive(!isEngineActive)}
            className={`px-4 py-2 rounded-lg text-xs font-bold tracking-widest uppercase transition-colors ${
                isEngineActive 
                ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            {isEngineActive ? 'Pause Engine' : 'Resume Engine'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-grow min-h-0">
        
        {/* LEFT COLUMN - PARAMS & OVERRIDES */}
        <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            
            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex flex-col gap-4">
                <h3 className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-1 items-center flex gap-2">
                    <Settings2 className="h-4 w-4" /> Parameters
                </h3>
                
                <div>
                   <div className="flex justify-between items-center mb-1">
                       <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Grover Multiplier</label>
                       <span className="text-xs font-mono text-indigo-400 font-bold">{groverMultiplier.toFixed(2)}x</span>
                   </div>
                   <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-indigo-500 transition-all duration-300"
                         style={{ width: `${Math.min(100, (groverMultiplier / 4.0) * 100)}%` }}
                       />
                   </div>
                   <p className="text-[9px] text-zinc-600 mt-1 uppercase">Accelerates diffusion op during high friction</p>
                </div>

                <div>
                   <div className="flex justify-between items-center mb-1">
                       <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Citizen Jury Lockout Thresh</label>
                       <span className="text-xs font-mono text-zinc-300 font-bold">{(humanLockoutThreshold * 100).toFixed(0)}%</span>
                   </div>
                   <input 
                      type="range" 
                      min="0.5" 
                      max="1.0" 
                      step="0.01" 
                      value={humanLockoutThreshold}
                      onChange={e => setHumanLockoutThreshold(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-800 rounded-full appearance-none accent-indigo-500 cursor-pointer"
                   />
                   <p className="text-[9px] text-zinc-600 mt-1 uppercase">Threshold before manual override is mandated</p>
                </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex flex-col gap-4">
                <h3 className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-1 items-center flex gap-2">
                    <Users className="h-4 w-4" /> Intervention Protocol
                </h3>
                
                <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                  When the regression velocity drops below resonance baseline or human lockout is met, autonomous correction may fail.
                </p>

                <button
                   onClick={handleCitizenJuryOverride}
                   disabled={isHumanIntervening}
                   className={`w-full py-4 px-4 rounded-lg font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all ${
                       isHumanIntervening 
                         ? 'bg-zinc-800 text-zinc-600 border border-zinc-700 cursor-not-allowed'
                         : 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:border-red-400 cursor-pointer shadow-[0_0_20px_rgba(239,68,68,0.1)] hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]'
                   }`}
                >
                    <AlertTriangle className={`h-5 w-5 ${isHumanIntervening ? '' : 'animate-pulse'}`} />
                    {isHumanIntervening ? 'Jury Active...' : 'Summon Citizen Jury'}
                </button>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex flex-col gap-3 flex-grow min-h-[200px]">
                <h3 className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-1 items-center flex gap-2">
                    <BarChart className="h-4 w-4" /> Real-time Logs
                </h3>
                <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar flex-grow pr-1">
                    {logs.map((log, idx) => (
                        <div key={idx} className="flex flex-col border-l-2 pl-2 py-1 text-[10px] font-mono border-zinc-700">
                            <div className="flex gap-2 text-zinc-500 uppercase tracking-widest">
                                <span>{log.domain}</span>
                                <span>{log.timestamp.slice(11, 19)}</span>
                            </div>
                            <span className={`mt-0.5 ${
                                log.type === 'REGRESSION' ? 'text-red-400' :
                                log.type === 'ADAPTATION' ? 'text-indigo-400' :
                                log.type === 'HUMAN_OVERRIDE' ? 'text-amber-400 font-bold' :
                                log.type === 'WARNING' ? 'text-amber-500' : 'text-zinc-300'
                            }`}>
                                {log.message}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

        </div>

        {/* RIGHT COLUMN - CHARTS */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto">
            
            {/* Main Area Chart - Friction & Regression Zones */}
            <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-xl flex flex-col h-[350px]">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="font-bold text-zinc-100 flex items-center gap-2">
                           <TrendingUp className="h-4 w-4 text-rose-400" />
                           Rolling Friction Debt vs Resonance
                        </h3>
                        <p className="text-zinc-500 text-xs font-mono mt-1">Regression occurs when friction &gt; 0.75.</p>
                    </div>
                </div>
                
                <div className="flex-grow w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={metrics} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="frictionGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                            <XAxis dataKey="cycle" stroke="#52525b" fontSize={10} tickFormatter={(val) => `${val}`} />
                            <YAxis stroke="#52525b" fontSize={10} domain={[0, 1.2]} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px', fontSize: '12px' }}
                              labelStyle={{ color: '#a1a1aa', fontWeight: 'bold' }}
                            />
                            
                            {/* Render regression zones */}
                            {metrics.filter(m => m.isRegressionZone).map((m, i) => (
                                <ReferenceAreaAny key={i} x1={m.cycle - 0.5} x2={m.cycle + 0.5} fill="#ef4444" fillOpacity={0.1} />
                            ))}
                            
                            <Area type="monotone" dataKey="frictionDebt" name="Friction Debt" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#frictionGrad)" />
                            <Area type="monotone" dataKey="resonanceVelocity" name="Resonance (R_ct)" stroke="#34d399" strokeWidth={2} fillOpacity={1} fill="url(#resGrad)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Row - Q_top and Grid metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[250px]">
                
                <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-xl flex flex-col h-full">
                    <h3 className="font-bold text-zinc-100 flex items-center gap-2 mb-4">
                        <Globe2 className="h-4 w-4 text-sky-400" />
                        Topological Charge (Q_top)
                    </h3>
                    <div className="flex-grow w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={metrics} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis dataKey="cycle" stroke="#52525b" fontSize={10} />
                                <YAxis stroke="#52525b" fontSize={10} domain={['auto', 'auto']} />
                                <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px', fontSize: '12px' }} />
                                <Line type="stepAfter" dataKey="qTop" name="Q_top Charge" stroke="#38bdf8" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-xl flex flex-col justify-between">
                    <div>
                        <h3 className="text-zinc-100 font-bold flex items-center gap-2 mb-4">
                            <ShieldCheck className="h-4 w-4 text-emerald-400" />
                            Autopoietic Diagnostics
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-black/40 border border-zinc-800 p-3 rounded-lg">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Grid Dimension Flow</p>
                                <p className="text-lg font-mono text-emerald-400">NOMINAL</p>
                            </div>
                            <div className="bg-black/40 border border-zinc-800 p-3 rounded-lg">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Human Override Sync</p>
                                <p className="text-lg font-mono text-zinc-300">
                                   {isHumanIntervening ? <span className="text-amber-400">ACTIVE</span> : 'STANDBY'}
                                </p>
                            </div>
                            <div className="bg-black/40 border border-zinc-800 p-3 rounded-lg col-span-2 flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Adaptability Eq Factor</p>
                                    <p className="text-xs font-mono text-zinc-400 max-w-[200px] truncate">M·A·E·I·O·U·R / |A_µ, A_v|</p>
                                </div>
                                <div className="h-8 w-8 bg-indigo-500/20 rounded border border-indigo-500/40 flex items-center justify-center font-bold text-indigo-400">
                                   Q
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
}
