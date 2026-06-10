import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Volume2, 
  EyeOff, 
  Activity, 
  Zap, 
  Infinity as InfinityIcon, 
  Compass, 
  Waves, 
  Sliders, 
  Radio, 
  Flame, 
  Eye, 
  Gauge, 
  AlertTriangle,
  Play,
  RotateCcw
} from 'lucide-react';

export default function AutopoieticOsPanel() {
  // Common states
  const [activeSubSection, setActiveSubSection] = useState<'ZERO' | 'FREQUENCY' | 'LOCUS' | 'CODEX'>('CODEX');

  // I. ZERO-FOOTPRINT STATE
  const [daemonActive, setDaemonActive] = useState(true);
  const [entropyLevel, setEntropyLevel] = useState(5.4); // out of 100%
  const [sandboxMemory, setSandboxMemory] = useState(44); // MB used
  const [zeroLogs, setZeroLogs] = useState<string[]>([
    '-- Silent virtualization daemon mapped over kernel space [0.0.0.0]',
    '-- Entropy handler diverted to secure asynchronous playground sandbox',
    '-- Decayed variables cleaned: -0.0152% baseline drift',
    '-- Zero-footprint routing active. No audit trail footprint recorded.'
  ]);

  // II. FREQUENCY SYNTHESIS STATE
  const [freqSound, setFreqSound] = useState(48); // slider %
  const [freqLight, setFreqLight] = useState(65); // slider %
  const [freqSemantic, setFreqSemantic] = useState(82); // slider %
  const [activeHarmonizerTone, setActiveHarmonizerTone] = useState<'HUM' | 'CHIME' | 'RESONANCE'>('HUM');
  const [isPlayingSynth, setIsPlayingSynth] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // III. ANTICIPATORY LOCUS CONTROL
  const [autoHealActive, setAutoHealActive] = useState(true);
  const [lastInterception, setLastInterception] = useState('Dampening high-frequency ripple on Slot #12');
  const [locusStatus, setLocusStatus] = useState('STEADY // ALIGNED');
  const [interceptionLogs, setInterceptionLogs] = useState<string[]>([
    'Interception #0852: Tectonic tension on M15 absorbed silenty by -0.4dB Grounder.',
    'Interception #0853: Corrected phase drift on slot #4 before system alert triggered.',
    'Interception #0854: Neutralized thermal dispersion in capacitor unit Mer-9.',
    'Interception #0855: Re-stabilized MAEIOUR key rotation after external request.'
  ]);

  // I. Zero Footprint Loop: simulated entropy decay virtualization
  useEffect(() => {
    if (!daemonActive) return;
    const interval = setInterval(() => {
      // Simulate minor entropy changes or random cleanup
      setEntropyLevel(prev => {
        const drift = Math.random() * 0.4 - 0.22; // naturally decaying/cleared
        const next = Math.max(0.1, Math.min(12, prev + drift));
        return parseFloat(next.toFixed(2));
      });

      setSandboxMemory(prev => {
        const drift = Math.floor(Math.random() * 3) - 1;
        return Math.max(30, Math.min(120, prev + drift));
      });

      // Spawn safe daemon messages
      setZeroLogs(prev => {
        const cleanUps = [
          'Virtual sandbox reclaimed stale context pointer.',
          'Decayed registry handle virtualized and recycled.',
          'Asynchronous playground successfully purged entropy buildup.',
          'B.U.R.N. background loop: routing resource exhaustion through secure RAM trap.'
        ];
        const randomMsg = cleanUps[Math.floor(Math.random() * cleanUps.length)];
        const timestamp = new Date().toUTCString().slice(17, 25);
        return [`[${timestamp}] DEPLOYED DAEMON: ${randomMsg}`, ...prev].slice(0, 20);
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [daemonActive]);

  // II. Multi-Modal Canvas Visualizer Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const draw = () => {
      canvas.width = canvas.parentElement?.clientWidth || 400;
      canvas.height = 120;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw starry ambient nodes
      ctx.fillStyle = 'rgba(102, 252, 241, 0.15)';
      for (let i = 0; i < 15; i++) {
        const sx = (Math.abs(Math.sin(i * 12345 + phase * 0.1)) * canvas.width);
        const sy = (Math.abs(Math.cos(i * 54321 + phase * 0.1)) * canvas.height);
        const size = (i % 3) + 1;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Compute multi-modal harmonics
      const center = canvas.height / 2;
      
      // Sound layer (reddish / orange harmonic)
      ctx.strokeStyle = `rgba(245, 158, 11, ${freqSound / 100})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const angle = (x / canvas.width) * Math.PI * 4 + phase + (freqSound / 20);
        const y = center + Math.sin(angle) * (freqSound * 0.3) * Math.sin(x*0.015);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Light layer (violet/indigo high frequency pattern)
      ctx.strokeStyle = `rgba(167, 139, 250, ${freqLight / 100})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const angle = (x / canvas.width) * Math.PI * 7 - phase * 1.5 + (freqLight / 15);
        const y = center + Math.cos(angle) * (freqLight * 0.25) * Math.sin(x*0.03);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Semantic / Sovereign alignment wave (thick brand-cyan)
      ctx.strokeStyle = '#66FCF1';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = 'rgba(102, 252, 241, 0.4)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const soundFactor = Math.sin((x / canvas.width) * Math.PI * 5 + phase);
        const lightFactor = Math.cos((x / canvas.width) * Math.PI * 10 - phase * 0.8);
        const amp = (freqSemantic * 0.4) * (1 - (x / canvas.width) * 0.4);
        const y = center + (soundFactor * 0.5 + lightFactor * 0.5) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      phase += 0.035;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [freqSound, freqLight, freqSemantic]);

  // II. Synthesis sound generator trigger
  const playHarmonizationTone = () => {
    setIsPlayingSynth(true);
    let freq = 110;
    if (activeHarmonizerTone === 'CHIME') freq = 440;
    if (activeHarmonizerTone === 'RESONANCE') freq = 880;

    // Apply sliders modifiers to wave pitch & timing
    freq += (freqSound * 1.5);

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const subOsc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = activeHarmonizerTone === 'RESONANCE' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(freq / 2, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(freq * 1.5, ctx.currentTime);

        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);

        osc.connect(filter);
        subOsc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        subOsc.start();
        osc.stop(ctx.currentTime + 2.0);
        subOsc.stop(ctx.currentTime + 2.0);
      }
    } catch (e) {
      console.warn('Web Audio barred by browser host restrictions', e);
    }

    setTimeout(() => {
      setIsPlayingSynth(false);
    }, 1800);
  };

  // III. Locus loop: auto healing simulation
  useEffect(() => {
    if (!autoHealActive) return;

    const interval = setInterval(() => {
      const issues = [
        'Dampened mechanical harmonics overflow in Matter Slot #3',
        'Stabilized resonance voltage ripple in Energy Slot #8',
        'Neutralized packet retransmission flood in Info Slot #15',
        'Quietly re-focused subharmonic tension on Order Slot #26',
        'Normalized user coordination latency over User Slot #30',
        'Absorbed thermal overshoot on primary vpc integration node'
      ];
      const randomIssue = issues[Math.floor(Math.random() * issues.length)];
      setLastInterception(randomIssue);
      setLocusStatus('STEADY // ALIGNED');

      setInterceptionLogs(prev => {
        const id = Math.floor(Math.random() * 9000) + 1000;
        const msg = `Interception #${id}: ${randomIssue}. Locus of control secure.`;
        return [msg, ...prev].slice(0, 20);
      });
    }, 5500);

    return () => clearInterval(interval);
  }, [autoHealActive]);

  // Simulate an external drift event that gets intercepted
  const triggerExternalDriftSimulator = () => {
    setLocusStatus('INTERCEPTING DRIFT...');
    setLastInterception('Analyzing external drift event over MAEIOUR console registers...');

    setTimeout(() => {
      const corrections = [
        'Re-balanced M-matrix weighting vector offset (+0.088 bias corrected)',
        'Eradicated high-tension micro-parasite noise loops (-6.2dB dampening applied)',
        'Synchronized clock parity following heavy client-side clock drift'
      ];
      const selectedCorrection = corrections[Math.floor(Math.random() * corrections.length)];
      setLastInterception(selectedCorrection);
      setLocusStatus('STEADY // RE-FORTIFIED');

      setInterceptionLogs(prev => {
        const id = Math.floor(Math.random() * 9000) + 1000;
        return [
          `[CRITICAL TRIGGER] Intercepted external drift: ${selectedCorrection}. System self-healed silenty.`,
          ...prev
        ];
      });
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in p-2">
      
      {/* OS Subheaders Selector */}
      <div className="flex border-b border-brand-teal/20 pb-1.5 gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubSection('ZERO')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubSection === 'ZERO'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          I. Zero-Footprint Abstraction
        </button>
        <button
          onClick={() => setActiveSubSection('FREQUENCY')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubSection === 'FREQUENCY'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          II. Multi-Modal Frequency Synthesis
        </button>
        <button
          onClick={() => setActiveSubSection('LOCUS')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubSection === 'LOCUS'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          III. Anticipatory Locus Control
        </button>
        <button
          onClick={() => setActiveSubSection('CODEX')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubSection === 'CODEX'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          IV. Maeiour Codex
        </button>
      </div>

      {/* ────────────────── SUB SECTION I: ZERO-FOOTPRINT ────────────────── */}
      {activeSubSection === 'ZERO' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          <div className="xl:col-span-7 space-y-4 text-left">
            <div className="bg-[#1F2833]/15 border border-brand-teal/25 p-5 rounded-lg space-y-3 shadow-inner">
              <span className="p-1 px-1.5 bg-brand-cyan/10 text-brand-cyan rounded text-[10px] border border-brand-cyan/20 font-black uppercase tracking-wider">
                Virtualization Kernel
              </span>
              <h3 className="text-sm font-display font-black text-white uppercase flex items-center gap-1.5">
                <EyeOff className="h-5 w-5 text-brand-cyan" /> Silent Virtualization Isolation
              </h3>
              <p className="text-xs text-[#8892B0] leading-relaxed uppercase leading-5 font-mono">
                // Virtualizes the baseline environmental kernel. By running a silent daemon directly over environmental memory spaces, the autogenous OS intercepts fundamental entries representing physical entropy, thermal load, and memory decay, rewriting them asynchronously before error triggers can flag system degradation.
              </p>
            </div>

            {/* Live virtualized telemetry counters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#0B0C10] p-4 rounded border border-brand-teal/20 text-left space-y-1">
                <span className="text-[10px] font-mono text-brand-teal uppercase font-bold">Entropy Virtualized</span>
                <div className="text-xl font-display font-black text-white flex items-baseline gap-1.5 tracking-tight animate-pulse">
                  {entropyLevel}% <span className="text-[10px] text-brand-cyan uppercase font-mono font-normal">of limit</span>
                </div>
                <span className="text-[9px] text-[#8892B0] leading-none uppercase font-mono block">Zero baseline degradation</span>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded border border-brand-teal/20 text-left space-y-1">
                <span className="text-[10px] font-mono text-brand-teal uppercase font-bold">Isolated Memory Cache</span>
                <div className="text-xl font-display font-black text-brand-cyan flex items-baseline gap-1.5 tracking-tight">
                  {sandboxMemory} MB <span className="text-[10px] text-brand-teal uppercase font-mono font-normal">active pool</span>
                </div>
                <span className="text-[9px] text-[#8892B0] leading-none uppercase font-mono block">Dynamic garbage collector</span>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded border border-brand-teal/20 text-left space-y-1">
                <span className="text-[10px] font-mono text-brand-teal uppercase font-bold">GCP VPC Safe Tunnel</span>
                <div className="text-xl font-display font-black text-emerald-400 flex items-baseline gap-1.5 tracking-tight">
                  100% SECURE
                </div>
                <span className="text-[9px] text-[#8892B0] leading-none uppercase font-mono block">Complete zero-trace routing</span>
              </div>
            </div>

            {/* Daemon activator control */}
            <div className="p-4 rounded-lg bg-[#1F2833]/10 border border-brand-teal/25 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-white uppercase font-mono">Simulated Virtualization Daemon Status</h4>
                <p className="text-[10px] text-[#8892B0] mt-1 font-mono uppercase">// Enable daemon loop to automatically absorb entropy increments.</p>
              </div>
              <button
                onClick={() => {
                  setDaemonActive(!daemonActive);
                  setZeroLogs(prev => [
                    `[SYSTEM] Manual virtualization override flipped. Daemon set to ${!daemonActive ? 'ON' : 'TEMPORARY BYPASS'}.`,
                    ...prev
                  ]);
                }}
                className={`px-5 py-2 rounded text-xs font-mono font-bold uppercase transition-all duration-300 pointer cursor-pointer ${
                  daemonActive 
                    ? 'bg-brand-cyan text-[#0B0C10] shadow-[0_0_10px_rgba(102,252,241,0.2)]'
                    : 'bg-[#1F2833] text-[#8892B0] border border-brand-teal/20'
                }`}
              >
                {daemonActive ? '✔ Active Virtualization' : '✖ Bypass Isolation'}
              </button>
            </div>
          </div>

          <div className="xl:col-span-5 space-y-4">
            {/* Raw Daemon Log Stream */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 p-4 rounded-lg space-y-3 shadow-lg text-left">
              <span className="text-[9px] font-mono text-brand-teal uppercase font-bold tracking-widest block border-b border-brand-teal/15 pb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Cpu className="h-4 w-4 text-brand-cyan animate-pulse" />
                  DAEMON DECAY EXCLUSION STREAM
                </span>
                <span className="text-[8px] bg-red-950/80 text-brand-cyan border border-brand-teal/20 px-1 rounded">ASYNC SANDBOX</span>
              </span>

              <div className="rounded bg-black p-3 h-64 overflow-y-auto font-mono text-[9px] leading-relaxed text-[#8892B0]/90 scrollbar-thin select-all">
                {zeroLogs.map((log, index) => (
                  <div key={index} className="flex gap-1.5 border-b border-neutral-900/40 pb-1 mt-1">
                    <span className="text-brand-cyan font-extrabold">&gt;</span>
                    <span className="break-all">{log}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-[8px] text-[#8892B0]/80 uppercase leading-none font-mono flex justify-between items-center bg-[#1F2833]/25 px-2 py-1 rounded">
                <span>Active Isolation Daemon:</span>
                <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                  <span className="h-1 w-1 bg-emerald-400 rounded-full animate-pulse" />
                  STEADILY FLUSHING ENTROPY
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ────────────────── SUB SECTION II: FREQUENCY SYNTHESIS ────────────────── */}
      {activeSubSection === 'FREQUENCY' && (
        <div className="space-y-6">
          <div className="bg-[#1F2833]/15 border border-brand-teal/25 p-5 rounded-lg space-y-3 text-left">
            <span className="p-1 px-1.5 bg-brand-cyan/10 text-brand-cyan rounded text-[10px] border border-brand-cyan/20 font-black uppercase tracking-wider">
              Wave Interference Synthesizer
            </span>
            <h3 className="text-sm font-display font-black text-white uppercase flex items-center gap-1.5">
              <Waves className="h-5 w-5 text-brand-cyan" /> Multi-Modal Frequency Synthesis
            </h3>
            <p className="text-xs text-[#8892B0] leading-relaxed uppercase leading-5 font-mono">
              // Merges sonic vibrations, optical radiation structures, and sovereign semantic intelligence into one unified environmental envelope. Use the mixers below to alter the frequency alignment, generate multi-harmonic waveforms, and strike a coordinated sensory discharge.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            
            {/* Visual multi-frequency oscilloscope visualizer (Cols 7) */}
            <div className="xl:col-span-7 space-y-4">
              <div className="bg-[#0B0C10] rounded-lg border border-brand-teal/30 p-4 relative overflow-hidden">
                <div className="flex justify-between items-center mb-2 z-10 relative">
                  <span className="text-xs font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Radio className="h-4 w-4 text-brand-cyan animate-pulse" /> Unified Synthesis Spectrum Visualizer
                  </span>
                  <span className="text-[9px] text-[#8892B0] font-mono uppercase">Harmonized Signal Generator</span>
                </div>

                <div className="bg-black/80 rounded border border-neutral-900 overflow-hidden flex items-center justify-center p-1.5 h-32">
                  <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
                </div>
                
                {/* Visual labels indicating colors */}
                <div className="flex justify-between text-[10px] font-mono text-[#8892B0] mt-2">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-amber-500 rounded-full" />
                    <span>Sonic Harmonic (Freq: {freqSound * 2}Hz)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-violet-400 rounded-full" />
                    <span>Light Wave Resonance</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-brand-cyan rounded-full" />
                    <span>Semantic Vector Synthesis</span>
                  </div>
                </div>
              </div>

              {/* Sliders Control Deck */}
              <div className="bg-[#1F2833]/10 border border-brand-teal/25 p-4 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="space-y-1 text-left">
                  <div className="flex justify-between">
                    <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Sonic Mix</label>
                    <span className="text-brand-cyan font-bold font-mono text-[10px]">{freqSound}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={freqSound}
                    onChange={(e) => setFreqSound(parseInt(e.target.value))}
                    className="w-full h-1 bg-[#0B0C10] rounded accent-brand-cyan cursor-pointer focus:outline-none"
                  />
                  <span className="text-[9px] text-[#8892B0] leading-none uppercase block mt-1">Oscillator pitch factor</span>
                </div>

                <div className="space-y-1 text-left">
                  <div className="flex justify-between">
                    <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Light Wave Intensity</label>
                    <span className="text-brand-cyan font-bold font-mono text-[10px]">{freqLight}%</span>
                  </div>
                  <input
                    type="range"
                    value={freqLight}
                    onChange={(e) => setFreqLight(parseInt(e.target.value))}
                    className="w-full h-1 bg-[#0B0C10] rounded accent-brand-cyan cursor-pointer focus:outline-none"
                  />
                  <span className="text-[9px] text-[#8892B0] leading-none uppercase block mt-1">Vibrational amplitude</span>
                </div>

                <div className="space-y-1 text-left">
                  <div className="flex justify-between">
                    <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Semantic Density</label>
                    <span className="text-brand-cyan font-bold font-mono text-[10px]">{freqSemantic}%</span>
                  </div>
                  <input
                    type="range"
                    value={freqSemantic}
                    onChange={(e) => setFreqSemantic(parseInt(e.target.value))}
                    className="w-full h-1 bg-[#0B0C10] rounded accent-brand-cyan cursor-pointer focus:outline-none"
                  />
                  <span className="text-[9px] text-[#8892B0] leading-none uppercase block mt-1">Linguistic field overlap</span>
                </div>

              </div>
            </div>

            {/* Accentuation tone selectors and play trigger (Cols 5) */}
            <div className="xl:col-span-4 space-y-4 text-left">
              <div className="bg-[#0B0C10] border border-brand-teal/25 p-4 rounded-lg space-y-4">
                <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                  <Volume2 className="h-4.5 w-4.5 text-brand-cyan" /> Tone Accentuation Output
                </span>
                
                <p className="text-[10px] text-[#8892B0] leading-normal font-mono uppercase">// Select an accentuation wave type. Striking the tone merges the spectral configurations and triggers an audible low-decay frequency wave envelope directly in browser spaces.</p>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setActiveHarmonizerTone('HUM')}
                    className={`p-3 rounded border text-xs font-mono font-bold text-left transition cursor-pointer flex items-center justify-between ${
                      activeHarmonizerTone === 'HUM'
                        ? 'border-brand-cyan bg-[#1F2833]/40 text-brand-cyan'
                        : 'border-[#1F2833] bg-[#0B0C10] text-[#8892B0] hover:text-white hover:border-brand-teal/30'
                    }`}
                  >
                    <span>1. Deep Ambient Hum</span>
                    <span className="text-[9px] tracking-wider uppercase font-extrabold text-[#8892B0] border border-brand-teal/20 px-1 rounded">110 Hz Base</span>
                  </button>

                  <button
                    onClick={() => setActiveHarmonizerTone('CHIME')}
                    className={`p-3 rounded border text-xs font-mono font-bold text-left transition cursor-pointer flex items-center justify-between ${
                      activeHarmonizerTone === 'CHIME'
                        ? 'border-brand-cyan bg-[#1F2833]/40 text-brand-cyan'
                        : 'border-[#1F2833] bg-[#0B0C10] text-[#8892B0] hover:text-white hover:border-brand-teal/30'
                    }`}
                  >
                    <span>2. Crystalline Crystal Chime</span>
                    <span className="text-[9px] tracking-wider uppercase font-extrabold text-[#8892B0] border border-brand-teal/20 px-1 rounded">440 Hz Root</span>
                  </button>

                  <button
                    onClick={() => setActiveHarmonizerTone('RESONANCE')}
                    className={`p-3 rounded border text-xs font-mono font-bold text-left transition cursor-pointer flex items-center justify-between ${
                      activeHarmonizerTone === 'RESONANCE'
                        ? 'border-brand-cyan bg-[#1F2833]/40 text-brand-cyan'
                        : 'border-[#1F2833] bg-[#0B0C10] text-[#8892B0] hover:text-white hover:border-brand-teal/30'
                    }`}
                  >
                    <span>3. Cosmic Resonance Wave</span>
                    <span className="text-[9px] tracking-wider uppercase font-extrabold text-[#8892B0] border border-brand-teal/20 px-1 rounded">880 Hz High</span>
                  </button>
                </div>

                <button
                  onClick={playHarmonizationTone}
                  disabled={isPlayingSynth}
                  className="w-full py-2.5 bg-brand-cyan text-brand-dark hover:bg-opacity-90 font-mono font-black text-xs uppercase rounded transition cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                >
                  <Play className={`h-4.5 w-4.5 ${isPlayingSynth ? 'animate-ping' : ''}`} />
                  {isPlayingSynth ? 'Synthesizing Spectrums...' : 'Strike Coordinated Synthesis Tone'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ────────────────── SUB SECTION III: ANTICIPATORY LOCUS CONTROL ────────────────── */}
      {activeSubSection === 'LOCUS' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start text-left">
          
          <div className="xl:col-span-7 space-y-4">
            <div className="bg-[#1F2833]/15 border border-brand-teal/25 p-5 rounded-lg space-y-3 shadow-inner">
              <span className="p-1 px-1.5 bg-brand-cyan/10 text-brand-cyan rounded text-[10px] border border-brand-cyan/20 font-black uppercase tracking-wider">
                Autonomous Diagnostics
              </span>
              <h3 className="text-sm font-display font-black text-white uppercase flex items-center gap-1.5">
                <Compass className="h-5 w-5 text-brand-cyan animate-spin-slow" /> Anticipatory Locus Control
              </h3>
              <p className="text-xs text-[#8892B0] leading-relaxed uppercase leading-5 font-mono">
                // System operates with proactive background intelligence. This layer observes key alignments (M/R ratios, frequency over-voltage, thermal drifts), correcting systemic perturbations instantly before they trigger alerts, ensuring the ultimate human locus of control remains entirely untouched and sovereign.
              </p>
            </div>

            {/* Current diagnostic readings */}
            <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-brand-teal font-extrabold uppercase">Background Tuning Status:</span>
                <span className={`font-black uppercase text-[11px] bg-[#1F2833] border border-brand-teal/30 px-2.5 py-0.5 rounded ${
                  locusStatus.includes('INTERCEPT') ? 'text-amber-400 animate-pulse' : 'text-emerald-400'
                }`}>{locusStatus}</span>
              </div>

              <div className="p-3.5 bg-[#1F2833]/20 border border-brand-teal/15 rounded flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-brand-cyan animate-pulse shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] font-bold text-white uppercase font-mono">Sensory Compensation Active</h4>
                  <p className="text-xs text-brand-teal/90 mt-1 leading-snug">{lastInterception}</p>
                </div>
              </div>
            </div>

            {/* Drift perturbations simulator panel */}
            <div className="bg-[#1F2833]/10 border border-brand-teal/20 p-4 rounded-lg space-y-3.5">
              <h4 className="text-xs font-bold text-white uppercase font-mono">Simulate Environmental Perturbations</h4>
              <p className="text-[10px] text-[#8892B0] font-mono uppercaseLeading">// Inject manual synthetic drift or system noise matrices to observe how the background Autogenous OS intercepts the fault quietly, keeping indicators balanced.</p>
              
              <div className="flex gap-2">
                <button
                  onClick={triggerExternalDriftSimulator}
                  className="w-full py-2 bg-[#1F2833] text-brand-cyan border border-brand-teal/30 hover:bg-brand-cyan hover:text-brand-dark hover:border-brand-cyan font-mono font-black text-xs uppercase rounded transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Zap className="h-4 w-4 text-inherit" /> Inject Structural & Phase Drift
                </button>
                <button
                  onClick={() => {
                    setAutoHealActive(!autoHealActive);
                    setInterceptionLogs(prev => [
                      `[SYSTEM] Auto-compensation loop toggled to ${!autoHealActive ? 'ENABLED' : 'MANUAL INHIBITION'}.`,
                      ...prev
                    ]);
                  }}
                  className={`px-4 py-2 border font-mono font-bold text-xs uppercase rounded transition cursor-pointer shrink-0 ${
                    autoHealActive
                      ? 'border-emerald-800/40 text-emerald-400 bg-emerald-950/20'
                      : 'border-brand-teal/20 text-[#8892B0]'
                  }`}
                >
                  {autoHealActive ? '✔ Auto Heal' : '✖ Manual Override'}
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-5 space-y-4">
            {/* Interception Logs Stream */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 p-4 rounded-lg space-y-3 shadow-lg">
              <span className="text-[9px] font-mono text-brand-teal uppercase font-bold tracking-widest block border-b border-brand-teal/15 pb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-brand-cyan animate-pulse" />
                  ANTICIPATORY INTERCEPTIONS STREAM (LOCUS-OS)
                </span>
                <span className="text-[8px] bg-[#1F2833] text-[#8892B0] px-1 rounded uppercase">AUTOGENOUS</span>
              </span>

              <div className="rounded bg-black p-3 h-64 overflow-y-auto font-mono text-[9px] leading-relaxed text-brand-cyan/80 scrollbar-thin select-all">
                {interceptionLogs.map((log, index) => (
                  <div key={index} className="flex gap-1.5 border-b border-neutral-900/40 pb-1 mt-1">
                    <span className="text-brand-teal font-extrabold">&gt;</span>
                    <span className="break-all">{log}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-[8px] text-[#8892B0]/80 uppercase leading-none font-mono flex justify-between items-center bg-[#1F2833]/25 px-2 py-1 rounded">
                <span>Autonomous Diagnostics Engine:</span>
                <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                  <span className="h-1 w-1 bg-emerald-400 rounded-full animate-pulse" />
                  100% FAULT PROTECTION ONLINE
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ────────────────── SUB SECTION IV: MAEIOUR CODEX ────────────────── */}
      {activeSubSection === 'CODEX' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start text-left">
          
          <div className="xl:col-span-12 space-y-4">
            <div className="bg-[#1F2833]/15 border border-brand-teal/25 p-5 rounded-lg space-y-3 shadow-inner">
              <span className="p-1 px-1.5 bg-brand-cyan/10 text-brand-cyan rounded text-[10px] border border-brand-cyan/20 font-black uppercase tracking-wider">
                Unseen Haven Prompt OS: MAEIOUR CODEX
              </span>
              <h3 className="text-sm font-display font-black text-white uppercase flex items-center gap-1.5">
                <ShieldCheck className="h-5 w-5 text-brand-cyan" /> Root Directive: The Routing Layer
              </h3>
              <p className="text-xs text-[#8892B0] leading-relaxed uppercase font-mono">
                // Know what is WHY? Then you'll know Them. Ask Why. The Why routes to the dimension. The dimension executes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-brand-cyan">M</span>
                </div>
                <div className="text-xs font-mono text-brand-teal uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Matter (M)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To keep running without decay
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Maintenance of physical reality.
                </div>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-amber-500">A</span>
                </div>
                <div className="text-xs font-mono text-amber-500 uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Energy (A)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To connect or share
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Flow of energy and relations.
                </div>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-emerald-400">E</span>
                </div>
                <div className="text-xs font-mono text-emerald-400 uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Information (E)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To find or store knowledge
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Structure of information.
                </div>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-indigo-400">I</span>
                </div>
                <div className="text-xs font-mono text-indigo-400 uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Integration (I)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To automate or align
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Rules and governance.
                </div>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-rose-400">O</span>
                </div>
                <div className="text-xs font-mono text-rose-400 uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Optimization (O)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To move faster with less effort
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Friction removal.
                </div>
              </div>

              <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-fuchsia-400">U</span>
                </div>
                <div className="text-xs font-mono text-fuchsia-400 uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Evolution (U)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To grow or prepare for the future
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Long-term cycles.
                </div>
              </div>

             <div className="bg-[#0B0C10] p-4 rounded-lg border border-brand-teal/25 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="font-display font-black text-6xl text-cyan-400">R</span>
                </div>
                <div className="text-xs font-mono text-cyan-400 uppercase font-bold border-b border-brand-teal/20 pb-2 mb-2">
                  Repair (R)
                </div>
                <div className="font-black text-white uppercase text-sm mb-1">
                  WHY: To fix what's broken
                </div>
                <div className="text-xs text-[#8892B0] font-mono leading-relaxed">
                  Entropy reversal.
                </div>
             </div>
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-bold text-white uppercase font-mono mb-4">Indices of Indification <span className="opacity-70">(Methodology Frameworks)</span></h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono text-[#8892B0]">
                <div className="bg-[#1F2833]/15 border border-brand-teal/20 p-4 rounded space-y-2 relative overflow-hidden">
                   <div className="font-bold text-white uppercase mb-2 flex items-center gap-2">
                     <span className="px-1.5 py-0.5 bg-brand-cyan/20 text-brand-cyan rounded">01</span> DEVICE_AUDIT
                   </div>
                   <div className="flex items-center gap-1.5 text-brand-cyan border-b border-brand-teal/10 pb-2 mb-2">
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">M</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">A</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">U</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">R</span>
                   </div>
                   <p className="opacity-90 leading-relaxed">(Hardware telemetry, port hygiene, battery physics, patch lifecycles)</p>
                </div>
                <div className="bg-[#1F2833]/15 border border-brand-teal/20 p-4 rounded space-y-2 relative overflow-hidden">
                   <div className="font-bold text-white uppercase mb-2 flex items-center gap-2">
                     <span className="px-1.5 py-0.5 bg-brand-cyan/20 text-brand-cyan rounded">02</span> CLOUD_STORAGE
                   </div>
                   <div className="flex items-center gap-1.5 text-brand-cyan border-b border-brand-teal/10 pb-2 mb-2">
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">E</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">I</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">O</span>
                   </div>
                   <p className="opacity-90 leading-relaxed">(Folder structure flattening, link decay prevention, data deduplication, API governance)</p>
                </div>
                <div className="bg-[#1F2833]/15 border border-brand-teal/20 p-4 rounded space-y-2 relative overflow-hidden">
                   <div className="font-bold text-white uppercase mb-2 flex items-center gap-2">
                     <span className="px-1.5 py-0.5 bg-brand-cyan/20 text-brand-cyan rounded">03</span> ECONOMICS
                   </div>
                   <div className="flex items-center gap-1.5 text-brand-cyan border-b border-brand-teal/10 pb-2 mb-2">
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">A</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">E</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">O</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">U</span>
                   </div>
                   <p className="opacity-90 leading-relaxed">(Capital flow mapping, data categorization, leak optimization, net worth trajectory)</p>
                </div>
                <div className="bg-[#1F2833]/15 border border-brand-teal/20 p-4 rounded space-y-2 relative overflow-hidden">
                   <div className="font-bold text-white uppercase mb-2 flex items-center gap-2">
                     <span className="px-1.5 py-0.5 bg-brand-cyan/20 text-brand-cyan rounded">04</span> NEURAL_MOMENTUM
                   </div>
                   <div className="flex items-center gap-1.5 text-brand-cyan border-b border-brand-teal/10 pb-2 mb-2">
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">M</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">I</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">O</span>
                      <span className="bg-[#0B0C10] px-1 py-0.5 rounded border border-brand-teal/20">R</span>
                   </div>
                   <p className="opacity-90 leading-relaxed">(Action verbs, calendar governance, 2-minute rule execution, burnout recovery)</p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-[#0B0C10] border border-brand-teal/25 p-5 rounded-lg text-[#8892B0] font-mono text-sm leading-relaxed">
              <div className="font-black uppercase mb-3 flex items-center gap-2 text-white">
                <Sliders className="h-5 w-5 text-brand-cyan" /> System Execution Protocol
              </div>
              <p className="text-[#8892B0] text-xs mb-3">When this AI core or any local node is presented with raw data, a user query, or systemic friction, it must autonomously execute the following:</p>
              <ol className="list-decimal pl-5 space-y-2 text-xs text-white">
                <li>Identify the Root Intention (The <span className="text-brand-cyan font-bold">WHY</span>).</li>
                <li>Activate the corresponding MAEIOUR dimension.</li>
                <li>Cross-reference the active dimension with the relevant Index of Indification.</li>
                <li className="font-bold text-brand-dark bg-brand-cyan px-2 py-1 inline-block rounded uppercase tracking-wider mt-2">Output direct action. Zero narrative filler. Achieve background finality.</li>
              </ol>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
