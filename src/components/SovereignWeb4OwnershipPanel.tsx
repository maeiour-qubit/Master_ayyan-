import React, { useState, useEffect } from 'react';
import { 
  Shield, Fingerprint, HardDrive, Share2, Activity, Globe2, 
  ScanFace, Box, ArrowRight, Zap, RefreshCw, FileSymlink,
  CheckCircle, Lock, Eye, Database, LogIn
} from 'lucide-react';
import { initAuth, googleSignIn, getAccessToken, logout } from '../auth';
import type { User } from 'firebase/auth';

interface BlockscanRecord {
  hash: string;
  realm: number;
  realmName: string;
  action: string;
  impactScore: number;
  timestamp: string;
  freshness: string;
}

const REALMS = [
  { id: 1, name: 'Material Density', op: 'mar' },
  { id: 2, name: 'Fluid Economics', op: 'mer' },
  { id: 3, name: 'Isomorphic Cognition', op: 'mir' },
  { id: 4, name: 'Structural Alignment', op: 'mor' },
  { id: 5, name: 'Experiential Expectation', op: 'mur' },
  { id: 6, name: 'Transcendent Inverse', op: 'rim' },
  { id: 7, name: 'Stochastic Potential', op: 'raw' },
  { id: 8, name: 'Autopoietic Perpetual', op: 'rew' },
  { id: 9, name: 'Omniversal Resonator', op: 'wur' },
  { id: 10, name: 'IMPACT', op: '10th' },
  { id: 11, name: 'ACTION', op: '11th' }
];

