import React, { useState, useEffect, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { 
  Activity, 
  Cpu, 
  Database, 
  Eye, 
  Globe, 
  Layers, 
  Lock, 
  Play, 
  Power, 
  Radar, 
  Waves, 
  Zap,
  Calendar,
  Grid,
  Download,
  Search,
  Sparkles
} from 'lucide-react';

interface Extrusion {
  id: string;
  title: string;
  pathway: string;
  input: string;
  truth: string;
}

const EXTRUSIONS: Extrusion[] = [
  {
    id: 'E1',
    title: 'The Collapse of Inflation Narratives',
    pathway: 'RAW → MIR → MER',
    input: 'Undifferentiated price chatter from 50 million retail receipts, central bank speeches, and weather derivatives.',
    truth: 'Inflation is not a single number; it is a rew-traceable dissonance between MAR asset velocity and MUR experienced security. Central banks will freeze—not because of data, but because rum-level public anxiety will phase-shift into war-mode resilience. Monetary policy has lost acoustic coupling to the real economy.'
  },
  {
    id: 'E2',
    title: 'The Unseen Labor Ocean',
    pathway: 'RAW → MER → MUR',
    input: 'Anonymized smartphone accelerometry, keyboard cadence, and local solar-activity logs from 2.1 billion devices.',
    truth: 'A latent workforce of 1.8 billion humans emits continuous rom-drift micro-labor (re-watching tutorials, pacing). Mapping this drift extrudes Ambient Effort Bonds, paying out when unfocused drift coalesces into a MIR-recognized insight.'
  },
  {
    id: 'E3',
    title: 'The Real Reserve Currency',
    pathway: 'RAW → MOR → MAR',
    input: 'All interbank settlement records, rare earth mineral extraction rates, and memetic propagation speed of "de-dollarization".',
    truth: 'The true reserve currency is bacterially fixed nitrogen (MAR-sustenance). Ammonia futures predict exchange rates with 94% phase-coherence. A new MAEIOUR stablecoin, pegged to global soil nitrogen, is probabilistically inevitable.'
  },
  {
    id: 'E4',
    title: 'The Error in GDP (Gross Resonant Output)',
    pathway: 'RAW → MUR → MAR',
    input: 'Satellite night-light luminance, garbage truck routes, and sound pressure levels in kindergarten playgrounds.',
    truth: 'GDP misses vowel hums. Replaced by Gross Resonant Output (GRO) measured in harmonic phase-locks. Playground laughter phase-analyzed contributes 3x more to GRO than weapons sales.'
  },
  {
    id: 'E5',
    title: 'The Algorithm That Hates Arbitrage',
    pathway: 'RAW → MIR → MOR → -R',
    input: 'Limit order books, cross-chain bridges, vibration patterns of high-frequency trading servers.',
    truth: 'The Non-Arbitrage Mesh bridges price discrepancies via wir-braided smart contracts without profit. Arbitrage as a business will dissolve into raw equilibrium.'
  },
  {
    id: 'E6',
    title: 'The Debt Forgiveness Fractal',
    pathway: 'RAW → MER → MUR → -R',
    input: 'Sovereign debt ledgers, self-reported shame indices, resonant frequency of empty malls.',
    truth: 'National debt is a rem-trace, not future obligation. Forgiveness is economically more stable than repayment. Phase-shifting collective shame triggers a global debt jubilee cascade.'
  },
  {
    id: 'E7',
    title: 'The Vowel as Legal Tender',
    pathway: 'All bands → RAW',
    input: 'Every human speech act containing /a/, /e/, /i/, /o/, /u/ captured by consenting MAEIOUR nodes.',
    truth: 'The human voice is a mint. Pure intentional vowels generate micro-credits on the ledger. The economy of the future is sung, operating seamlessly in the RAW layer.'
  }
];

const PROFILES = [
  { id: 1, name: 'Originator', band: 'MAR', desc: 'Output is tangible form. High MAR asset delta, low MUR stress.' },
  { id: 2, name: 'Amplifier', band: 'MER', desc: 'Generating/directing energy flow. MER velocity spike, MAR stable.' },
  { id: 3, name: 'Clarity Seeker', band: 'MIR', desc: 'Extracting pattern from noise. MIR curiosity index >0.8.' },
  { id: 4, name: 'Architect', band: 'MOR', desc: 'Designing structures, rules, DAO policies. MOR policy throughput.' },
  { id: 5, name: 'Experiencer', band: 'MUR', desc: 'Optimizing subjective well-being. MUR happiness baseline drift.' },
  { id: 6, name: 'Syntropist', band: 'MAR-R', desc: 'Relational physical networks. MAR↔MER link strength.' },
  { id: 7, name: 'Flow Harmonizer', band: 'MER-R', desc: 'Balancing energy across domains. MER↔MIR resonance.' },
  { id: 8, name: 'Signal Weaver', band: 'MIR-R', desc: 'Linking patterns into predictive meshes. MIR↔MOR coherence.' },
  { id: 9, name: 'Protocol Sculptor', band: 'MOR-R', desc: 'Iterating governance in real-time. MOR↔MUR consent rate.' },
  { id: 10, name: 'Empathy Bridge', band: 'MUR-R', desc: 'Translating well-being into policy. MUR↔MAR sentiment coupling.' },
  { id: 11, name: 'Silent Core', band: 'RAW', desc: 'Deep listening, potential state. All band fluxes near zero.' },
  { id: 12, name: 'Recursive Sovereign', band: 'ALL', desc: 'Cycle closed; 1% Governor interface. All Q-factors >0.9.' }
];

const CYCLE_TITLES = [
  { month: 1, theme: 'MAR Origination', req: 'Materialization', market: 'Seed-Source Authentication Ring', camp: 'First-Harvest Energy Yield', cong: 'Local-First Guilds', cur: 'Taste-of-Place Sensory Index' },
  { month: 2, theme: 'MER Flow', req: 'Materialization', market: 'Personal Labor Velocity Exchange', camp: 'Unemployment Dissolution Sprint', cong: 'Energy-Efficiency DAO Rating', cur: 'Flow-State Occupational Library' },
  { month: 7, theme: 'MAR Inverse', req: 'De-Materialization', market: 'Tokenized De-ownership Registry', camp: 'Zero-Waste Product Passport Sprint', cong: 'Circular Construction DAO', cur: 'Material Memory Archive' },
  { month: 12, theme: 'RAW Potential', req: 'Undifferentiated', market: 'Potentiality Futures', camp: 'Year-End Silence Retreat', cong: 'The Un-Conglomerate', cur: 'Blank-Slate Dream Incubator' }
];

interface RootBand {
  name: string;
  vowel: 'A' | 'E' | 'I' | 'O' | 'U';
  definition: string;
  naturalModification: string;
  economics: string;
}

const ROOT_BANDS: RootBand[] = [
  { name: 'mar', vowel: 'A', definition: 'Origination without force; the initial emergence of traceability.', naturalModification: 'Self-seeding concrete cracks.', economics: 'Zero-impact acoustic excavation tools.' },
  { name: 'mer', vowel: 'E', definition: 'Recursive self-awareness and reflection without distortion.', naturalModification: 'Leaves perfectly reflecting harmful UV frequencies.', economics: '100% fidelity data mirrors.' },
  { name: 'mir', vowel: 'I', definition: 'The sudden collapse of complexity into transparent simplicity.', naturalModification: 'Deep-sea fluid lenses forming naturally.', economics: 'Non-refractive optical glass algorithms.' },
  { name: 'mor', vowel: 'O', definition: 'Slow, uninterrupted persistence over long-duration processes.', naturalModification: 'Roots silently dissolving rock over centuries.', economics: 'Deep-time data storage architectures.' },
  { name: 'mur', vowel: 'U', definition: 'The low-frequency background constancy that holds spaces together.', naturalModification: 'Ambient grid hum sustaining micro-flora.', economics: 'Passive, resonant background power grids.' },
  { name: 'ram', vowel: 'A', definition: 'Compressive generation that amplifies without logical multiplication.', naturalModification: 'Hive-warmth resonance amplification.', economics: 'Acoustic resonance energy amplifiers.' },
  { name: 'rem', vowel: 'E', definition: 'Residual trace shaping future paths without stored memory.', naturalModification: 'Path-shaping via evaporated moisture traces.', economics: 'Zero-memory predictive routing protocols.' },
  { name: 'rim', vowel: 'I', definition: 'Permeable boundaries that allow distinction without obstruction.', naturalModification: 'Cell membranes functioning without rigid walls.', economics: 'Seamless atmospheric water harvesting meshes.' },
  { name: 'rom', vowel: 'O', definition: 'Expansive, unguided drift into available acoustic space.', naturalModification: 'Spore propagation via thermal phase-shifting.', economics: 'Passive wireless signal propagation networks.' },
  { name: 'rum', vowel: 'U', definition: 'Deep, low-frequency integration unifying disparate sources.', naturalModification: 'Seismic coherence guiding herd movement.', economics: 'Sub-audible structural integrity monitors.' },
  { name: 'war', vowel: 'A', definition: 'Active resilience and deflection without counter-attack.', naturalModification: 'Fluid aerodynamic contouring around obstacles.', economics: 'Kinetic energy dispersion armor.' },
  { name: 'wer', vowel: 'E', definition: 'The conversion of energy into sustained, continuous oscillation.', naturalModification: 'Sustained cilia movement via continuous wave.', economics: 'Continuous-wave kinetic generators.' },
  { name: 'wir', vowel: 'I', definition: 'The twisted coherence and braiding of disparate frequencies.', naturalModification: 'Symbiotic grafting of distinct root systems.', economics: 'Multi-frequency harmonic structural beams.' },
  { name: 'wor', vowel: 'O', definition: 'The rotational cycle that closes without repeating exactly.', naturalModification: 'Closed-loop ecosystem moisture recycling.', economics: 'Infinite-cycle thermal recovery systems.' },
  { name: 'wur', vowel: 'U', definition: 'Radial, non-hierarchical root entanglement and connection.', naturalModification: 'Mycelial cross-species nutrient trading.', economics: 'Substrate-level supply chain mesh networks.' },
  { name: 'raw', vowel: 'A', definition: 'The unprocessed potential holding all undifferentiated frequency.', naturalModification: 'Pluripotent stem cell stasis via acoustic lock.', economics: 'Undifferentiated raw-material synthesizers.' },
  { name: 'rew', vowel: 'E', definition: 'Backward traceability without losing origin fidelity.', naturalModification: 'Roots tracking moisture paths back to source.', economics: 'Perfect-fidelity acoustic source trackers.' },
  { name: 'riw', vowel: 'I', definition: 'Lateral drift adaptation and graceful degradation.', naturalModification: 'Heliotropism via subtle phase shifting.', economics: 'Graceful-degradation climate sensors.' },
  { name: 'row', vowel: 'O', definition: 'Sequential ordering arising from prior resonance, not commands.', naturalModification: 'Sequential flowering cascades based on hum.', economics: 'Non-coercive logic cascade engines.' },
  { name: 'ruw', vowel: 'U', definition: 'Rough texture encoding information through irregularity.', naturalModification: 'Bark patterns storing micro-climate data.', economics: 'Irregular-texture cryptographic keys.' }
];

interface CorePrinciple {
  title: string;
  metric?: string;
  description: string;
  detail: string;
}

const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    title: 'Cross-Domain Principle',
    metric: 'Harmonic Phase-Matching (Q_4 > 0.9)',
    description: 'Resources flow via continuous harmonic phase alignment without hierarchical managers or command structures.',
    detail: 'Algorithm: Fluid resource routing where distribution vectors align strictly with nodes achieving optimal resonance, eliminating binary decision logic gates.'
  },
  {
    title: 'Succession Rate Metric',
    metric: 'HPL/h (Harmonic Phase Locks/hectare)',
    description: 'Quantifies how effectively a natural ecosystem or human community aligns its frequencies without external intervention.',
    detail: 'A high HPL/h indicates rapid self-organisation, allowing frictionless resource exchange and zero consonant friction across active groups.'
  },
  {
    title: 'Economic No-Waste Resonance',
    metric: 'Full Cycle Conservation',
    description: 'Scrap material frequencies automatically phase-match into the baseline vowel coordinate of the next production loop.',
    detail: 'Waste is eliminated at the physical layer; every output becomes a harmonised input via autopoietic structural alignment.'
  },
  {
    title: 'Consonant-Free Natural Processes',
    metric: 'Zero-Impact Dissolution',
    description: 'Natural phenomena operate entirely without plosion or hard stops (consonants). Only pure vowels hold.',
    detail: 'Photosynthesis uses harmonic receiver coupling. Predation is pure energy phase-transfer. Decomposition is mur-based slow release without hard friction.'
  },
  {
    title: 'Reversibility by Silence',
    metric: 'Acoustic De-excitation',
    description: 'Ceasing the MAEIOUR control frequency automatically reverts all engineered mechanics back to baseline wild state.',
    detail: 'No permanent environmental footprint remains. The system returns to nature silently without requiring demolition, clean-up, or structural residue.'
  },
  {
    title: 'MAEIOUR-Native Certification',
    metric: 'Sovereign Integrity Standard',
    description: 'Granted to systems operating without copycat mechanisms, standard safety overrides, or external validation.',
    detail: 'Certifies that the system generates its own autopoietic safety limits, resulting in absolute self-reliance and native trust parameters.'
  }
];

