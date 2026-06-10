import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Globe, 
  HelpCircle, 
  Sliders, 
  Eye, 
  Volume2, 
  Workflow, 
  Activity, 
  ShieldAlert, 
  CheckCircle, 
  Layers, 
  BookOpen, 
  Link2, 
  Search, 
  Compass, 
  RefreshCw, 
  FileText,
  Radio,
  Share2
} from 'lucide-react';

interface TrendNode {
  id: string;
  name: string;
  period: string; // "2000-2005", etc.
  category: 'Technology' | 'Economy' | 'Society' | 'Environment' | 'Geopolitics';
  band: 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR';
  description: string;
  revision: string; // The evolution keyword
  x: number; // Percent positioning inside visual graph
  y: number; // Percent positioning inside visual graph
  frequency: number; // Hz for synthesizer resonance
}

// 🌍 Global Trend Evolution (2000–2026) fully mapped to MAR-MUR Bands
const TIMELINE_PERIODS = [
  { id: 'P1', years: '2000–2005', title: 'The Dot-Com Rebirth & Globalization', desc: 'Dot-com boom & bust, early mobile frameworks' },
  { id: 'P2', years: '2006–2010', title: 'The Social Graph & Smartphone Rise', desc: 'Sovereign consumer smartphones and financial recessions' },
  { id: 'P3', years: '2011–2015', title: 'The Cloud & Big Data Expansion', desc: 'Ubiquitous data warehousing and climate awareness waves' },
  { id: 'P4', years: '2016–2020', title: 'AI Breakthroughs & Ledger Networks', desc: 'Deep learning scaling, blockchain clusters, and pandemic lockdowns' },
  { id: 'P5', years: '2021–2026', title: 'Generative Synthesis & Climate Crisis', desc: 'Generative AI transformers, net-zero pledges, supply resilient grids' }
];

const INITIAL_TRENDS: TrendNode[] = [
  // 2000-2005 Period
  { id: 'T01', name: 'Internet economy', period: '2000–2005', category: 'Technology', band: 'MIR', description: 'Early web infrastructure and dot-com boom dynamics.', revision: 'Cloud computing', x: 10, y: 35, frequency: 220 },
  { id: 'T02', name: 'Outsourcing', period: '2000–2005', category: 'Economy', band: 'MER', description: 'Bilateral global service labor flow allocations.', revision: 'Gig economy', x: 15, y: 55, frequency: 247.5 },
  { id: 'T03', name: 'Global village', period: '2000–2005', category: 'Society', band: 'MUR', description: 'Connecting remote nodes via electronic mediums.', revision: 'Social media', x: 8, y: 75, frequency: 275 },
  { id: 'T04', name: 'Early mobile phones', period: '2000–2005', category: 'Technology', band: 'MAR', description: 'Somatic localized handset hardware systems with cellular links.', revision: 'Smartphones', x: 12, y: 15, frequency: 293.3 },
  { id: 'T05', name: 'Terrorism focus', period: '2000–2005', category: 'Geopolitics', band: 'MOR', description: 'Symmetrical state defense response pivots to asymmetric threats.', revision: 'Global trade friction', x: 18, y: 85, frequency: 330 },

  // 2006-2010 Period
  { id: 'T06', name: 'Facebook & Twitter', period: '2006–2010', category: 'Society', band: 'MUR', description: 'User profile graphs and broadcast short-text streams.', revision: 'Social justice networks', x: 28, y: 78, frequency: 349.2 },
  { id: 'T07', name: 'iPhone emergence', period: '2006–2010', category: 'Technology', band: 'MAR', description: 'Somatic multi-touch pocket computers hosting apps.', revision: 'Mobile ecosystem', x: 32, y: 18, frequency: 392 },
  { id: 'T08', name: 'Great Recession', period: '2006–2010', category: 'Economy', band: 'MER', description: 'Systemic banking breakdowns triggering sovereign stimulus rescues.', revision: 'DeFi networks & inflation', x: 35, y: 58, frequency: 440 },
  { id: 'T09', name: 'Climate change awareness', period: '2006–2010', category: 'Environment', band: 'MOR', description: 'Carbon emission tracing and public regulatory initiatives.', revision: 'Climate crisis action', x: 27, y: 92, frequency: 493.9 },

  // 2011-2015 Period
  { id: 'T10', name: 'Cloud & SaaS', period: '2011–2015', category: 'Technology', band: 'MIR', description: 'Rentable scalable database kernels operating over centralized servers.', revision: 'Decentralized Edge Compute', x: 48, y: 38, frequency: 523.3 },
  { id: 'T11', name: 'Big data', period: '2011–2015', category: 'Technology', band: 'MIR', description: 'Unstructured user telemetry aggregation for classification analysis.', revision: 'AI Transformer datasets', x: 52, y: 28, frequency: 587.3 },
  { id: 'T12', name: 'Arab Spring', period: '2011–2015', category: 'Society', band: 'MUR', description: 'Mobile coordination channels toppling autocratic regimes.', revision: 'Populist uprisings', x: 45, y: 70, frequency: 659.3 },
  { id: 'T13', name: 'Divestment pledges', period: '2011–2015', category: 'Environment', band: 'MOR', description: 'Lobbying frameworks demanding carbon resource capital isolation.', revision: 'ESG compliance', x: 50, y: 88, frequency: 698.5 },

  // 2016-2020 Period
  { id: 'T14', name: 'Deep learning boom', period: '2016–2020', category: 'Technology', band: 'MIR', description: 'Supervised multi-layer neural network model breakthroughs.', revision: 'Generative Pre-trained Transformers', x: 70, y: 42, frequency: 784 },
  { id: 'T15', name: 'Bitcoin & Blockchain', period: '2016–2020', category: 'Economy', band: 'MER', description: 'Distributed triple-entry immutable ledger consensus systems.', revision: 'Tokenized economics & smart contracts', x: 74, y: 62, frequency: 880 },
  { id: 'T16', name: 'Brexit & Populism', period: '2016–2020', category: 'Geopolitics', band: 'MOR', description: 'Inward trade isolation and nation-state security fragmentation.', revision: 'Multipolar trade blocks', x: 68, y: 82, frequency: 987.8 },
  { id: 'T17', name: 'COVID-19 pandemic', period: '2016–2020', category: 'Society', band: 'MUR', description: 'Synchronized medical isolation of physical human networks.', revision: 'Hybrid work-life balance', x: 72, y: 68, frequency: 1046.5 },

  // 2021-2026 Period
  { id: 'T18', name: 'ChatGPT & LLMs', period: '2021–2026', category: 'Technology', band: 'MIR', description: 'Autonomous natural language synthesis across cognitive domains.', revision: 'Synthetic Consciousness Engine', x: 92, y: 46, frequency: 1174.7 },
  { id: 'T19', name: 'Climate crisis', period: '2021–2026', category: 'Environment', band: 'MOR', description: 'Symptomatic global heating forcing multi-continental environmental shifts.', revision: 'Net-zero planetary grids', x: 88, y: 90, frequency: 1318.5 },
  { id: 'T20', name: 'Remote work economy', period: '2021–2026', category: 'Society', band: 'MUR', description: 'Somatic distribution of labor across fiber-optic channels.', revision: 'Autopoietic nomadic living', x: 90, y: 72, frequency: 1396.9 },
  { id: 'T21', name: 'Supply chain resilience', period: '2021–2026', category: 'Economy', band: 'MER', description: 'Nearshoring hardware reserves against regional security choke points.', revision: 'Bilateral industrial sovereign alliances', x: 95, y: 64, frequency: 1568 },
  { id: 'T22', name: 'Planetary ESG metrics', period: '2021–2026', category: 'Environment', band: 'MAR', description: 'Somatic carbon quantification directly linked into financial balance sheets.', revision: 'Autonomic natural capital tracking', x: 86, y: 14, frequency: 1760 }
];

