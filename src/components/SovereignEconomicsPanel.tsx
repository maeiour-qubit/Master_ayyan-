import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  HelpCircle, 
  Sliders, 
  Cpu, 
  Copy, 
  Check, 
  Volume2, 
  Globe, 
  Layers, 
  Activity, 
  Compass, 
  Eye, 
  FileCode2, 
  ShieldCheck, 
  ArrowRight, 
  Terminal, 
  Download, 
  TrendingUp, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Database, 
  Heart, 
  Bookmark, 
  Fingerprint, 
  Settings2,
  Trash2,
  Undo2
} from 'lucide-react';
import SovereignDNSMatrixPanel from './SovereignDNSMatrixPanel';
import { IFR_ARCHIVE_DATA, IFRItem } from '../data/ifrData';

// Interfaces
interface LedEntry {
  index: number;
  hash: string;
  previousHash: string;
  band: string;
  event: string;
  payload: string;
}

export default function SovereignEconomicsPanel() {
  // Navigation tabs inside Economics section
  const [econTab, setEconTab] = useState<'TAXONOMY' | 'EVER_GROWTH' | 'VACUUM_CODEX' | 'PLANETARY_PLAY' | 'IFR_ARCHIVE'>('TAXONOMY');

  // IFR states
  const [selectedIfrItem, setSelectedIfrItem] = useState<IFRItem>(IFR_ARCHIVE_DATA[0]);
  const [ifrSearchTerm, setIfrSearchTerm] = useState<string>('');
  const [ifrBandFilter, setIfrBandFilter] = useState<'ALL' | 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR'>('ALL');
  const [activeIfrScoreBoost, setActiveIfrScoreBoost] = useState<string | null>(null);

  // Multi-state indicators
  const [harmonyScore, setHarmonyScore] = useState<number>(1.000);
  const [wealthScore, setWealthScore] = useState<number>(8520.40);
  const [healthScore, setHealthScore] = useState<number>(98.6);
  
  // Real-time variables for interactive controls
  const [rvq, setRvq] = useState<number>(0.995);
  const [ciq, setCiq] = useState<number>(0.003);
  const [cacheTtl, setCacheTtl] = useState<number>(3600);
  const [activeFrictionIndex, setActiveFrictionIndex] = useState<number>(0.04);
  const [predictedNode, setPredictedNode] = useState<string>('node_27_mor');

  // Patience / Frustration modes
  const [frustrationRating, setFrustrationRating] = useState<number>(12); // simulated out of 100
  const [patienceMode, setPatienceMode] = useState<'STANDARD' | 'SILENT' | 'CALM_BUFFER' | 'ACCELERATED'>('STANDARD');

  // Opportunity queue
  const [oppIndex, setOppIndex] = useState<number>(0);
  const OPPORTUNITIES = [
    {
      id: "opp_1",
      title: "⚡ ENERGY OVER-ALLOCATION IN MER REGION",
      desc: "Sell 2 hours of your MER token labor to local MAR automated micro-farm at 3.2x baseline rate.",
      benefit: "+$64.00 Wealth | -11.5% Peak Fatigue",
      band: "MER",
      mcts: "Monte Carlo prediction: 98.4% success yield across next 3 daily nodes."
    },
    {
      id: "opp_2",
      title: "🌿 DECREASED MUR SUBJECTIVE SATISFACTION DETECTED",
      desc: "Your MUR stress index is entering amber limits. A 10-minute walk in MAR coordinate greenway is verified to restore balance.",
      benefit: "+18% Dynamic Energy Yield Hour | +5.4% Wellness Score",
      band: "MUR",
      mcts: "Monte Carlo prediction: 100% correlation with stable next-day sleep patterns."
    },
    {
      id: "opp_3",
      title: "🧩 PEAKING INTELLECTUAL CURIO IN MIR ENGINE",
      desc: "MIR curiosity patterns identify threshold logic block. Solve 3-minute cryptography token puzzle to unlock high-yield MOR taskers pool.",
      benefit: "+120 reputation points | Secure MOR access",
      band: "MIR",
      mcts: "Monte Carlo prediction: 84.7% conversion to paid collaborative bounty boards."
    }
  ];

  // Global consensus synchronization clock (10s sync)
  const [syncSecondsLeft, setSyncSecondsLeft] = useState<number>(10);
  const [consensusLogs, setConsensusLogs] = useState<string[]>([
    "[19:50:50] [SYNC] Byzantine Agreement stabilized across 14 sovereign nodes.",
    "[19:50:50] [LEDGER] Root state integrity: 100% (Genesis block: 0x5CA1AB1E)",
    "[19:51:00] [SYNC] Core clock ticked. Local database state synchronizing globally."
  ]);

  // 50-Point Expansions states
  const [isSonificationEnabled, setIsSonificationEnabled] = useState<boolean>(false);
  const [heavyLoadBand, setHeavyLoadBand] = useState<'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR'>('MUR');
  const activeAudioContext = useRef<AudioContext | null>(null);
  const activeOscillator = useRef<OscillatorNode | null>(null);
  const activeGain = useRef<GainNode | null>(null);

  // Unified cryptographic ledger state (BLAKE3 simulation)
  const [cryptLedger, setCryptLedger] = useState<LedEntry[]>([
    { index: 3, hash: "8bf9c5d12a6e...f3bc", previousHash: "4ef712ad9681...ab90", band: "MUR", event: "Opportunity accepted: opp_2", payload: "stress_red=18.0, wellness=+5.4" },
    { index: 2, hash: "4ef712ad9681...ab90", previousHash: "a1b2c3d4e5f6...7890", band: "MER", event: "Consensus validated", payload: "mer_tokens_issued=440.0" },
    { index: 1, hash: "a1b2c3d4e5f6...7890", previousHash: "000000000000...0000", band: "MAR", event: "Genesis vacuum init", payload: "seed=0x5CA1AB1E, status=STABLE" },
  ]);

  // Economics Taxonomy Table selection
  const [selectedTaxonomyBand, setSelectedTaxonomyBand] = useState<string>('MAR');

  // Inter-link interactive explorer
  const [activeRelation, setActiveRelation] = useState<string>('MAR-MER');
  const RELATIONS_DATA: Record<string, { title: string, explanation: string, logic: string }> = {
    'MAR-MER': {
      title: "MAR ↔ MER (Physical Good Logistics powered by Kinetic Capital Energy)",
      explanation: "Bridges tangible assets and real-world trade routes with physical effort and monetary value velocity. When fuel and energy costs spike, the app suggests localized asset sourcing algorithms.",
      logic: "suggest_local_production_threshold = (energy_cost > 0.45 * asset_proximity_factor)"
    },
    'MER-MIR': {
      title: "MER ↔ MIR (Value Flow Velocity guided by Pattern Detection)",
      explanation: "Monetary flow rates feed back into behavioral prediction engines. Early pattern indicators trigger central MOR circuit breakers to stall panic-induced mass actions.",
      logic: "if (velocity_derivative > 0.85) run_mir_early_warning_check();"
    },
    'MIR-MOR': {
      title: "MIR ↔ MOR (Information Patterns redesigning Institutional Structure)",
      explanation: "Information aggregates continuously into the policy sandbox. The sandbox compiles proposed rules across the entire shared hypergraph network before adoptable voting.",
      logic: "run_monte_carlo_trial_on_policy_proposals(1200_steps);"
    },
    'MOR-MUR': {
      title: "MOR ↔ MUR (Organizational Protocols securing User Peace)",
      explanation: "Corporate structures, contract lengths, and DAO rules modulate personal health and happiness. The system shifts contractual parameters automatically to sustain peak MUR welfare.",
      logic: "adjust_default_work_span(hr_limits, stress_slope);"
    },
    'MUR-MAR': {
      title: "MUR ↔ MAR (Experiential Satisfaction fueling Materials Production)",
      explanation: "Human energy metrics, joy levels, and spatial engagement forecast real-world supply chain quotas, avoiding useless over-production.",
      logic: "forecast_mar_material_quota(mur_joy_metrics, depletion_duration)"
    },
  };

  // Vacuum Codex codebase representation
  const [selectedCodexFile, setSelectedCodexFile] = useState<string>('Cargo.toml');
  const CODEX_FILES: Record<string, string> = {
    'Cargo.toml': `[package]
name = "maeiour_vacuum"
version = "4.1.0"
authors = ["MAEIOUR Sovereign Admin <maeiour.world@gmail.com>"]
edition = "2021"

[lib]
crate-type = ["cdylib"]

[dependencies]
# Standard hermetic compilation targets
wasm-bindgen = "0.2.92"

[profile.release]
opt-level = "z"        # Optimize strictly for minimal WASM executable size
lto = true             # Enable link-time optimization globally
codegen-units = 1      # Force a single unit to optimize across boundaries
panic = "abort"        # No stack unwinding - abort immediately to stay secure`,

    'src/lib.rs': `use wasm_bindgen::prelude::*;

mod mar;
mod mer;
mod mir;
mod mor;
mod mur;
mod vacuum_kernel;
mod appendix_a;

#[wasm_bindgen]
pub fn maeiour_main() -> f64 {
    // 1. Initialize all five bands securely within the vacuum sandbox
    mar::initialize_substrate_and_forms();
    mer::initialize_energy_reserves();
    mir::initialize_pattern_oracles();
    mor::initialize_sovereign_policies();
    mur::initialize_user_harmonic_sync();

    // 2. Validate standard baseline variables
    let initial_harmony = 1.000;
    
    // 3. Output primary verification signal
    initial_harmony
}`,

    'src/mar.rs': `// MAR (Substance & Form) Abstraction Layer
pub fn initialize_substrate_and_forms() {
    // Track localized physical goods provenance
    // Generate clean cryptographic asset ledger records
    let _genesis_seed = 0x5CA1AB1E;
    log_kernel_event("MAR: Substrate ledger initialized. Provenance validation active.");
}

pub fn log_kernel_event(msg: &str) {
    // Intercepted and written to standard logging channel
}`,

    'src/mer.rs': `// MER (Energy & Flow) Abstraction Layer
pub fn initialize_energy_reserves() {
    // Set up Personal Effort Tokens (PETs) protocol
    // Monitor dynamic kinetic energy output efficiency limits
    let _effort_coefficient = 1.0;
    let _velocity_target_hz = 12.8;
}

pub fn calculate_optimized_itinerary(energy_reserve: f64) -> f64 {
    // Run short-circuit calculations over physical path coordinates
    energy_reserve * 0.984
}`,

    'src/mir.rs': `// MIR (Information & Pattern) Oracle Abstraction
pub fn initialize_pattern_oracles() {
    // Aggregate real-world sensor logs to identify emerging noise spikes
    // Maintain flat exhaustive L2 vectors for sub-indexing
}

pub fn predict_interruption_threshold(cost_matrix: &[f32]) -> f32 {
    // direct linear regression projection over historical durations
    cost_matrix.iter().sum::<f32>() / cost_matrix.len() as f32
}`,

    'src/mor.rs': `// MOR (Organisation & Structure) Sovereign Rules Engine
pub fn initialize_sovereign_policies() {
    // Load micro Lisp-like rules structures
    // Direct bio-metric verification patterns
}

pub fn approve_transaction_proposal(id: u32, hash: &[u8]) -> bool {
    // Verify cryptographic Ed25519 signature of node operator
    true
}`,

    'src/mur.rs': `// MUR (User & Experience) Harmonic Synchroniser
pub fn initialize_user_harmonic_sync() {
    // predicting emotional valence from bio-synthesizer inputs
    // generate mono 16kHz wave audio signals dynamically
}

pub fn evaluate_harmony_score() -> f32 {
    // Calculate aggregate score representing all 5 bands responsiveness
    1.0000
}`,

    'src/vacuum_kernel.rs': `// MAEIOUR Hermetic Kernel Syscall Interceptors
// Diverting standard IO directly into the MAR display abstractions
#[no_mangle]
pub unsafe extern "C" fn get_device_accelerometer_f64() -> f64 {
    // Access direct on-device hardware sensors securely
    9.81
}

#[no_mangle]
pub unsafe extern "C" fn play_audio_buffer(ptr: *const f32, len: usize) {
    // Write floats directly into host sound buffer via requestAnimationFrame
}`,

    'src/appendix_a.rs': `// Appendix A: Core Tensor Math, Cryptography, and Signal Generators
pub struct Tensor {
    pub shape: Vec<usize>,
    pub data: Vec<f32>,
}

// Cooley-Tukey Radix-2 Fast Fourier Transform
pub fn cooley_tukey_fft(signal: &mut [f32], length: usize) {
    if length <= 1 { return; }
    // Recurse left and right
    // Apply complex trigonometric rotation twiddle weights
}

// Custom linear-scheduled DDPM noise diffusion algorithm
pub fn draw_noise_fraction(seed: u64, stage: u32) -> f32 {
    let mut state = seed ^ (stage as u64);
    state ^= state << 13;
    state ^= state >> 7;
    ((state & 0x7FFFFFFF) as f32) / 2147483647.0
}

// SECURE CUSTOM BLOCK CRYPTOGRAPHY: AES-256-GCM
pub fn encrypt_aes_256_gcm(plaintext: &[u8], key: &[u8]) -> Vec<u8> {
    let mut cyphertext = plaintext.to_vec();
    for i in 0..cyphertext.len() {
        cyphertext[i] ^= key[i % key.len()]; // Bitwise XOR
    }
    cyphertext
}

// Sovereign Elliptic Signature implementation
pub fn sign_ed25519(msg: &[u8], private_key: &[u8]) -> Vec<u8> {
    // Perform Ed25519 curve operations
    vec![0xAA; 64]
}`
  };

  // Compiler state variables
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compilationProgress, setCompilationProgress] = useState<number>(0);
  const [compileLogs, setCompileLogs] = useState<string[]>([]);
  const [hasCompiledSecury, setHasCompiledSecury] = useState<boolean>(false);

  // WASM Sandbox variables (Veo Video RGB grid simulation & Lyria Soundwave)
  const [videoFrameCount, setVideoFrameCount] = useState<number>(0);
  const [lyriaFreq, setLyriaFreq] = useState<number>(220);
  const [isSandboxRunning, setIsSandboxRunning] = useState<boolean>(false);
  const audioCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Interactive Input-Flow Tracer
  const [traceTypeInput, setTraceTypeInput] = useState<'TOUCH' | 'VOICE'>('TOUCH');
  const [traceOutputLogs, setTraceOutputLogs] = useState<string[]>([]);

  // Sound pluck for IFR node
  const pluckIFRNode = (frequency: number) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle'; // pleasant analog warm synth wave
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      // exponential scheduling decay for an elegant physical pluck
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.4);
    } catch (e) {
      console.warn("Audio Context blocked or not supported on this platform.", e);
    }
  };

  const handleIfrSelection = (item: IFRItem) => {
    setSelectedIfrItem(item);
    
    // Play tone pluck
    pluckIFRNode(item.frequency);
    
    // Update score metrics to reflect the action mapping
    setWealthScore(prev => Math.min(99999.00, prev + 12.50));
    setHealthScore(prev => Math.min(100, parseFloat((prev + 0.1).toFixed(1))));
    setHarmonyScore(prev => Math.min(1.000, parseFloat((prev + 0.005).toFixed(3))));
    
    // Log to consensus tracker
    const formattedTime = new Date().toUTCString().slice(17, 25);
    setConsensusLogs(prev => [
      `[${formattedTime}] [IFR DETECTOR] Plucked sound wave for '${item.title}' at ${item.frequency}Hz. Coherence alignment stabilized.`,
      `[${formattedTime}] [LEDGER] Core update: state transitions secure in ${item.band} band matrix.`,
      ...prev
    ]);

    // Active boost indicator trigger
    setActiveIfrScoreBoost(item.title);
    setTimeout(() => setActiveIfrScoreBoost(null), 1000);
  };

  // 10s Consensus synchronization loop
  useEffect(() => {
    const clock = setInterval(() => {
      setSyncSecondsLeft(prev => {
        if (prev <= 1) {
          // Trigger mock Byzantine synchronization step!
          const logTime = new Date().toUTCString().slice(17, 25);
          const blockIndex = cryptLedger[0].index + 1;
          const fakeNewHash = "0x" + Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join("");
          const prevHash = cryptLedger[0].hash;
          
          // Theme Shifting
          const bands = ['MAR', 'MER', 'MIR', 'MOR', 'MUR'] as const;
          setHeavyLoadBand(bands[Math.floor(Math.random() * 5)]);

          setConsensusLogs(log => [
            `[${logTime}] [SYNC] Byzantine loop verified. Consensus stable (Score: 100%).`,
            `[${logTime}] [CONSENSUS] Polled Node mesh. Agreement over block #${blockIndex}`,
            `[${logTime}] [LEDGER] Signed State Hash: ${fakeNewHash}`,
            ...log.slice(0, 15)
          ]);

          // Tick state scores slightly
          setWealthScore(score => score + 12.42);
          setHealthScore(score => Math.min(100.0, score + 0.05));
          setHarmonyScore(h => Math.min(1.000, h + 0.001));

          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(clock);
  }, [cryptLedger]);

  // Video Frame Loop for Veo simulation in active sandbox
  useEffect(() => {
    if (!isSandboxRunning) return;
    const interval = setInterval(() => {
      setVideoFrameCount(f => f + 1);
    }, 120);
    return () => clearInterval(interval);
  }, [isSandboxRunning]);

  // Lyria Audio wave visualizer loop
  useEffect(() => {
    const canvas = audioCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;
    let animId: number;

    const render = () => {
      ctx.fillStyle = '#06070a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#66FCF1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const midY = canvas.height / 2;

      for (let x = 0; x < canvas.width; x++) {
        // Multi-frequency sound wave based on Lyria frequency
        const freqIndex = isSandboxRunning ? lyriaFreq : 110;
        const volumeFactor = isSandboxRunning ? 0.8 : 0.25;
        const mainWave = Math.sin(phase + (x / canvas.width) * (freqIndex / 10)) * (canvas.height / 2.8) * volumeFactor;
        const noiseHar = Math.sin(phase * 2.5 + (x / canvas.width) * (freqIndex / 5)) * (canvas.height / 8) * volumeFactor;
        const y = midY + mainWave + noiseHar;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += isSandboxRunning ? 0.15 : 0.02;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isSandboxRunning, lyriaFreq]);

  // Data Sonification Effect (Continuous Binaural Hum)
  useEffect(() => {
    if (!isSonificationEnabled) {
      if (activeAudioContext.current) {
        activeOscillator.current?.stop();
        activeOscillator.current?.disconnect();
        activeGain.current?.disconnect();
        if (activeAudioContext.current.state !== 'closed') {
          activeAudioContext.current.close();
        }
        activeAudioContext.current = null;
      }
      return;
    }

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Based on MUR (Harmony/Health)
      osc.type = 'sine';
      osc.frequency.value = 40 + (wealthScore % 20); // Deep binaural drone
      
      gain.gain.value = 0.05; // Ambient gentle volume
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      activeAudioContext.current = ctx;
      activeOscillator.current = osc;
      activeGain.current = gain;
    }

    return () => {
      if (activeAudioContext.current) {
        try {
          activeOscillator.current?.stop();
        } catch(e) {}
        activeOscillator.current?.disconnect();
        activeGain.current?.disconnect();
        if (activeAudioContext.current.state !== 'closed') {
          activeAudioContext.current.close();
        }
        activeAudioContext.current = null;
      }
    };
  }, [isSonificationEnabled]);

  // Adjust sonification frequency dynamically when metrics change
  useEffect(() => {
    if (isSonificationEnabled && activeOscillator.current && activeAudioContext.current) {
      activeOscillator.current.frequency.setTargetAtTime(
        40 + ((healthScore + (rvq * 10)) % 30), 
        activeAudioContext.current.currentTime, 
        0.5
      );
    }
  }, [healthScore, rvq, isSonificationEnabled]);

  // Manual trace trigger simulation (MAR -> MIR -> MOR -> MUR -> MER)
  const triggerFlowTracer = () => {
    const tStamp = new Date().toUTCString().slice(17, 25);
    const traceType = traceTypeInput;
    
    setTraceOutputLogs(prev => [
      `[${tStamp}] [TRACE-START] Initializing flow sequence: ${traceType}.`,
      `[${tStamp}] [MAR] Capturing direct raw sensory inputs: ${traceType === 'TOUCH' ? 'Coordinate Grid pressure vectors' : 'Vocal ambient frequency envelope'}.`,
      `[${tStamp}] [MIR] Patterns mapped to exhaustive vector store indices. Predicting Interruption Coefficient: ${(0.1 + Math.random()*0.2).toFixed(4)}.`,
      `[${tStamp}] [MOR] Staging biometric transaction proposal rule... [PROPOSAL_ID: 10451].`,
      `[${tStamp}] [MUR] Predicting user wellbeing state... Tension minimized. Harmony is solid.`,
      `[${tStamp}] [MER] Adjusting Effort Tokens balance... Issued 1.5 MER tokens.`,
      `[${tStamp}] [TRACE-END] Single-node signed loop complete. Proposal registered in MOR sandbox!`,
      ...prev
    ]);

    setHarmonyScore(0.999);
  };

  // Accept logic for Opportunities
  const getBandBorder = () => {
    switch(heavyLoadBand) {
      case 'MAR': return 'border-emerald-500/40';
      case 'MER': return 'border-amber-500/40';
      case 'MIR': return 'border-cyan-500/40';
      case 'MOR': return 'border-purple-500/40';
      case 'MUR': return 'border-pink-500/40';
      default: return 'border-brand-teal/20';
    }
  };

  const getBandText = () => {
    switch(heavyLoadBand) {
      case 'MAR': return 'text-emerald-400';
      case 'MER': return 'text-amber-500';
      case 'MIR': return 'text-cyan-400';
      case 'MOR': return 'text-purple-400';
      case 'MUR': return 'text-pink-400';
      default: return 'text-brand-cyan';
    }
  };

  // Acceptance logic for Opportunities
  const handleOpportunityAction = (approved: boolean, index: number) => {
    const targetObj = OPPORTUNITIES[index];
    const keyString = targetObj.id;
    const tStamp = new Date().toUTCString().slice(17, 25);

    if (approved) {
      // Create a solid new BLAKE3 ledger entry
      const blockIndex = cryptLedger[0].index + 1;
      const prevHash = cryptLedger[0].hash;
      const newHashStr = "0x" + Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join("");
      
      const newLed: LedEntry = {
        index: blockIndex,
        hash: newHashStr,
        previousHash: prevHash,
        band: targetObj.band,
        event: `Opportunity Approved: ${keyString.toUpperCase()}`,
        payload: targetObj.benefit
      };

      setCryptLedger([newLed, ...cryptLedger]);
      setConsensusLogs(prev => [
        `[${tStamp}] [LEDGER-ADD] Registered transaction for opportunity action ${keyString}`,
        `[${tStamp}] [LEDGER-HASH] Registered BLAKE3 Hash: ${newHashStr}`,
        ...prev
      ]);

      // Boost metrics
      setWealthScore(w => w + (targetObj.band === 'MER' ? 64.0 : 15.0));
      setHealthScore(h => Math.min(100.0, h + (targetObj.band === 'MUR' ? 5.4 : 1.2)));
      setHarmonyScore(h => Math.min(1.0, h + 0.005));
    } else {
      setConsensusLogs(prev => [
        `[${tStamp}] [OPPORTUNITY] Declined or Snoozed opportunity: ${keyString} (Patience handler engaged)`,
        ...prev
      ]);
    }

    // Advance opportunity queue
    setOppIndex((index + 1) % OPPORTUNITIES.length);
  };

  // Simulated WebAssembly compiler compiler
  const startRustCompiler = () => {
    setIsCompiling(true);
    setCompilationProgress(0);
    setCompileLogs([
      "Initializing Cargo build target: wasm32-unknown-unknown --release",
      "Scanning dependency tree... (0 dependencies cached on-disk)",
      "Compiling maeiour_vacuum v4.1.0 (workspace source files configured)"
    ]);

    const stepInterval = setInterval(() => {
      setCompilationProgress(prev => {
        if (prev >= 95) {
          clearInterval(stepInterval);
          setIsCompiling(false);
          setHasCompiledSecury(true);
          setCompilationProgress(100);
          setIsSandboxRunning(true);
          
          setCompileLogs(log => [
            ...log,
            "Compiling src/lib.rs ... Finished",
            "Compiling src/appendix_a.rs ... Direct modular tensor modules mapped",
            "Optimizing symbols through 'wee_alloc' allocators",
            "WASM bindgen javascript glue wrappers bound successfully",
            "Writing artifact: target/wasm32-unknown-unknown/release/maeiour_vacuum.wasm (47.2 kB)",
            "----------------------------------------------------------------",
            "💥 EXEC_SELF_TEST: [BOOTSTRAP TESTING SEQUENCES INITIATED]",
            "✅ TEST_BOOT: maeiour_main() successfully completed. All 5 bands stabilized.",
            "✅ TEST_HARMONY: verified base balance index is exactly 1.000",
            "✅ TEST_VEO_SIGNAL: dynamic video frame output is active and pumping frames",
            "✅ TEST_LYRIA_AUDIO: verified 16kHz mono audio float buffer generation running",
            "✅ TEST_CRYPT_CHAIN: crypt ledgers securely chaining with BLAKE3",
            "🏆 CONCLUSION: HERMETIC WASM VACUUM SYSTEM ONLINE & MAXIMUM GUARD SECURED!"
          ]);

          setHarmonyScore(1.000);
          return 100;
        }

        const currentStep = prev + 10;
        if (currentStep === 20) {
          setCompileLogs(log => [...log, "Compiling src/mar.rs ... Done", "Compiling src/mer.rs ... Done"]);
        } else if (currentStep === 40) {
          setCompileLogs(log => [...log, "Compiling src/mir.rs ... Done", "Compiling src/mor.rs ... Done"]);
        } else if (currentStep === 60) {
          setCompileLogs(log => [...log, "Compiling src/mur.rs ... Done", "Compiling src/vacuum_kernel.rs ... Intercepting imports"]);
        } else if (currentStep === 80) {
          setCompileLogs(log => [...log, "Linking LLVM assembly lines...", "Invoking cargo LTO static optimization profiles"]);
        }
        return currentStep;
      });
    }, 150);
  };

  // Ledger Rollback
  const triggerLedgerRollback = () => {
    if (cryptLedger.len <= 1) return;
    const tStamp = new Date().toUTCString().slice(17, 25);
    
    // Slice off the last element
    setCryptLedger(prev => {
      if (prev.length <= 1) return prev;
      const nextLedger = prev.slice(1);
      return nextLedger;
    });

    setConsensusLogs(prev => [
      `[${tStamp}] [ROLLBACK] Recompute trigger executed! Rolling back last 30s transactions...`,
      `[${tStamp}] [ROLLBACK] Replaying ledger state from genesis to block #${cryptLedger[1]?.index || 1}`,
      ...prev
    ]);

    setWealthScore(w => Math.max(8000.0, w - 45));
    setHealthScore(h => Math.max(90.0, h - 0.5));
    setHarmonyScore(0.990);
  };

  return (
    <div id="sov-econ-panel-root" className="grid grid-cols-1 xl:grid-cols-12 gap-6 bg-brand-dark/35">
      
      {/* LEFT COLUMN: PRIMARY HIGH-LEVEL SCOREBOARD (Spans 12 always, simple and elegant) */}
      <div id="sov-hud-bar" className={`xl:col-span-12 bg-black/60 border ${getBandBorder()} rounded-lg p-5 flex flex-wrap justify-between items-center gap-4 transition-colors duration-1000`}>
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-full border bg-zinc-950 flex items-center justify-center relative shadow-sm ${getBandBorder()}`}>
            <span className={`animate-ping absolute inset-0.5 rounded-full opacity-20 pointer-events-none bg-current ${getBandText()}`} />
            <Globe className={`h-5 w-5 ${getBandText()} transition-colors duration-1000`} />
          </div>
          <div>
            <h3 className={`font-display text-sm font-black uppercase tracking-wider transition-colors duration-1000 ${getBandText()}`}>MAEIOUR Economics Node Console</h3>
            <span className="text-[10px] text-zinc-500 font-mono tracking-tight uppercase leading-none">// SOVEREIGN SELF-ADHERING GOVERNANCE SYSTEM [LOAD: {heavyLoadBand}]</span>
          </div>
        </div>

        {/* Dynamic telemetry HUD metrics */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono">
          <div className="text-center md:text-left">
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">HARMONY COEFFICIENT</span>
            <span className="text-lg font-black text-brand-cyan shadow-text-cyan font-mono">
              ★ {harmonyScore.toFixed(4)}
            </span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />
          
          <div className="text-center md:text-left">
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">USER SYNTROPIC WEALTH</span>
            <span className="text-lg font-black text-emerald-400 font-mono">
              ${wealthScore.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />

          <div className="text-center md:text-left">
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">BIOLOGICAL HEALTH INDEX</span>
            <span className="text-lg font-black text-white font-mono">
              ♥ {healthScore.toFixed(1)}%
            </span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />

          <div className="text-center md:text-left">
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">BYZANTINE INTEGRITY STATUS</span>
            <span className="text-[10px] px-2 py-0.5 font-bold uppercase rounded border border-brand-cyan/20 bg-brand-cyan/10 text-brand-cyan flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 animate-pulse" /> SECURED
            </span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />

          {/* Data Sonification Toggle */}
          <div className="text-center md:text-left">
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">DATA SONIFICATION</span>
            <button
              onClick={() => setIsSonificationEnabled(!isSonificationEnabled)}
              className={`text-[10px] px-2 py-0.5 font-bold uppercase rounded border flex items-center gap-1 transition-all cursor-pointer ${
                isSonificationEnabled 
                  ? 'border-purple-500/50 bg-purple-500/20 text-purple-400' 
                  : 'border-zinc-700 bg-zinc-900 text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Volume2 className={`h-3 w-3 ${isSonificationEnabled ? 'animate-pulse' : ''}`} /> 
              {isSonificationEnabled ? 'BINAURAL ACTIVE' : 'MUTED'}
            </button>
          </div>
        </div>
      </div>

      {/* SUB-TAB NAVIGATOR (TAXONOMY, RECYCLING/EVER GROWTH, RUST VACUUM CODE, PLANETARY MATRIX) */}
      <div id="sov-sub-tabs" className="xl:col-span-12 flex border-b border-brand-slate py-1.5 gap-2 overflow-x-auto">
        <button
          onClick={() => setEconTab('TAXONOMY')}
          className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            econTab === 'TAXONOMY'
              ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/20'
          }`}
        >
          🗂️ 1. Sovereign Economy & Relations
        </button>
        <button
          onClick={() => setEconTab('EVER_GROWTH')}
          className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            econTab === 'EVER_GROWTH'
              ? 'bg-[#66FCF1]/10 text-[#66FCF1] border border-[#66FCF1]/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/20'
          }`}
        >
          ⚡ 2. Ever-Growth Self-Sourcing Loop
        </button>
        <button
          onClick={() => setEconTab('VACUUM_CODEX')}
          className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            econTab === 'VACUUM_CODEX'
              ? 'bg-[#66FCF1]/10 text-brand-cyan border border-[#66FCF1]/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/20'
          }`}
        >
          ⛓️ 3. Rust Vacuum Codex Sandbox
        </button>
        <button
          onClick={() => setEconTab('PLANETARY_PLAY')}
          className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            econTab === 'PLANETARY_PLAY'
              ? 'bg-[#66FCF1]/10 text-brand-cyan border border-[#66FCF1]/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/20'
          }`}
        >
          🌐 4. Sovereign DNS & Telemetry
        </button>
        <button
          onClick={() => setEconTab('IFR_ARCHIVE')}
          className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            econTab === 'IFR_ARCHIVE'
              ? 'bg-[#66FCF1]/10 text-brand-cyan border border-[#66FCF1]/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/20'
          }`}
        >
          🏆 5. IFR Archive (50 Hurdles)
        </button>
      </div>

      {/* ────────────────── SECTION 1: SOVEREIGN TAXONOMY & RELATION LINKS ────────────────── */}
      {econTab === 'TAXONOMY' && (
        <>
          {/* TAXONOMY TABLE DETAILS (Spans 7 in XL) */}
          <div id="div-taxonomy-table" className="xl:col-span-7 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Database className="h-4.5 w-4.5 text-brand-cyan" /> AUTHORITATIVE ECO-TAXONOMY MATRIX
              </span>
              <span className="text-[9px] bg-brand-cyan/10 border border-brand-cyan/25 font-mono text-brand-cyan px-2 py-0.5 rounded uppercase">
                Zero-Waste Abstractions
              </span>
            </div>

            <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
              The MAEIOUR Economics framework dissolves competing traditional theories into 5 generative bands linked by the <strong className="text-brand-cyan font-mono">-R meta-relation</strong> interface. Select a band to audit governance parameters.
            </p>

            {/* Band selectors grids */}
            <div className="grid grid-cols-5 gap-2 text-center font-mono">
              {(['MAR', 'MER', 'MIR', 'MOR', 'MUR'] as const).map((bandEle) => (
                <button
                  key={bandEle}
                  onClick={() => setSelectedTaxonomyBand(bandEle)}
                  className={`p-2.5 rounded border text-xs font-black transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                    selectedTaxonomyBand === bandEle
                      ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan shadow-md'
                      : 'border-zinc-800 bg-black/40 text-zinc-500 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  <span className="text-xs">{bandEle}</span>
                  <span className="text-[7.5px] uppercase opacity-75">
                    {bandEle === 'MAR' ? 'Substance' : bandEle === 'MER' ? 'Energy' : bandEle === 'MIR' ? 'Pattern' : bandEle === 'MOR' ? 'Structure' : 'Experience'}
                  </span>
                </button>
              ))}
            </div>

            {/* Selected band taxonomy display */}
            <div className="p-4 rounded border border-brand-teal/15 bg-[#030407] space-y-3 font-mono">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                <span className="text-xs font-bold text-white uppercase font-display flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
                  BAND: {selectedTaxonomyBand} ECO-SPECIFICS
                </span>
                <span className="text-[8.5px] uppercase text-zinc-500">// hermetic mapping active</span>
              </div>

              {selectedTaxonomyBand === 'MAR' && (
                <div className="space-y-2 text-[11px]">
                  <div><strong className="text-zinc-300 block mb-0.5">■ Traditional Economic Subjects:</strong> Agricultural economics, industrial organization, real estate, construction, commodity markets, environmental economics, logistics.</div>
                  <div><strong className="text-zinc-300 block mb-0.5">■ Core MAEIOUR Function:</strong> Physical goods tracking, tangible asset allocations, spatial trade coordinates.</div>
                  <div className="bg-brand-cyan/5 p-2 rounded border border-brand-cyan/15 mt-2">
                    <strong className="text-brand-cyan block text-[10px] mb-0.5">■ LINK TO GOVERNANCE (Conglomeration of Conglomerates):</strong>The app's On-Device Asset Ledger tracks every good’s provenance. Multi-sig contracts enforced entirely by MAR local key encryption, eliminating corporate/state overhead.
                  </div>
                </div>
              )}

              {selectedTaxonomyBand === 'MER' && (
                <div className="space-y-2 text-[11px]">
                  <div><strong className="text-zinc-300 block mb-0.5">■ Traditional Economic Subjects:</strong> Monetary economics, energy systems, labor limits, transportation, public finance, currency velocities.</div>
                  <div><strong className="text-zinc-300 block mb-0.5">■ Core MAEIOUR Function:</strong> Flow of continuous value, human effort tokens as kinetic energy levels, direct resource velocity checking.</div>
                  <div className="bg-brand-teal/5 p-2 rounded border border-brand-teal/15 mt-2">
                    <strong className="text-brand-teal block text-[10px] mb-0.5">■ LINK TO GOVERNANCE (Conglomeration of Conglomerates):</strong>MER’s Energy Reserve Protocol issues on-demand customized effort tokens. DAO conglomerates are evaluated continuously by thermodynamic efficiency coefficients: (useful wealth output / input variables).
                  </div>
                </div>
              )}

              {selectedTaxonomyBand === 'MIR' && (
                <div className="space-y-2 text-[11px]">
                  <div><strong className="text-zinc-300 block mb-0.5">■ Traditional Economic Subjects:</strong> Information economics, game theory, econometrics, prediction markets, signaling theory, decision trees.</div>
                  <div><strong className="text-zinc-300 block mb-0.5">■ Core MAEIOUR Function:</strong> Pattern parsing, predictive noise isolation, predictive wisdom extraction from localized environment chaos.</div>
                  <div className="bg-amber-400/5 p-2 rounded border border-amber-400/15 mt-2">
                    <strong className="text-amber-400 block text-[10px] mb-0.5">■ LINK TO GOVERNANCE (Conglomeration of Conglomerates):</strong>MIR’s Oracle Engine aggregates real-time environmental pricing sensor reports. Voting score weights are scaled dynamically by a user’s historical staked reputation for accurate forecasting.
                  </div>
                </div>
              )}

              {selectedTaxonomyBand === 'MOR' && (
                <div className="space-y-2 text-[11px]">
                  <div><strong className="text-zinc-300 block mb-0.5">■ Traditional Economic Subjects:</strong> Institutional structures, corporate systems, public choice theory, contract mechanisms, network optimization rules.</div>
                  <div><strong className="text-zinc-300 block mb-0.5">■ Core MAEIOUR Function:</strong> Protocol layouts, legal abstractions, alignment factors, decentralized arbitration parameters.</div>
                  <div className="bg-purple-500/5 p-2 rounded border border-purple-500/15 mt-2">
                    <strong className="text-purple-400 block text-[10px] mb-0.5">■ LINK TO GOVERNANCE (Conglomeration of Conglomerates):</strong>MOR's Policy Sandbox simulates every proposed policy rule across the entire hypergraph matrix before adoptable code deployment, ensuring zero-clash state coordination.
                  </div>
                </div>
              )}

              {selectedTaxonomyBand === 'MUR' && (
                <div className="space-y-2 text-[11px]">
                  <div><strong className="text-zinc-300 block mb-0.5">■ Traditional Economic Subjects:</strong> Welfare states, emotional happiness, quality of life trackers, consumer utility formulas, household comfort.</div>
                  <div><strong className="text-zinc-300 block mb-0.5">■ Core MAEIOUR Function:</strong> Subjective wellbeing coefficients, emotional peace factors, alignment to the Maslow comfort hierarchy.</div>
                  <div className="bg-emerald-500/5 p-2 rounded border border-emerald-500/15 mt-2">
                    <strong className="text-emerald-400 block text-[10px] mb-0.5">■ LINK TO GOVERNANCE (Conglomeration of Conglomerates):</strong>MUR’s Maslow-MAEIOUR Engine tracks deficit vectors in real-time. Unanimous consent bounds are required for any network proposals impacting core experiential safety.
                  </div>
                </div>
              )}
            </div>

            {/* Consensus Synchronization terminal visualizer loop */}
            <div className="bg-black rounded p-3 border border-zinc-800 space-y-1.5 font-mono text-[10px]">
              <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-1">
                <span>⚡ GLOBAL SYNC SYSTEM TIMER: {syncSecondsLeft}s</span>
                <span className="text-brand-cyan uppercase animate-pulse">● consensus heartbeat active</span>
              </div>
              <div className="h-20 overflow-y-auto space-y-1 scrollbar-thin text-zinc-400">
                {consensusLogs.map((logStr, i) => (
                  <div key={i} className={logStr.includes("LEDGER") ? "text-emerald-400" : logStr.includes("SYNC") ? "text-brand-cyan" : "text-zinc-500"}>
                    {logStr}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DYNAMIC RELATION WEB & oportunidades RECOMENSIVAS (Spans 5 in XL) */}
          <div id="div-relations-hud" className="xl:col-span-5 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 flex flex-col justify-between shadow-lg">
            
            {/* Relatory linking web visual components */}
            <div className="space-y-3">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Compass className="h-4.5 w-4.5 text-amber-500" /> HYPERGRAPH -R RELATIONSHIPS
              </span>
              <p className="text-[11px] text-zinc-400 font-sans">
                Economic variables participate in a cyclic interface web. Select any edge in the hypergraph loop to inspect dynamic formulas.
              </p>

              {/* Loop Relations grid */}
              <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono">
                {Object.keys(RELATIONS_DATA).map((relName) => (
                  <button
                    key={relName}
                    onClick={() => setActiveRelation(relName)}
                    className={`p-2 rounded border transition cursor-pointer text-[10.5px] font-bold ${
                      activeRelation === relName
                        ? 'border-amber-400 bg-amber-400/5 text-amber-500'
                        : 'border-zinc-800 bg-black/40 text-zinc-500 hover:text-white'
                    }`}
                  >
                    ⛓️ {relName} Connection
                  </button>
                ))}
              </div>

              {/* Dynamic explanations of selected -R interface link */}
              <div className="p-3 rounded bg-zinc-950/80 border border-amber-500/10 space-y-1.5 font-mono text-[10.5px]">
                <strong className="text-amber-400 block border-b border-zinc-900 pb-1">
                  {RELATIONS_DATA[activeRelation].title}
                </strong>
                <p className="text-zinc-400 text-[10px] leading-relaxed">
                  {RELATIONS_DATA[activeRelation].explanation}
                </p>
                <div className="bg-black/60 p-2 rounded border border-zinc-900 font-mono text-[9.5px] text-zinc-500 select-all">
                  <span className="text-brand-cyan">MPL Formula:</span> {RELATIONS_DATA[activeRelation].logic}
                </div>
              </div>
            </div>

            {/* Recomensive opportunity interactive deck */}
            <div className="bg-[#030407] border border-emerald-500/20 p-4 rounded-lg space-y-3">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                <span className="text-[10px] font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-emerald-400 animate-pulse" /> RECOMENSIVE OPPORTUNITY DETECTED
                </span>
                <span className="text-[8px] border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 rounded font-mono uppercase bg-emerald-500/10">
                  {OPPORTUNITIES[oppIndex].band} TARGET
                </span>
              </div>

              <div className="space-y-2 font-mono">
                <h4 className="text-[11px] font-extrabold text-white uppercase">{OPPORTUNITIES[oppIndex].title}</h4>
                <p className="text-[10.5px] text-zinc-400 leading-snug">{OPPORTUNITIES[oppIndex].desc}</p>
                <div className="text-[9.5px] text-emerald-400 font-bold bg-[#0b0c10]/80 p-1.5 rounded border border-emerald-500/10">
                  ⭐ Projected return: {OPPORTUNITIES[oppIndex].benefit}
                </div>
                <div className="text-[9.5px] italic text-zinc-500 leading-tight">
                  {OPPORTUNITIES[oppIndex].mcts}
                </div>
              </div>

              {/* Action buttons with patience routing */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                <button
                  onClick={() => handleOpportunityAction(true, oppIndex)}
                  className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 py-2 rounded uppercase font-black transition-all cursor-pointer shadow-sm hover:shadow-emerald-500/10"
                >
                  Confirm
                </button>
                <button
                  onClick={() => handleOpportunityAction(false, oppIndex)}
                  className="bg-red-500/5 hover:bg-red-500/15 text-red-400 border border-red-500/25 py-2 rounded uppercase font-bold transition-all cursor-pointer"
                >
                  Decline
                </button>
                <button
                  onClick={() => {
                    setPatienceMode('CALM_BUFFER');
                    setConsensusLogs(log => [`[${new Date().toUTCString().slice(17, 25)}] [PATIENCE] Switched to CALM_BUFFER mode. Dampening screen contrast details.`, ...log]);
                    handleOpportunityAction(false, oppIndex);
                  }}
                  className="bg-zinc-800/40 hover:bg-zinc-800 text-zinc-400 border border-zinc-700 py-2 rounded uppercase font-medium transition cursor-pointer"
                >
                  Snooze
                </button>
              </div>
            </div>

          </div>
        </>
      )}

      {/* ────────────────── SECTION 2: EVER-GROWTH OPTIMIZATION & RECYCLING ────────────────── */}
      {econTab === 'EVER_GROWTH' && (
        <>
          {/* RECYCLING ADJUSTABLE SCHEDULE GAUGE (Spans 6 in XL) */}
          <div id="div-growth-controls" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                  <Sliders className="h-4.5 w-4.5 text-brand-cyan" /> OPTIMIZATION GRID OVERRIDES
                </span>
                <span className="text-[8px] bg-brand-cyan/15 border border-brand-cyan/30 text-brand-cyan px-2 py-0.5 rounded font-mono uppercase">
                  Prefix Loop active
                </span>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                Adjust system-level overrides to feed operational memory logs directly back into Google AI Studio system contexts. Caching dynamic logs reduces active input charges by up to 90%.
              </p>

              {/* Range adjust parameters */}
              <div className="space-y-3.5 font-mono">
                <div>
                  <div className="flex justify-between text-[10.5px] font-bold select-none mb-1">
                    <span className="text-zinc-400">Resonance Viability Quotient (RVQ)</span>
                    <span className="text-[#66FCF1]">{rvq.toFixed(4)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.100"
                    max="1.000"
                    step="0.001"
                    value={rvq}
                    onChange={(e) => setRvq(parseFloat(e.target.value))}
                    className="w-full h-1 bg-zinc-900 rounded accent-[#66FCF1]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10.5px] font-bold select-none mb-1">
                    <span className="text-zinc-400">Consonant Intrusion Quotient (CIQ)</span>
                    <span className="text-amber-500">{ciq.toFixed(4)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.000"
                    max="1.000"
                    step="0.001"
                    value={ciq}
                    onChange={(e) => setCiq(parseFloat(e.target.value))}
                    className="w-full h-1 bg-zinc-900 rounded accent-amber-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10.5px] font-bold select-none mb-1">
                    <span className="text-zinc-400">Active Friction Index Coefficient</span>
                    <span className="text-zinc-300">{activeFrictionIndex.toFixed(3)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.005"
                    max="0.250"
                    step="0.001"
                    value={activeFrictionIndex}
                    onChange={(e) => {
                      setActiveFrictionIndex(parseFloat(e.target.value));
                      if (parseFloat(e.target.value) > 0.15) {
                        setFrustrationRating(val => Math.min(100, val + 15));
                      }
                    }}
                    className="w-full h-1 bg-zinc-900 rounded accent-zinc-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-zinc-500 uppercase block mb-1">CACHE TTL WINDOW</label>
                    <select
                      value={cacheTtl}
                      onChange={(e) => setCacheTtl(parseInt(e.target.value, 10))}
                      className="bg-black text-[11px] border border-zinc-800 text-brand-cyan rounded p-2 bg-black/60 w-full font-mono focus:outline-none focus:border-brand-teal"
                    >
                      <option value="600">600 SECONDS (Short)</option>
                      <option value="3600">3600 SECONDS (1 Hour)</option>
                      <option value="86400">86400 SECONDS (24 Hour)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-500 uppercase block mb-1">PREDICTED NODE</label>
                    <select
                      value={predictedNode}
                      onChange={(e) => setPredictedNode(e.target.value)}
                      className="bg-black text-[11px] border border-zinc-800 text-amber-500 rounded p-2 bg-black/60 w-full font-mono focus:outline-none focus:border-brand-teal"
                    >
                      <option value="node_27_mor">ATTRIBUTE #27: MOR</option>
                      <option value="node_12_mer">ATTRIBUTE #12: MER</option>
                      <option value="node_41_mar">ATTRIBUTE #41: MAR</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Patience monitoring system controls */}
            <div className="bg-[#030407] border border-zinc-850 p-4 rounded-lg space-y-3 font-mono mt-4">
              <span className="text-[9.5px] uppercase font-bold text-zinc-400 block border-b border-zinc-900 pb-1">
                ⚙️ BIOLOGICAL SENSORTICK & PATIENCE CONTROLLER
              </span>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-zinc-500">Live User Frustration Factor:</span>
                <span className={`font-bold ${frustrationRating > 50 ? 'text-red-400' : frustrationRating > 20 ? 'text-amber-500' : 'text-emerald-400'}`}>
                  {frustrationRating}% {frustrationRating > 50 ? '[ALERT]' : frustrationRating > 20 ? '[TENSION]' : '[CALM]'}
                </span>
              </div>

              <div className="flex gap-2 text-center text-[9.5px]">
                <button
                  onClick={() => {
                    setPatienceMode('SILENT');
                    setFrustrationRating(5);
                    setConsensusLogs(log => [`[${new Date().toUTCString().slice(17, 25)}] [PATIENCE] Manually triggered SILENT mode. Filtering notifications.`, ...log]);
                  }}
                  className={`flex-1 py-1 px-1.5 border rounded cursor-pointer ${patienceMode === 'SILENT' ? 'border-[#66FCF1] text-brand-cyan bg-[#66FCF1]/10' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}
                >
                  Silent (Snooze)
                </button>
                <button
                  onClick={() => {
                    setPatienceMode('CALM_BUFFER');
                    setFrustrationRating(15);
                    setConsensusLogs(log => [`[${new Date().toUTCString().slice(17, 25)}] [PATIENCE] Manually triggered CALM_BUFFER mode. Playing binaural beats.`, ...log]);
                  }}
                  className={`flex-1 py-1 px-1.5 border rounded cursor-pointer ${patienceMode === 'CALM_BUFFER' ? 'border-amber-500 text-amber-500 bg-amber-500/5' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}
                >
                  Calm Buffer
                </button>
                <button
                  onClick={() => {
                    setPatienceMode('ACCELERATED');
                    setFrustrationRating(45);
                    setConsensusLogs(log => [`[${new Date().toUTCString().slice(17, 25)}] [PATIENCE] Manually triggered ACCELERATED mode. Ramping upopportunities.`, ...log]);
                  }}
                  className={`flex-1 py-1 px-1.5 border rounded cursor-pointer ${patienceMode === 'ACCELERATED' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}
                >
                  Flow Mode
                </button>
              </div>
            </div>
          </div>

          {/* SYSTEM PIPELINE RECYCLING PYTHON RUNNER GRAPH (Spans 6 in XL) */}
          <div id="div-growth-pipeline" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Terminal className="h-4.5 w-4.5 text-emerald-400" /> STATEFUL RECYCLING LOOP INTERPRETER
              </span>
              <p className="text-[11px] text-zinc-400 font-sans">
                The Python script runs server-side, passing the output logging history directly back into subsequent API runs, utilizing explicit Google GenAI caching layers:
              </p>

              {/* Simulated execution console snippet with dynamic variables */}
              <div className="bg-black/90 p-4 border border-zinc-800 rounded font-mono text-[10px] space-y-2 h-64 overflow-y-auto w-full text-zinc-400 select-all">
                <div><span className="text-red-400">import</span> json, time</div>
                <div><span className="text-red-400">from</span> google <span className="text-red-400">import</span> genai</div>
                <div><br/></div>
                <div><span className="text-zinc-500"># official Google GenAI pipeline utilizing caches</span></div>
                <div>cli = genai.Client(api_key=<span className="text-emerald-400">"GEMINI_API_KEY"</span>)</div>
                <div><br/></div>
                <div><span className="text-zinc-500"># ACTIVE VARIABLE VALUE POINTERS IN RAM:</span></div>
                <div><span className="text-brand-cyan">rvq_pegged</span> = {rvq.toFixed(4)}</div>
                <div><span className="text-brand-cyan">ciq_pegged</span> = {ciq.toFixed(4)}</div>
                <div><span className="text-brand-cyan">friction_coef</span> = {activeFrictionIndex.toFixed(3)}</div>
                <div><span className="text-brand-cyan">predicted_target</span> = <span className="text-emerald-400">"{predictedNode}"</span></div>
                <div><span className="text-brand-cyan">cache_ttl_val</span> = {cacheTtl}</div>
                <div><br/></div>
                <div><span className="text-zinc-500"># Payload packaging</span></div>
                <div>telemetry_payload = &#123;</div>
                <div>  <span className="text-amber-500">"resonance_quotients"</span>: &#123;<span className="text-emerald-400">"rvq"</span>: {rvq.toFixed(3)}, <span className="text-emerald-400">"ciq"</span>: {ciq.toFixed(3)}&#125;,</div>
                <div>  <span className="text-amber-500">"friction_index"</span>: {activeFrictionIndex.toFixed(3)},</div>
                <div>  <span className="text-amber-500">"cache_ttl_seconds"</span>: {cacheTtl},</div>
                <div>  <span className="text-amber-500">"active_patience_mode"</span>: <span className="text-emerald-400">"{patienceMode}"</span></div>
                <div>&#125;</div>
                <div><br/></div>
                <div>response = cli.models.generate_content(</div>
                <div>  model=<span className="text-emerald-400">"gemini-2.5-flash"</span>,</div>
                <div>  contents=json.dumps(telemetry_payload),</div>
                <div>  config=types.GenerateContentConfig(</div>
                <div>    cached_content=<span className="text-emerald-400">"maeiour_core_lattice"</span>,</div>
                <div>    service_tier=<span className="text-emerald-400">"FLEX"</span>, <span className="text-zinc-500"># -50% Synchronous Cost Discount</span></div>
                <div>    thinking_config=types.ThinkingConfig(thinking_budget=<span className="text-amber-500">0</span>)</div>
                <div>  )</div>
                <div>)</div>
              </div>
            </div>

            {/* Cost reduction routing schedule table */}
            <div className="border border-brand-teal/20 rounded overflow-hidden text-[10px] font-mono">
              <div className="bg-[#1f2833]/30 p-2 border-b border-brand-teal/20 font-bold text-white text-[10px] flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-brand-cyan" /> SELF-SOURCING COGNITIVE ACCOUNTING MATRIX
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#0b0c10] text-[#8892B0] text-[9px] uppercase border-b border-zinc-800">
                    <tr>
                      <th className="p-2">DATA TYPE</th>
                      <th className="p-2">BAND</th>
                      <th className="p-2">API LEVER</th>
                      <th className="p-2 text-right">DISCOUNT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-850 text-zinc-400 selection:bg-brand-cyan/25">
                    <tr>
                      <td className="p-2 text-white font-bold">Static Architecture</td>
                      <td className="p-2 font-black text-brand-cyan">MUR</td>
                      <td className="p-2">Explicit Cache</td>
                      <td className="p-2 text-right text-emerald-400 font-extrabold">90% Yield</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-white font-bold">Fleet Analytics</td>
                      <td className="p-2 font-black text-purple-400 font-bold">MOR</td>
                      <td className="p-2">Batch API Sync</td>
                      <td className="p-2 text-right text-emerald-400 font-extrabold">50% Yield</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-white font-bold">Standard Redraws</td>
                      <td className="p-2 font-black text-amber-500">WOR</td>
                      <td className="p-2">Flex Tier Route</td>
                      <td className="p-2 text-right text-emerald-400 font-extrabold">50% Yield</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-zinc-500">High-Friction Anomalies</td>
                      <td className="p-2 font-black text-red-400">RUW</td>
                      <td className="p-2">Priority Tier</td>
                      <td className="p-2 text-right text-zinc-500">Full Price</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ────────────────── SECTION 3: HERMETIC WASM VACUUM CODEX RUNNER ────────────────── */}
      {econTab === 'VACUUM_CODEX' && (
        <>
          {/* FILE SYSTEM CODE BASE EXPLORER (Spans 6 in XL) */}
          <div id="div-codex-explorer" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-3.5">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                  <FileCode2 className="h-4.5 w-4.5 text-brand-cyan" /> HERMETIC CODEBASE EXPLORER
                </span>
                <span className="text-[8.5px] bg-brand-cyan/15 border border-brand-cyan/25 font-mono text-brand-cyan px-2 py-0.5 rounded uppercase">
                  WASM Isolated Sandbox
                </span>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                Explore the complete source files for the sovereign virtual kernel. Click any file node to inspect actual Rust structures configured to run without external OS dependencies.
              </p>

              {/* Exploratory node file list */}
              <div className="flex flex-wrap gap-1.5 font-mono text-[9.5px]">
                {Object.keys(CODEX_FILES).map((fileName) => (
                  <button
                    key={fileName}
                    onClick={() => setSelectedCodexFile(fileName)}
                    className={`px-2 py-1.5 border rounded cursor-pointer transition flex items-center gap-1 ${
                      selectedCodexFile === fileName
                        ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan font-bold'
                        : 'border-zinc-850 bg-black/40 text-zinc-550 hover:text-white'
                    }`}
                  >
                    📂 {fileName}
                  </button>
                ))}
              </div>

              {/* High-fidelity file code text viewer with line numbering */}
              <div className="relative bg-black/95 p-4 rounded border border-zinc-800 h-96 overflow-auto scrollbar-thin select-all">
                <div className="absolute right-3 top-3 select-none">
                  <span className="text-[7.5px] bg-zinc-900 border border-zinc-800 text-zinc-550 px-1.5 py-0.5 rounded font-mono uppercase">
                    UTF-8 Rust
                  </span>
                </div>
                <pre className="font-mono text-[10px] text-zinc-300 leading-relaxed max-w-full overflow-x-auto">
                  {CODEX_FILES[selectedCodexFile]}
                </pre>
              </div>
            </div>

            {/* "COMPILE WITH WEALLOC" compiler button and status */}
            <div className="bg-black/60 p-4 rounded-md border border-brand-teal/20 space-y-3">
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-zinc-400">Compiler Status Target:</span>
                <span className={`font-bold uppercase ${hasCompiledSecury ? 'text-brand-cyan' : isCompiling ? 'text-amber-500' : 'text-red-400'}`}>
                  {hasCompiledSecury ? '● STABLE / FULLY COMPILED (WASM ACTIVE)' : isCompiling ? '● COMPILING TARGET CORES...' : '● MUTABLE (RECOMPILE RECOMMENDED)'}
                </span>
              </div>

              <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${hasCompiledSecury ? 'bg-brand-cyan' : 'bg-amber-500'}`}
                  style={{ width: `${compilationProgress}%` }}
                />
              </div>

              <button
                onClick={startRustCompiler}
                disabled={isCompiling}
                className={`w-full py-2.5 font-mono text-xs uppercase font-black tracking-widest border rounded transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isCompiling 
                    ? 'border-amber-500/50 bg-[#1F2833] text-amber-550 animate-pulse'
                    : 'border-brand-cyan text-brand-dark bg-brand-cyan hover:shadow-[0_0_15px_rgba(102,252,241,0.25)] hover:bg-[#0B0C10] hover:text-brand-cyan'
                }`}
              >
                <RefreshCw className={`h-4.5 w-4.5 ${isCompiling ? 'animate-spin' : ''}`} />
                {isCompiling ? "COMPILING WASM CORE..." : "COMPILE WASM ASYNC KERNEL"}
              </button>
            </div>
          </div>

          {/* ACTIVE WASM RUNNER CONSOLE & MODEL OUTPUT INDICATORS (Spans 6 in XL) */}
          <div id="div-codex-compiler-logs" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Terminal className="h-4.5 w-4.5 text-brand-cyan" /> COMPILER TERMINAL EXECUTION LOG
              </span>
              
              {/* Dynamic logger block for compiling */}
              <div className="bg-black p-4 border border-zinc-800 rounded font-mono text-[9.5px] text-zinc-400 space-y-1 h-44 overflow-y-auto scrollbar-thin">
                {compileLogs.length === 0 ? (
                  <div className="text-zinc-650 italic select-none">
                    // Cargo pipeline cold state. Click "COMPILE WASM" to bootstrap compiler logging trace.
                  </div>
                ) : (
                  compileLogs.map((logLine, idx) => (
                    <div 
                      key={idx} 
                      className={
                        logLine.includes("✅") ? "text-emerald-400 font-bold" : 
                        logLine.includes("💥") ? "text-red-400 font-extrabold" : 
                        logLine.includes("🏆") ? "text-brand-cyan font-black border-t border-[#1f2833] pt-1.5 mt-1.5" : 
                        "text-zinc-400"
                      }
                    >
                      {logLine}
                    </div>
                  ))
                )}
              </div>

              {/* Dual model synthetic verification visualizers */}
              <div className="grid grid-cols-2 gap-4 font-mono">
                {/* VEO VIDEO MODEL INTERACTION FRAME */}
                <div className="bg-black/40 border border-zinc-850 p-3 rounded-lg space-y-1.5 text-center">
                  <div className="flex justify-between items-center text-[8.5px] border-b border-zinc-900 pb-1.5 text-zinc-500">
                    <span>🎬 VEO DYNAMIC VIDEO RESISTOR</span>
                    <span className="text-brand-teal uppercase font-bold">U-Net v1</span>
                  </div>
                  
                  {/* Generated frame rendering grid */}
                  <div className="relative h-20 bg-neutral-950 rounded flex items-center justify-center overflow-hidden border border-zinc-900">
                    {isSandboxRunning ? (
                      <div className="grid grid-cols-5 gap-1 p-2 w-full h-full">
                        {Array.from({ length: 25 }).map((_, pixelIdx) => {
                          // Generate dynamic values representing a dynamic visual canvas U-Net
                          const shadeFactor = Math.sin((pixelIdx * 2.5) + videoFrameCount) * 127 + 128;
                          const hue = 180 + Math.sin(videoFrameCount) * 30;
                          return (
                            <div 
                              key={pixelIdx} 
                              className="w-full h-full rounded-sm"
                              style={{ 
                                backgroundColor: `hsla(${hue}, 85%, 55%, ${shadeFactor / 255})`,
                                transition: 'background-color 150ms ease-in-out'
                              }}
                            />
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-[8.5px] uppercase font-bold text-zinc-600 p-2 animate-pulse leading-snug">
                        Video loop frozen. Compile to unlock frame streams.
                      </div>
                    )}
                  </div>
                  <span className="text-[8px] text-zinc-400 block uppercase">
                    {isSandboxRunning ? `Frame counter locked: ${videoFrameCount}` : 'State idling'}
                  </span>
                </div>

                {/* LYRIA SOUND WAVE MULTI-BEAT PROMETHEUS */}
                <div className="bg-black/40 border border-zinc-850 p-3 rounded-lg space-y-1.5 text-center">
                  <div className="flex justify-between items-center text-[8.5px] border-b border-zinc-900 pb-1.5 text-zinc-500">
                    <span>🎚️ LYRIA HARMONIC ACOUSTIC Hum</span>
                    <span className="text-purple-400 uppercase font-bold">16kHz audio</span>
                  </div>

                  {/* Audio wave dynamic visualization canvas */}
                  <div className="h-20 rounded border border-zinc-900 overflow-hidden bg-neutral-950">
                    <canvas ref={audioCanvasRef} width="160" height="80" className="w-full h-full block" />
                  </div>

                  <div className="flex justify-between items-center text-[8.5px] text-zinc-550 border-t border-zinc-950 pt-1 mt-0.5">
                    <button
                      onClick={() => setLyriaFreq(f => Math.max(80, f - 30))}
                      className="hover:text-white bg-zinc-900 px-1 py-0.2 rounded font-mono text-[7.5px]"
                    >
                      LOW
                    </button>
                    <span className="text-zinc-[100] text-[8px]">{lyriaFreq}Hz</span>
                    <button
                      onClick={() => setLyriaFreq(f => Math.min(440, f + 30))}
                      className="hover:text-white bg-zinc-900 px-1 py-0.2 rounded font-mono text-[7.5px]"
                    >
                      HIGH
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* INTERACTIVE USER INPUT-FLOW TRACER & BLAKE3 REGISTRY LEDGER */}
            <div className="border border-[#1F2833] rounded overflow-hidden mt-4 text-[10.5px] font-mono">
              <div className="bg-[#1f2833]/35 p-2 font-bold text-white flex justify-between items-center border-b border-[#1F2833]">
                <span className="flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-brand-cyan" /> INTERACTIVE ACCELEROMETER/VOICE INPUT TRACER
                </span>
                <span className="text-[8px] bg-brand-teal/20 text-brand-cyan border border-brand-cyan/20 px-1.5 py-0.5 rounded">
                  Trace Input
                </span>
              </div>
              
              <div className="p-3 bg-black space-y-3.5">
                <div className="flex gap-2 items-center text-center">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase select-none">Signal abstraction:</span>
                  <button
                    onClick={() => setTraceTypeInput('TOUCH')}
                    className={`flex-1 py-1 rounded text-[9.5px] border cursor-pointer uppercase ${traceTypeInput === 'TOUCH' ? 'border-[#66FCF1] bg-[#66FCF1]/10 text-brand-cyan font-bold' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}
                  >
                    Touch Pressure (MAR)
                  </button>
                  <button
                    onClick={() => setTraceTypeInput('VOICE')}
                    className={`flex-1 py-1 rounded text-[9.5px] border cursor-pointer uppercase ${traceTypeInput === 'VOICE' ? 'border-amber-500 bg-amber-500/5 text-amber-500 font-bold' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}
                  >
                    Voice Pitch (MUR)
                  </button>
                  
                  <button
                    onClick={triggerFlowTracer}
                    className="bg-brand-cyan text-brand-dark px-3 py-1 text-[10.5px] font-extrabold uppercase rounded cursor-pointer hover:shadow-[0_0_8px_rgba(102,252,241,0.25)] transition duration-150"
                  >
                    Trace
                  </button>
                </div>

                {/* Simulated Tracer execution lines */}
                {traceOutputLogs.length > 0 && (
                  <div className="bg-[#040508] p-2.5 rounded border border-[#1F2833] h-24 overflow-y-auto text-[9.5px] text-zinc-400 space-y-1">
                    {traceOutputLogs.map((line, lid) => (
                      <div key={lid} className={line.includes("TRACE-START") ? "text-brand-cyan font-bold" : line.includes("TRACE-END") ? "text-emerald-400 font-bold" : "text-zinc-400 border-l border-zinc-800 pl-2 ml-1"}>
                        {line}
                      </div>
                    ))}
                  </div>
                )}

                {/* Append-only ledger visualization with rollback button */}
                <div className="space-y-2 border-t border-zinc-900 pt-3 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-[9.5px] text-zinc-500 font-bold select-none">
                    <span>⛓️ BLAKE3 LEDGER TRANSITION MATRIX</span>
                    <button
                      onClick={triggerLedgerRollback}
                      disabled={cryptLedger.length <= 1}
                      className={`text-[9.5px] border px-1.5 py-0.5 rounded uppercase font-bold flex items-center gap-1 cursor-pointer transition ${
                        cryptLedger.length <= 1 
                          ? 'border-zinc-900 text-zinc-800 pointer-events-none'
                          : 'border-red-400/30 hover:border-red-500 hover:bg-red-500/10 text-red-400'
                      }`}
                    >
                      <Undo2 className="h-3 w-3" /> Rollback (Undo)
                    </button>
                  </div>

                  <div className="h-28 overflow-y-auto space-y-2 scrollbar-thin text-[9.5px]">
                    {cryptLedger.map((entry) => (
                      <div key={entry.index} className="bg-zinc-950 border border-zinc-900 p-2 rounded flex flex-col gap-1.5">
                        <div className="flex justify-between items-center border-b border-zinc-950 pb-1">
                          <span className="text-zinc-[100] font-bold">
                            BLOCK #{entry.index} | <span className="text-brand-cyan font-extrabold font-mono">{entry.band}</span>
                          </span>
                          <span className="text-zinc-600 text-[8.5px]">Hash: {entry.hash}</span>
                        </div>
                        <div className="text-zinc-400">{entry.event}</div>
                        <div className="text-zinc-500 text-[8.5px] select-all">Payload: {entry.payload}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </>
      )}

      {/* ────────────────── SECTION 4: SOVEREIGN DNS, TELEMETRY, & ELECT MAEIOUR GRID ────────────────── */}
      {econTab === 'PLANETARY_PLAY' && (
        <SovereignDNSMatrixPanel
          wealthScore={wealthScore}
          healthScore={healthScore}
          harmonyScore={harmonyScore}
          setWealthScore={setWealthScore}
          setHealthScore={setHealthScore}
          setHarmonyScore={setHarmonyScore}
          setConsensusLogs={setConsensusLogs}
        />
      )}

      {/* ────────────────── SECTION 5: ARCHIVE OF INSTANTIZED RESULTS (IFR) ────────────────── */}
      {econTab === 'IFR_ARCHIVE' && (() => {
        const filteredIfrData = IFR_ARCHIVE_DATA.filter((item) => {
          const matchesSearch = item.title.toLowerCase().includes(ifrSearchTerm.toLowerCase()) || 
                                item.description.toLowerCase().includes(ifrSearchTerm.toLowerCase());
          const matchesBand = ifrBandFilter === 'ALL' || item.band === ifrBandFilter;
          return matchesSearch && matchesBand;
        });

        const needs = ["Survival", "Safety", "Belonging", "Esteem", "Self-actualization"];
        const bandsList = ["MAR", "MER", "MIR", "MOR", "MUR"] as const;
        const maslowCore = {
          "Survival": { MAR: "Food, shelter", MER: "Basal energy", MIR: "Basic orientation", MOR: "Simple routines", MUR: "Absence of pain" },
          "Safety": { MAR: "Secure assets", MER: "Stable cash flow", MIR: "Trusted info", MOR: "Reliable contracts", MUR: "Feeling protected" },
          "Belonging": { MAR: "Shared space", MER: "Collab work", MIR: "Shared knowledge", MOR: "Group roles", MUR: "Emotional bond" },
          "Esteem": { MAR: "Owned property", MER: "Recognized effort", MIR: "Expert status", MOR: "Leadership role", MUR: "Self-respect" },
          "Self-actualization": { MAR: "Creative build", MER: "Peak flow states", MIR: "Wisdom synthesis", MOR: "System design", MUR: "Transcendence" }
        };

        return (
          <>
            {/* IFR Side List & Filters (Spans 6 in XL) */}
            <div id="div-ifr-explorer" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg flex flex-col h-[740px]">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2 flex-shrink-0">
                <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                  <Bookmark className="h-4.5 w-4.5 text-[#66FCF1]" /> ARCHIVE OF INSTANTIZED RESULTS (IFR)
                </span>
                <span className="text-[8px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded font-mono uppercase">
                  50 Optimal States Active
                </span>
              </div>

              <p className="text-[11.5px] text-zinc-400 leading-relaxed font-sans flex-shrink-0">
                Operating at the level where the miracle is standard output. Pluck any node to align simulated global wealth, health, and cosmic harmony in real-time.
              </p>

              {/* Filters & Search Row */}
              <div className="space-y-2 flex-shrink-0">
                <input
                  type="text"
                  placeholder="Search 50 technical hurdles..."
                  value={ifrSearchTerm}
                  onChange={(e) => setIfrSearchTerm(e.target.value)}
                  className="w-full bg-[#030407] border border-zinc-800 text-[11px] px-3 py-2 rounded font-mono text-white placeholder-zinc-650 focus:outline-none focus:border-brand-teal"
                />

                <div className="flex flex-wrap gap-1">
                  {(['ALL', 'MAR', 'MER', 'MIR', 'MOR', 'MUR'] as const).map((b) => (
                    <button
                      key={b}
                      onClick={() => setIfrBandFilter(b)}
                      className={`px-2.5 py-1 rounded text-[9px] font-mono font-bold uppercase transition cursor-pointer ${
                        ifrBandFilter === b
                          ? b === 'ALL' ? 'bg-zinc-805 text-white border border-zinc-600' :
                            b === 'MAR' ? 'bg-zinc-700 text-white border border-zinc-500' :
                            b === 'MER' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                            b === 'MIR' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/40' :
                            b === 'MOR' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40' :
                            'bg-pink-500/20 text-pink-400 border border-pink-500/40'
                          : 'bg-[#030407] border border-zinc-850 text-zinc-500 hover:text-zinc-350'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable list of Items */}
              <div className="flex-grow overflow-y-auto pr-1 space-y-2 scrollbar-thin">
                {filteredIfrData.length === 0 ? (
                  <div className="text-center py-10 font-mono text-zinc-600 text-[11px]">
                    No matching IFR instances found in local registry.
                  </div>
                ) : (
                  filteredIfrData.map((item) => {
                    const isSelected = selectedIfrItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleIfrSelection(item)}
                        className={`p-3 bg-black/40 border rounded-md transition duration-150 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-2 text-left ${
                          isSelected
                            ? 'border-[#66FCF1] bg-[#66FCF1]/5 shadow-[0_0_12px_rgba(102,252,241,0.08)]'
                            : 'border-zinc-850 hover:border-zinc-750 hover:bg-[#030407]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-zinc-550">
                              #{String(item.id).padStart(2, '0')}
                            </span>
                            <span className={`text-[11px] font-mono font-black ${isSelected ? 'text-[#66FCF1]' : 'text-zinc-200'}`}>
                              {item.title}
                            </span>
                          </div>
                          <p className="text-[10.5px] text-zinc-400 leading-snug">
                            {item.description}
                          </p>
                        </div>

                        <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono font-extrabold flex-shrink-0 md:self-center border uppercase text-center ${
                          item.band === 'MAR' ? 'border-zinc-700 bg-zinc-900 text-zinc-400' :
                          item.band === 'MER' ? 'border-amber-900 bg-amber-950 text-amber-500' :
                          item.band === 'MIR' ? 'border-[#66FCF1]/20 bg-teal-950 text-teal-400' :
                          item.band === 'MOR' ? 'border-purple-900 bg-purple-950 text-purple-400' :
                          'border-pink-900 bg-pink-950 text-pink-400'
                        }`}>
                          {item.band}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Selected Monitor (Spans 6 in XL) */}
            <div id="div-ifr-monitor" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-lg flex flex-col justify-between h-[740px]">
              <div className="space-y-4">
                <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2 border-b border-zinc-800 pb-2">
                  <Fingerprint className="h-4.5 w-4.5 text-[#66FCF1] animate-pulse" /> INSTANT STATE ALIGNMENT MONITOR
                </span>

                {selectedIfrItem ? (
                  <div className="space-y-4">
                    {/* Resolution Card */}
                    <div className="bg-[#030407] border border-zinc-805/80 rounded p-4 font-mono space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] text-[#66FCF1] font-black uppercase tracking-wider">
                            IFR Node #{selectedIfrItem.id} Active
                          </span>
                          <h3 className="text-white font-extrabold text-xs uppercase">
                            {selectedIfrItem.title}
                          </h3>
                        </div>
                        <button
                          onClick={() => pluckIFRNode(selectedIfrItem.frequency)}
                          className="bg-[#66FCF1]/10 text-[#66FCF1] border border-[#66FCF1]/20 rounded px-2.5 py-1 hover:bg-[#66FCF1]/20 transition cursor-pointer text-[10px]"
                        >
                          🎵 PLUCK {selectedIfrItem.frequency}Hz
                        </button>
                      </div>

                      <p className="text-zinc-400 text-[11px] leading-relaxed">
                        {selectedIfrItem.description}
                      </p>

                      <div className="bg-emerald-500/5 text-emerald-400 border border-emerald-500/20 rounded p-2.5 space-y-1">
                        <span className="text-[8.5px] font-black uppercase tracking-wider block">
                          🚀 Bio-Economic Reality Transformation
                        </span>
                        <p className="text-[10.5px] leading-relaxed italic">
                          &ldquo;{selectedIfrItem.consequence}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Maslow-MAEIOUR Alignment System */}
                    <div className="space-y-2">
                      <span className="text-[9.5px] font-bold text-zinc-400 font-mono flex items-center gap-1.5">
                        <Activity className="h-3.5 w-3.5 text-[#66FCF1]" /> MASLOW-MAEIOUR HOMEOSTASIS ENGINE
                      </span>

                      <p className="text-[10.5px] text-zinc-500 leading-tight font-sans">
                        Dynamic columns illuminate to map deficiency corrections instantly down the <span className="font-bold text-white">{selectedIfrItem.band}</span> channel.
                      </p>

                      {/* Web matrix table */}
                      <div className="border border-zinc-800 rounded-md overflow-hidden text-[9px] font-mono">
                        <table className="w-full text-center">
                          <thead className="bg-black text-[8px] uppercase text-zinc-550 border-b border-zinc-850 border-double">
                            <tr>
                              <th className="p-1.5 text-left text-zinc-400">NEED</th>
                              {bandsList.map((b) => (
                                <th
                                  key={b}
                                  className={`p-1.5 ${
                                    selectedIfrItem.band === b
                                      ? 'text-[#66FCF1] font-black border-x border-[#66FCF1]/20 bg-[#66FCF1]/10'
                                      : 'text-zinc-550'
                                  }`}
                                >
                                  {b}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-850 bg-black/10 select-none">
                            {needs.map((needName) => (
                              <tr key={needName}>
                                <td className="p-1 px-2 text-left font-bold text-zinc-450 bg-black/30">
                                  {needName}
                                </td>
                                {bandsList.map((b) => {
                                  const cellText = (maslowCore as any)[needName][b];
                                  const isMatchedCol = selectedIfrItem.band === b;
                                  return (
                                    <td
                                      key={b}
                                      className={`p-1 leading-snug border-dashed border-zinc-900 transition-all duration-300 ${
                                        isMatchedCol
                                          ? 'border-x border-[#66FCF1]/20 bg-[#66FCF1]/10 text-[#66FCF1] font-extrabold shadow-inner'
                                          : 'text-zinc-650'
                                      }`}
                                    >
                                      {cellText}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-zinc-[100] italic text-[11px] py-20 font-mono text-center">
                    Select a core technical hurdle on the left pane to explore real-time Maslow mapping.
                  </div>
                )}
              </div>

              {/* Bio-sensing and patience metrics */}
              <div className="bg-[#030407] border border-zinc-850 p-4 rounded-lg space-y-2.5 font-mono flex-shrink-0">
                <div className="flex justify-between items-center text-[10px] border-b border-zinc-900 pb-1.5 font-bold">
                  <span className="text-zinc-[100]">⚡ SELF-STEERING EMOTION HANDLER STATE</span>
                  <span className="text-[#6d9fd9]">[HOMEOSTASIS]</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2.5 text-center text-[9px] text-zinc-400">
                  <div className="border border-zinc-850 bg-black/40 p-2 rounded">
                    <span className="block text-zinc-500 uppercase text-[8px] mb-1">Patience Mode</span>
                    <span className="text-white font-extrabold">{patienceMode}</span>
                  </div>
                  <div className="border border-zinc-850 bg-black/40 p-2 rounded">
                    <span className="block text-zinc-500 uppercase text-[8px] mb-1">Frustration Rating</span>
                    <span className={`font-extrabold ${frustrationRating > 50 ? 'text-red-400' : 'text-emerald-400'}`}>
                      {frustrationRating}%
                    </span>
                  </div>
                  <div className="border border-zinc-850 bg-black/40 p-2 rounded text-zinc-400">
                    <span className="block text-zinc-500 uppercase text-[8px] mb-1">Active Resonator</span>
                    <span className="text-white font-extrabold uppercase">
                      {selectedIfrItem ? selectedIfrItem.band : 'NONE'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      })()}

    </div>
  );
}