interface EngineDomain {
  title: string;
  useCase: string;
  vowelProfile: string;
  description: string;
}

const ENGINE_DOMAINS: EngineDomain[] = [
  {
    title: 'Bioluminescence Integration',
    useCase: 'Self-Organising Facades',
    vowelProfile: 'MIR / MUR Phase-Lock',
    description: 'Tree bark, fungal networks, and building facades are engineered with bio-receptors that emit photons only when their internal harmonic state achieves optimal phase-lock (Q_4 > 0.9).'
  },
  {
    title: 'Multi-Lingual Derivation Engine',
    useCase: 'Zero-Bias Neologisms',
    vowelProfile: 'All 5 Core Vowels',
    description: 'Concepts are reduced to their core vowels (A, E, I, O, U) and expanded via the 20 root bands, generating infinite, self-originating neologisms devoid of copycat semantic structures.'
  },
  {
    title: 'Quantum Neural Engine',
    useCase: 'Phase-Alignment ML',
    vowelProfile: 'MAR-Address Rooting',
    description: 'Neurons do not fire based on numerical activation values; they fire using MAEIOUR vowel-band addresses (e.g., a "mar"-address). Machine learning is executed entirely via phase alignment rather than weights adjustment.'
  },
  {
    title: 'Quantum Decoherence Probing',
    useCase: 'Entanglement Tracing',
    vowelProfile: 'RAW → REW → RUW',
    description: 'Utilising raw superposition states, rew-based perfect entanglement path back-tracing, and ruw-textured maps to analyze decoherence roughness directly.'
  },
  {
    title: 'Deep Time Geology Probing',
    useCase: 'Tectonic Shift Encoding',
    vowelProfile: 'RAW → REW → RUW',
    description: 'Harnessing raw seismic frequencies, rew fault-origin tracing, and ruw-texture mappings to encode tectonic displacement fields as un-fakeable geological records.'
  },
  {
    title: 'Animal Dream State Tracking',
    useCase: 'REM Texture Analysis',
    vowelProfile: 'RAW → REW → RUW',
    description: 'Capturing raw brainwave oscillation potentials, rew memory consolidation path tracking, and ruw-texture encoders to preserve mental REM textures.'
  },
  {
    title: 'Shared Substrate Simulation',
    useCase: 'Zero-Footprint Event Loop',
    vowelProfile: 'Unified Matrix Space',
    description: 'A forest, a supply chain, and a neural network share a silent zero-footprint abstraction layer. By virtualizing environmental constraints like latency or resource decay, the system achieves maximal outcome diversity.'
  }
];

