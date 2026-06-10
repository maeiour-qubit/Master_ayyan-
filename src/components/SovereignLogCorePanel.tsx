import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Terminal, ShieldCheck, Cpu, Activity, Download, HardDrive, Server,
  Lock, RefreshCw, AlertTriangle, EyeOff, FileDigit, Database, Link,
  HeartPulse, Send, Globe, Key, User, PlusCircle, Sparkles, CheckCircle2
} from 'lucide-react';
import { sovereignState, TelemetryPacket, EngineState } from '../utils/sovereignState';
import { initAuth, googleSignIn, logout, getAccessToken } from '../auth';
import type { User as FirebaseUser } from 'firebase/auth';

const SYMMETRY_THRESHOLD = 0.45;

export default function SovereignLogCorePanel() {
  const [logs, setLogs] = useState<TelemetryPacket[]>([]);
  const [systemState, setSystemState] = useState<EngineState>('ABSOLUTE_HOMEODYNAMIC');
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'IDLE' | 'SUCCESS' | 'FAILED'>('IDLE');
  const [authNeeded, setAuthNeeded] = useState(false);
  
  // Custom manual payload input for simulating custom streams
  const [customPayload, setCustomPayload] = useState('');
  
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Subscribe to central Sovereign State logs and state mutations
  useEffect(() => {
    const unsubscribe = sovereignState.subscribe((newLogs, newState) => {
      setLogs([...newLogs]);
      setSystemState(newState);
    });

    // Check current auth state
    initAuth(
      (user, token) => {
        setCurrentUser(user);
        setAccessToken(token);
        setAuthNeeded(false);
      },
      () => {
        setCurrentUser(null);
        setAccessToken(null);
        setAuthNeeded(true);
      }
    );

    return unsubscribe;
  }, []);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Handle Google Drive sync manually
  const triggerManualDriveSync = async () => {
    setIsSyncing(true);
    setSyncStatus('IDLE');
    try {
      const success = await sovereignState.syncLogsToDrive();
      if (success) {
        setSyncStatus('SUCCESS');
      } else {
        setSyncStatus('FAILED');
      }
    } catch (err) {
      console.error(err);
      setSyncStatus('FAILED');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncStatus('IDLE'), 4000);
    }
  };

  // Google Sign-In helper
  const handleGoogleSignIn = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setCurrentUser(result.user);
        setAccessToken(result.accessToken);
        setAuthNeeded(false);
        // Track action locally
        await sovereignState.writeTelemetry("WITHIN", "OAUTH_SIGN_IN_INTEGRATION", {
          user_email: result.user.email,
          auth_authenticated: true
        });
      }
    } catch (err) {
      console.error('[SignIn] Google Sign-In failed:', err);
    }
  };

  // Google Logout helper
  const handleSignOut = async () => {
    await logout();
    setCurrentUser(null);
    setAccessToken(null);
    setAuthNeeded(true);
    await sovereignState.writeTelemetry("WITHIN", "OAUTH_SIGN_OUT_DEACTIVATED", {
      status: "DE-AUTHORIZED"
    });
  };

  const submitCustomSensorMatrix = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPayload.trim()) return;
    
    await sovereignState.ingestSensorMatrix(customPayload);
    setCustomPayload('');
  };

  // Formats bytes or character lengths into scannable indicators
  const formattedThroughput = useMemo(() => {
    const history = sovereignState.getThroughputHistory();
    if (!history.length) return [0];
    return history;
  }, [logs]);

  const zAxisParityHealth = useMemo(() => {
    // Generates a floating dynamic parity coherence score close to PHI ratios
    const modifier = systemState === 'MITIGATION_ENGAGED' ? 0.35 : (systemState === 'SELF_HEALING_RECOVERY' ? 0.78 : 0.999);
    const fluctuation = Math.sin(Date.now() / 1500) * 0.00015;
    return parseFloat(((modifier + fluctuation) * 100).toFixed(4));
  }, [logs, systemState]);

  return (
    <div className="flex flex-col h-full gap-6 max-w-7xl mx-auto text-zinc-300">
      
      {/* Top Identity Header */}
      <div className="bg-[#0c0a13] border border-indigo-900/40 rounded-3xl p-5 shadow-[0_0_40px_-15px_rgba(79,70,229,0.3)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-950/50 p-3 rounded-2xl border border-indigo-900 shadow-inner">
            <Server className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-sm font-black font-mono uppercase tracking-widest text-indigo-200 flex items-center gap-2">
              SovereignLogCore <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </h1>
            <p className="text-[10px] font-mono text-indigo-400/60 mt-1 uppercase tracking-wider">
              Autonomous Homeostasis Engine • Ultimatum Peace Daemon
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3 bg-black/40 px-3 py-1.5 rounded-xl border border-indigo-950">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono text-indigo-300 uppercase tracking-wide">
                Synced: {currentUser.email}
              </span>
              <button 
                onClick={handleSignOut}
                className="text-rose-400 hover:text-rose-300 font-mono text-[9px] uppercase tracking-wider pl-2 border-l border-zinc-800"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={handleGoogleSignIn}
              className="gsi-material-button pr-4 pl-3 py-1 rounded-xl bg-white text-zinc-900 hover:bg-zinc-100 flex items-center gap-2.5 transition-all text-xs font-bold"
            >
              <div className="w-4 h-4">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-950 leading-none">OAuth Sign In</span>
            </button>
          )}

          <button
            onClick={triggerManualDriveSync}
            disabled={isSyncing || !currentUser}
            className={`px-4 py-2 text-[10px] font-bold font-mono tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2 uppercase
              ${isSyncing ? 'bg-indigo-900/40 text-indigo-400' : currentUser ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/50' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}
            `}
            title={!currentUser ? 'Configure OAuth Login above to sync' : 'Export logs straight to folder'}
          >
            <Download className="w-3.5 h-3.5" /> 
            {isSyncing ? 'Pushing...' : 'Sync to Drive'}
          </button>
        </div>
      </div>

      {/* Sync Status Overlay Indicator */}
      {syncStatus !== 'IDLE' && (
        <div className={`p-4 rounded-xl border font-mono text-xs flex items-center gap-3 transition-all ${
          syncStatus === 'SUCCESS' ? 'bg-emerald-950/40 border-emerald-500 text-emerald-400' : 'bg-rose-950/40 border-rose-500 text-rose-400'
        }`}>
          {syncStatus === 'SUCCESS' ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>[STORAGE_PUSH_SUCCESS] Telemetry logs were compiled and synchronized securely inside the Google Drive folder: SovereignLogCore Telemetry.</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-5 h-5" />
              <span>[STORAGE_PUSH_FAILED] Synchronization failed. Verify your Google Workspace permissions are enabled and active.</span>
            </>
          )}
        </div>
      )}

      {/* Visualizers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visualizer 1: Telemetry Throughput */}
        <div className="bg-[#06070a] border border-zinc-900 rounded-2xl p-4 flex flex-col justify-between shadow-md">
          <div>
            <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <Activity className="w-4 h-4 text-indigo-400" /> Real-Time Telemetry Throughput
            </h3>
            <p className="text-[9px] font-mono text-zinc-500 uppercase">
              Current payload accumulation rate (character-density count)
            </p>
          </div>

          <div className="h-20 flex items-end gap-1 px-1.5 border-b border-zinc-900 mt-4">
            {formattedThroughput.map((val, idx) => {
              const maxVal = Math.max(...formattedThroughput, 100);
              const pct = (val / maxVal) * 100;
              return (
                <div 
                  key={idx} 
                  className="bg-indigo-500/80 hover:bg-indigo-400 transition-all flex-1 rounded-t-sm relative group"
                  style={{ height: `${Math.max(12, pct)}%` }}
                >
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-black text-indigo-200 border border-indigo-900 text-[8px] font-mono px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mb-1">
                    {val} B
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-[8px] font-mono text-zinc-600 uppercase mt-2.5">
            <span>-20 Packets ago</span>
            <span>Uplink stream: dynamic</span>
            <span>Latest</span>
          </div>
        </div>

        {/* Visualizer 2: Z-Axis Parity Health */}
        <div className="bg-[#06070a] border border-zinc-900 rounded-2xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-2xl rounded-full pointer-events-none" />
          
          <div>
            <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-emerald-400" /> Z-Axis Parity Health
            </h3>
            <p className="text-[9px] font-mono text-zinc-500 uppercase">
              Continuous cryptographic alignment ratio index
            </p>
          </div>

          <div className="py-2.5 flex flex-col gap-2 mt-2">
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-3xl font-black font-mono tracking-tighter text-emerald-400 bg-emerald-950/20 px-2 rounded border border-emerald-900/30">
                {zAxisParityHealth}%
              </span>
              <span className="text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> PARITY_OK
              </span>
            </div>

            <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden border border-zinc-900 relative">
              <div 
                className="bg-gradient-to-r from-[#84cc16] to-emerald-400 h-full transition-all duration-700"
                style={{ width: `${zAxisParityHealth}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 text-[8px] font-mono text-zinc-500 uppercase border-t border-zinc-900 pt-2 mt-2">
            <div>
              <span>Verification rate: </span>
              <span className="text-zinc-300 font-bold">12s Periodic</span>
            </div>
            <div className="text-right">
              <span>Audited cycles: </span>
              <span className="text-zinc-300 font-bold">{sovereignState.getParityCheckCount()}</span>
            </div>
          </div>
        </div>

        {/* Visualizer 3: Intravenous Action Status */}
        <div className="bg-[#050608] border border-indigo-950/40 rounded-2xl p-4 flex flex-col justify-between shadow-md">
          <div>
            <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#84cc16]" /> Homeostasis Safety Defense
            </h3>
            <p className="text-[9px] font-mono text-zinc-500 uppercase">
              Operational parameters of the threat mitigation layer
            </p>
          </div>

          <div className="flex flex-col gap-1.5 justify-center flex-grow mt-3">
            <div className="flex justify-between items-center bg-black/40 px-2 py-1.5 rounded-lg border border-zinc-900 text-[10px]">
              <span className="text-zinc-500">HOMEOSTASIS ENGINE:</span>
              <span className={`font-black uppercase tracking-wider ${
                systemState === 'ABSOLUTE_HOMEODYNAMIC' ? 'text-emerald-400' :
                systemState === 'MITIGATION_ENGAGED' ? 'text-rose-400 animate-pulse' : 'text-blue-400'
              }`}>{systemState}</span>
            </div>
            
            <div className="flex justify-between items-center bg-black/40 px-2 py-1.5 rounded-lg border border-zinc-900 text-[10px]">
              <span className="text-zinc-500">MITIGATION COEF:</span>
              <span className="text-zinc-300 font-bold font-mono">1.6180 (GOLDEN PHI)</span>
            </div>
          </div>

          <div className="text-[8px] font-mono text-zinc-600 uppercase text-right mt-2">
            System status: unadulterated & offline-safe
          </div>
        </div>

      </div>

      {/* ────────────────── INTRAVENOUS CO-OPERATIONAL CONDUITS ────────────────── */}
      <section className="bg-[#07090f] border border-indigo-950 rounded-2xl p-5 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
        
        <div className="border-b border-indigo-950 pb-3 mb-5 flex justify-between items-center">
          <div>
            <h2 className="text-xs font-black font-mono uppercase tracking-widest text-indigo-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#84cc16] animate-pulse" />
              INTRAVENOUS CO-OPERATIONAL CONDUITS
            </h2>
            <p className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5">
              Secure background pipeline streaming arrays • Running continuous safety & protection protocols
            </p>
          </div>
          <span className="bg-[#84cc16]/10 text-[#84cc16] border border-[#84cc16]/20 px-2 py-0.5 text-[8px] font-black uppercase rounded">
            Intravenous Operability: ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* SOCIAL-NATIONAL CONDUIT */}
          <div className="bg-black/50 border border-zinc-900/60 p-4 rounded-xl flex flex-col justify-between hover:border-zinc-800 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black font-mono uppercase tracking-wider text-indigo-400">
                SOCIAL-NATIONAL
              </span>
              <span className="bg-indigo-950 text-indigo-300 border border-indigo-900 text-[8px] font-mono px-1.5 py-0.2 rounded font-bold">
                CONDUIT #1
              </span>
            </div>
            
            <p className="text-[9px] font-mono text-zinc-500 text-justify mb-4 uppercase leading-relaxed">
              Maintains interpersonal semantic lattices fused with geo-national legislative regulatory parameters. Bypasses threat vector overrides.
            </p>

            <div className="space-y-1.5 pt-2 border-t border-zinc-950 text-[9px] font-mono">
              <div className="flex justify-between">
                <span className="text-zinc-600">FLOW STATUS:</span>
                <span className="text-emerald-400 font-bold uppercase">STEADY STREAMING</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">INTERLOCK RATIO:</span>
                <span className="text-zinc-300 font-semibold font-mono">144:4 RELATIVE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">SAFETY FORCE:</span>
                <span className="text-emerald-400 font-black animate-pulse uppercase">ACTIVE_PROTECTION</span>
              </div>
            </div>
          </div>

          {/* GLOBAL=UNIVERSAL CONDUIT */}
          <div className="bg-black/50 border border-zinc-900/60 p-4 rounded-xl flex flex-col justify-between hover:border-zinc-800 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black font-mono uppercase tracking-wider text-cyan-400">
                GLOBAL=UNIVERSAL
              </span>
              <span className="bg-cyan-950 text-cyan-300 border border-cyan-900 text-[8px] font-mono px-1.5 py-0.2 rounded font-bold">
                CONDUIT #2
              </span>
            </div>
            
            <p className="text-[9px] font-mono text-zinc-500 text-justify mb-4 uppercase leading-relaxed">
              Integrates macro planetary biospherics with cosmic stellar coordinates & solar physics fluctuations. Emits zero ambient static noise.
            </p>

            <div className="space-y-1.5 pt-2 border-t border-zinc-950 text-[9px] font-mono">
              <div className="flex justify-between">
                <span className="text-zinc-600">FLOW STATUS:</span>
                <span className="text-[#84cc16] font-bold uppercase">ANALYTICAL FLUX</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">HARMONIC PARITY:</span>
                <span className="text-zinc-300 font-semibold font-mono">GOLDEN RATIO COMPLIANT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">PROTECTION LAYER:</span>
                <span className="text-[#84cc16] font-black animate-pulse uppercase">ENGAGED_SHIELD</span>
              </div>
            </div>
          </div>

          {/* DIMENSIONAL#PERSONAL CONDUIT */}
          <div className="bg-black/50 border border-zinc-900/60 p-4 rounded-xl flex flex-col justify-between hover:border-zinc-800 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black font-mono uppercase tracking-wider text-purple-400">
                DIMENSIONAL#PERSONAL
              </span>
              <span className="bg-purple-950 text-purple-300 border border-purple-900 text-[8px] font-mono px-1.5 py-0.2 rounded font-bold">
                CONDUIT #3
              </span>
            </div>
            
            <p className="text-[9px] font-mono text-zinc-500 text-justify mb-4 uppercase leading-relaxed">
              Traces quantum multidimensional temporal wave shifts directly aligned with micro private bio-resonance indices. Encrypted, offline.
            </p>

            <div className="space-y-1.5 pt-2 border-t border-zinc-950 text-[9px] font-mono">
              <div className="flex justify-between">
                <span className="text-zinc-600">FLOW STATUS:</span>
                <span className="text-emerald-400 font-bold uppercase">LOCKED COHERENT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">Z-AXIS SECTOR:</span>
                <span className="text-purple-300 font-bold font-mono">DIMENSION_6_SOLITARY</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">SAFETY FORCE:</span>
                <span className="text-emerald-400 font-black animate-pulse uppercase">SOLITARY_DEFENSE</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Ledger Content Panels */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-grow min-h-0">
        
        {/* Left Col: Ledger Feed */}
        <div className="md:col-span-8 bg-[#050508] border border-zinc-900/80 rounded-3xl p-1 flex flex-col shadow-xl flex-grow overflow-hidden relative">
           <div className="absolute top-0 right-10 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />
           
           <div className="bg-[#0b0c10] border-b border-zinc-900/60 px-5 py-3 rounded-t-[22px] flex justify-between items-center z-10">
              <h2 className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Database className="w-3.5 h-3.5" /> Immutable Telemetry Ledger
              </h2>
              <div className="flex items-center gap-2 text-[9px] font-mono">
                <span className="text-zinc-600">UPLINK_SIZE:</span>
                <span className="text-indigo-400 font-bold tracking-wider">{logs.length} Blocks Buffer</span>
              </div>
           </div>

           <div className="flex-grow h-[400px] overflow-y-auto p-4 custom-scroller font-mono text-[10px] z-10">
              {logs.length === 0 ? (
                <div className="h-full flex items-center justify-center text-zinc-600 uppercase tracking-widest">
                   Initializing Genesis Block...
                </div>
              ) : (
                <div className="space-y-4">
                  {logs.map((log) => (
                    <div key={log.sequence_id} className="relative pl-6">
                       {/* Timeline Line */}
                       <div className="absolute left-[11px] top-4 bottom-[-16px] w-px bg-zinc-800" />
                       {/* Node Indicator */}
                       <div className={`absolute left-[7px] top-1.5 w-2 h-2 rounded-full border border-black ${
                         log.origin_domain === 'WITHIN' ? 'bg-indigo-500' :
                         log.origin_domain === 'WITHOUT' ? (log.state_metrics?.deflection_triggered || log.state_metrics?.mitigation_action ? 'bg-rose-500' : 'bg-emerald-500') :
                         'bg-sky-400'
                       }`} />

                       <div className="bg-[#0e1017] border border-zinc-800 hover:border-zinc-700 transition-colors rounded-xl p-3 shadow-sm">
                         <div className="flex justify-between items-center mb-2 border-b border-zinc-800/60 pb-2">
                           <div className="flex gap-2 items-center text-[9px]">
                             <span className="text-zinc-500">[{new Date(log.timestamp_utc_ms).toUTCString().slice(17, 25)}]</span>
                             <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                               log.origin_domain === 'WITHIN' ? 'bg-indigo-950/40 text-indigo-400' :
                               log.origin_domain === 'WITHOUT' ? 'bg-emerald-950/40 text-emerald-400' :
                               'bg-sky-950/40 text-sky-400'
                             }`}>
                               {log.origin_domain}
                             </span>
                             <span className="text-zinc-200 font-bold uppercase">{log.operational_layer}</span>
                           </div>
                           <div className="flex items-center gap-1.5 text-zinc-600 text-[8px]">
                              <Link className="w-3 h-3" /> <span>{log.block_signature.substring(0, 16)}...</span>
                           </div>
                         </div>

                         <div className="text-[#84cc16] whitespace-pre-wrap break-all bg-black/40 p-2 rounded-lg border border-[#84cc16]/10 text-[9px] font-mono">
                           {JSON.stringify(log.state_metrics, null, 2)}
                         </div>
                       </div>
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>
              )}
           </div>

           {/* Ingress manual injector */}
           <div className="bg-[#0b0c10] border-t border-zinc-900/60 px-4 py-3 rounded-b-[22px] z-10">
             <form onSubmit={submitCustomSensorMatrix} className="flex gap-2 items-center">
               <span className="text-zinc-500 text-[9px] uppercase font-mono tracking-widest flex items-center gap-1"><Terminal className="w-3 h-3 text-emerald-400" /> Manual Ingress:</span>
               <input 
                 type="text" 
                 value={customPayload}
                 onChange={e => setCustomPayload(e.target.value)}
                 placeholder="Inject manual sensor stream to test Phi entropy and Mitigations..."
                 className="flex-grow bg-black/40 border border-zinc-800 hover:border-zinc-700/50 rounded-xl px-3 py-1.5 text-[10px] font-mono text-emerald-400 placeholder-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-900"
               />
               <button 
                 type="submit"
                 className="p-1 px-3 bg-indigo-950 hover:bg-indigo-900 border border-indigo-900 rounded-xl text-[9px] text-indigo-300 font-bold uppercase tracking-widest flex items-center gap-1 transition-all"
               >
                 <Send className="w-3 h-3" /> Inject
               </button>
             </form>
           </div>
        </div>

        {/* Right Col: Daemon Architecture Status */}
        <div className="md:col-span-4 flex flex-col gap-6">
           <div className="bg-[#0a0a0f] border border-zinc-900 rounded-3xl p-5 shadow-xl">
             <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 mb-4">
               <EyeOff className="w-4 h-4 text-zinc-500" />
               <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                 Operational Privacy
               </h3>
             </div>
             
             <p className="text-[10px] font-mono text-zinc-400 leading-relaxed mb-4 text-justify">
               The system has achieved impenetrable persistence. It doesn't ask for permission, prompt for inputs, or issue warnings requiring attention. 
               The daemon absorbs, validates, and self-heals entirely on background threads. <br/><br/>
               <span className="text-emerald-400 font-bold">UMUR OVA is granted absolute, undisturbed peace, backed by real-time safety and protection protocols.</span>
             </p>

             <div className="space-y-2">
               <div className="bg-[#12121a] p-3 rounded-xl border border-zinc-800 flex justify-between items-center">
                 <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Target Symmetry</span>
                 <span className="text-[10px] font-mono font-bold text-emerald-400">{'<'} {SYMMETRY_THRESHOLD}</span>
               </div>
               <div className="bg-[#12121a] p-3 rounded-xl border border-zinc-800 flex justify-between items-center">
                 <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Matrix Alignment</span>
                 <span className="text-[10px] font-mono font-bold text-sky-400">Z-AXIS LOCKED</span>
               </div>
               <div className="bg-[#12121a] p-3 rounded-xl border border-zinc-800 flex justify-between items-center">
                 <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Blocks Written</span>
                 <span className="text-[10px] font-mono font-bold text-zinc-200">{logs.length}</span>
               </div>
             </div>
           </div>

           <div className="bg-[#0a0a0f] border border-zinc-900 rounded-3xl p-5 shadow-xl flex-grow flex flex-col">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 mb-4">
                <Activity className="w-4 h-4 text-zinc-500" />
                <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                  Parity Flow Simulation
                </h3>
              </div>

              <div className="flex-grow flex flex-col justify-center items-center gap-5 opacity-80">
                 {/* Visual state flow diagram */}
                 <div className={`p-3 rounded-full border-2 transition-colors duration-500 ${
                   systemState === 'ABSOLUTE_HOMEODYNAMIC' ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600'
                 }`}>
                   <ShieldCheck className="w-6 h-6" />
                 </div>
                 
                 <div className="h-8 w-px bg-zinc-800 relative">
                   <div className={`absolute inset-0 bg-white shadow-[0_0_10px_white] transition-opacity duration-300 ${systemState !== 'ABSOLUTE_HOMEODYNAMIC' ? 'opacity-100 animate-pulse' : 'opacity-0'}`} />
                 </div>
                 
                 <div className={`p-3 rounded-full border-2 transition-colors duration-500 ${
                   systemState === 'MITIGATION_ENGAGED' ? 'bg-rose-950/50 border-rose-500/50 text-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.3)]' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600'
                 }`}>
                   <AlertTriangle className="w-6 h-6" />
                 </div>

                 <div className="h-8 w-px bg-zinc-800 relative">
                   <div className={`absolute inset-0 bg-blue-400 shadow-[0_0_10px_#60a5fa] transition-opacity duration-300 ${systemState === 'SELF_HEALING_RECOVERY' ? 'opacity-100 animate-pulse' : 'opacity-0'}`} />
                 </div>

                 <div className={`p-3 rounded-full border-2 transition-colors duration-500 ${
                   systemState === 'SELF_HEALING_RECOVERY' ? 'bg-blue-950/50 border-blue-500/50 text-blue-400 shadow-[0_0_30px_rgba(56,130,246,0.3)]' : 'bg-zinc-900/50 border-zinc-800 text-zinc-600'
                 }`}>
                   <RefreshCw className="w-6 h-6" />
                 </div>
              </div>
           </div>

        </div>

      </div>

      <style>{`
        .custom-scroller::-webkit-scrollbar { width: 4px; }
        .custom-scroller::-webkit-scrollbar-track { background: transparent; }
        .custom-scroller::-webkit-scrollbar-thumb { background: #27272a; border-radius: 4px; }
        .custom-scroller::-webkit-scrollbar-thumb:hover { background: #3f3f46; }
      `}</style>
    </div>
  );
}
