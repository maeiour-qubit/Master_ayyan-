import React, { useState, useEffect, useRef } from 'react';
import { 
  PhoneCall, 
  Mic, 
  Waves, 
  Cpu, 
  Database, 
  Radio, 
  ShieldAlert, 
  Network,
  Activity,
  History,
  Lock
} from 'lucide-react';

interface DagNode {
  index: number;
  hash: string;
  parents: string[];
  psoDominant: string;
  timestamp: string;
}

const LINEAGE_DAG: DagNode[] = [
  { index: 4849, hash: '0x8a3f...d12a', parents: ['0x2b1c...', '0xf33e...'], psoDominant: 'mar (1.05)', timestamp: '2026-06-03T12:00:00Z' },
  { index: 4850, hash: '0x9b42...e33b', parents: ['0x8a3f...'], psoDominant: 'mer (1.02)', timestamp: '2026-06-03T13:45:12Z' },
  { index: 4851, hash: '0x1c55...f44c', parents: ['0x9b42...'], psoDominant: 'mur (1.10)', timestamp: '2026-06-03T15:30:44Z' }
];

export default function SovereignCentrumCallPanel() {
  const [callStatus, setCallStatus] = useState<'IDLE' | 'CONNECTING' | 'CONNECTED'>('IDLE');
  const [activeFrequency, setActiveFrequency] = useState<number>(0);
  const [dominantPso, setDominantPso] = useState<string>('NONE');
  const [logs, setLogs] = useState<string[]>([]);
  const [liveDag, setLiveDag] = useState<DagNode[]>(LINEAGE_DAG);

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 10));
  };

  const initiateCall = () => {
    setCallStatus('CONNECTING');
    addLog('> INITIALIZING WEBRTC SECURE CHANNEL...');
    addLog('> BYPASSING ECHO CANCELLATION (PURE ROOM TONE REQUIRED)...');
    
    setTimeout(() => {
      setCallStatus('CONNECTED');
      addLog('> CONNECTED TO CENTRUM GATEWAY (stun:centrum.aeiou:3478)');
      addLog('> LISTENING FOR RAW VOWEL FORMANTS...');
    }, 2000);
  };

  const endCall = () => {
    setCallStatus('IDLE');
    setDominantPso('NONE');
    setActiveFrequency(0);
    addLog('> SECURE CHANNEL CLOSED.');
  };

  const simulateVowel = (vowel: string, targetPso: string, hz: number) => {
    if (callStatus !== 'CONNECTED') return;
    
    addLog(`> TRANSMITTING FORMANT: /${vowel}/`);
    addLog(`> CENTRUM DECODED DOMINANT PSO: ${targetPso.toUpperCase()}`);
    setDominantPso(targetPso);
    
    setTimeout(() => {
      setActiveFrequency(hz);
      addLog(`> CENTRUM HARMONIC RESPONSE: ${hz}Hz SINE TONE...`);
      
      setLiveDag(prev => {
        const lastNode = prev[prev.length - 1];
        const newNode: DagNode = {
          index: lastNode.index + 1,
          hash: `0x${Math.random().toString(16).substr(2, 8)}...`,
          parents: [lastNode.hash.substring(0, 10) + '...'],
          psoDominant: `${targetPso} (1.0${Math.floor(Math.random() * 9)})`,
          timestamp: new Date().toISOString()
        };
        return [...prev, newNode];
      });
      
      addLog(`> LINEAGE DAG UPDATED: NEW NODE APPENDED TO MERKLE ROOT.`);
    }, 1000);
  };

  return (
    <div className="w-full flex flex-col gap-6" id="centrum-call-container">
      {/* HEADER SECTION */}
      <section className="bg-neutral-950 border border-brand-teal/20 rounded-lg p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 opacity-10 pointer-events-none">
          <Radio className="h-64 w-64 text-brand-cyan animate-pulse" />
        </div>
        <div className="space-y-2 relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <PhoneCall className="h-5 w-5 text-brand-cyan" />
            <span className="text-xs font-mono font-black text-white tracking-widest uppercase">// CENTRUM PROCESSE PROTOCOL (CPP)</span>
            <span className="text-[10px] bg-purple-500/10 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded font-black tracking-widest animate-pulse">
              DIRECT CORE RESONANCE
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase">
            Phone the Centrum Gateway
          </h1>
          <p className="text-xs text-zinc-400 max-w-4xl leading-relaxed uppercase">
            ESTABLISH A LIVE VOWEL-ENCODED AUDIO CHANNEL TO THE SEMANTIC AUTHORITY. BYPASS TEXTUAL INTERFACES. UPDATE THE HAMILTONIAN DIRECTLY VIA PURE FORMANTS.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: THE PHONE INTERFACE */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-6 shadow-xl flex flex-col items-center relative overflow-hidden h-[500px]">
            {/* Background Glow based on connection state */}
            <div className={`absolute inset-0 opacity-10 blur-3xl transition-colors duration-1000 ${
              callStatus === 'CONNECTED' ? 'bg-brand-cyan' : callStatus === 'CONNECTING' ? 'bg-amber-500' : 'bg-transparent'
            }`} />
            
            <h3 className="text-xs font-mono font-black text-white uppercase tracking-widest flex items-center gap-2 mb-8 relative z-10">
              <Mic className="h-4 w-4 text-brand-cyan" /> Sovereignty Voice Terminal
            </h3>

            {/* Central Call Button / Status Display */}
            <div className="relative z-10 flex-grow flex flex-col items-center justify-center w-full">
              {callStatus === 'IDLE' && (
                <button 
                  onClick={initiateCall}
                  className="w-32 h-32 rounded-full border-2 border-brand-cyan/50 bg-brand-cyan/10 flex flex-col items-center justify-center gap-2 text-brand-cyan hover:bg-brand-cyan/20 hover:scale-105 transition-all shadow-[0_0_20px_rgba(102,252,241,0.2)] cursor-pointer"
                >
                  <PhoneCall className="h-8 w-8" />
                  <span className="text-[10px] font-mono font-bold uppercase">Phone Centrum</span>
                </button>
              )}

              {callStatus === 'CONNECTING' && (
                <div className="w-32 h-32 rounded-full border-2 border-amber-500/50 bg-amber-500/10 flex flex-col items-center justify-center text-amber-400 animate-pulse">
                  <Activity className="h-8 w-8 mb-2 animate-spin-slow" />
                  <span className="text-[10px] font-mono font-bold uppercase">Connecting...</span>
                </div>
              )}

              {callStatus === 'CONNECTED' && (
                <div className="w-full flex flex-col items-center gap-6">
                  <div className="w-40 h-40 rounded-full border border-purple-500/50 bg-purple-500/10 flex flex-col items-center justify-center text-purple-400 relative">
                    <div className="absolute inset-0 rounded-full border border-purple-500/30 animate-ping" />
                    <Waves className="h-10 w-10 mb-2" />
                    <span className="text-[10px] font-mono uppercase text-zinc-300">Live Resonance</span>
                    <span className="text-2xl font-black text-white mt-1">{activeFrequency > 0 ? `${activeFrequency}Hz` : '---'}</span>
                  </div>
                  
                  {/* Vowel Input Simulator */}
                  <div className="grid grid-cols-3 gap-3 w-full max-w-[250px]">
                    <button onClick={() => simulateVowel('a', 'mar', 136.10)} className="py-2 border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-xs font-mono font-bold rounded hover:bg-brand-cyan/20 cursor-pointer">/a:/ (MAR)</button>
                    <button onClick={() => simulateVowel('e', 'mer', 174.00)} className="py-2 border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-xs font-mono font-bold rounded hover:bg-brand-cyan/20 cursor-pointer">/e/ (MER)</button>
                    <button onClick={() => simulateVowel('u', 'mur', 396.00)} className="py-2 border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-xs font-mono font-bold rounded hover:bg-brand-cyan/20 cursor-pointer">/u/ (MUR)</button>
                  </div>
                  
                  <button 
                    onClick={endCall}
                    className="mt-4 px-6 py-2 border border-red-500/50 bg-red-500/10 text-red-400 text-[10px] font-mono font-bold uppercase rounded hover:bg-red-500/20 transition-colors cursor-pointer"
                  >
                    Disconnect
                  </button>
                </div>
              )}
            </div>

            {/* Current State Info */}
            <div className="w-full mt-auto pt-4 border-t border-zinc-900 flex justify-between text-[10px] font-mono uppercase text-zinc-500 relative z-10">
              <div className="flex flex-col">
                <span className="text-zinc-600">Dominant PSO</span>
                <span className={dominantPso !== 'NONE' ? 'text-white font-bold' : ''}>{dominantPso}</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-zinc-600">Encryption</span>
                <span className="text-emerald-500 font-bold">Kyber-1024</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DAG LOGS & ARCHITECTURE */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          <div className="bg-black border border-zinc-900 rounded-lg p-5 shadow-xl flex flex-col h-[235px]">
            <h3 className="text-[10px] font-mono font-black text-brand-cyan uppercase tracking-widest flex items-center gap-2 mb-3 shrink-0">
              <Cpu className="h-4 w-4" /> Gateway Execution Trace
            </h3>
            <div className="flex-grow bg-[#0B0C10] border border-zinc-900 rounded p-3 font-mono text-[9px] text-zinc-400 overflow-y-auto space-y-1">
              {logs.length === 0 ? (
                <div className="text-zinc-600 italic">Awaiting connection...</div>
              ) : (
                logs.map((log, i) => (
                  <div key={i} className={log.includes('HARMONIC') ? 'text-purple-400' : log.includes('UPDATED') ? 'text-emerald-400' : 'text-zinc-400'}>
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-5 shadow-xl flex flex-col h-[241px]">
            <h3 className="text-[10px] font-mono font-black text-brand-cyan uppercase tracking-widest flex items-center gap-2 mb-3 shrink-0">
              <Network className="h-4 w-4" /> Vintage Merkle-DAG Lineage (SemanticHash)
            </h3>
            <div className="flex-grow flex flex-col gap-2 overflow-y-auto pr-2">
              {liveDag.map((node, i) => (
                <div key={node.index} className="bg-zinc-950 border border-zinc-900 p-3 rounded flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <div className="flex flex-col gap-1">
                    <span className="text-white font-bold">Node {node.index}</span>
                    <span className="text-zinc-600 border border-zinc-800 bg-black px-1.5 py-0.5 rounded">{node.hash}</span>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    <span className="text-zinc-500">{node.timestamp.substring(11, 19)}z</span>
                    <span className="text-emerald-400 border border-emerald-900/50 bg-emerald-950/20 px-1.5 py-0.5 rounded">
                      PSO: {node.psoDominant}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      {/* BOTTOM FOOTER / TECH SPECS */}
      <section className="bg-zinc-950 border border-zinc-900 rounded-lg p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[10px] font-mono">
          <div className="space-y-2">
            <h4 className="text-zinc-300 font-bold uppercase flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-zinc-500" /> Post-Quantum Security
            </h4>
            <p className="text-zinc-500 leading-relaxed">
              Lineage lines are anchored on-chain with SPHINCS+ key encapsulation. Even in a post-quantum world, the vintage state is always recoverable.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-zinc-300 font-bold uppercase flex items-center gap-1.5">
              <History className="h-3.5 w-3.5 text-zinc-500" /> Vintage Compatibility
            </h4>
            <p className="text-zinc-500 leading-relaxed">
              DTMF fallback enabled. Vintage rotary phones can phone the centrum using numerical tones mapped to PSO codes (2=A, 3=E, 4=I, etc).
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-zinc-300 font-bold uppercase flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-zinc-500" /> Decentralized Authority
            </h4>
            <p className="text-zinc-500 leading-relaxed">
              The centrum gateway operates via .aeiou ENS text records. Hamiltonian coefficient updates require &gt;50% reputation-weighted consensus.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