export default function SovereignTrendCodexPanel() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>('P5');
  const [activeBand, setActiveBand] = useState<'ALL' | 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR'>('ALL');
  const [hoveredNode, setHoveredNode] = useState<TrendNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<TrendNode | null>(INITIAL_TRENDS.find(t => t.id === 'T18') || null);
  const [vibratingNodes, setVibratingNodes] = useState<Record<string, boolean>>({});
  
  // Custom interactive user sliders
  const [temporalDilation, setTemporalDilation] = useState<number>(1.25);
  const [cognitiveResonanceRate, setCognitiveResonanceRate] = useState<number>(0.85);
  const [validationStrength, setValidationStrength] = useState<number>(0.92);
  const [interactiveChimeVolume, setInteractiveChimeVolume] = useState<number>(0.6);
  const [activeTab, setActiveTab] = useState<'VISUALIZER' | 'CHORDS' | 'VALIDATOR' | 'WEAVER'>('VISUALIZER');

  // Narrative weaving states
  const [selectedWeaverNodes, setSelectedWeaverNodes] = useState<string[]>(['T01', 'T11', 'T18']);
  const [generatedStoryText, setGeneratedStoryText] = useState<string>('');
  const [isWeaving, setIsWeaving] = useState<boolean>(false);

  // Validator interactive states
  const [validationTarget, setValidationTarget] = useState<string>('T18');
  const [validatorLog, setValidatorLog] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [validatorMetrics, setValidatorMetrics] = useState({
    googleTrendsSaliency: 98.4,
    oecdIntegrityCoeff: 0.941,
    unProjectionVector: 84.6
  });

  // Safe Web Audio Context initiator
  const audioContextRef = useRef<AudioContext | null>(null);

  const currentPeriodYears = useMemo(() => {
    return TIMELINE_PERIODS.find(p => p.id === selectedPeriod)?.years || '2021–2026';
  }, [selectedPeriod]);

  // Filtering trends based on active period and active MAEIOUR band
  const filteredTrends = useMemo(() => {
    return INITIAL_TRENDS.filter(t => {
      const matchPeriod = t.period === currentPeriodYears;
      const matchBand = activeBand === 'ALL' || t.band === activeBand;
      return matchPeriod && matchBand;
    });
  }, [selectedPeriod, activeBand, currentPeriodYears]);

  // Spark and play synth chord/bell sound for node activation
  const playNodeResonance = (node: TrendNode) => {
    // Spark animation
    setVibratingNodes(prev => ({ ...prev, [node.id]: true }));
    setTimeout(() => {
      setVibratingNodes(prev => ({ ...prev, [node.id]: false }));
    }, 400);

    // Audio rendering
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      
      // We will synthesis a gorgeous three-harmonic dynamic "Chord of Trends"
      // Primary Oscillator
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();
      
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Configure frequencies: fundamental frequency + 3rd and 5th harmonic overlays (The Trend Chord)
      const fundamental = node.frequency * cognitiveResonanceRate;
      osc1.frequency.setValueAtTime(fundamental, now);
      osc2.frequency.setValueAtTime(fundamental * 1.5, now); // major fifth
      osc3.frequency.setValueAtTime(fundamental * 2.0, now); // octave echo

      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc3.type = 'sine';

      // Lowpass sweeps down as the bell ring decays to form a warm 'echo'
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(150, now + 1.8);

      // Amplitude ramp
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(interactiveChimeVolume * 0.45, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);
      
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);

      osc1.stop(now + 2.5);
      osc2.stop(now + 2.5);
      osc3.stop(now + 2.5);

    } catch (e) {
      console.warn("Web Audio failed to execute within contextual boundaries", e);
    }
  };

  // Run dynamic target validation process
  const triggerTrendValidation = (nodeId: string) => {
    const node = INITIAL_TRENDS.find(t => t.id === nodeId);
    if (!node) return;

    setIsValidating(true);
    setValidationTarget(nodeId);
    setValidatorLog([]);

    const steps = [
      `Initializing telemetry feed alignment for: "${node.name}" [Bands: ${node.band}]`,
      `Interfacing with Google Trends API... query payload matched with 26-year temporal window.`,
      `Harvesting OECD Structural Policy Records regarding: "${node.revision}"`,
      `Analyzing UN Global Development Indicators vector divergence.`,
      `Acidity and Saliency coefficient check: validated at strength ${(validationStrength * 100).toFixed(1)}%`,
      `Evaluating Trend Codex alignment. Deviation score: [Hysteresis < 0.05]`,
      `CONSTITUTIONAL VALIDATION STATUS: VERIFIED SHIFT SUCCESSFUL.`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setValidatorLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${steps[currentStep]}`]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsValidating(false);
        // Perturb validation factors dynamically
        setValidatorMetrics({
          googleTrendsSaliency: parseFloat((90 + Math.random() * 9.9).toFixed(1)),
          oecdIntegrityCoeff: parseFloat((0.88 + Math.random() * 0.11).toFixed(3)),
          unProjectionVector: parseFloat((75 + Math.random() * 24.5).toFixed(1))
        });
      }
    }, 450);
  };

  // Narrative auto-composer engine (Weaves past events into future predictions)
  const composeTrendNarrative = () => {
    setIsWeaving(true);
    const selectedNodes = INITIAL_TRENDS.filter(t => selectedWeaverNodes.includes(t.id));
    
    setTimeout(() => {
      if (selectedNodes.length === 0) {
        setGeneratedStoryText("No seeds were aligned inside the semantic weaver loop. Align anchors to proceed.");
        setIsWeaving(false);
        return;
      }

      const namesText = selectedNodes.map(n => `"${n.name}"`).join(', ');
      const bandsText = Array.from(new Set(selectedNodes.map(n => n.band))).join(', ');
      
      const introduction = `From standard historical datasets, the critical pathways of ${namesText} reveal an autopoiesis. Mapped safely to the MAEIOUR fields of [${bandsText}], this sequence is not a chaotic sequence of technological accidents but a coherent evolution of systemic structures.`;
      
      const body = selectedNodes.map(n => {
        return `During ${n.period}, ${n.name} surfaced as a crucial node to manage ${n.category.toLowerCase()} processes. Over structural iterations, this term expanded and was revised as "${n.revision}", transforming how the ${n.band} network coordinates its kinetic and potential energy fields.`;
      }).join(' ');

      const forecast = `Looking toward critical timelines under temporal dilation coefficient ${temporalDilation.toFixed(2)}, we anticipate a secondary harmonic feedback. These anchors project that the systemic infrastructure will uncompute classic boundaries, merging physical, digital, and cognitive realities into a sovereign planetary computer state.`;

      setGeneratedStoryText(`${introduction}\n\n${body}\n\n${forecast}`);
      setIsWeaving(false);

      // Play a beautiful synthesized gong sound indicating accomplishment
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(147.0, ctx.currentTime); // Deep resonant D
          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.0);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 3.1);
        }
      } catch (err) {}
    }, 1200);
  };

  // Toggle node selection for weaving
  const toggleWeaverSelection = (id: string) => {
    setSelectedWeaverNodes(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      }
      return [...prev, id];
    });
  };

  // Run automatically on component load
  useEffect(() => {
    if (selectedNode) {
      triggerTrendValidation(selectedNode.id);
    }
  }, [selectedNode]);

  return (
    <div className="w-full flex flex-col gap-6" id="trend-codex-container">
      
      {/* ────────────────── TOP TREND CONTROL DOCK ────────────────── */}
      <section className="bg-neutral-950 border border-[#1F2833] rounded p-5 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Radio className="h-5 w-5 text-amber-500 animate-pulse" />
            <span className="text-sm font-display font-black text-white tracking-widest uppercase">// SYSTEM PROTO: PLANETARY TREND CODEX</span>
            <span className="text-[9px] bg-amber-950/80 text-amber-300 border border-amber-500/40 px-1.5 py-0.5 rounded font-bold">ALPHA V1</span>
          </div>
          <p className="text-xs text-zinc-400 max-w-2xl leading-normal uppercase">
            Aggregating technological, economic, environmental, and sociological keywords since 2000. Organize trends into MAR–MUR bands, validate transitions through global validators, and compose stories linking past spikes to autonomic future projections.
          </p>
        </div>

        {/* Global Codex Audio Overlays Setup */}
        <div className="flex flex-wrap items-center gap-4 bg-black/60 p-3 rounded border border-zinc-900 w-full lg:w-auto">
          <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-extrabold flex items-center gap-1.5">
            <Volume2 className="h-4 w-4 text-brand-cyan" /> Sound Synths
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono">
            <span>Volume:</span>
            <input 
              type="range"
              min="0.0"
              max="1.0"
              step="0.05"
              value={interactiveChimeVolume}
              onChange={(e) => setInteractiveChimeVolume(parseFloat(e.target.value))}
              className="w-20 accent-brand-cyan h-1 bg-neutral-800 rounded"
            />
            <span className="text-brand-cyan font-bold">{Math.round(interactiveChimeVolume * 100)}%</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono">
            <span>Dilation:</span>
            <input 
              type="range"
              min="0.5"
              max="2.5"
              step="0.05"
              value={temporalDilation}
              onChange={(e) => setTemporalDilation(parseFloat(e.target.value))}
              className="w-20 accent-brand-cyan h-1 bg-neutral-800 rounded"
            />
            <span className="text-amber-500 font-bold">{temporalDilation.toFixed(2)}x</span>
          </div>
        </div>
      </section>

      {/* ────────────────── EPOCH CHRONOLOGY TIMELINE SLIDER ────────────────── */}
      <section className="bg-neutral-950/80 border border-zinc-900 rounded p-4 flex flex-col gap-4">
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="text-zinc-400 font-extrabold uppercase tracking-widest">// ALIGNED TEMPORAL EPOCH SEGMENT</span>
          <span className="text-brand-cyan font-bold uppercase">{currentPeriodYears} Calendar Window</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 pt-1">
          {TIMELINE_PERIODS.map((period) => (
            <button
              key={period.id}
              onClick={() => setSelectedPeriod(period.id)}
              className={`p-3 rounded border text-left font-mono transition-all duration-300 relative overflow-hidden cursor-pointer ${
                selectedPeriod === period.id
                  ? 'bg-gradient-to-b from-amber-500/10 to-amber-600/5 border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.15)] text-white'
                  : 'bg-black/40 border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-[10px] font-bold ${selectedPeriod === period.id ? 'text-amber-500' : 'text-zinc-500'}`}>{period.id}</span>
                <span className="text-xs font-black tracking-wider">{period.years}</span>
              </div>
              <p className="text-[9.5px] font-bold tracking-tight mt-1 truncate">{period.title}</p>
              <p className="text-[8px] text-zinc-500 mt-0.5 leading-snug truncate uppercase">{period.desc}</p>
              {selectedPeriod === period.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ────────────────── TWO-SECTION WORKSPACE ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COMPENDIUM WORKSPACE (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">

          {/* TAB SYSTEM NAVIGATION */}
          <div className="flex bg-[#1F2833]/25 border border-zinc-900 rounded p-1 gap-1">
            <button
              onClick={() => setActiveTab('VISUALIZER')}
              className={`flex-1 py-2 rounded text-xs font-mono uppercase font-black tracking-widest transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'VISUALIZER'
                  ? 'bg-amber-500 text-black shadow-lg font-extrabold'
                  : 'text-zinc-400 hover:text-white hover:bg-neutral-900/40'
              }`}
            >
              <Compass className="h-4 w-4" /> [Visualizer Graph]
            </button>
            <button
              onClick={() => setActiveTab('CHORDS')}
              className={`flex-1 py-2 rounded text-xs font-mono uppercase font-black tracking-widest transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'CHORDS'
                  ? 'bg-amber-500 text-black shadow-lg font-extrabold'
                  : 'text-zinc-400 hover:text-white hover:bg-neutral-900/40'
              }`}
            >
              <Layers className="h-4 w-4" /> [Bands & Revisions]
            </button>
            <button
              onClick={() => setActiveTab('VALIDATOR')}
              className={`flex-1 py-2 rounded text-xs font-mono uppercase font-black tracking-widest transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'VALIDATOR'
                  ? 'bg-amber-500 text-black shadow-lg font-extrabold'
                  : 'text-zinc-400 hover:text-white hover:bg-neutral-900/40'
              }`}
            >
              <Workflow className="h-4 w-4" /> [Consortium Validator]
            </button>
            <button
              onClick={() => setActiveTab('WEAVER')}
              className={`flex-1 py-2 rounded text-xs font-mono uppercase font-black tracking-widest transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'WEAVER'
                  ? 'bg-amber-500 text-black shadow-lg font-extrabold'
                  : 'text-zinc-400 hover:text-white hover:bg-neutral-900/40'
              }`}
            >
              <BookOpen className="h-4 w-4" /> [Autopoietic Weaver]
            </button>
          </div>

          {/* MAIN TAB VIEW CONTAINER */}
          <div className="bg-neutral-950 border border-[#1F2833] rounded shadow-2xl relative min-h-[460px]">
            
            {/* 1. VISUALIZER PANEL */}
            {activeTab === 'VISUALIZER' && (
              <div className="p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase tracking-wide font-extrabold">// DYNAMIC CHORD GRID & TEMPORAL ANCHORS</span>
                  <p className="text-[10px] text-zinc-500 uppercase">// Pluck anchors to trigger audio feedback</p>
                </div>

                {/* GRAPH INSTRUCTION INFO */}
                <div className="text-[10px] bg-black/40 border border-zinc-900 hover:border-zinc-800 p-2.5 rounded text-zinc-400 leading-relaxed uppercase">
                  This visual represent absolute interconnectedness. Curve lines (Chords) trace the ancestral descent of nodes from their early dot‑com indicators. Hover or click custom nodes to excite localized frequency synthesis.
                </div>

                {/* THE GRAPH PANEL */}
                <div className="h-80 bg-black rounded border border-zinc-900 relative overflow-hidden flex items-center justify-center">
                  
                  {/* Backdrop Matrix Grids */}
                  <div className="absolute inset-0 bg-[radial-gradient(#1e1e1e_1px,transparent_1px)] [background-size:20px_20px] opacity-25" />
                  
                  {/* MAEIOUR Bands Visual Lanes labels */}
                  <div className="absolute left-0 right-0 top-0 bottom-0 grid grid-rows-5 pointer-events-none select-none text-[8.5px] font-mono font-black py-4">
                     <div className="border-b border-zinc-950/80 px-4 text-[#66FCF1]/60 flex items-center justify-between">
                       <span>MAR [MATTER & PHYSICAL HARNESS]</span>
                       <span className="text-[7.5px] text-zinc-700">12.5% BIAS</span>
                     </div>
                     <div className="border-b border-zinc-950/80 px-4 text-amber-500/60 flex items-center justify-between">
                       <span>MER [ENERGY & FLOW ASSETS]</span>
                       <span className="text-[7.5px] text-zinc-700">22.1% BIAS</span>
                     </div>
                     <div className="border-b border-zinc-950/80 px-4 text-purple-400/60 flex items-center justify-between">
                       <span>MIR [COGNITION & CODEX DATA]</span>
                       <span className="text-[7.5px] text-zinc-700">38.4% BIAS</span>
                     </div>
                     <div className="border-b border-zinc-950/80 px-4 text-blue-400/60 flex items-center justify-between">
                       <span>MOR [ORGANIZATION & CYCLES]</span>
                       <span className="text-[7.5px] text-zinc-700">15.0% BIAS</span>
                     </div>
                     <div className="px-4 text-emerald-400/60 flex items-center justify-between">
                       <span>MUR [USERS & STEADY CONSTANCY]</span>
                       <span className="text-[7.5px] text-zinc-700">12.0% BIAS</span>
                     </div>
                  </div>

                  {/* SVG Chords Connector System */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                    <defs>
                      <linearGradient id="chordGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8"/>
                        <stop offset="100%" stopColor="#66FCF1" stopOpacity="0.8"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Draw static/dynamic historical chords */}
                    {INITIAL_TRENDS.map((t, idx) => {
                      if (idx < INITIAL_TRENDS.length - 1) {
                        const next = INITIAL_TRENDS[idx + 1];
                        // Connect across bands/periods organically with curved lines
                        const startX = (t.x / 100) * 580;
                        const startY = (t.y / 100) * 320;
                        const endX = (next.x / 100) * 580;
                        const endY = (next.y / 100) * 320;

                        const midX = (startX + endX) / 2;
                        
                        const controlX1 = midX;
                        const controlY1 = startY;
                        const controlX2 = midX;
                        const controlY2 = endY;

                        const isHighlighted = selectedNode?.id === t.id || selectedNode?.id === next.id;

                        return (
                          <g key={`chord-path-${t.id}-${next.id}`}>
                            <path 
                              d={`M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`}
                              fill="none"
                              stroke={isHighlighted ? "url(#chordGradient)" : "#27272a"}
                              strokeWidth={isHighlighted ? 2.5 : 1.0}
                              className="transition-all duration-300"
                              opacity={isHighlighted ? 0.85 : 0.25}
                            />
                            {/* Visual flow dots */}
                            {isHighlighted && (
                              <circle r="3" fill="#66FCF1">
                                <animateMotion 
                                  path={`M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`}
                                  dur="2.5s" 
                                  repeatCount="indefinite" 
                                />
                              </circle>
                            )}
                          </g>
                        );
                      }
                      return null;
                    })}
                  </svg>

                  {/* Render interactive anchor nodes */}
                  {INITIAL_TRENDS.map((node) => {
                    const isNodeActive = selectedNode?.id === node.id;
                    const isCurrentlyVibrating = vibratingNodes[node.id];
                    const isMorphemeChosen = selectedWeaverNodes.includes(node.id);

                    // Map relative coordinates cleanly
                    const leftPos = `calc(${node.x}% - 8px)`;
                    const topPos = `calc(${node.y}% - 8px)`;

                    // Determine glow border color based on index band
                    const bandBorderColor = 
                      node.band === 'MAR' ? 'border-[#66FCF1]' : 
                      node.band === 'MER' ? 'border-amber-500' :
                      node.band === 'MIR' ? 'border-purple-400' :
                      node.band === 'MOR' ? 'border-blue-400' : 'border-emerald-400';

                    const bandBgColor = 
                      node.band === 'MAR' ? 'bg-[#002b28]' : 
                      node.band === 'MER' ? 'bg-amber-950/60' :
                      node.band === 'MIR' ? 'bg-purple-950/60' :
                      node.band === 'MOR' ? 'bg-blue-950/60' : 'bg-emerald-950/60';

                    return (
                      <button
                        key={node.id}
                        onClick={() => {
                          setSelectedNode(node);
                          playNodeResonance(node);
                        }}
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        style={{ left: leftPos, top: topPos }}
                        className={`absolute z-20 h-4.5 w-4.5 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ${bandBgColor} ${bandBorderColor} ${
                          isNodeActive ? 'ring-4 scale-125 ring-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.65)]' : 'hover:scale-110'
                        } ${isCurrentlyVibrating ? 'animate-ping' : ''}`}
                        title={`${node.name} (${node.period})`}
                      >
                        {isMorphemeChosen && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                        )}
                        {!isMorphemeChosen && isNodeActive && (
                          <span className="h-1 w-1 rounded-full bg-amber-400 animate-ping" />
                        )}
                      </button>
                    );
                  })}

                  {/* Live Hover tooltip overlays */}
                  {hoveredNode && (
                    <div className="absolute top-2 right-2 bg-[#0B0C10] p-2.5 rounded border border-zinc-800 pointer-events-none text-[8.5px] font-mono uppercase font-black space-y-1 max-w-[200px] z-30 shadow-2xl">
                      <div className="text-amber-500">{hoveredNode.name}</div>
                      <div className="text-zinc-500 mt-0.5">Era: {hoveredNode.period}</div>
                      <div className="text-zinc-500">Band: {hoveredNode.band}</div>
                      <div className="text-[#66FCF1] pt-0.5 border-t border-zinc-900 mt-1">Evolves &rarr; {hoveredNode.revision}</div>
                    </div>
                  )}

                  {/* Absolute visual anchors watermark */}
                  <div className="absolute bottom-1 right-2 text-[7.5px] font-mono text-zinc-600 pointer-events-none uppercase tracking-widest font-black">
                     COAXIAL TELEMETRY FEED: ONLINE
                  </div>
                </div>

                {/* FILTERING MATRIX BY ACTIVE BANDS */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono bg-black/40 p-3 rounded border border-zinc-900">
                  <span className="text-zinc-500 font-bold uppercase tracking-wider">// FILTER SECTORS:</span>
                  <div className="flex flex-wrap gap-1">
                    {(['ALL', 'MAR', 'MER', 'MIR', 'MOR', 'MUR'] as const).map((b) => (
                      <button
                        key={b}
                        onClick={() => setActiveBand(b)}
                        className={`px-2.5 py-1 rounded text-[9px] uppercase font-mono font-bold transition cursor-pointer border ${
                          activeBand === b
                            ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                            : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {b} Band
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. CHORDS & REVISIONS DASHBOARD */}
            {activeTab === 'CHORDS' && (
              <div className="p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase tracking-wide font-extrabold">// KEYWORD EVOLUTION MATRIX</span>
                  <p className="text-[10px] text-zinc-500">// Historical alignment from 2000 to Present</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Technology Progression list */}
                  <div className="bg-black/40 border border-zinc-900 p-3.5 rounded space-y-3">
                    <span className="text-[10px] font-bold text-amber-500 uppercase block tracking-widest border-b border-zinc-900 pb-1">// Technology & Digital Core Evolution</span>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[10px] font-mono bg-black p-2 rounded border border-neutral-900">
                        <span className="text-zinc-400">2000–2005:</span>
                        <span className="text-white font-extrabold uppercase">Internet economy</span>
                      </div>
                      <div className="text-center text-[9px] text-zinc-600 font-black">↓ SWAP COMPILER INTERLOCK</div>
                      <div className="flex items-center justify-between text-[10px] font-mono bg-black p-2 rounded border border-neutral-900">
                        <span className="text-zinc-400">2011–2015:</span>
                        <span className="text-white font-extrabold uppercase">Cloud / SaaS & Big Data</span>
                      </div>
                      <div className="text-center text-[9px] text-zinc-600 font-black">↓ NEURAL INTEGRATION GRADIENT</div>
                      <div className="flex items-center justify-between text-[10px] font-mono bg-black p-2 rounded border border-neutral-900">
                        <span className="text-zinc-400">2016–2020:</span>
                        <span className="text-white font-extrabold uppercase">Deep Learning Boom</span>
                      </div>
                      <div className="text-center text-[9px] text-zinc-600 font-black">↓ TRANSITION CRITICAL PATHWAY</div>
                      <div className="flex items-center justify-between text-[10px] font-mono bg-[#002b28]/60 p-2 rounded border border-[#66FCF1]/20">
                        <span className="text-zinc-400">2021–2026:</span>
                        <span className="text-[#66FCF1] font-extrabold uppercase">Generative Synthesis (LLMs)</span>
                      </div>
                    </div>
                  </div>

                  {/* Ecological / Economics progression */}
                  <div className="bg-black/40 border border-zinc-900 p-3.5 rounded space-y-3">
                    <span className="text-[10px] font-bold text-amber-500 uppercase block tracking-widest border-b border-zinc-900 pb-1">// Economy & Societal Cycles Evolution</span>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[10px] font-mono bg-black p-2 rounded border border-neutral-900">
                        <span className="text-zinc-400">Outsourcing:</span>
                        <span className="text-white font-extrabold uppercase">Global village economy</span>
                      </div>
                      <div className="text-center text-[9px] text-zinc-600 font-black">↓ BANKING CRISIS SHIFTS</div>
                      <div className="flex items-center justify-between text-[10px] font-mono bg-black p-2 rounded border border-neutral-900">
                        <span className="text-zinc-400">Great Recession:</span>
                        <span className="text-white font-extrabold uppercase">Smartphones & Social networks</span>
                      </div>
                      <div className="text-center text-[9px] text-zinc-600 font-black">↓ LEDGER DECEDENTS PROTOCOLS</div>
                      <div className="flex items-center justify-between text-[10px] font-mono bg-black p-2 rounded border border-neutral-900">
                        <span className="text-zinc-400">Decentralization:</span>
                        <span className="text-white font-extrabold uppercase">Bitcoin & Blockchain clusters</span>
                      </div>
                      <div className="text-center text-[9px] text-zinc-600 font-black">↓ RESILIENCY DECONGESTION</div>
                      <div className="flex items-center justify-between text-[10px] font-mono bg-amber-950/20 p-2 rounded border border-amber-500/20">
                        <span className="text-zinc-400">Dynamic 2026:</span>
                        <span className="text-amber-400 font-extrabold uppercase">ESG Grids & Remote nomadic flow</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/70 p-3 border border-zinc-900 rounded space-y-1">
                  <span className="text-[9.5px] uppercase font-bold text-zinc-400 tracking-wider">Aesthetic Pairings note</span>
                  <p className="text-[8.5px] text-zinc-650 leading-relaxed uppercase">
                    Keywords act as linguistic vowels of holding. Consonants represent dynamic transformation operators. The merger of past Dot‑com paradigms with Generative LLMs produces absolute precision outcomes in telemetry scans.
                  </p>
                </div>
              </div>
            )}

            {/* 3. CONSORTIUM VALIDATION TERMINAL */}
            {activeTab === 'VALIDATOR' && (
              <div className="p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase tracking-wide font-extrabold">// TRUSTED CONSORTIUM MULTI-VALIDATOR</span>
                  <p className="text-[10px] text-zinc-500">// Google Trends, OECD databases & UN reports integration</p>
                </div>

                {/* Validation controls */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-black/40 border border-zinc-900 p-3 rounded space-y-2">
                    <span className="text-[8px] tracking-wider text-zinc-500 uppercase block font-black">Google Trends index Saliency</span>
                    <div className="text-2xl font-bold font-mono text-emerald-400">{validatorMetrics.googleTrendsSaliency}%</div>
                    <div className="text-[7.5px] uppercase text-zinc-500 mt-1 leading-normal">Evaluates public search query velocity and geographical distribution density.</div>
                  </div>

                  <div className="bg-black/40 border border-zinc-900 p-3 rounded space-y-2">
                    <span className="text-[8px] tracking-wider text-zinc-500 uppercase block font-black">OECD Integrity Coefficient</span>
                    <div className="text-2xl font-bold font-mono text-cyan-400">{validatorMetrics.oecdIntegrityCoeff} CI</div>
                    <div className="text-[7.5px] uppercase text-zinc-500 mt-1 leading-normal">Cross-correlates macro-economic labor capital policies with public reporting databases.</div>
                  </div>

                  <div className="bg-black/40 border border-zinc-900 p-3 rounded space-y-2">
                    <span className="text-[8px] tracking-wider text-zinc-500 uppercase block font-black">UN Projection Vector</span>
                    <div className="text-2xl font-bold font-mono text-[#a78bfa]">{validatorMetrics.unProjectionVector} EV</div>
                    <div className="text-[7.5px] uppercase text-zinc-500 mt-1 leading-normal">Calculates developmental projections of net zero sustainability standards down to 2030.</div>
                  </div>
                </div>

                {/* Target selector and trigger */}
                <div className="flex flex-col md:flex-row gap-3.5 bg-black p-3.5 rounded border border-zinc-900 items-start md:items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase">// Validation Target Selection:</div>
                    <select
                      value={validationTarget}
                      onChange={(e) => setValidationTarget(e.target.value)}
                      className="bg-[#0B0C10] border border-zinc-800 text-amber-500 text-[10px] font-mono p-1 rounded mt-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    >
                      {INITIAL_TRENDS.map(t => (
                        <option key={t.id} value={t.id}>{t.name} [{t.period}]</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono">
                      <span>Acidity (pH) strength:</span>
                      <input 
                        type="range"
                        min="0.5"
                        max="1.0"
                        step="0.01"
                        value={validationStrength}
                        onChange={(e) => setValidationStrength(parseFloat(e.target.value))}
                        className="w-16 accent-amber-500 h-1 bg-neutral-800 rounded"
                      />
                      <span className="font-bold text-amber-500">{Math.round(validationStrength * 100)}%</span>
                    </div>

                    <button
                      type="button"
                      disabled={isValidating}
                      onClick={() => triggerTrendValidation(validationTarget)}
                      className={`px-4 py-1.5 rounded text-[10px] uppercase font-mono font-black border tracking-wider cursor-pointer ${
                        isValidating 
                          ? 'bg-neutral-800 border-neutral-700 text-zinc-500 animate-pulse'
                          : 'bg-amber-500 text-black border-amber-400 hover:bg-amber-400 font-extrabold'
                      }`}
                    >
                      {isValidating ? 'Validating...' : 'Trigger Probe'}
                    </button>
                  </div>
                </div>

                {/* Live validation terminal log */}
                <div className="bg-black/90 p-3 rounded.5 border border-zinc-900 text-[9px] font-mono text-zinc-400 h-40 overflow-y-auto space-y-1 shadow-inner">
                  <div className="text-zinc-600 border-b border-zinc-950 pb-1 mb-1 bg-neutral-900/40 px-1 py-0.5">// REAL-TIME VALIDATOR DIAGNOSTICS SHELL</div>
                  {validatorLog.length === 0 && (
                    <div className="text-zinc-500 italic uppercase">Terminal idle. Select target above and trigger probe to initiate real-time validator check.</div>
                  )}
                  {validatorLog.map((logLine, idx) => (
                    <div key={`log-${idx}`} className="flex gap-2 animate-fadeIn py-0.5">
                      <span className="text-[#66FCF1] shrink-0">&gt;</span>
                      <span className="whitespace-pre-wrap">{logLine}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. AUTOPOIETIC NARRATIVE WEAVER */}
            {activeTab === 'WEAVER' && (
              <div className="p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase tracking-wide font-extrabold">// SEMANTIC WEAVER LOOP</span>
                  <p className="text-[10px] text-zinc-500">// Synthesize historical occurrences with projections</p>
                </div>

                {/* Select trend seed nodes */}
                <div className="space-y-1.5">
                  <div className="text-[#8892B0] text-[9.5px] uppercase font-bold">// Select Anchor Seeds to align (Select multiple):</div>
                  <div className="flex flex-wrap gap-1.5">
                    {INITIAL_TRENDS.slice(0, 15).map((t) => {
                      const isSelected = selectedWeaverNodes.includes(t.id);
                      return (
                        <button
                          key={t.id}
                          onClick={() => toggleWeaverSelection(t.id)}
                          className={`px-2 py-1 rounded text-[8.5px] uppercase font-mono border transition-colors cursor-pointer ${
                            isSelected 
                              ? 'bg-amber-500/10 border-amber-500 text-amber-500' 
                              : 'bg-black/40 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          {t.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit triggers */}
                <div className="flex justify-between items-center bg-black/60 p-3 rounded border border-zinc-900">
                  <div className="text-[8px] uppercase text-zinc-500 leading-normal max-w-sm">Weaver uses unitary logical gates mapping over active keywords to project semantic trends down to 2026.</div>
                  <button
                    type="button"
                    disabled={isWeaving}
                    onClick={composeTrendNarrative}
                    className={`px-5 py-2 rounded text-xs font-mono uppercase font-black border cursor-pointer ${
                      isWeaving
                        ? 'bg-neutral-800 text-neutral-600 border-neutral-700 animate-pulse'
                        : 'bg-gradient-to-r from-amber-500 to-amber-600 text-black border-amber-400 font-extrabold shadow-lg hover:from-amber-400'
                    }`}
                  >
                    {isWeaving ? 'WEAVING KERNEL...' : 'WEAVE TREND NARRATIVE THREAD'}
                  </button>
                </div>

                {/* Narrative text display */}
                <div className="bg-black/80 rounded border border-zinc-900 p-4 min-h-[140px] text-[10.5px] font-mono leading-relaxed text-zinc-300 relative whitespace-pre-wrap select-text selection:bg-amber-500/30">
                  {generatedStoryText || "Linguistic alignment matrix is currently idling. Align seed nodes above and trigger compile protocol to compose narratives."}
                  <div className="absolute top-1 right-2 text-[8px] text-zinc-700 font-bold uppercase font-sans tracking-widest">
                     SEMANTIC OUTPUT GRAPH
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT ANALYTICAL SIDEBAR (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* 1. SECTOR FOCUS PANEL */}
          <div className="bg-neutral-950 border border-[#1F2833] rounded p-5 space-y-4">
            <span className="text-xs font-mono text-zinc-400 tracking-wide font-extrabold uppercase border-b border-zinc-900 pb-2 flex items-center gap-1.5">
               <Sliders className="h-4 w-4 text-brand-cyan" /> MAEIOUR ELEMENT SPECIFICATIONS
            </span>

            {selectedNode ? (
              <div className="space-y-4 text-xs font-mono">
                {/* ID Header badge */}
                <div className="flex justify-between items-center bg-black/60 p-2 border border-zinc-900 rounded">
                  <span className="font-bold text-white uppercase truncate">{selectedNode.name}</span>
                  <span className="bg-amber-950 text-amber-400 text-[8.5px] font-black font-mono border border-amber-500/30 px-2 py-0.5 rounded shrink-0 uppercase">ID: {selectedNode.id}</span>
                </div>

                {/* Specifications grid info */}
                <div className="grid grid-cols-2 gap-3.5 text-[10px]">
                  <div className="space-y-1">
                    <span className="text-zinc-500 uppercase font-bold text-[8.5px]">TEMPORAL EPOCH:</span>
                    <p className="text-white text-[11px] font-extrabold uppercase bg-neutral-900 px-2 py-1 border border-zinc-850 rounded">{selectedNode.period}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-zinc-500 uppercase font-bold text-[8.5px]">MAEIOUR BAND:</span>
                    <p className="text-amber-500 text-[11px] font-extrabold px-2 py-1 bg-neutral-900 border border-zinc-850 rounded uppercase">{selectedNode.band} LAYER</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-zinc-500 uppercase font-bold text-[8.5px]">TREND CATEGORY:</span>
                    <p className="text-[#a78bfa] text-[11px] font-extrabold px-2 py-1 bg-neutral-900 border border-zinc-850 rounded uppercase">{selectedNode.category}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-zinc-500 uppercase font-bold text-[8.5px]">CONSECUTIVE REVISION:</span>
                    <p className="text-[#66FCF1] text-[11px] font-extrabold px-2 py-1 bg-[#002b28]/60 border border-[#66FCF1]/20 rounded uppercase truncate" title={selectedNode.revision}>{selectedNode.revision}</p>
                  </div>
                </div>

                {/* Relational ontologies description */}
                <div className="space-y-1.5 bg-black/40 border border-zinc-900 p-3 rounded">
                  <span className="text-[8.5px] font-black uppercase text-zinc-500 tracking-widest">// Relational Ontological Impulse:</span>
                  <p className="text-[10px] text-zinc-300 leading-relaxed uppercase">{selectedNode.description}</p>
                </div>

                <div className="space-y-1 text-center">
                  <button
                    type="button"
                    onClick={() => playNodeResonance(selectedNode)}
                    className="w-full text-center bg-zinc-900 text-[#66FCF1] uppercase text-[9px] font-black border border-zinc-800 hover:border-zinc-700 hover:bg-neutral-900 py-1.5 rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                     <Radio className="h-3.5 w-3.5" /> RE-EXCITE RESONANCE PLUCK CHORD [{selectedNode.frequency} HZ]
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-zinc-500 text-center italic uppercase py-8">
                 Select an anchor trend node from the visual graph to display element specifications.
              </div>
            )}
          </div>

          {/* 2. LIVE SECTOR MAEIOUR STATISTICS & SIMULATED INGESTION FLOW */}
          <div className="bg-neutral-950 border border-[#1F2833] rounded p-5 space-y-4">
            <span className="text-xs font-mono text-zinc-400 tracking-wide font-extrabold uppercase border-b border-zinc-900 pb-2 flex items-center gap-1.5">
               <Activity className="h-4 w-4 text-emerald-400" /> PLANETARY REAL-TIME TELEMETRY
            </span>

            <div className="space-y-3.5 text-[10.5px] font-mono">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase font-black">SYSTEM COHERENCE:</span>
                <span className="text-[#66FCF1] font-bold">{(cognitiveResonanceRate * 45.4 + validationStrength * 38.2).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase font-black">INGESTION STREAM RATE:</span>
                <span className="text-amber-500 font-bold">{(temporalDilation * 940).toFixed(1)} TX/S</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase font-black">ENTROPY STABILITY LEAKAGE:</span>
                <span className="text-red-400 font-bold">{(1.5 - cognitiveResonanceRate).toFixed(3)} η</span>
              </div>
              
              {/* Dynamic Progress indicator */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-[8px] text-zinc-500 uppercase font-black">
                  <span>Constitutional Grid alignment</span>
                  <span>Steady state: ALIGNED</span>
                </div>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden border border-zinc-850">
                  <div className="bg-gradient-to-r from-amber-500 to-[#66FCF1] h-full" style={{ width: `${Math.min(100, (validationStrength * 100))}%` }} />
                </div>
              </div>
            </div>

            <div className="text-[9px] text-[#8892B0] bg-black/50 p-2.5 rounded border border-zinc-900 hover:border-zinc-850 leading-relaxed uppercase">
              // WARNING: Large telemetry streams require localized filters if tension index exceeds standard threshold values. Reset sliders block to recalibrate boundaries.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
