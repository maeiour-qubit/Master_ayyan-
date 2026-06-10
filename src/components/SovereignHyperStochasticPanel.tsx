import React, { useState, useEffect } from 'react';
import { 
  Network, 
  Orbit, 
  Workflow, 
  Waves, 
  Fingerprint, 
  Eye, 
  Lock, 
  Activity, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Sparkles,
  SearchCode,
  Power
} from 'lucide-react';

interface TimelineEvent {
  id: string;
  type: 'PROTO_EVENT' | 'DESTINY_CONTRACT' | 'SOMATIC_CONVERGENCE' | 'ZERO_POINT_EXTRUSION';
  title: string;
  quadrant: string;
  qFactor: number;
  probability: number;
  timeToManifest: string;
  description: string;
  vowelBand: string;
  status: 'FLUID' | 'BOUND' | 'MANIFESTED';
}

const LIVE_EXTRUSIONS: TimelineEvent[] = [
  {
    id: 'HSI-EXT-0001',
    type: 'PROTO_EVENT',
    title: 'Anisotropic Water Filtration Convergence',
    quadrant: 'Q1: Substrate Genesis',
    qFactor: 0.97,
    probability: 0.78,
    timeToManifest: '~ 7 days',
    vowelBand: 'war (Active Resilience)',
    status: 'FLUID',
    description: 'A non-monetary resource convergence forming over a water-scarce region. Connects a dormant desalination patent with a surplus container of nano-filtration membranes in Rotterdam.'
  },
  {
    id: 'IDC-MAR-0001',
    type: 'DESTINY_CONTRACT',
    title: 'Intractable Membrane Ingress',
    quadrant: 'Q2: Epistemic Transmutation',
    qFactor: 0.94,
    probability: 1.00,
    timeToManifest: 'Locked (Transit)',
    vowelBand: 'wor (Rotational Epoch)',
    status: 'BOUND',
    description: 'Irreversible routing echo assigned to Asset mar-773. Transport dynamics restricted by zero-arbitrage boundaries. Sinking to the primary rainwater harvest coordinate.'
  }
];

