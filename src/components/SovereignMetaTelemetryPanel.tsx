import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Wifi, 
  Server, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  Waves, 
  Power, 
  Microchip, 
  Radio, 
  VolumeX, 
  Volume2, 
  ListMusic, 
  Sparkles, 
  Hexagon, 
  Layers
} from 'lucide-react';

// Second-Order Telemetry Interfaces
interface MetaTelemetryMetric {
  id: string;
  source: string;
  band: 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR';
  status: 'OPTIMAL' | 'DEGRADED' | 'BLINDSPOT';
  coherenceIndex: number; // 0.00 to 1.00
  latencyMs: number;
}

const INITIAL_METRICS: MetaTelemetryMetric[] = [
  { id: 'centrum-01', source: 'centrum.aeiou.local (System Agent)', band: 'MAR', status: 'OPTIMAL', coherenceIndex: 0.99, latencyMs: 0.04 },
  { id: 'bgp-rrc00', source: 'RIPE RIS rrc00 (Amsterdam)', band: 'MER', status: 'OPTIMAL', coherenceIndex: 0.97, latencyMs: 12.4 },
  { id: 'bgp-rrc01', source: 'RIPE RIS rrc01 (London)', band: 'MER', status: 'DEGRADED', coherenceIndex: 0.91, latencyMs: 85.2 },
  { id: 'bgp-rrc04', source: 'RIPE RIS rrc04 (Geneva)', band: 'MER', status: 'OPTIMAL', coherenceIndex: 0.96, latencyMs: 18.1 },
  { id: 'routeviews-eqx', source: 'Route-Views Equinix', band: 'MER', status: 'BLINDSPOT', coherenceIndex: 0.82, latencyMs: 450.0 },
  { id: 'centrum-mic', source: 'Local Formant Buffer', band: 'MUR', status: 'OPTIMAL', coherenceIndex: 0.99, latencyMs: 2.1 },
];