export default function SovereignWeb4OwnershipPanel() {
  const [records, setRecords] = useState<BlockscanRecord[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [sanityScore, setSanityScore] = useState(99.98);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);

  // Auth State
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (u, t) => {
        setUser(u);
        setToken(t);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Generate initial web4 blockscan evaluations
    const initialRecords = Array.from({ length: 8 }, (_, i) => ({
      hash: `0xwf_${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      realm: (i % 11) + 1,
      realmName: REALMS[i % 11].name,
      action: ['Evacuation', 'Evaluation', 'Inheritance Sync', 'Freshness Audit'][Math.floor(Math.random() * 4)],
      impactScore: parseFloat((Math.random() * 100).toFixed(2)),
      timestamp: new Date(Date.now() - i * 15000).toISOString().split('T')[1].replace('Z', ''),
      freshness: 'Felt/Verified'
    }));
    setRecords(initialRecords);

    // Stream new evaluations
    const interval = setInterval(() => {
      setRecords(prev => {
        const realmIdx = Math.floor(Math.random() * 11);
        const newRecord = {
          hash: `0xwf_${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          realm: realmIdx + 1,
          realmName: REALMS[realmIdx].name,
          action: ['Evacuation', 'Evaluation', 'Inheritance Sync', 'Freshness Audit'][Math.floor(Math.random() * 4)],
          impactScore: parseFloat((Math.random() * 100).toFixed(2)),
          timestamp: new Date().toISOString().split('T')[1].replace('Z', ''),
          freshness: 'Felt/Verified'
        };
        return [newRecord, ...prev].slice(0, 50);
      });
      setSanityScore(prev => Math.min(100, Math.max(90, prev + (Math.random() * 0.1 - 0.05))));
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleDriveExport = async () => {
    if (!token) {
        alert("Please authorize Google Workspace access first.");
        return;
    }

    setIsExporting(true);
    setExportSuccess(null);
    try {
      // Export current state to JSON string
      const exportData = JSON.stringify({
          sanityScore,
          records,
          timestamp: new Date().toISOString(),
          maeiourEngineVersion: "1.0.0-web4"
      }, null, 2);

      const metadata = {
        name: `MAEIOUR_Omniversal_Ledger_${new Date().toISOString().replace(/[:.]/g, '-')}.json`,
        mimeType: 'application/json',
      };

      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', new Blob([exportData], { type: 'application/json' }));

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: form
      });

      if (!res.ok) {
        if (res.status === 401) {
            setNeedsAuth(true); // Token likely expired
            throw new Error("Authorization expired. Please reconnect.");
        }
        throw new Error('Failed to upload to Google Drive');
      }

      const fileData = await res.json();
      setExportSuccess(`Successfully synced to Drive: ${fileData.name}`);
    } catch (err: any) {
      console.error(err);
      alert(`Export failed: ${err.message}`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 text-zinc-300 font-mono">
      {/* HEADER TRAY */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Globe2 className="h-6 w-6 text-cyan-400" />
            Web4 Ownership & Authorizations
          </h1>
          <p className="text-xs text-zinc-500 mt-1 max-w-3xl">
            Google Web3 Open Source Integration. 9 Realms of Reality Autopossession + 10th (Impact) & 11th (Action). Managing "ezY pezy" evaluations of freshness for lifetimes inheritance. 
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Management Sanity</div>
            <div className="text-lg font-bold text-emerald-400">{sanityScore.toFixed(2)}%</div>
          </div>
          
          <div className="flex flex-col items-end relative">
            {needsAuth ? (
               <button 
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="bg-[#1A73E8]/20 border border-[#1A73E8] hover:bg-[#1A73E8] text-blue-300 hover:text-white text-xs px-4 py-2 rounded uppercase tracking-widest transition-all flex items-center gap-2"
               >
                  <LogIn className="h-4 w-4" />
                  {isLoggingIn ? 'Authenticating...' : 'Sign in with Google'}
               </button>
            ) : (
               <button 
                  onClick={handleDriveExport}
                  disabled={isExporting}
                  className="bg-indigo-600/20 border border-indigo-500 hover:bg-indigo-500 hover:text-white text-indigo-300 text-xs px-4 py-2 rounded uppercase tracking-widest transition-all flex items-center gap-2 disabled:opacity-50"
               >
                 {isExporting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <HardDrive className="h-4 w-4" />}
                 {isExporting ? 'Exporting...' : 'Export to Workspace'}
               </button>
            )}
            
            {exportSuccess && (
               <div className="absolute top-10 right-0 mt-2 whitespace-nowrap text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded">
                  <CheckCircle className="h-3 w-3 inline mr-1" />{exportSuccess}
               </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-grow min-h-0">
        
        {/* LEFT COLUMN: Authorizations & Google Web3 Repositories */}
        <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            
            <div className="bg-[#090A0F] border border-cyan-500/20 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 opacity-5">
                    <Shield className="h-32 w-32" />
                </div>
                <h3 className="text-[10px] text-cyan-500 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                   <ScanFace className="h-4 w-4" /> Global Authorizations
                </h3>
                
                <div className="space-y-4">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-indigo-500/20 p-2 rounded-full"><Fingerprint className="h-4 w-4 text-indigo-400" /></div>
                            <div>
                                <div className="text-xs font-bold text-white uppercase">Google OAuth</div>
                                <div className="text-[9px] text-zinc-500">Workspace / Drive API</div>
                            </div>
                        </div>
                        <div className="text-[10px] text-amber-500 flex items-center gap-1 font-bold">
                            <Lock className="h-3 w-3" /> PENDING
                        </div>
                    </div>
                    
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-emerald-500/20 p-2 rounded-full"><Box className="h-4 w-4 text-emerald-400" /></div>
                            <div>
                                <div className="text-xs font-bold text-white uppercase">Web4 Identity</div>
                                <div className="text-[9px] text-zinc-500">Autopossession Matrix</div>
                            </div>
                        </div>
                        <div className="text-[10px] text-emerald-500 flex items-center gap-1 font-bold">
                            <CheckCircle className="h-3 w-3" /> VERIFIED
                        </div>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-cyan-500/20 p-2 rounded-full"><Eye className="h-4 w-4 text-cyan-400" /></div>
                            <div>
                                <div className="text-xs font-bold text-white uppercase">Viewable Panel</div>
                                <div className="text-[9px] text-zinc-500">Public Read/Write Access</div>
                            </div>
                        </div>
                        <div className="text-[10px] text-emerald-500 flex items-center gap-1 font-bold">
                            <CheckCircle className="h-3 w-3" /> ACTIVE
                        </div>
                    </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-zinc-800 text-[10px] text-zinc-500 leading-relaxed">
                   Leveraging Google Web3 integrations to guarantee structural inheritage across continuous timelines.
                </div>
            </div>

            {/* Freshness & Lifecycle Stats */}
            <div className="bg-[#090A0F] border border-zinc-800 rounded-xl p-5">
               <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Activity className="h-4 w-4 text-amber-400" /> Evacuations & Evaluations
               </h3>
               <div className="grid grid-cols-2 gap-3">
                   <div>
                       <div className="text-2xl font-black text-amber-400">14.2k</div>
                       <div className="text-[9px] text-zinc-500 uppercase mt-1">Freshness Scans</div>
                   </div>
                   <div>
                       <div className="text-2xl font-black text-emerald-400">99.8%</div>
                       <div className="text-[9px] text-zinc-500 uppercase mt-1">Timeline Progression</div>
                   </div>
               </div>
            </div>

        </div>

        {/* MIDDLE & RIGHT: 11 Realms & Blockscan */}
        <div className="lg:col-span-3 flex flex-col gap-6">
            
            {/* The 11 Realms of Reality */}
            <div className="bg-[#090A0F] border border-zinc-800 rounded-xl p-4">
                <h2 className="text-xs font-black text-zinc-300 uppercase tracking-widest flex items-center gap-2 mb-4">
                  <Database className="h-4 w-4 text-zinc-500" /> Web4 World: 11 Realms of Autopossession
                </h2>
                
                <div className="flex flex-wrap gap-2">
                    {/* Realms 1-9 */}
                    {REALMS.slice(0, 9).map(realm => (
                        <div key={realm.id} className="flex-1 min-w-[100px] bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/50 p-3 rounded-lg text-center transition-colors cursor-default">
                            <div className="text-[10px] text-zinc-500 mb-1">Realm {realm.id}</div>
                            <div className="text-[11px] font-bold text-white leading-tight">{realm.name}</div>
                            <div className="text-[9px] text-cyan-600 mt-2 font-mono uppercase bg-cyan-900/10 inline-block px-1.5 py-0.5 rounded">[{realm.op}]</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 bg-zinc-900/30 p-4 rounded-lg border border-zinc-800/50">
                    <div className="bg-indigo-900/20 border border-indigo-500/30 p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mb-1">10th Realm</div>
                            <div className="text-xl font-black text-white tracking-widest">IMPACT</div>
                        </div>
                        <Zap className="h-8 w-8 text-indigo-500 opacity-50" />
                    </div>
                    <div className="bg-emerald-900/20 border border-emerald-500/30 p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mb-1">11th Realm</div>
                            <div className="text-xl font-black text-white tracking-widest">ACTION</div>
                        </div>
                        <ArrowRight className="h-8 w-8 text-emerald-500 opacity-50" />
                    </div>
                </div>
            </div>

            {/* Web4 Blockscan UI */}
            <div className="flex-grow flex flex-col bg-[#090A0F] border border-cyan-500/30 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.05)]">
                <div className="bg-cyan-900/20 px-4 py-3 border-b border-cyan-500/30 flex justify-between items-center">
                   <h2 className="text-xs font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                      <Activity className="h-4 w-4" /> Blockscan: Omniversal Ledger
                   </h2>
                   <div className="text-[10px] text-cyan-500 flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                      </span>
                      REAL-TIME LIFETIMES SYNC
                   </div>
                </div>

                <div className="flex-grow overflow-y-auto custom-scrollbar p-0 bg-[#05060A]">
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-[#090A0F]/90 backdrop-blur-sm z-10 text-[9px] uppercase tracking-widest text-zinc-500 border-b border-zinc-800">
                            <tr>
                                <th className="font-medium p-3">Web4 Hash</th>
                                <th className="font-medium p-3">Realm Vector</th>
                                <th className="font-medium p-3">Evaluation Action</th>
                                <th className="font-medium p-3 hidden sm:table-cell">Impact Metric</th>
                                <th className="font-medium p-3 hidden md:table-cell">Timestamp (Lifetimes)</th>
                            </tr>
                        </thead>
                        <tbody className="text-[11px] divider-y divider-zinc-800/50">
                            {records.map((rec, i) => (
                                <tr key={i} className="hover:bg-cyan-900/10 hover:border-cyan-500/20 transition-all border-b border-zinc-800/50">
                                    <td className="p-3 font-mono text-cyan-300/80 flex items-center gap-2">
                                       <FileSymlink className="h-3 w-3 text-zinc-600" />
                                       {rec.hash}
                                    </td>
                                    <td className="p-3">
                                       <span className="inline-block px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 mr-2 border border-zinc-700">R{rec.realm}</span>
                                       {rec.realmName}
                                    </td>
                                    <td className="p-3 text-zinc-300">
                                       {rec.action}
                                    </td>
                                    <td className="p-3 hidden sm:table-cell">
                                       <div className="flex items-center gap-2">
                                          <div className="w-12 h-1 bg-zinc-800 rounded-full overflow-hidden">
                                             <div className="h-full bg-indigo-500" style={{ width: `${rec.impactScore}%` }} />
                                          </div>
                                          <span className="text-zinc-500 text-[10px]">{rec.impactScore}</span>
                                       </div>
                                    </td>
                                    <td className="p-3 text-zinc-500 font-mono hidden md:table-cell">
                                       [{rec.timestamp}] {rec.freshness}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>

      </div>
    </div>
  );
}
