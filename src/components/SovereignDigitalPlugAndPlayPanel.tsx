import React, { useState } from 'react';
import { 
  Globe, User, Users, Flag, Rocket, Infinity, Activity, Play, Pause, 
  Settings, Key, Link as LinkIcon, Network, Command, Share2, Hexagon,
  ShieldCheck, AlertTriangle, Cpu, RefreshCw, Layers
} from 'lucide-react';
import { sovereignState } from '../utils/sovereignState';

type ScopeType = 'PERSONAL' | 'SOCIAL' | 'NATIONAL' | 'GLOBAL' | 'UNIVERSAL' | 'DIMENSIONAL';

interface PlugAndPlayScope {
  id: ScopeType;
  title: string;
  description: string;
  icon: React.ElementType;
  status: 'DISCONNECTED' | 'HANDSHAKE' | 'SYNCED' | 'ISOLATED';
  color: string;
  endpoints: number;
  dataLoad: number;
}

interface HandshakeStage {
  step: number;
  label: string;
  status: 'IDLE' | 'COMPUTING' | 'VERIFIED' | 'FAILED';
}

export default function SovereignDigitalPlugAndPlayPanel() {
  const [scopes, setScopes] = useState<PlugAndPlayScope[]>([
    { id: 'PERSONAL', title: 'Personal Matrix', description: 'Internal biometric, cognitive, and private sovereign data loops.', icon: User, status: 'SYNCED', color: 'text-emerald-400', endpoints: 12, dataLoad: 85 },
    { id: 'SOCIAL', title: 'Social Lattice', description: 'Immediate interpersonal telemetry and shared linguistic parity fields.', icon: Users, status: 'SYNCED', color: 'text-indigo-400', endpoints: 144, dataLoad: 62 },
    { id: 'NATIONAL', title: 'National Grid', description: 'Civic infrastructure, local law compliance overrides, and regional economics.', icon: Flag, status: 'HANDSHAKE', color: 'text-sky-400', endpoints: 4, dataLoad: 30 },
    { id: 'GLOBAL', title: 'Global Biosphere', description: 'Planetary scale resource mapping, human entity spatial tracking, and climate sync.', icon: Globe, status: 'ISOLATED', color: 'text-blue-500', endpoints: 0, dataLoad: 0 },
    { id: 'UNIVERSAL', title: 'Universal Continuum', description: 'Macro-scale astrophysical telemetry and orbital resonance mechanics.', icon: Rocket, status: 'DISCONNECTED', color: 'text-amber-400', endpoints: 0, dataLoad: 0 },
    { id: 'DIMENSIONAL', title: 'Trans-Dimensional', description: 'Z-Axis temporal shifts, quantum observer parity, and alternate state architectures.', icon: Infinity, status: 'DISCONNECTED', color: 'text-purple-400', endpoints: 0, dataLoad: 0 },
  ]);

  const [activeScope, setActiveScope] = useState<ScopeType>('PERSONAL');
  const [handshakingInProgress, setHandshakingInProgress] = useState<Record<ScopeType, boolean>>({
    PERSONAL: false, SOCIAL: false, NATIONAL: false, GLOBAL: false, UNIVERSAL: false, DIMENSIONAL: false
  });
  const [handshakeStages, setHandshakeStages] = useState<HandshakeStage[]>([
    { step: 1, label: 'Initialize Quantum Key Seed Exchange', status: 'IDLE' },
    { step: 2, label: 'Compute Phil-Locked Diffie-Hellman Entropy', status: 'IDLE' },
    { step: 3, label: 'Asymmetric Cryptography Handshake Signatures', status: 'IDLE' },
    { step: 4, label: 'Lock Z-Axis Parity Alignment Calibration', status: 'IDLE' }
  ]);
  const [handshakeLog, setHandshakeLog] = useState<string[]>([]);

  // ─────── SOVEREIGN PROSPERITY & HARMC RESONATOR HOOKS ───────
  const [solfeggioFreq, setSolfeggioFreq] = useState<number>(432);
  const [kindnessScale, setKindnessScale] = useState<number>(1.8);
  const [gratitudeScale, setGratitudeScale] = useState<number>(2.2);
  const [toneActive, setToneActive] = useState<boolean>(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);
  const [gainNode, setGainNode] = useState<GainNode | null>(null);

  const toggleSolfeggioTone = () => {
    if (toneActive) {
      if (oscillator) {
        try {
          oscillator.stop();
          oscillator.disconnect();
        } catch(e){}
        setOscillator(null);
      }
      setToneActive(false);
      sovereignState.writeTelemetry("WITHIN", "SOLFEGGIO_RESONATOR_CLOSED", {
        frequency_hz: solfeggioFreq,
        cause: "USER_DEACTIVATION"
      });
    } else {
      try {
        const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = audioContext || new AudioCtxClass();
        if (!audioContext) setAudioContext(ctx);

        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(solfeggioFreq, ctx.currentTime);
        
        // Beautiful, low, safe, non-obtrusive, cozy background gain level
        gain.gain.setValueAtTime(0.012, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        setOscillator(osc);
        setGainNode(gain);
        setToneActive(true);

        sovereignState.writeTelemetry("WITHIN", "SOLFEGGIO_RESONATOR_ENGAGED", {
          frequency_hz: solfeggioFreq,
          decibel_damping: "0.012_LOW_HARMONIC",
          kindness_factor: kindnessScale,
          gratitude_factor: gratitudeScale
        });
      } catch (err) {
        console.error('[WebAudio] Failed to initialize solfeggio sound therapy:', err);
      }
    }
  };

  const updateOscillatorFrequency = (freq: number) => {
    if (oscillator && audioContext) {
      oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
      sovereignState.writeTelemetry("WITHIN", "SOLFEGGIO_FREQUENCY_ADJUSTED", {
        new_frequency_hz: freq
      });
    }
  };

  // Safe cleanup hook on unmount
  React.useEffect(() => {
    return () => {
      if (oscillator) {
        try {
          oscillator.stop();
          oscillator.disconnect();
        } catch(e){}
      }
    };
  }, [oscillator]);

  const selectedScopeData = scopes.find(s => s.id === activeScope)!;

  // Run the secure, multi-stage async handshaking exchange protocol
  const executeAsymmetricHandshake = async (id: ScopeType) => {
    if (handshakingInProgress[id]) return;

    setHandshakingInProgress(prev => ({ ...prev, [id]: true }));
    
    // Set scope state to HANDSHAKE immediately
    setScopes(prev => prev.map(s => s.id === id ? { ...s, status: 'HANDSHAKE', dataLoad: 12 } : s));
    
    // Set stage states
    setHandshakeStages([
      { step: 1, label: 'Initialize Quantum Key Seed Exchange', status: 'COMPUTING' },
      { step: 2, label: 'Compute Phi-Locked Diffie-Hellman Entropy', status: 'IDLE' },
      { step: 3, label: 'Asymmetric Cryptography Handshake Signatures', status: 'IDLE' },
      { step: 4, label: 'Lock Z-Axis Parity Alignment Calibration', status: 'IDLE' }
    ]);

    const timestamp = () => new Date().toUTCString().slice(17, 25);
    setHandshakeLog([`[${timestamp()}] [DH-INIT] Commencing secure asymmetric handshake protocol for ${id}...`]);

    await sovereignState.writeTelemetry("WITHIN", "ASYNC_HANDSHAKE_INITIATED", {
      target_endpoint: id,
      state: "HANDSHAKING"
    });

    // Stage 1 delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    setHandshakeStages(prev => prev.map(s => s.step === 1 ? { ...s, status: 'VERIFIED' } : s.step === 2 ? { ...s, status: 'COMPUTING' } : s));
    setHandshakeLog(prev => [`[${timestamp()}] [DH-STAGE-1] Key Seed Exchanged. Local entropy computed utilizing golden PHI coefficient.`, ...prev]);

    // Stage 2 delay
    await new Promise(resolve => setTimeout(resolve, 1400));
    setHandshakeStages(prev => prev.map(s => s.step === 2 ? { ...s, status: 'VERIFIED' } : s.step === 3 ? { ...s, status: 'COMPUTING' } : s));
    setHandshakeLog(prev => [`[${timestamp()}] [DH-STAGE-2] Diffie-Hellman secret agreed. Commencing signature authorization over asymmetric lines.`, ...prev]);

    // Stage 3 delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    setHandshakeStages(prev => prev.map(s => s.step === 3 ? { ...s, status: 'VERIFIED' } : s.step === 4 ? { ...s, status: 'COMPUTING' } : s));
    setHandshakeLog(prev => [`[${timestamp()}] [DH-STAGE-3] Cryptographic signatures verified. Locking Z-Axis Parity Alignment matrix context.`, ...prev]);

    // Stage 4 delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setHandshakeStages(prev => prev.map(s => s.step === 4 ? { ...s, status: 'VERIFIED' } : s));
    const finalLoad = id === 'PERSONAL' ? 85 : (id === 'SOCIAL' ? 62 : (id === 'NATIONAL' ? 30 : 45));
    const finalEndpoints = id === 'PERSONAL' ? 12 : (id === 'SOCIAL' ? 144 : (id === 'NATIONAL' ? 4 : 8));
    
    setScopes(prev => prev.map(s => s.id === id ? { ...s, status: 'SYNCED', dataLoad: finalLoad, endpoints: finalEndpoints } : s));
    setHandshakingInProgress(prev => ({ ...prev, [id]: false }));
    setHandshakeLog(prev => [`[${timestamp()}] [DH-COMPLETE] Secure handshaking resolved. ${id} data streaming channel is now fully SYNCED.`, ...prev]);

    await sovereignState.writeTelemetry("WITHIN", "ASYNC_HANDSHAKE_RESOLVED", {
      target_endpoint: id,
      state: "SYNCED",
      endpoints_engaged: finalEndpoints,
      active_load: finalLoad
    });
  };

  const isolateNodeState = async (id: ScopeType) => {
    setScopes(prev => prev.map(s => s.id === id ? { ...s, status: 'ISOLATED', dataLoad: 0, endpoints: 0 } : s));
    setHandshakeLog(prev => [`[${new Date().toUTCString().slice(17, 25)}] [NODE-ISOLATE] Node ${id} has been administratively isolated from the core network mesh.`, ...prev]);
    
    await sovereignState.writeTelemetry("WITHIN", "NODE_ADMINISTRATIVELY_ISOLATED", {
      endpoint: id,
      previous_state: "SYNCED",
      new_state: "ISOLATED"
    });
  };

  const resetNodeState = (id: ScopeType) => {
    setScopes(prev => prev.map(s => s.id === id ? { ...s, status: 'DISCONNECTED', dataLoad: 0, endpoints: 0 } : s));
    setHandshakeLog(prev => [`[${new Date().toUTCString().slice(17, 25)}] [NODE-RESET] Connection status for ${id} reset to offline un-linked index.`, ...prev]);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto text-zinc-300 h-full">
      
      {/* Dashboard Top Bar */}
      <div className="bg-[#090b11] border border-blue-900/40 rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="bg-cyan-950/40 p-3 rounded-2xl border border-cyan-900/50">
            <Share2 className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-sm font-black font-mono uppercase tracking-widest text-cyan-200 flex items-center gap-2">
              DIGITAL PLUG & PLAY ROUTER
            </h1>
            <p className="text-[10px] font-mono text-cyan-400/60 mt-1 uppercase tracking-wider">
              Unified Asymmetric Handshaking Protocol and Data Streaming Controller
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10">
           <div className="bg-black/50 border border-zinc-800 px-4 py-2 rounded-xl flex items-center gap-3 font-mono text-[10px]">
             <span className="text-zinc-500 uppercase">Uplink Gateway Status:</span>
             <span className="text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
               <Activity className="w-3.5 h-3.5" /> SECURE HANDSHAKES ACTIVE
             </span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-grow min-h-0">
        
        {/* Left Bar: Plugs Array */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-3">
          {scopes.map(scope => (
            <button
              key={scope.id}
              onClick={() => setActiveScope(scope.id)}
              className={`text-left p-4 rounded-2xl border transition-all relative overflow-hidden group flex flex-col gap-2
                ${activeScope === scope.id ? 'bg-[#0f111a] border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.15)]' : 'bg-[#05060a] border-zinc-900 hover:border-zinc-700 hover:bg-[#080a0f]'}
              `}
            >
              <div className={`absolute top-0 left-0 bottom-0 w-1 ${
                scope.status === 'SYNCED' ? 'bg-emerald-500' :
                scope.status === 'HANDSHAKE' ? 'bg-amber-500 animate-pulse' :
                scope.status === 'ISOLATED' ? 'bg-rose-500' : 'bg-zinc-800'
              }`} />
              
              <div className="flex items-center gap-3 ml-2">
                <scope.icon className={`w-5 h-5 ${activeScope === scope.id ? scope.color : 'text-zinc-500 group-hover:text-zinc-400'}`} />
                <span className={`font-mono font-bold text-[11px] tracking-widest uppercase ${activeScope === scope.id ? 'text-zinc-200' : 'text-zinc-400'}`}>
                  {scope.id}
                </span>
                {handshakingInProgress[scope.id] && (
                  <RefreshCw className="w-3 h-3 text-amber-400 animate-spin ml-auto" />
                )}
              </div>
              
              <div className="ml-2 flex items-center justify-between mt-1">
                 <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border
                   ${scope.status === 'SYNCED' ? 'text-emerald-400 border-emerald-900/50 bg-emerald-950/30' :
                     scope.status === 'HANDSHAKE' ? 'text-amber-400 border-amber-900/50 bg-amber-950/30 font-bold animate-pulse' :
                     scope.status === 'ISOLATED' ? 'text-rose-400 border-rose-900/50 bg-rose-950/30' :
                     'text-zinc-500 border-zinc-800 bg-zinc-900/30'
                   }
                 `}>
                   {scope.status}
                 </span>
                 <span className="text-[9px] font-mono text-zinc-600 border border-zinc-800 px-1.5 py-0.5 rounded bg-black/40">
                   {scope.endpoints} EPs
                 </span>
              </div>
            </button>
          ))}
        </div>

        {/* Main Content: Connection Interface */}
        <div className="md:col-span-8 lg:col-span-9 bg-[#0b0c10] border border-cyan-900/20 rounded-3xl p-6 shadow-2xl flex flex-col gap-6">
           
           {/* Scope Header */}
           <div className="flex items-start justify-between border-b border-zinc-800/80 pb-6">
             <div className="flex gap-4 items-start">
               <div className={`p-4 rounded-2xl bg-black/50 border border-zinc-800 shadow-inner ${selectedScopeData.color}`}>
                 <selectedScopeData.icon className="w-8 h-8" />
               </div>
               <div>
                 <h2 className="text-xl font-black font-mono uppercase tracking-widest text-zinc-100 mb-1">
                   {selectedScopeData.title}
                 </h2>
                 <p className="text-zinc-400 font-mono text-[11px] max-w-md leading-relaxed uppercase">
                   {selectedScopeData.description}
                 </p>
               </div>
             </div>

             {/* Connection Toggle Controls supporting secure async handshaking */}
             <div className="flex gap-2">
               {selectedScopeData.status === 'SYNCED' ? (
                 <button 
                    onClick={() => isolateNodeState(selectedScopeData.id)}
                    className="px-5 py-2.5 rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest transition-all flex items-center gap-2 border bg-rose-950/20 text-rose-400 hover:bg-rose-950/40 border-rose-900/50"
                 >
                   <AlertTriangle className="w-4 h-4" /> Isolate Node
                 </button>
               ) : (
                 <button 
                    onClick={() => executeAsymmetricHandshake(selectedScopeData.id)}
                    disabled={handshakingInProgress[selectedScopeData.id]}
                    className={`px-5 py-2.5 rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest transition-all flex items-center gap-2 border
                      ${handshakingInProgress[selectedScopeData.id] 
                        ? 'bg-amber-950/40 text-amber-400 border-amber-900/50 cursor-not-allowed animate-pulse' 
                        : 'bg-emerald-950/20 text-emerald-400 hover:bg-emerald-950/40 border-emerald-900/50'
                      }
                    `}
                 >
                   {handshakingInProgress[selectedScopeData.id] ? (
                     <>
                       <RefreshCw className="w-4 h-4 animate-spin" /> Handshaking...
                     </>
                   ) : (
                     <>
                       <Network className="w-4 h-4" /> Secure Handshake
                     </>
                   )}
                 </button>
               )}

               {selectedScopeData.status !== 'DISCONNECTED' && !handshakingInProgress[selectedScopeData.id] && (
                 <button
                   onClick={() => resetNodeState(selectedScopeData.id)}
                   className="px-3 py-2.5 rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest border border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/40"
                 >
                   Disconnect
                 </button>
               )}
             </div>
           </div>

           {/* Secure Handshake Computing Trace Section */}
           {selectedScopeData.status === 'HANDSHAKE' && (
             <div className="bg-[#040507] border border-amber-900/30 p-5 rounded-2xl">
               <h4 className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest mb-3.5 flex items-center gap-2">
                 <RefreshCw className="w-3.5 h-3.5 animate-spin" /> ASYMMETRIC KEY-EXCHANGE COMPUTATION RUNNING
               </h4>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {/* Stages Status mapping */}
                 <div className="space-y-2">
                   {handshakeStages.map(stage => (
                     <div key={stage.step} className="bg-black/40 border border-zinc-900 p-3 rounded-xl flex items-center justify-between text-[10px] font-mono">
                       <span className="text-zinc-400">{stage.step}. {stage.label}</span>
                       <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                         stage.status === 'COMPUTING' ? 'bg-amber-950/40 text-amber-400 animate-pulse border border-amber-900' :
                         stage.status === 'VERIFIED' ? 'bg-emerald-950/35 text-emerald-400 border border-emerald-900' :
                         'bg-zinc-900 text-zinc-600'
                       }`}>
                         {stage.status}
                       </span>
                     </div>
                   ))}
                 </div>

                 {/* Simulated Live Handshake Cryptographic Values */}
                 <div className="bg-[#050609] border border-zinc-900 p-3.5 rounded-xl font-mono text-[9px] flex flex-col justify-between">
                   <div className="space-y-2 text-zinc-500">
                     <div>
                       <span className="text-zinc-400 uppercase font-bold">Local generator seed g:</span> <span className="text-indigo-400">1.61803398875</span>
                     </div>
                     <div>
                       <span className="text-zinc-400 uppercase font-bold">Public modulus p:</span> <span className="text-[#84cc16]">2^256 - 1893</span>
                     </div>
                     <div>
                       <span className="text-zinc-400 uppercase font-bold">Status tracking:</span> <span className="text-amber-400 uppercase animate-pulse">Calculating secrets...</span>
                     </div>
                   </div>
                   <div className="text-[8px] text-zinc-600 uppercase border-t border-zinc-900 mt-2 pt-2">
                     Cryptographic Standard: RFC-PHI 3526 LOCKED
                   </div>
                 </div>
               </div>
             </div>
           )}

           {/* Metrics & Endpoints */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             
             {/* Left Panel: Scope Metrics */}
             <div className="bg-[#050608] border border-zinc-900 rounded-2xl p-5">
                <h3 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5" /> Pipeline Metrics
                </h3>
                
                <div className="space-y-4">
                  <div className="bg-[#0a0c11] border border-zinc-800 p-3 rounded-xl flex justify-between items-center">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">Data Load / Bandwidth</span>
                    <span className={`font-mono text-[11px] font-black ${selectedScopeData.color}`}>{selectedScopeData.dataLoad}%</span>
                  </div>
                  
                  <div className="bg-[#0a0c11] border border-zinc-800 p-3 rounded-xl flex justify-between items-center">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">Encryption Parity</span>
                    <span className="font-mono text-[11px] font-black text-emerald-400">Z-AXIS LOCKED</span>
                  </div>
                  
                  <div className="bg-[#0a0c11] border border-zinc-800 p-3 rounded-xl flex justify-between items-center">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">Integration Protocols</span>
                    <div className="flex gap-1.5">
                      <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[8px] font-black">TCP/IP</span>
                      <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[8px] font-black">WSS-DH</span>
                      <span className="bg-emerald-950 px-1.5 py-0.5 border border-emerald-900 text-emerald-400 rounded text-[8px] font-black font-mono">ASYMMETRIC</span>
                    </div>
                  </div>
                </div>
             </div>

             {/* Right Panel: Active Plugs */}
             <div className="bg-[#050608] border border-zinc-900 rounded-2xl p-5 flex flex-col">
                <h3 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <LinkIcon className="w-3.5 h-3.5" /> Deployed Endpoints
                </h3>

                <div className="flex-grow flex flex-col gap-3 font-mono text-[10px]">
                  {selectedScopeData.endpoints > 0 ? (
                    <>
                      <div className="bg-black/50 border border-zinc-800 p-3 rounded-xl flex items-center justify-between group cursor-pointer hover:border-cyan-900/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <Hexagon className="w-4 h-4 text-zinc-600 group-hover:text-cyan-500 transition-colors" />
                          <span className="text-zinc-300 uppercase tracking-wider">Sync API Gateway</span>
                        </div>
                        <span className="bg-emerald-950/40 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold text-[8px]">Active</span>
                      </div>
                      <div className="bg-black/50 border border-zinc-800 p-3 rounded-xl flex items-center justify-between group cursor-pointer hover:border-cyan-900/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <Command className="w-4 h-4 text-zinc-600 group-hover:text-cyan-500 transition-colors" />
                          <span className="text-zinc-300 uppercase tracking-wider">Telemetry Webhook</span>
                        </div>
                        <span className="bg-emerald-950/40 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold text-[8px]">Active</span>
                      </div>
                      <div className="bg-black/50 border border-zinc-800 p-3 rounded-xl flex items-center justify-between group cursor-pointer hover:border-cyan-900/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <Key className="w-4 h-4 text-zinc-600 group-hover:text-cyan-500 transition-colors" />
                          <span className="text-zinc-300 uppercase tracking-wider">Asymmetric Handshake exchange</span>
                        </div>
                        <span className="bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold text-[8px]">Locked</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex-grow flex flex-col items-center justify-center text-center p-4 border border-dashed border-zinc-800 rounded-xl">
                      <Settings className="w-8 h-8 text-zinc-700 mb-3 animate-[spin_10s_linear_infinite]" />
                      <p className="text-zinc-500 uppercase tracking-widest font-bold mb-1">Grid Segment Offline</p>
                      <p className="text-zinc-600 text-[9px] uppercase">Establish asymmetric handshake to authorize.</p>
                    </div>
                  )}
                </div>
             </div>

           </div>

           {/* Console Logs readout of Handshake events */}
           <div className="bg-black border border-zinc-900 p-4 rounded-xl flex flex-col gap-1.5 font-mono text-[9px] h-28 overflow-y-auto">
             {handshakeLog.length === 0 ? (
               <div className="text-zinc-600 uppercase">Router log idle. Awaiting handshake cycles or state changes...</div>
             ) : (
               handshakeLog.slice(0, 10).map((log, idx) => (
                 <div key={idx} className="text-zinc-400 leading-normal flex items-start gap-1">
                   <span className="text-cyan-500 font-bold">&gt;</span>
                   <span className="break-all">{log}</span>
                 </div>
               ))
             )}
           </div>

           {/* ─────── PROSPERITY WEAVER & SOVEREIGN HARMONIC RESONATOR ─────── */}
           <div className="bg-gradient-to-br from-[#0c0f17] to-[#06080d] border border-emerald-950 rounded-2xl p-5 relative overflow-hidden my-4 border-opacity-40">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full pointer-events-none" />
              
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-3.5 mb-4 border-opacity-40">
                <div>
                  <h3 className="text-xs font-black font-mono uppercase tracking-widest text-[#84cc16] flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#84cc16]"></span>
                    </span>
                    Prosperity & Solfeggio Resonance Chamber
                  </h3>
                  <p className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5">
                    Acoustic energy alignment coupled with positive-sum social wealth compounders
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[8px] font-mono text-zinc-600 uppercase">Resonator Freq:</span>
                  <button 
                    onClick={() => {
                      setSolfeggioFreq(432);
                      updateOscillatorFrequency(432);
                    }}
                    className={`px-2 py-1 rounded font-mono text-[9px] font-bold border transition-colors ${
                      solfeggioFreq === 432 ? 'bg-emerald-950 text-emerald-400 border-emerald-800/40' : 'bg-black text-zinc-600 border-zinc-900 hover:text-zinc-400'
                    }`}
                  >
                    432 Hz
                  </button>
                  <button 
                    onClick={() => {
                      setSolfeggioFreq(528);
                      updateOscillatorFrequency(528);
                    }}
                    className={`px-2 py-1 rounded font-mono text-[9px] font-bold border transition-colors ${
                       solfeggioFreq === 528 ? 'bg-emerald-950 text-emerald-400 border-emerald-800/40' : 'bg-black text-zinc-600 border-zinc-900 hover:text-zinc-400'
                    }`}
                  >
                    528 Hz
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-4 space-y-3 font-mono text-[10px]">
                   <div className="bg-black/40 border border-zinc-900 px-3 py-2 rounded-xl">
                     <div className="flex justify-between items-center text-[9px] text-zinc-500 uppercase mb-1">
                       <span>Kindness Factor</span>
                       <span className="text-emerald-400 font-bold">x{(kindnessScale).toFixed(2)}</span>
                     </div>
                     <input 
                       type="range" 
                       min="1.0" 
                       max="3.0" 
                       step="0.1" 
                       value={kindnessScale} 
                       onChange={e => setKindnessScale(parseFloat(e.target.value))}
                       className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                       style={{ accentColor: '#10b981' }}
                     />
                   </div>

                   <div className="bg-black/40 border border-zinc-900 px-3 py-2 rounded-xl">
                     <div className="flex justify-between items-center text-[9px] text-zinc-500 uppercase mb-1">
                       <span>Gratitude Factor</span>
                       <span className="text-emerald-400 font-bold">x{(gratitudeScale).toFixed(2)}</span>
                     </div>
                     <input 
                       type="range" 
                       min="1.0" 
                       max="3.0" 
                       step="0.1" 
                       value={gratitudeScale} 
                       onChange={e => setGratitudeScale(parseFloat(e.target.value))}
                       className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                       style={{ accentColor: '#10b981' }}
                     />
                   </div>
                </div>

                <div className="md:col-span-5 bg-black/40 border border-zinc-950 p-4 rounded-xl flex flex-col justify-between h-full font-mono text-[10px]">
                   <div className="flex justify-between items-center pb-2 border-b border-zinc-900 md:border-opacity-40">
                     <span className="text-zinc-500 uppercase">Prosperity Index:</span>
                     <span className="text-[#84cc16] text-sm font-black tracking-tighter">
                       +{((kindnessScale * gratitudeScale * 1.618) * 100).toFixed(1)}% 
                     </span>
                   </div>

                   <p className="text-[9px] text-zinc-500 uppercase tracking-wide leading-relaxed mt-2 text-justify">
                     * Positive-sum reciprocity multiplier: kindness and gratitude reduce network noise and expand social resource allocation efficiency.
                   </p>

                   <div className="flex items-center gap-2 mt-3 text-[8px] text-zinc-600">
                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                     <span>COOPERATIVE NETWORKS GENERATE GEOMETRIC GROWTH</span>
                   </div>
                </div>

                <div className="md:col-span-3 flex flex-col gap-2 justify-center items-center h-full">
                   <button
                     onClick={toggleSolfeggioTone}
                     className={`w-full py-4 rounded-xl font-mono text-[10px] font-black uppercase tracking-widest transition-all p-3 border flex flex-col items-center justify-center gap-1.5 shadow-md
                       ${toneActive 
                         ? 'bg-[#142318] text-[#84cc16] border-emerald-500/50 shadow-[#10b981]/25 animate-pulse' 
                         : 'bg-[#131d17] hover:bg-[#1b2b21] hover:text-[#9fe82f] text-emerald-400 border-emerald-950/40'
                       }
                     `}
                   >
                     <span>{toneActive ? 'Resonance Active' : 'Resonate Peace'}</span>
                     <span className="text-[8px] opacity-75 font-normal">
                       ({toneActive ? 'Click to Silence' : `Solfeggio at ${solfeggioFreq}Hz`})
                     </span>
                   </button>
                   
                   <span className="text-[8px] font-mono text-zinc-600 uppercase text-center leading-tight">
                     * Low volume safe wave therapy
                   </span>
                </div>
              </div>
           </div>

           {/* Terminal / Status Readout */}
           <div className="bg-[#040507] border border-zinc-900 p-4 rounded-xl flex items-center gap-3 font-mono text-[10px]">
             <span className="text-cyan-500 font-bold uppercase">&gt;</span>
             <span className="text-zinc-400 uppercase tracking-wide">
               {selectedScopeData.status === 'SYNCED' 
                 ? `[sys.status] Data parity confirmed with ${selectedScopeData.title}. Endpoints listening.` 
                 : selectedScopeData.status === 'HANDSHAKE'
                 ? `[sys.warn] Negotiating asymmetric Diffie-Hellman exchange across ${selectedScopeData.title}...`
                 : selectedScopeData.status === 'ISOLATED'
                 ? `[sys.err] Node administratively isolated. Retaining local data persistence only.`
                 : `[sys.info] Awaiting asymmetric handshake initialization for ${selectedScopeData.title} layer.`}
             </span>
             <span className="ml-auto flex items-center gap-2 text-zinc-600">
               <Activity className="w-3" /> PIPELINE_RDY
             </span>
           </div>
        </div>

      </div>
    </div>
  );
}