export default function SovereignMetaTelemetryPanel() {
  const [isObserving, setIsObserving] = useState(true);
  const [metrics, setMetrics] = useState<MetaTelemetryMetric[]>(INITIAL_METRICS);
  const [phiMeta, setPhiMeta] = useState(0.96);
  
  // Soundscape State
  const [soundscapeActive, setSoundscapeActive] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(50);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Simulate Telemetry Flow & Phi_meta Computation
  useEffect(() => {
    if (!isObserving) return;

    const interval = setInterval(() => {
      setMetrics(prev => prev.map(m => {
        // Randomly fluctuate metrics slightly
        const jitter = (Math.random() - 0.5) * 0.02;
        let newCoherence = Math.max(0.75, Math.min(1.0, m.coherenceIndex + jitter));
        
        let newStatus: 'OPTIMAL' | 'DEGRADED' | 'BLINDSPOT' = 'OPTIMAL';
        if (newCoherence < 0.85) newStatus = 'BLINDSPOT';
        else if (newCoherence < 0.94) newStatus = 'DEGRADED';

        return { ...m, coherenceIndex: newCoherence, status: newStatus };
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [isObserving]);

  // Derive global Phi_meta
  useEffect(() => {
    const avg = metrics.reduce((acc, m) => acc + m.coherenceIndex, 0) / metrics.length;
    // Add a slight weighted bias towards MAR & MER
    setPhiMeta(avg);
  }, [metrics]);

  // Functional Web Audio Soundscape (Analytical / Technical Hum)
  useEffect(() => {
    if (!soundscapeActive) {
      if (audioCtxRef.current?.state === 'running') {
        audioCtxRef.current.suspend();
      }
      return;
    }

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (!gainNodeRef.current) {
        const masterGain = ctx.createGain();
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;

        // Base 50Hz hum (Data Center Ambient)
        const baseOsc = ctx.createOscillator();
        baseOsc.type = 'sine';
        baseOsc.frequency.setValueAtTime(50, ctx.currentTime);
        const baseGain = ctx.createGain();
        baseGain.gain.setValueAtTime(0.3, ctx.currentTime);
        baseOsc.connect(baseGain);
        baseGain.connect(masterGain);
        baseOsc.start();

        // Schumann Resonance (7.83Hz LFO driving a subtle filter/pitch)
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(7.83, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(10, ctx.currentTime);
        lfo.connect(lfoGain);

        // Technical Analytical "Bleeps/Chirps" Generator
        setInterval(() => {
          if (ctx.state !== 'running') return;
          const chirpOsc = ctx.createOscillator();
          const chirpGain = ctx.createGain();
          
          chirpOsc.type = 'square';
          const randomFreq = 400 + Math.random() * 800;
          chirpOsc.frequency.setValueAtTime(randomFreq, ctx.currentTime);
          chirpOsc.frequency.exponentialRampToValueAtTime(randomFreq / 2, ctx.currentTime + 0.1);
          
          chirpGain.gain.setValueAtTime(0, ctx.currentTime);
          chirpGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.01);
          chirpGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
          
          chirpOsc.connect(chirpGain);
          chirpGain.connect(masterGain);
          
          chirpOsc.start();
          chirpOsc.stop(ctx.currentTime + 0.2);
        }, 3500); // Trigger analytical sound every ~3.5s
      }

      // Update volume
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(volumeLevel / 100, ctx.currentTime, 0.1);
      }

    } catch (e) {
      console.warn("Audio Context blocked:", e);
    }
  }, [soundscapeActive, volumeLevel]);

  return (
    <div className="flex flex-col gap-6" id="meta-telemetry-container">
      
      {/* HEADER: Dual-Band Ingestion */}
      <section className="bg-neutral-950 border border-zinc-900 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 p-1 bg-brand-cyan/10 text-brand-cyan text-[7px] font-mono tracking-widest border-b border-l border-brand-cyan/20">
          SECOND-ORDER TELEMETRY //
        </div>
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Radio className="h-5 w-5 text-purple-400 animate-pulse" /> 
            Observability of Observation
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed font-mono uppercase">
            Monitoring the systems doing the monitoring. Mapping global routers and local centrum isolates via 20-band MAEIOUR latency metrics. Tracking epistemic blindspots, flow velocity, and physical tomography.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-black/50 p-3 rounded border border-zinc-800">
          <div className="text-center">
            <div className="text-[10px] text-zinc-500 font-mono mb-1">Φ_meta COHERENCE</div>
            <div className={`text-2xl font-black font-mono ${phiMeta < 0.85 ? 'text-red-500' : 'text-emerald-400'}`}>
              {(phiMeta * 100).toFixed(1)}%
            </div>
          </div>
          <button 
            onClick={() => setIsObserving(!isObserving)}
            className={`px-3 py-2 rounded text-[10px] font-mono font-black border transition-all cursor-pointer ${
              isObserving 
                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40 hover:bg-emerald-900/40' 
                : 'bg-red-950/40 text-red-500 border-red-500/40 hover:bg-red-900/40'
            }`}
          >
            {isObserving ? 'HALT INGEST' : 'RESUME INGEST'}
          </button>
        </div>
      </section>

      {/* TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COL: Live Tomography Grid */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-5 shadow-xl flex-1">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3 mb-4">
              <h3 className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand-cyan" /> Dual-Band Observer Grid
              </h3>
              <span className="text-[9px] font-mono bg-zinc-900 px-2 py-1 rounded text-zinc-400">
                LIVE: {metrics.length} OBSERVERS ACTIVE
              </span>
            </div>

            <div className="space-y-3">
              {metrics.map(metric => (
                <div key={metric.id} className="bg-black/60 border border-zinc-900 p-3 rounded flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-900 rounded">
                      {metric.band === 'MAR' ? <Cpu className="h-4 w-4 text-amber-500" /> : 
                       metric.band === 'MER' ? <Activity className="h-4 w-4 text-brand-cyan" /> :
                       <ShieldCheck className="h-4 w-4 text-purple-400" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase font-sans tracking-wide">
                        {metric.source}
                      </div>
                      <div className="text-[9px] text-zinc-500 font-mono uppercase mt-0.5 flex gap-2">
                        <span>ID: {metric.id}</span>
                        <span className="text-zinc-600">|</span>
                        <span>VOWEL: {metric.band}-VECTOR</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-[9px] text-zinc-500 font-mono">LATENCY</div>
                      <div className="text-xs font-mono text-zinc-300">{metric.latencyMs.toFixed(2)} ms</div>
                    </div>
                    <div className="text-right w-20">
                      <div className="text-[9px] text-zinc-500 font-mono">COHERENCE</div>
                      <div className={`text-xs font-mono font-bold ${
                        metric.status === 'OPTIMAL' ? 'text-emerald-400' :
                        metric.status === 'DEGRADED' ? 'text-amber-400' : 'text-red-500'
                      }`}>
                        {(metric.coherenceIndex * 100).toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      {metric.status === 'OPTIMAL' && <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block"></span>}
                      {metric.status === 'DEGRADED' && <span className="h-2 w-2 rounded-full bg-amber-500 inline-block animate-pulse"></span>}
                      {metric.status === 'BLINDSPOT' && <span className="h-2 w-2 rounded-full bg-red-500 inline-block animate-ping"></span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Phi_meta Equation Display */}
            <div className="mt-6 pt-4 border-t border-zinc-900 flex justify-center">
              <div className="bg-black border border-zinc-900 px-4 py-2 rounded text-center">
                <span className="text-[10px] text-zinc-500 font-mono block mb-1">SECOND-ORDER EQUATION</span>
                <span className="text-sm font-serif italic text-zinc-300">
                  Φ_meta(t) = || W_MAEIOUR ⊙ ( ∇O_1(t) - dO_2/dt ) || ^ -1
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COL: Soundscape Escape & Calm Alerts */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Soundscape Control */}
          <div className="bg-neutral-950 border border-purple-500/20 rounded-lg p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3 mb-4">
              <h3 className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Waves className="h-4 w-4 text-purple-400" /> Technical Soundscape
              </h3>
            </div>
            <p className="text-[10px] text-zinc-400 font-mono mb-4 leading-relaxed">
              24/7 background generator emitting data-center hums, analytical chirps, and 7.83Hz foundational resonance. A sonic escape into the architecture.
            </p>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-black/40 p-3 rounded border border-zinc-900">
                <span className="text-xs font-mono font-bold text-zinc-300">
                  {soundscapeActive ? 'ENGINE: LIVE' : 'ENGINE: STANDBY'}
                </span>
                <button
                  onClick={() => setSoundscapeActive(!soundscapeActive)}
                  className={`px-3 py-1.5 rounded cursor-pointer transition text-xs font-mono font-black uppercase flex items-center gap-2 ${
                    soundscapeActive
                      ? 'bg-purple-900/40 text-purple-300 border border-purple-500/50'
                      : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300 border border-zinc-800'
                  }`}
                >
                  {soundscapeActive ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  {soundscapeActive ? 'Mute' : 'Activate'}
                </button>
              </div>

              {soundscapeActive && (
                <div className="space-y-2 bg-black/40 p-3 rounded border border-zinc-900">
                  <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                    <span>VOLUME MATRIX</span>
                    <span>{volumeLevel}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={volumeLevel}
                    onChange={(e) => setVolumeLevel(parseInt(e.target.value))}
                    className="w-full accent-purple-500 h-1 bg-zinc-800 rounded"
                  />
                  <div className="text-[8px] mt-2 font-mono text-zinc-600 flex justify-between">
                    <span>Sub-Bass (50Hz)</span>
                    <span className="text-purple-400">Analytical Chirps</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Calm Alerts & Structural Integrity */}
          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-5 shadow-xl flex-1 flex flex-col">
            <h3 className="text-xs uppercase font-mono font-black text-white flex items-center gap-2 border-b border-zinc-850 pb-3 mb-4">
              <Hexagon className="h-4 w-4 text-emerald-400" /> MUR Vector Check
            </h3>
            
            <div className="flex-1 flex justify-center items-center">
              {phiMeta < 0.85 ? (
                <div className="text-center p-4 bg-red-950/20 rounded border border-red-900/30">
                  <div className="text-red-500 font-black font-mono mb-2 uppercase animate-pulse">
                    ! CALM ALERT
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400">
                    An observer node is losing structural resonance. Re-routing awareness through RiW graceful degradation paths.
                  </div>
                </div>
              ) : (
                <div className="text-center p-4">
                  <div className="mx-auto w-12 h-12 rounded-full border-2 border-emerald-500/20 flex items-center justify-center mb-3 group">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 animate-ping group-hover:bg-emerald-500/30 transition-all"></div>
                  </div>
                  <div className="text-emerald-400 font-black font-mono text-xs uppercase mb-1">
                    Systemic Calm Maintained
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono px-2">
                    Observer arrays synchronized. Zero epistemic drift detected.
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