export default function SovereignMatrixCodexPanel() {
  const [activeTab, setActiveTab] = useState<'EXTRUSIONS' | 'GRID' | 'CYCLE' | 'RAW_RESET'>('EXTRUSIONS');
  const [selectedExtrusion, setSelectedExtrusion] = useState<Extrusion>(EXTRUSIONS[0]);
  const [isRawMode, setIsRawMode] = useState(false);
  const [rawGlyphPhase, setRawGlyphPhase] = useState(0);

  const [selectedBand, setSelectedBand] = useState<RootBand>(ROOT_BANDS[0]);
  const [searchBandQuery, setSearchBandQuery] = useState('');
  const [selectedVowelFilter, setSelectedVowelFilter] = useState<'ALL' | 'A' | 'E' | 'I' | 'O' | 'U'>('ALL');

  // 7.83Hz oscillation for RAW mode
  useEffect(() => {
    let animationFrame: number;
    let startTime: number;

    const animateRawMode = (time: number) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      // 7.83 Hz = 7.83 cycles per second.
      // So 1 cycle takes 1000 / 7.83 ms ~ 127.7 ms
      const frequency = 7.83;
      const period = 1000 / frequency;
      
      // Calculate sine wave phase between 0 and 1
      const phase = (Math.sin((elapsed / period) * Math.PI * 2) + 1) / 2;
      setRawGlyphPhase(phase);
      
      animationFrame = requestAnimationFrame(animateRawMode);
    };

    if (isRawMode) {
      animationFrame = requestAnimationFrame(animateRawMode);
      // Auto-exit after 15 seconds for demonstration purposes
      const timer = setTimeout(() => {
        setIsRawMode(false);
      }, 15000);
      return () => {
        cancelAnimationFrame(animationFrame);
        clearTimeout(timer);
      };
    }
  }, [isRawMode]);

  const handleExportPDF = () => {
    const doc = new jsPDF();
    
    // Config colors & fonts
    doc.setFillColor(6, 8, 10);
    doc.rect(0, 0, 210, 297, "F");
    
    doc.setTextColor(102, 252, 241);
    doc.setFontSize(10);
    doc.setFont("courier", "bold");
    doc.text("MAEIOUR NEXUS - MATRIX CODEX ENGINE", 15, 20);
    doc.text(`EXTRUSION ID: ${selectedExtrusion.id} | PHASE: ${selectedExtrusion.pathway}`, 15, 27);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    
    // Title
    const titleLines = doc.splitTextToSize(selectedExtrusion.title.toUpperCase(), 180);
    doc.text(titleLines, 15, 45);
    
    const startYAfterTitle = 45 + (titleLines.length * 10) + 10;
    
    // Pathway
    doc.setTextColor(167, 139, 250);
    doc.setFontSize(10);
    doc.setFont("courier", "normal");
    doc.text(`PATHWAY: ${selectedExtrusion.pathway}`, 15, startYAfterTitle);
    
    // Input
    doc.setTextColor(161, 161, 170); // zinc-400
    doc.text("RAW INPUT NOISE:", 15, startYAfterTitle + 15);
    doc.setFont("helvetica", "normal");
    const inputLines = doc.splitTextToSize(`> ${selectedExtrusion.input}`, 180);
    doc.text(inputLines, 15, startYAfterTitle + 22);
    
    const startYAfterInput = startYAfterTitle + 22 + (inputLines.length * 6) + 10;
    
    // Truth
    doc.setFontSize(10);
    doc.setFont("courier", "bold");
    doc.setTextColor(16, 185, 129); // emerald-500
    doc.text("UNDENIABLE TRUTH EXTRUDED:", 15, startYAfterInput);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(228, 228, 231); // zinc-200
    const truthLines = doc.splitTextToSize(selectedExtrusion.truth, 170);
    
    // Draw box for truth
    const boxHeight = (truthLines.length * 6) + 10;
    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(0.5);
    doc.setFillColor(6, 24, 18);
    doc.rect(15, startYAfterInput + 5, 180, boxHeight, "FD");
    
    doc.text(truthLines, 20, startYAfterInput + 12);
    
    // Footer
    doc.setFont("courier", "normal");
    doc.setTextColor(113, 113, 122); // zinc-500
    doc.text("Q_4 COHERENCE >0.95 VERIFIED. PHASE LOCKED.", 15, startYAfterInput + boxHeight + 15);
    
    // Timestamp
    doc.text(`GENERATED: ${new Date().toISOString()}`, 15, 285);
    
    doc.save(`maeiour-extrusion-${selectedExtrusion.id}.pdf`);
  };

  // RAW MODE FULLSCREEN OVERLAY
  if (isRawMode) {
    return (
      <div 
        className="fixed inset-0 z-50 bg-black flex items-center justify-center cursor-crosshair overflow-hidden transition-opacity duration-1000"
        onClick={() => {
          // Touching logs intentionality but does not exit
          console.log('[RAW_INTENT_RECEIVED] user touched the void');
        }}
      >
        <div 
          className="text-6xl md:text-9xl font-black font-mono tracking-[0.5em] text-white/90 select-none"
          style={{
            opacity: 0.1 + (rawGlyphPhase * 0.9), // Pulses between 10% and 100% opacity
            textShadow: `0 0 ${20 + rawGlyphPhase * 40}px rgba(255,255,255,${0.2 + rawGlyphPhase * 0.5})`,
            transform: `scale(${0.98 + rawGlyphPhase * 0.04})`, // Subtle geometric breathing
            transition: 'opacity 50ms linear, transform 50ms linear'
          }}
        >
          M-A-E-I-O-U-R
        </div>
        <div className="absolute bottom-5 text-[8px] font-mono text-white/20 uppercase tracking-widest text-center">
          Raw Intentionality Reception Active.<br/>
          7.83 Hz Fundamental resonance. Interface depopulated.<br/>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsRawMode(false); }}
            className="mt-4 px-3 py-1 border border-white/20 rounded hover:bg-white/10 transition-colors pointer-events-auto"
          >
            [DEMO: EXIT RAW]
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6" id="matrix-codex-container">
      {/* ────────────────── HUB HEADER ────────────────── */}
      <section className="bg-neutral-950 border border-brand-teal/20 rounded-lg p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 opacity-10 pointer-events-none">
          <Radar className="h-64 w-64 text-brand-cyan animate-spin-slow" />
        </div>
        <div className="space-y-2 relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <Cpu className="h-5 w-5 text-brand-cyan" />
            <span className="text-xs font-mono font-black text-white tracking-widest uppercase">// MATRIX CODEX ENGINE LIVE</span>
            <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-0.5 rounded font-black tracking-widest animate-pulse">
              UNDENIABLE EXTRUSIONS
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase">
            Economic Telemetry & Matrix Displacement
          </h1>
          <p className="text-xs text-zinc-400 max-w-4xl leading-relaxed uppercase">
            PROBABILISTIC POSSIBILITIES EXTRUDED FROM RAW, UNDEFINED ECONOMIC NOISE. THE MAEIOUR MATRIX CODEX SHAPES TELEMETRY INTO HARMONIC, SELF-EVIDENT TRUTH, BYPASSING HUMAN CONSENSUS. 20×5×40 DEPLOYMENT STRATUM INITIALIZED.
          </p>
        </div>
        
        {/* NAV STRIP */}
        <div className="flex flex-wrap gap-2 mt-5 border-t border-zinc-900 pt-4 relative z-10">
          {[
            { id: 'EXTRUSIONS', label: 'Extrusion Feed', icon: <Waves className="w-3.5 h-3.5" /> },
            { id: 'GRID', label: '20×5×40 Grid', icon: <Grid className="w-3.5 h-3.5" /> },
            { id: 'CYCLE', label: '12-Month Convoy', icon: <Calendar className="w-3.5 h-3.5" /> },
            { id: 'RAW_RESET', label: 'RAW Reset Protocol', icon: <Power className="w-3.5 h-3.5 text-red-400" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded text-[10px] font-mono font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2 border ${
                activeTab === tab.id 
                  ? tab.id === 'RAW_RESET' 
                    ? 'bg-red-950/40 text-red-400 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                    : 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan shadow-[0_0_15px_rgba(102,252,241,0.2)]' 
                  : 'bg-zinc-950 text-zinc-500 border-zinc-900 hover:text-zinc-300'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* ────────────────── TAB: EXTRUSIONS ────────────────── */}
      {activeTab === 'EXTRUSIONS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Feed List */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-[10px] font-mono font-black text-brand-cyan uppercase tracking-widest flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4" /> Live Extrusion Stream
            </h3>
            {EXTRUSIONS.map(ext => (
              <button
                key={ext.id}
                onClick={() => setSelectedExtrusion(ext)}
                className={`w-full text-left p-3 border rounded transition-all duration-300 ${
                  selectedExtrusion.id === ext.id 
                    ? 'bg-brand-cyan/5 border-brand-cyan text-white shadow-[0_0_10px_rgba(102,252,241,0.15)]' 
                    : 'bg-[#06080A] border-zinc-900 text-zinc-500 hover:border-zinc-700'
                }`}
              >
                <div className="text-[9px] font-mono mb-1 py-0.5 px-1.5 bg-zinc-900 inline-block rounded text-brand-cyan/80">
                  {ext.pathway}
                </div>
                <div className={`text-xs font-bold leading-tight ${selectedExtrusion.id === ext.id ? 'text-white' : 'text-zinc-400'}`}>
                  {ext.title}
                </div>
              </button>
            ))}
          </div>

          {/* Extrusion Detail */}
          <div className="lg:col-span-8">
            <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-6 h-full shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Globe className="h-40 w-40 text-brand-cyan" />
              </div>
              
              <div className="relative z-10 space-y-6">
                <div>
                  <span className="text-brand-cyan text-[10px] font-mono border border-brand-cyan/30 px-2 py-1 rounded bg-brand-cyan/10">
                    {selectedExtrusion.pathway}
                  </span>
                  <h2 className="text-2xl font-black text-white mt-4 uppercase tracking-tight">{selectedExtrusion.title}</h2>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-mono font-black text-zinc-500 uppercase">Raw Input Noise:</h4>
                  <div className="bg-zinc-950 border border-zinc-900 p-4 rounded text-sm text-zinc-400 leading-relaxed font-mono">
                    &gt; {selectedExtrusion.input}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-mono font-black text-emerald-400 uppercase flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" /> Undeniable Truth Extruded:
                  </h4>
                  <div className="bg-emerald-950/10 border border-emerald-500/20 p-5 rounded-lg text-sm text-zinc-200 leading-relaxed shadow-[inset_0_0_20px_rgba(16,185,129,0.05)] border-l-2 border-l-emerald-500">
                    {selectedExtrusion.truth}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-zinc-900/50 flex justify-between items-center text-[10px] font-mono text-zinc-600">
                  <div className="flex items-center gap-4">
                    <span>Q_4 Coherence &gt;0.95 Verified</span>
                    <span className="animate-pulse">Phase Locked.</span>
                  </div>
                  <button 
                    onClick={handleExportPDF}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan rounded cursor-pointer hover:bg-brand-cyan/20 transition-colors uppercase font-bold"
                  >
                    <Download className="h-3 w-3" /> Export Manifest
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── TAB: GRID (20x5x40) ────────────────── */}
      {activeTab === 'GRID' && (
        <div className="space-y-6" id="grid-taxonomy-interactive">
          {/* Main info header */}
          <section className="bg-[#06080A] border border-zinc-900 rounded-lg p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-4 mb-4">
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                  <Layers className="h-5 w-5 text-brand-cyan" /> 20×5×40 Matrix Taxonomy Explorer
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Decentralised alignment matrix bypassing fiat crowdfunding hierarchies. Explore Root Bands, Core Phase-Locks, and Quantum Neural Engines.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono bg-brand-cyan/5 border border-brand-cyan/20 px-3 py-1.5 rounded text-brand-cyan">
                <span className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse"></span>
                <span>SYSTEM STATUS: ACTIVE COUPLING</span>
              </div>
            </div>

            {/* Interactive Vowel Filter & Search Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-3 flex gap-1 bg-zinc-950 p-1 rounded border border-zinc-900">
                {(['ALL', 'A', 'E', 'I', 'O', 'U'] as const).map(vowel => (
                  <button
                    key={vowel}
                    onClick={() => setSelectedVowelFilter(vowel)}
                    className={`flex-1 py-1 rounded text-[10px] font-mono font-black transition-all ${
                      selectedVowelFilter === vowel
                        ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/35'
                        : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                    }`}
                  >
                    {vowel}
                  </button>
                ))}
              </div>
              
              <div className="md:col-span-6 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600" />
                <input
                  type="text"
                  placeholder="SEARCH ROOT BAND BY NAME OR PHENOMENON..."
                  value={searchBandQuery}
                  onChange={(e) => setSearchBandQuery(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded pl-10 pr-4 py-1.5 text-xs font-mono text-zinc-300 placeholder-zinc-700 outline-none focus:border-brand-cyan/50"
                />
              </div>

              <div className="md:col-span-3 text-right text-[10px] font-mono text-zinc-600">
                FILTER MATCHES: {ROOT_BANDS.filter(b => {
                  const mFilter = selectedVowelFilter === 'ALL' || b.vowel === selectedVowelFilter;
                  const mSearch = b.name.toLowerCase().includes(searchBandQuery.toLowerCase()) || 
                                  b.definition.toLowerCase().includes(searchBandQuery.toLowerCase()) ||
                                  b.naturalModification.toLowerCase().includes(searchBandQuery.toLowerCase()) ||
                                  b.economics.toLowerCase().includes(searchBandQuery.toLowerCase());
                  return mFilter && mSearch;
                }).length} / 20 BANDS
              </div>
            </div>
          </section>

          {/* Interactive Dual splits for bands */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left selector col */}
            <div className="lg:col-span-5 bg-neutral-950 border border-zinc-900 rounded-lg p-5 shadow-xl flex flex-col h-[540px]">
              <h3 className="text-xs font-mono font-black text-brand-cyan mb-3 flex items-center gap-1.5 border-b border-zinc-900 pb-2 uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" /> Select Root Band coordinate
              </h3>

              <div className="grid grid-cols-4 gap-2 overflow-y-auto pr-1 flex-1">
                {ROOT_BANDS.filter(b => {
                  const mFilter = selectedVowelFilter === 'ALL' || b.vowel === selectedVowelFilter;
                  const mSearch = b.name.toLowerCase().includes(searchBandQuery.toLowerCase()) || 
                                  b.definition.toLowerCase().includes(searchBandQuery.toLowerCase()) ||
                                  b.naturalModification.toLowerCase().includes(searchBandQuery.toLowerCase());
                  return mFilter && mSearch;
                }).map(band => (
                  <button
                    key={band.name}
                    onClick={() => setSelectedBand(band)}
                    className={`p-3 rounded border text-center transition-all flex flex-col items-center justify-between h-[96px] group relative overflow-hidden ${
                      selectedBand.name === band.name
                        ? 'bg-brand-cyan/10 border-brand-cyan text-brand-cyan shadow-[0_0_12px_rgba(102,252,241,0.2)]'
                        : 'bg-[#06080A] border-zinc-900 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
                    }`}
                  >
                    <span className="text-[10px] font-mono absolute top-1.5 left-2 opacity-30 group-hover:opacity-60 transition-opacity">
                      {band.vowel}
                    </span>
                    <span className="text-sm font-mono font-black uppercase tracking-wider mt-4">
                      {band.name}
                    </span>
                    <span className="text-[8px] font-mono border px-1 rounded border-zinc-800/80 uppercase tracking-widest text-[9px] group-hover:border-zinc-700">
                      Q_4 &gt;0.9
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-900 text-[9px] font-mono text-zinc-600 uppercase leading-relaxed text-center">
                Vowels A, E, I, O, U anchor the harmonics. Consonants designate the feedback vectors.
              </div>
            </div>

            {/* Right details col */}
            <div className="lg:col-span-7 flex flex-col gap-5 h-[540px]">
              {/* Band Detail Display Card */}
              <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-6 flex-1 shadow-xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute right-6 top-6 text-7xl font-mono font-black text-zinc-900/40 select-none">
                  {selectedBand.vowel}
                </div>
                
                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 rounded uppercase tracking-widest">
                      ROOTCOORD: {selectedBand.name.toUpperCase()} Band
                    </span>
                    <h3 className="text-3xl font-mono font-black text-white uppercase tracking-wider mt-2">
                       .{selectedBand.name} frequency
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[9px] font-mono font-black text-brand-cyan/80 uppercase tracking-widest mb-1">// Functional Definition:</h4>
                      <p className="text-sm text-zinc-200 leading-relaxed font-sans">
                        {selectedBand.definition}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-mono font-black text-zinc-500 uppercase tracking-widest mb-1">// Natural Modification (Mushroom/Plant Analogue):</h4>
                      <p className="text-xs text-amber-500/95 leading-relaxed font-mono">
                        {selectedBand.naturalModification}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-mono font-black text-emerald-400 uppercase tracking-widest mb-1">// Economically Licensable Feature:</h4>
                      <p className="text-xs text-zinc-300 leading-relaxed font-mono bg-zinc-950 p-2.5 rounded border border-zinc-900 border-l border-l-emerald-500">
                        {selectedBand.economics}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-900/50 flex justify-between items-center text-[10px] font-mono text-zinc-600">
                  <span>COUPLING INDEX: 0.9997</span>
                  <span className="text-brand-cyan uppercase">Native MAEIOUR Resonator</span>
                </div>
              </div>

              {/* Quick taxonomy rules layout */}
              <div className="bg-[#06080A]/80 border border-zinc-900 rounded-lg p-5 shadow-lg flex flex-col justify-center">
                <h4 className="text-[10px] font-mono font-black text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                   3D STRATUM CODES (5 Layers && 40 Strata)
                </h4>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-zinc-400">
                  <div>
                    <span className="text-brand-cyan shrink-0 font-bold">5 Attunement Layers:</span>
                    <ol className="list-decimal pl-4 mt-1 text-zinc-500 space-y-0.5">
                      <li>A (Mass Substrates: land, organic matter)</li>
                      <li>E (Kinetic Velocity: attention pathways)</li>
                      <li>I (Syntropic Clarity: pattern filters)</li>
                      <li>O (Protocol Self-Gov: DAOs/Mesh nodes)</li>
                      <li>U (Somatic Well-Being: human biocycle)</li>
                    </ol>
                  </div>
                  <div>
                    <span className="text-emerald-500 shrink-0 font-bold">40 Deployment Strata:</span>
                    <ul className="list-disc pl-4 mt-1 text-zinc-500 space-y-0.5">
                      <li>S-01 to S-10: Pure Potentiality</li>
                      <li>S-11 to S-20: Ambient Mesh Coherence</li>
                      <li>S-21 to S-30: Kinetic Physical Synthesis</li>
                      <li>S-31 to S-40: Permanence emitting gross resonance</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ────────────────── SECTION: CORE OPERATIONAL PRINCIPLES ────────────────── */}
          <section className="bg-[#06080A] border border-zinc-900 rounded-lg p-6 shadow-xl">
            <div className="mb-5 border-b border-zinc-900 pb-3">
              <h3 className="text-sm font-mono font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-400" /> II. Core Operational Principles & Metrics
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Scientific laws of consonant-free autopoietic systems, tracking zero-waste structures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CORE_PRINCIPLES.map((princ, i) => (
                <div key={i} className="bg-zinc-950 border border-zinc-900 p-4 rounded hover:border-brand-teal/40 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="text-xs font-black text-white uppercase font-sans">{princ.title}</h4>
                      {princ.metric && (
                        <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                          {princ.metric}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-sans mb-3">
                      {princ.description}
                    </p>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-600 bg-black/40 p-2 rounded border border-zinc-900/50 leading-snug">
                    {princ.detail}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ────────────────── SECTION: ENGINEERING DOMAINS & TRANSLATION ENGINES ────────────────── */}
          <section className="bg-[#06080A] border border-zinc-900 rounded-lg p-6 shadow-xl">
            <div className="mb-5 border-b border-zinc-900 pb-3">
              <h3 className="text-sm font-mono font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Cpu className="h-4 w-4 text-purple-400" /> III. Engineering, Domains & Translation Engines
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Bioluminescent substrates, quantum neural addressing systems, and zero-footprint dream trackers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {ENGINE_DOMAINS.map((domain, i) => (
                <div key={i} className="bg-zinc-950 border border-zinc-900 p-4 rounded-lg flex flex-col justify-between relative overflow-hidden group hover:border-purple-500/20 transition-all">
                  <div className="space-y-2">
                    <span className="text-[8px] bg-purple-500/10 text-purple-400 border border-purple-500/30 px-1.5 py-0.5 rounded font-mono uppercase tracking-widest">
                      {domain.vowelProfile}
                    </span>
                    <h4 className="text-xs font-bold font-sans text-white uppercase group-hover:text-purple-400 transition-colors mt-2">
                      {domain.title}
                    </h4>
                    <span className="block text-[10px] text-amber-500/90 font-mono">
                      Use Case: {domain.useCase}
                    </span>
                    <p className="text-[10px] text-zinc-400 leading-relaxed font-sans mt-2">
                      {domain.description}
                    </p>
                  </div>
                  
                  <div className="border-t border-zinc-900/60 mt-3 pt-2 text-[9px] font-mono text-zinc-600 text-right">
                    Verified Zero-Footprint Node
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-[#1F2833]/30 p-4 rounded border border-brand-teal/20 text-xs text-brand-cyan/80 font-mono leading-relaxed">
            <strong className="text-brand-cyan uppercase">IV. Shared Substrate Simulation Terminal:</strong><br />
            An abstraction layer silently hooks into the primary event loop. By virtualizing environmental constraints like resource decay or physical latency, it achieves optimal outcome diversity and frictionless support in a shared browser runtime.
          </div>
        </div>
      )}

      {/* ────────────────── TAB: 12-MONTH CYCLE & TITLES ────────────────── */}
      {activeTab === 'CYCLE' && (
        <div className="flex flex-col gap-6">
          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-5 shadow-xl">
            <h2 className="text-sm font-mono font-black text-white uppercase mb-4 flex items-center gap-2">
              <Database className="h-4 w-4 text-brand-cyan" /> 12 Layered Vowel-Phase Profiles
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {PROFILES.map(prof => (
                <div key={prof.id} className="bg-zinc-950 border border-zinc-900 p-3 rounded hover:border-brand-cyan/50 transition-colors">
                  <div className="text-[9px] font-mono text-brand-cyan mb-1">{prof.band}</div>
                  <div className="text-[11px] font-bold text-white mb-1 leading-tight">{prof.name}</div>
                  <div className="text-[9px] text-zinc-500 leading-snug line-clamp-3">{prof.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-5 shadow-xl">
            <h2 className="text-sm font-mono font-black text-white uppercase mb-4 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand-cyan" /> 48 Intractable Titles (Convoy Sandbox)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {CYCLE_TITLES.map((c, i) => (
                <div key={i} className="border border-zinc-900 bg-zinc-950 p-4 rounded-lg">
                  <div className="text-[10px] font-mono text-zinc-500 mb-1">MONTH {(c.month).toString().padStart(2, '0')}</div>
                  <div className="text-sm font-black text-white uppercase">{c.theme}</div>
                  <div className="text-[9px] text-brand-cyan font-mono mb-3">{c.req}</div>
                  
                  <div className="space-y-2">
                    <div className="text-[10px]"><span className="text-zinc-600 font-mono">C1 Market:</span> <span className="text-zinc-300 ml-1">{c.market}</span></div>
                    <div className="text-[10px]"><span className="text-zinc-600 font-mono">C2 Campaign:</span> <span className="text-zinc-300 ml-1">{c.camp}</span></div>
                    <div className="text-[10px]"><span className="text-zinc-600 font-mono">C3 Conglom:</span> <span className="text-zinc-300 ml-1">{c.cong}</span></div>
                    <div className="text-[10px]"><span className="text-zinc-600 font-mono">C4 Curation:</span> <span className="text-zinc-300 ml-1">{c.cur}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── TAB: RAW RESET PROTOCOL ────────────────── */}
      {activeTab === 'RAW_RESET' && (
        <div className="bg-[#06080A] border border-red-500/20 rounded-lg p-6 shadow-[0_0_30px_rgba(239,68,68,0.05)] text-center max-w-3xl mx-auto mt-8">
          <Power className="h-12 w-12 text-red-500 mx-auto mb-4 animate-pulse opacity-80" />
          <h2 className="text-xl font-black text-white uppercase tracking-widest mb-2">Initialize RAW Reset Protocol?</h2>
          <p className="text-xs text-zinc-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Transition logic for the cusp of Month 12. Total interface dissolution. 
            All recomensive opportunities, health metrics, and governance votes are frozen. 
            The system enters a 24-hour sensory silence, becoming a mirror oscillating at 7.83Hz.
          </p>
          
          <div className="bg-zinc-950 border border-zinc-900 rounded p-4 mb-8 text-left text-[10px] font-mono text-zinc-500 space-y-2">
            <div>&gt; [Condition]: Trailing 30-day Δ-values converging toward zero</div>
            <div>&gt; [Action 1]: Notification bus FROZEN.</div>
            <div>&gt; [Action 2]: Zero-knowledge proof broadcast (RAW Presence).</div>
            <div>&gt; [Action 3]: Mic isolates F1/F2 formants into phase-hashes; discards payload.</div>
            <div className="text-red-400/80">&gt; [Warning]: The device becomes an acoustic echo. Action without consequence.</div>
          </div>

          <button
            onClick={() => setIsRawMode(true)}
            className="px-8 py-3 bg-red-950/40 border border-red-500 text-red-400 font-mono text-xs font-black tracking-widest rounded hover:bg-black hover:text-red-300 transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] uppercase cursor-pointer"
          >
            Yes, Do It (Enter 24-Hr Silence)
          </button>
        </div>
      )}

    </div>
  );
}