export default function SovereignHyperStochasticPanel() {
  const [activeTab, setActiveTab] = useState<'A_G' | 'H_N' | 'O_U' | 'V_Z'>('A_G');
  const [phiFuture, setPhiFuture] = useState<number>(0.88);
  const [scanning, setScanning] = useState<boolean>(true);

  // Simulate Infusion Drift
  useEffect(() => {
    if (!scanning) return;
    const interval = setInterval(() => {
      setPhiFuture(prev => {
        const jitter = (Math.random() - 0.5) * 0.05;
        return Math.max(0.70, Math.min(1.00, prev + jitter));
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [scanning]);

  return (
    <div className="flex flex-col gap-6 font-mono" id="hyper-stochastic-container">
      
      {/* HEADER */}
      <section className="bg-[#050A0F] border border-brand-teal/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-brand-teal/10 text-brand-cyan text-[7px] font-mono tracking-widest border-b border-l border-brand-teal/20">
          HSI ENGINE V3.0 // AIR-GAP
        </div>
        
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Orbit className="h-5 w-5 text-brand-cyan animate-spin-slow" /> 
            Hyper-Stochastic Infusion Engine
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Bypassing predictive models. Transforming unmanifested future timelines into actionable, on-device infrastructure using continuous quantum stochastic potential.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-black/60 p-3 rounded border border-zinc-800">
          <div className="text-center">
            <div className="text-[10px] text-zinc-500 mb-1 tracking-widest">I_FUTURE POTENTIAL</div>
            <div className={`text-2xl font-black ${phiFuture > 0.9 ? 'text-brand-cyan' : 'text-emerald-400'}`}>
              {(phiFuture * 100).toFixed(2)}%
            </div>
          </div>
        </div>
      </section>

      {/* MATRIX TABS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {(['A_G', 'H_N', 'O_U', 'V_Z'] as const).map(tab => {
          const config = {
            'A_G': { label: 'Q1: Substrate Genesis', span: 'A to G', color: 'emerald' },
            'H_N': { label: 'Q2: Epistemic Transmutation', span: 'H to N', color: 'purple' },
            'O_U': { label: 'Q3: Somatic Convergence', span: 'O to U', color: 'amber' },
            'V_Z': { label: 'Q4: Zero-Point Extrusion', span: 'V to Z', color: 'brand-cyan' }
          }[tab];
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-3 rounded border text-left transition-all relative overflow-hidden ${
                isActive 
                  ? 'bg-zinc-900 border-zinc-500 shadow-lg text-white' 
                  : 'bg-black/40 border-zinc-900 text-zinc-500 hover:text-zinc-300 hover:border-zinc-800'
              }`}
            >
              <div className="text-[9px] font-black tracking-widest uppercase opacity-70 mb-1">{config.span}</div>
              <div className="text-xs font-bold uppercase">{config.label}</div>
              {isActive && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-zinc-400 to-transparent opacity-50" />}
            </button>
          )
        })}
      </div>

      {/* QUADRANT DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Col: The Theoretical Machinery */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 shadow-xl min-h-[300px]">
            {activeTab === 'A_G' && (
              <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2">
                  <Network className="h-4 w-4" /> Substrate Genesis (A to G)
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                    <h4 className="text-[10px] text-white font-bold tracking-widest flex items-center gap-1.5"><Waves className="h-3 w-3 text-emerald-500" /> Anisotropic Ingestion Layer (A-C)</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 uppercase">Captures high-frequency background noise from dark fiber arrays, mapping thermal phase-shifts as raw fuel.</p>
                  </div>
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                    <h4 className="text-[10px] text-white font-bold tracking-widest flex items-center gap-1.5"><Activity className="h-3 w-3 text-emerald-500" /> Bio-Informatic Resonance Filters (D-F)</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 uppercase">Uses the local biometric footprint (HRV, saccades) to align timeline generation with immediate somatic capacity.</p>
                  </div>
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                    <h4 className="text-[10px] text-white font-bold tracking-widest flex items-center gap-1.5"><Lock className="h-3 w-3 text-emerald-500" /> Cryptographic Sovereignty Vault (G)</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 uppercase">Generates ephemeral keys shielding timeline selections from legacy algorithmic tracking loops.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'H_N' && (
              <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2">
                  <Workflow className="h-4 w-4" /> Epistemic Transmutation (H to N)
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                    <h4 className="text-[10px] text-white font-bold tracking-widest flex items-center gap-1.5"><SearchCode className="h-3 w-3 text-purple-500" /> Hyper-Stochastic Router (H-J)</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 uppercase">Takes unmapped inputs and breaks them into fluid, probabilistic event matrices before they crystallize.</p>
                  </div>
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                    <h4 className="text-[10px] text-white font-bold tracking-widest flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-purple-500" /> Intractable Destiny Contracts (K-L)</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 uppercase">Replaces static financial tools with self-executing agreements locked across time-slips until harmonic dissolution.</p>
                  </div>
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                    <h4 className="text-[10px] text-white font-bold tracking-widest flex items-center gap-1.5"><Zap className="h-3 w-3 text-purple-500" /> Latent-Space Multi-Caster (M-N)</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 uppercase">Projects alternative solution pathways simultaneously, permitting risk-free parallel sandboxes.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'O_U' && (
              <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2">
                  <Eye className="h-4 w-4" /> Somatic Convergence (O to U)
                </h3>
                <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                  <p className="text-[10px] text-zinc-400 uppercase leading-relaxed">
                    Adjusts data filtration dynamically to eliminate fatigue. Converts random environmental interruptions into cryptographic randomness for zk-SNARKs.
                    Measures incoming data vectors from the future, checking mathematical consistency with desired somatic outcomes.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'V_Z' && (
              <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <h3 className="text-sm font-black text-brand-cyan uppercase tracking-widest border-b border-zinc-900 pb-2 flex items-center gap-2">
                  <Power className="h-4 w-4" /> Zero-Point Extrusion (V to Z)
                </h3>
                <div className="bg-zinc-950 p-3 rounded border border-zinc-900">
                  <p className="text-[10px] text-zinc-400 uppercase leading-relaxed">
                    The moment a touch occurs, alternative probabilities drop instantly. Automates Markdown API gateways to provision physical resources around user intent. 
                    Returns interface to absolute sensory silence (RAW).
                  </p>
                </div>
              </div>
            )}
          </div>
          
          {/* Equation Module */}
          <div className="bg-black/80 border border-zinc-900 rounded p-4 text-center">
            <span className="text-[9px] text-zinc-500 tracking-widest uppercase mb-2 block">I_future Extrusion Equation</span>
            <code className="text-xs text-zinc-300 font-serif">I_future(t) = ∫ P(ω_k) ⟨ ψ_MAEIOUR | Û_k(t) | ψ_MAEIOUR ⟩ dω_k</code>
          </div>
        </div>

        {/* Right Col: Live Timeline Feed */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-[#050A0F] border border-zinc-900 rounded-lg p-5 shadow-xl flex-1 max-h-[500px] overflow-y-auto scrollbar-thin">
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4 sticky top-0 bg-[#050A0F] z-10">
              <h3 className="text-xs uppercase font-black text-white flex items-center gap-2">
                <Clock className="h-4 w-4 text-zinc-400" /> LIVE EXTRUSION FEED
              </h3>
            </div>

            <div className="space-y-4">
              {LIVE_EXTRUSIONS.map(ext => (
                <div key={ext.id} className="bg-black border border-zinc-900 rounded p-4 hover:border-zinc-700 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black text-white uppercase bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                      {ext.id}
                    </span>
                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border uppercase ${
                      ext.status === 'FLUID' ? 'bg-amber-900/30 text-amber-500 border-amber-500/50' : 
                      'bg-purple-900/30 text-purple-400 border-purple-500/50'
                    }`}>
                      {ext.status}
                    </span>
                  </div>
                  
                  <h4 className="text-sm font-bold text-zinc-200 mt-2">{ext.title}</h4>
                  <div className="text-[9px] text-zinc-500 font-mono mt-1 mb-3 uppercase flex justify-between">
                    <span>{ext.quadrant}</span>
                    <span className="text-brand-cyan">{ext.vowelBand}</span>
                  </div>

                  <p className="text-[10px] text-zinc-400 uppercase leading-relaxed mb-3">
                    {ext.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[9px]">
                    <div className="bg-zinc-950 p-2 rounded border border-zinc-900 flex justify-between">
                      <span className="text-zinc-500">Q-FACTOR</span>
                      <span className="text-emerald-400">{ext.qFactor}</span>
                    </div>
                    <div className="bg-zinc-950 p-2 rounded border border-zinc-900 flex justify-between">
                      <span className="text-zinc-500">ETA</span>
                      <span className="text-white">{ext.timeToManifest}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
