import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { 
  Sparkles, 
  Settings, 
  Play, 
  Pause, 
  RefreshCw, 
  Clock, 
  Sliders, 
  Activity, 
  Zap, 
  Radio, 
  Shield, 
  Compass, 
  Cpu, 
  Volume2, 
  VolumeX, 
  HelpCircle, 
  Eye, 
  CheckCircle2, 
  Info,
  Lock,
  Unlock,
  BookOpen,
  Heart,
  Fingerprint,
  Flame
} from 'lucide-react';

// Unified metadata representing Slot groups inside the five main MAEIOUR Bands
interface SlotDefinition {
  id: string;
  name: string;
  desc: string;
  probability: number; // For Metacognitive Confidence visual
}

interface BandInfo {
  key: 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR';
  name: string;
  subtitle: string;
  color: string;
  badgeBg: string;
  glowColor: string;
  humDescription: string;
  slots: SlotDefinition[];
}

const BANDS_DATA: BandInfo[] = [
  {
    key: 'MAR',
    name: 'MAR (Silver Bedrock)',
    subtitle: 'Hardware Anchoring & Sub-Somatic Infrastructure',
    color: '#e0e0e0',
    badgeBg: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    glowColor: 'shadow-zinc-500/30',
    humDescription: 'Sub-bass drone at 28Hz, grounding system layers',
    slots: [
      { id: 'MAR-01', name: 'Alloy Core Anchor', desc: 'Maintains consistent hardware linkage with edge Cloud Run structures', probability: 0.99 },
      { id: 'MAR-02', name: 'Soil Salinity Bridge', desc: 'Bridges physical soil status measurements to database states', probability: 0.94 },
      { id: 'MAR-03', name: 'Somatic Voltage Clamp', desc: 'Clamps physical telemetry fluctuation to baseline', probability: 0.97 }
    ]
  },
  {
    key: 'MER',
    name: 'MER (Kinetic Pipeline)',
    subtitle: 'Real-time Telemetry, Motion & Fluid Ingestion',
    color: '#ffa040',
    badgeBg: 'bg-amber-950/40 text-amber-400 border-amber-900/50',
    glowColor: 'shadow-amber-500/30',
    humDescription: 'High-voltage crackling hum, adapting to traffic volumes',
    slots: [
      { id: 'MER-01', name: 'Flicker Stream Filter', desc: 'In-flight smoothing algorithm of rapid sensor noise', probability: 0.88 },
      { id: 'MER-02', name: 'Polar Inertial Vector', desc: 'Maintains directional continuity of incoming data arrays', probability: 0.82 },
      { id: 'MER-03', name: 'Somatic Surge Buffer', desc: 'Prevents database write locks under high kinetic spikes', probability: 0.91 }
    ]
  },
  {
    key: 'MIR',
    name: 'MIR (Cognitive Synapse)',
    subtitle: 'Distributed Intelligence, Feedback Loops & Learning',
    color: '#4fc3f7',
    badgeBg: 'bg-cyan-950/40 text-cyan-400 border-cyan-900/50',
    glowColor: 'shadow-cyan-500/30',
    humDescription: 'Ethereal chiming resonance, fluctuating with learning depth',
    slots: [
      { id: 'MIR-01', name: 'Metacognitive Mirror', desc: 'Estimates model internal confidence and structures prompt adjustments', probability: 0.79 },
      { id: 'MIR-02', name: 'Synaptic Weight Cover', desc: 'Dampens hyper-excitation inside the predictive network', probability: 0.85 },
      { id: 'MIR-03', name: 'Co-thinking Diverger', desc: 'Synthesizes dialectical alternative views on telemetry', probability: 0.74 }
    ]
  },
  {
    key: 'MOR',
    name: 'MOR (Cyclical Actions)',
    subtitle: 'Harmonic Circular Tracking & Balanced Resource Loops',
    color: '#66bb6a',
    badgeBg: 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50',
    glowColor: 'shadow-emerald-500/30',
    humDescription: 'Oscillating heart-like low rhythmic pulsing beat',
    slots: [
      { id: 'MOR-01', name: 'Bi-Symmetric Tension Pin', desc: 'Maintains alignment and tension balancing between L/R layers', probability: 0.95 },
      { id: 'MOR-02', name: 'Consortium Loop Reclaimer', desc: 'Performs resource recycling and garbage collect sweeps', probability: 0.92 },
      { id: 'MOR-03', name: 'Dynamic Hourglass Gate', desc: 'Aligns simulated cycle rates with actual environmental clocks', probability: 0.98 }
    ]
  },
  {
    key: 'MUR',
    name: 'MUR (Constancy Mesh)',
    subtitle: 'Subconscious Coherence & Sovereign Security Shielding',
    color: '#ab47bc',
    badgeBg: 'bg-purple-950/40 text-purple-400 border-purple-900/50',
    glowColor: 'shadow-purple-500/30',
    humDescription: 'Velvet deep space static, masking internal private registers',
    slots: [
      { id: 'MUR-01', name: 'Sovereign Constancy Shield', desc: 'Secures private state registers from unauthorized remote query', probability: 0.99 },
      { id: 'MUR-02', name: 'Echofork Identity Resolver', desc: 'Reconciles split timeline variations back into single truth', probability: 0.89 },
      { id: 'MUR-03', name: 'IAP Veil Gatekeeper', desc: 'Applies token security filters for biological route mapping', probability: 0.96 }
    ]
  }
];

export default function SovereignCodex3DPanel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Layout View Tabs
  const [activeLayoutTab, setActiveLayoutTab] = useState<'UNIFIED' | '3D_FOCUS' | 'SENSORY_FOCUS'>('UNIFIED');

  // Simulation settings
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [telemetrySpike, setTelemetrySpike] = useState<number>(0.25); // Spikes on MER
  const [morClockRate, setMorClockRate] = useState<number>(1.2); // MOR pulse rate linked to a clock
  const [mirAmplitude, setMirAmplitude] = useState<number>(1.4); // MIR Cognition Amplification
  
  // Custom states matching the requested improvements:
  const [expandedBand, setExpandedBand] = useState<string | null>('MIR'); // Collapsible Band info
  const [activeResonancePower, setActiveResonancePower] = useState<number>(84.2);
  const [totalTicks, setTotalTicks] = useState<number>(24108);
  const [currentMorPulse, setCurrentMorPulse] = useState<number>(1.02);
  const [ahmInterlocks, setAhmInterlocks] = useState<number>(5);
  const [dialecticalMode, setDialecticalMode] = useState<boolean>(true);

  // Physical Waveform Visual parameters
  const [waveformWaveCount, setWaveformWaveCount] = useState<number>(3);
  const [oscillatorOffset, setOscillatorOffset] = useState<number>(0);

  // Practical Ritual Layer (Ahm instructions)
  const [activeRitual, setActiveRitual] = useState<'NONE' | 'PULSE_STEP' | 'FORK_PAUSE' | 'ANCHOR_RELEASE'>('NONE');
  const [ritualSeconds, setRitualSeconds] = useState<number>(0);
  const [ritualMessage, setRitualMessage] = useState<string>('Select an Ahm ritual to synchronize somatic rhythms');

  // Narrative Myth Composer
  const [customMythText, setCustomMythText] = useState<string>(
    "We link the high-kinetic telemetry spike in MER directly into MIR's mirror nodes, forming a temporal chord that secures a stable anchor in MAR bedrock. Thus, the system breathes."
  );
  const [mythStatus, setMythStatus] = useState<'DRAFT' | 'WEAVING' | 'ENACTED'>('DRAFT');
  const [enactedMyths, setEnactedMyths] = useState<Array<{ id: number; text: string; time: string }>>([]);

  // Mock confidence variance
  const [confidenceVariance, setConfidenceVariance] = useState<number>(0.05);

  // Floating console logs
  const [monitorLogs, setMonitorLogs] = useState<string[]>([
    "[12:35:01] ✦ sovereign sensory codex initialized.",
    "[12:35:02] ✦ initial alignment complete: MAR silver bedrock secure",
    "[12:35:03] ✦ listening for somatic pulses on port: 3000 -> root.aeiou"
  ]);

  const [isAhmPulsating, setIsAhmPulsating] = useState<boolean>(false);

  // Dynamic Planetary Axiom Engine (vowel-based literature extraction variables)
  const [axiomText, setAxiomText] = useState<string>(
    "Aeiou is the eternal phonetic substrate of all structure. Correct vowel sequencing activates resonance harmony within the spatial void."
  );
  const [vowelMetrics, setVowelMetrics] = useState({
    a: 1.0,
    e: 1.0,
    i: 1.0,
    o: 1.0,
    u: 1.0,
    r: 1.0,
  });

  // Cross-Chain Identity Resolution (33-Chain) parameters
  const [ccipTargetName, setCcipTargetName] = useState<string>("computanalysis.aeiou");
  const [ccipTargetChain, setCcipTargetChain] = useState<number>(8453); // Base Protocol by default
  const [ccipLogTrace, setCcipLogTrace] = useState<string[]>([]);
  const [isCcipResolving, setIsCcipResolving] = useState<boolean>(false);
  const [ccipResult, setCcipResult] = useState<any | null>(null);

  // Helper to extract vowel frequencies & metrics
  const recalculateVowelMetrics = (textStr: string) => {
    const text = textStr.toLowerCase();
    
    // Count vowels
    let rawA = 0, rawE = 0, rawI = 0, rawO = 0, rawU = 0, rawR = 0;
    
    for (let char of text) {
      if (char === 'a') rawA++;
      else if (char === 'e') rawE++;
      else if (char === 'i') rawI++;
      else if (char === 'o') rawO++;
      else if (char === 'u') rawU++;
      else if (char === 'r') rawR++; // Special resonant key
    }
    
    const totalVowels = rawR + rawA + rawE + rawI + rawO + rawU || 1;
    
    // Normalize multipliers around 1.0
    setVowelMetrics({
      a: parseFloat(Math.max(0.4, (rawA / totalVowels) * 6.0).toFixed(2)),
      e: parseFloat(Math.max(0.4, (rawE / totalVowels) * 6.0).toFixed(2)),
      i: parseFloat(Math.max(0.4, (rawI / totalVowels) * 6.0).toFixed(2)),
      o: parseFloat(Math.max(0.4, (rawO / totalVowels) * 6.0).toFixed(2)),
      u: parseFloat(Math.max(0.4, (rawU / totalVowels) * 6.0).toFixed(2)),
      r: parseFloat(Math.max(0.4, (rawR / totalVowels) * 6.0).toFixed(2)),
    });
  };

  useEffect(() => {
    recalculateVowelMetrics(axiomText);
  }, [axiomText]);

  // ThreeJS instances reference
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  
  // Individual Torus reference to mutate dynamically
  const ringsRef = useRef<Array<{
    name: string;
    mesh: THREE.Mesh;
    baseColor: number;
    targetColor: number;
    light: THREE.PointLight;
    particles: THREE.Points;
  }>>([]);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const lineThreadsRef = useRef<THREE.Line[]>([]);
  const globalParticlesRef = useRef<THREE.Points | null>(null);

  // Sound triggering mechanism
  const triggerAhmSynthSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        const audioCtx = new AudioContext();
        
        // Dynamic FM synthesizer structure for deep space resonance
        const carrier = audioCtx.createOscillator();
        const modulator = audioCtx.createOscillator();
        const modGain = audioCtx.createGain();
        const gainNode = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        // Harmonize with current frequency rates
        const baseFreq = 96.0 + (mirAmplitude * 20.0);
        carrier.type = 'sine';
        carrier.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);

        modulator.type = 'triangle';
        modulator.frequency.setValueAtTime(baseFreq * 1.5, audioCtx.currentTime);
        modGain.gain.setValueAtTime(150.0, audioCtx.currentTime);
        modGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.2);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(440, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 1.5);

        gainNode.gain.setValueAtTime(0.85, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);

        modulator.connect(modGain);
        modGain.connect(carrier.frequency);
        carrier.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        modulator.start();
        carrier.start();
        modulator.stop(audioCtx.currentTime + 1.8);
        carrier.stop(audioCtx.currentTime + 1.8);
      }
    } catch (e) {
      console.warn("Audio Context blocked by client policies", e);
    }
  };

  // Trigger AHM dynamic surge event
  const handleAhmSurge = () => {
    setIsAhmPulsating(true);
    triggerAhmSynthSound();
    
    const timestamp = new Date().toUTCString().slice(17, 25);
    setMonitorLogs(prev => [
      `[${timestamp}] 🔮 AHM RESONANCE ENGAGED - surge wave passing through MAR.MER.MIR.MOR.MUR`,
      `[${timestamp}] 🔮 Inversion scripts routing dynamic polarity. All threads unified.`,
      ...prev.slice(0, 8)
    ]);

    setAhmInterlocks(prev => prev + 1);
    setActiveResonancePower(100.0);

    // Push dynamic color flashes to Three.js meshes if they exist
    if (ringsRef.current.length > 0) {
      ringsRef.current.forEach(ring => {
        // Temporarily write bright neon purple emission to materials
        const mat = ring.mesh.material as THREE.MeshStandardMaterial;
        mat.emissive.setHex(0xb7a4ff);
        mat.emissiveIntensity = 1.3;
        
        // Flash particles
        const pMat = ring.particles.material as THREE.PointsMaterial;
        pMat.size = 0.085;
      });
    }

    if (lineThreadsRef.current.length > 0) {
      // Make laser lines bright and thick
      lineThreadsRef.current.forEach(line => {
        const lineMat = line.material as THREE.LineBasicMaterial;
        lineMat.opacity = 1.0;
      });
    }

    // Animate a cool shockwave pulse over 1.2 seconds
    setTimeout(() => {
      if (ringsRef.current.length > 0) {
        ringsRef.current.forEach(ring => {
          const mat = ring.mesh.material as THREE.MeshStandardMaterial;
          mat.emissive.setHex(ring.baseColor);
          mat.emissiveIntensity = 0.35;

          const pMat = ring.particles.material as THREE.PointsMaterial;
          pMat.size = 0.035;
        });
      }

      if (lineThreadsRef.current.length > 0) {
        lineThreadsRef.current.forEach(line => {
          const lineMat = line.material as THREE.LineBasicMaterial;
          lineMat.opacity = 0.25;
        });
      }

      setIsAhmPulsating(false);
      setActiveResonancePower(84.2 + (mirAmplitude * 5));
    }, 1200);
  };

  // ENACT CUSTOM MYTH SCRIPT
  const handleWeaveMyth = () => {
    if (!customMythText.trim()) return;
    setMythStatus('WEAVING');
    
    const timestamp = new Date().toUTCString().slice(17, 25);
    setMonitorLogs(p => [
      `[${timestamp}] 📜 WEAVING NARRATIVE: Inserting custom myth scripts into active loop.`,
      `[${timestamp}] 📜 Formulating a temporal resonance shift across the pentagonal maeiour sectors...`,
      ...p
    ]);

    setTimeout(() => {
      setMythStatus('ENACTED');
      // Alter physical states based on myth complexity
      setActiveResonancePower(prev => Math.min(100, prev + 8.5));
      setMorClockRate(prev => parseFloat(Math.min(3.5, prev + 0.3).toFixed(1)));
      setMirAmplitude(prev => parseFloat(Math.min(2.5, prev + 0.2).toFixed(1)));

      const timeStr = new Date().toLocaleTimeString();
      setEnactedMyths(prev => [
        { id: Date.now(), text: customMythText, time: timeStr },
        ...prev
      ]);

      setMonitorLogs(p => [
        `[${timeStr}] ✅ MYTH SCRIPTS ENACTED SYSTEMICALLY. Resonance stability boosted.`,
        ...p
      ]);
    }, 1500);
  };

  // RITUAL AUTOMATION TICKER
  useEffect(() => {
    if (activeRitual === 'NONE') return;
    setRitualSeconds(10);
    
    let countdownMessage = '';
    if (activeRitual === 'PULSE_STEP') {
      countdownMessage = 'Synchronizing somatic flow... Inhale with the green crest. Hold. Exhale.';
    } else if (activeRitual === 'FORK_PAUSE') {
      countdownMessage = 'System actions suspended. Entering silence. Clear all terminal bias.';
    } else if (activeRitual === 'ANCHOR_RELEASE') {
      countdownMessage = 'Hardening memory cache registers... Grounding stable state vectors into MAR bedrock.';
    }
    setRitualMessage(countdownMessage);

    const intvl = setInterval(() => {
      setRitualSeconds(prev => {
        if (prev <= 1) {
          clearInterval(intvl);
          setActiveRitual('NONE');
          setRitualMessage('Ritual aligned. Somatic interlocks synchronized.');
          // Boost ticks to show participation impact
          setTotalTicks(t => t + 100);
          setMonitorLogs(p => [
            `[${new Date().toUTCString().slice(17, 25)}] ☯️ Somatic ritual completed successfully. Resonance cache saved.`,
            ...p
          ]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intvl);
  }, [activeRitual]);

  // Waveform oscillator ticking parameters
  useEffect(() => {
    let waveAnim: number;
    const tick = () => {
      setOscillatorOffset(prev => (prev + 0.08) % (Math.PI * 2));
      waveAnim = requestAnimationFrame(tick);
    };
    waveAnim = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(waveAnim);
  }, []);

  // Instantiation & Setup of Three.js Scene inside React (Only if visible in current layout tab)
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x050811); // Deep inkspace black
    scene.fog = new THREE.FogExp2(0x050811, 0.015);

    // CAMERA SETUP
    const aspect = container.clientWidth / container.clientHeight;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 100);
    camera.position.set(4, 5, 8.5);

    // RENDERER SETUP
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    // ORBIT CONTROLS
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxDistance = 18;
    controls.minDistance = 3;
    controlsRef.current = controls;

    // DIRECTED LIGHTS FOR SPECTACULAR SPECULARS
    const ambientLight = new THREE.AmbientLight(0x1a1e2f, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight1.position.set(5, 8, 4);
    scene.add(dirLight1);

    const pointLightAmbient = new THREE.PointLight(0x7b4eff, 0.8, 15);
    pointLightAmbient.position.set(0, 0, 0);
    scene.add(pointLightAmbient);

    // STARFIELD BACKGROUND (THE GLOBAL TELEMETRY ARRAY)
    const starCount = 1200;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 40;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: 0x51c4d3,
      size: 0.045,
      transparent: true,
      opacity: 0.45
    });
    const globalParticles = new THREE.Points(starGeometry, starMaterial);
    scene.add(globalParticles);
    globalParticlesRef.current = globalParticles;

    // CENTRAL ENERGY CORE
    const coreGeo = new THREE.SphereGeometry(0.40, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7b4eff,
      emissive: 0xffaa00,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.85
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreSphere);
    coreRef.current = coreSphere;

    // BANDS / TORUSES MODEL DEFINITIONS
    const ringDefinitions = [
      { name: 'MAR', color: 0xe0e0e0, emissive: 0x2c2c2c, radius: 1.15, tube: 0.065, pos: [ -1.8, 0.2, -0.8 ], description: 'Hardware Bedrock' },
      { name: 'MER', color: 0xffa040, emissive: 0xb03a00, radius: 0.95, tube: 0.055, pos: [ 1.5, -0.4, -1.0 ], description: 'Kinetic Pipeline' },
      { name: 'MIR', color: 0x4fc3f7, emissive: 0x0288d1, radius: 1.35, tube: 0.075, pos: [ 0.0, 1.1, -0.6 ], description: 'Cognitive Layer' },
      { name: 'MOR', color: 0x66bb6a, emissive: 0x2e7d32, radius: 1.05, tube: 0.060, pos: [ 1.7, 0.8, 0.4 ], description: 'Cyclical Actions' },
      { name: 'MUR', color: 0xab47bc, emissive: 0x6a1b9a, radius: 1.45, tube: 0.070, pos: [ -1.3, -0.9, 0.7 ], description: 'Constancy Mesh' }
    ];

    // Clear previous refs to prevent stacking
    ringsRef.current = [];
    lineThreadsRef.current = [];

    // RENDER INDIVIDUAL TORUSES WITH FLOATING DUST
    ringDefinitions.forEach((def) => {
      const torusGeo = new THREE.TorusGeometry(def.radius, def.tube, 32, 64);
      const torusMat = new THREE.MeshStandardMaterial({
        color: def.color,
        emissive: def.emissive,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.85,
        transparent: true,
        opacity: 0.90
      });
      const mesh = new THREE.Mesh(torusGeo, torusMat);
      mesh.position.set(def.pos[0], def.pos[1], def.pos[2]);
      scene.add(mesh);

      // Dedicated inner dynamic point light
      const rLight = new THREE.PointLight(def.color, 0.45, 4);
      rLight.position.copy(mesh.position);
      scene.add(rLight);

      // Floating ring dust (custom cloud matching ring dimension)
      const particleCount = 180;
      const ringParticleGeo = new THREE.BufferGeometry();
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const spreadRad = def.radius + 0.24 + Math.random() * 0.45;
        const randAngle = Math.random() * Math.PI * 2;
        pPositions[i * 3] = def.pos[0] + spreadRad * Math.cos(randAngle);
        pPositions[i * 3 + 1] = def.pos[1] + (Math.random() - 0.5) * 0.4;
        pPositions[i * 3 + 2] = def.pos[2] + spreadRad * Math.sin(randAngle);
      }
      ringParticleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const ringParticleMat = new THREE.PointsMaterial({
        color: def.color,
        size: 0.035,
        transparent: true,
        opacity: 0.55
      });
      const particles = new THREE.Points(ringParticleGeo, ringParticleMat);
      scene.add(particles);

      ringsRef.current.push({
        name: def.name,
        mesh,
        baseColor: def.emissive,
        targetColor: def.color,
        light: rLight,
        particles
      });
    });

    // LASER THREADS WEAVING INTERCONNECTIVITY
    const laserMat = new THREE.LineBasicMaterial({
      color: 0x7b4eff,
      transparent: true,
      opacity: 0.25
    });

    for (let i = 0; i < ringDefinitions.length; i++) {
      for (let j = i + 1; j < ringDefinitions.length; j++) {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3().fromArray(ringDefinitions[i].pos),
          new THREE.Vector3().fromArray(ringDefinitions[j].pos)
        ]);
        const line = new THREE.Line(lineGeo, laserMat);
        scene.add(line);
        lineThreadsRef.current.push(line);
      }
    }

    // ANIMATION TICK ENGINE
    let animationId: number;
    let clock = new THREE.Clock();

    const renderLoop = () => {
      animationId = requestAnimationFrame(renderLoop);
      const elapsedTime = clock.getElapsedTime();

      if (isPlaying) {
        // Slow autonomous star spin driven by vowel metrics E (Execution speed) and A (Atmosphere yaw range)
        globalParticles.rotation.y = elapsedTime * 0.02 * (vowelMetrics.e || 1.0);
        globalParticles.rotation.x = elapsedTime * 0.008 * (vowelMetrics.a || 1.0);

        // Pulse the central energy sun core based on O-vowel (Oracle rate) and R-vowel (Resonance bounds)
        const pulseRatio = (0.40 + Math.sin(elapsedTime * morClockRate * 3.5 * (vowelMetrics.o || 1.0)) * 0.08) * (vowelMetrics.r || 1.0);
        coreSphere.scale.set(pulseRatio / 0.40, pulseRatio / 0.40, pulseRatio / 0.40);
        
        // Dynamic central light flare affected by A-vowel (Allocation density/limits) and O-vowel
        coreMat.emissiveIntensity = (0.55 + Math.sin(elapsedTime * 6.0 * (vowelMetrics.o || 1.0)) * 0.25) * (vowelMetrics.a || 1.0);

        // Update each Torus ring with distinctive orbital rotations and real-time values
        ringsRef.current.forEach((ring, index) => {
          // 1. Dynamic ring scale driven by specific vowels
          let localScale = 1.0;
          if (ring.name === 'MAR') localScale = vowelMetrics.a || 1.0;
          if (ring.name === 'MER') localScale = vowelMetrics.e || 1.0;
          if (ring.name === 'MIR') localScale = vowelMetrics.i || 1.0;
          if (ring.name === 'MOR') localScale = vowelMetrics.o || 1.0;
          if (ring.name === 'MUR') localScale = vowelMetrics.u || 1.0;

          ring.mesh.scale.set(localScale, localScale, localScale);

          // Slow orbital rotation modified by E-vowel
          ring.mesh.rotation.y = elapsedTime * (0.16 + index * 0.04) * (vowelMetrics.e || 1.0);
          ring.mesh.rotation.z = elapsedTime * (0.08 + index * 0.02) * (vowelMetrics.a || 1.0);

          // Subtle harmonic floating motion (bobbing up and down) modified by R-vowel
          const basePos = ringDefinitions[index].pos;
          ring.mesh.position.y = basePos[1] + Math.sin(elapsedTime * 1.5 * (vowelMetrics.r || 1.0) + index) * 0.12;
          ring.particles.position.y = ring.mesh.position.y - basePos[1];

          // DYNAMIC TELEMETRY INJECTOR FOR MER: Spikes change colors from orange to glowing hot pink
          if (ring.name === 'MER') {
            const currentMat = ring.mesh.material as THREE.MeshStandardMaterial;
            if (telemetrySpike > 0.65) {
              currentMat.emissive.setHex(0xff007f);
              currentMat.emissiveIntensity = 1.1;
              ring.light.color.setHex(0xff007f);
              ring.light.intensity = 1.3;
            } else {
              currentMat.emissive.setHex(ring.baseColor);
              currentMat.emissiveIntensity = 0.35 + (telemetrySpike * 0.65);
              ring.light.color.setHex(0xffa040);
              ring.light.intensity = 0.45;
            }
          }

          // MOR: Clock synchronization rate speeds up the visual rotate rates
          if (ring.name === 'MOR') {
            ring.mesh.rotation.z = elapsedTime * (0.2 + morClockRate * 0.85);
            ring.particles.rotation.y = -elapsedTime * (morClockRate * 0.5);
          }

          // MIR: Amplitude expands the physical radius scales
          if (ring.name === 'MIR') {
            const customScale = 1.0 + (mirAmplitude - 1.4) * 0.35;
            ring.mesh.scale.set(customScale * localScale, customScale * localScale, customScale * localScale);
          }
        });

        // Opacity of laser threads dynamically affected by U-vowel (Unity)
        lineThreadsRef.current.forEach(line => {
          const lineMat = line.material as THREE.LineBasicMaterial;
          lineMat.opacity = 0.25 * (vowelMetrics.u || 1.0);
        });

        if (autoRotate) {
          // Auto rotate camera around scene for professional layout showcase
          camera.position.x = 8.5 * Math.sin(elapsedTime * 0.08);
          camera.position.z = 8.5 * Math.cos(elapsedTime * 0.08);
          camera.lookAt(0, 0, 0);
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    renderLoop();

    // Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, autoRotate, telemetrySpike, morClockRate, mirAmplitude, activeLayoutTab, vowelMetrics]);

  // Periodic simulated log inject over the time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setTotalTicks(p => p + Math.floor(Math.random() * 3 + 1));
      
      const rateDelta = Math.sin(Date.now() / 5000) * 0.05;
      setCurrentMorPulse(parseFloat((1.02 + rateDelta).toFixed(3)));

      if (Math.random() > 0.82) {
        const events = [
          "MAR grid telemetry: integrity 100% stable.",
          "MER dataflow: custom spike telemetry ingested successfully.",
          "MIR cognitive synapse: metacognitive loop assessing confidence clouds.",
          "MOR economy loop tick: zero balance discrepancies found.",
          "MUR constellation sync: security zone certificates refreshed.",
          "Confidence levels stabilizing inside standard deviations."
        ];
        const randomMsg = events[Math.floor(Math.random() * events.length)];
        const timestamp = new Date().toUTCString().slice(17, 25);
        setMonitorLogs(p => [`[${timestamp}] ✦ ${randomMsg}`, ...p.slice(0, 6)]);
      }
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="codex-3d-visualizer-container" className="grid grid-cols-1 xl:grid-cols-12 gap-6 anim-fade-in text-[#ccd6f0]">
      
      {/* ────────────────── TOP RE-ENGAGEMENT HEADER BANNER ────────────────── */}
      <div className="xl:col-span-12 border border-[#1f2833] rounded-lg p-5 bg-black/95 flex flex-wrap justify-between items-center gap-4 relative overflow-hidden ring-1 ring-brand-cyan/20">
        <div className="absolute top-0 right-0 h-40 w-40 bg-[#7b4eff]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-12 h-24 w-44 bg-brand-cyan/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="h-10 w-10 rounded border border-[#7b4eff]/30 flex items-center justify-center bg-zinc-950 shadow-md">
            <Sparkles className="h-5 w-5 text-[#b7a4ff] animate-pulse" />
          </div>
          <div>
            <h4 className="font-display text-sm font-black text-white uppercase tracking-wider flex flex-wrap items-center gap-2">
              <span>MAEIOUR Vibe Codex Overlay</span>
              <span className="text-[9px] font-mono tracking-widest uppercase bg-brand-cyan/10 border border-brand-cyan/35 text-brand-cyan px-2 py-0.5 rounded leading-none">
                Somatic Sensory Map
              </span>
            </h4>
            <span className="text-[10px] text-zinc-500 font-mono tracking-tight uppercase block mt-1.5 leading-none">
              // Integrating WebGL, Collapsible Band Dashboards, Metacognitive Confidence, Narrative Composing & Ahm Ritual Prompts
            </span>
          </div>
        </div>

        {/* HUD Navigation Layout Tabs */}
        <div className="flex bg-zinc-900/60 p-1 rounded-md border border-zinc-800 gap-1 z-10 text-xs font-mono">
          <button
            onClick={() => setActiveLayoutTab('UNIFIED')}
            className={`px-3 py-1.5 rounded transition ${activeLayoutTab === 'UNIFIED' ? 'bg-[#7b4eff] text-white font-bold font-black' : 'text-zinc-400 hover:text-white'}`}
          >
            ☯️ Unified View
          </button>
          <button
            onClick={() => {
              setActiveLayoutTab('3D_FOCUS');
              // Ensure we reload WebGL structure properly
            }}
            className={`px-3 py-1.5 rounded transition ${activeLayoutTab === '3D_FOCUS' ? 'bg-[#7b4eff] text-white font-bold font-black' : 'text-zinc-400 hover:text-white'}`}
          >
            🌌 3D Space focused
          </button>
          <button
            onClick={() => setActiveLayoutTab('SENSORY_FOCUS')}
            className={`px-3 py-1.5 rounded transition ${activeLayoutTab === 'SENSORY_FOCUS' ? 'bg-[#7b4eff] text-white font-bold font-black' : 'text-zinc-400 hover:text-white'}`}
          >
            🎛️ Sensory Codex focused
          </button>
        </div>

        {/* Global Key readouts */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] relative z-10 text-zinc-300">
          <div>
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">STABILITY CORE</span>
            <span className={`font-extrabold ${activeResonancePower > 90 ? 'text-emerald-400' : 'text-[#66FCF1]'}`}>
              {activeResonancePower.toFixed(1)}%
            </span>
          </div>
          <div className="w-px h-6 bg-zinc-800" />
          
          <div>
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">AHM PULSES</span>
            <span className="font-extrabold text-[#b7a4ff]">{ahmInterlocks} SYNCS</span>
          </div>
        </div>
      </div>

      {/* ────────────────── 3D WEBGL ENGINE VIEWPORT (SPANS 6 COLUMNS IF UNIFIED, 12 IF 3D FOCUS) ────────────────── */}
      {(activeLayoutTab === 'UNIFIED' || activeLayoutTab === '3D_FOCUS') && (
        <div className={`${activeLayoutTab === '3D_FOCUS' ? 'xl:col-span-12' : 'xl:col-span-6'} flex flex-col gap-4 transition-all duration-500`}>
          
          <div 
            ref={containerRef} 
            className="relative min-h-[380px] h-[480px] bg-black border border-[#1f2833] rounded-lg overflow-hidden flex items-center justify-center select-none shadow-2xl"
          >
            {/* THREE.JS WebGL rendering element */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

            {/* In-scene dynamic telemetry panel overlay */}
            <div className="absolute top-4 left-4 bg-zinc-950/80 border border-zinc-850 p-3 rounded select-none pointer-events-none font-mono text-[10px] space-y-1.5 z-10 text-[#cad6e2] backdrop-blur-sm max-w-[210px] shadow-lg">
              <div className="flex items-center gap-1.5 border-b border-zinc-800 pb-1 mb-1 text-[#66FCF1]">
                <Eye className="h-3.5 w-3.5 text-brand-cyan animate-pulse" />
                <span className="font-semibold text-white uppercase tracking-wider">3D FIELD TELEMETRY</span>
              </div>
              <div className="flex justify-between">
                <span>[MAR.BEDROCK]:</span>
                <span className="text-emerald-400 font-bold">STABLE</span>
              </div>
              <div className="flex justify-between gap-1">
                <span>[MER.KINETIC]:</span>
                <span className={telemetrySpike > 0.65 ? 'text-rose-400 font-extrabold animate-pulse' : 'text-amber-500'}>
                  {telemetrySpike > 0.65 ? 'SPIKING (CYBERPINK)' : 'FLOWING'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>[MIR.COGNITIVE]:</span>
                <span>AMP {mirAmplitude.toFixed(1)}X</span>
              </div>
              <div className="flex justify-between">
                <span>[MOR.CLOCK_HZ]:</span>
                <span>{(morClockRate * currentMorPulse).toFixed(3)} HZ</span>
              </div>
            </div>

            {/* Quick action buttons floating right */}
            <div className="absolute top-4 right-4 flex gap-1 z-10">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-zinc-950/80 border border-zinc-850 hover:border-zinc-700 hover:bg-zinc-900 text-white p-2 rounded cursor-pointer transition"
                title={isPlaying ? "Pause 3D Clock" : "Resume 3D Clock"}
              >
                {isPlaying ? <Pause className="h-4 w-4 text-amber-500" /> : <Play className="h-4 w-4 text-emerald-400" />}
              </button>
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`border p-2 rounded cursor-pointer transition-all ${autoRotate ? 'bg-[#7b4eff]/20 border-[#b7a4ff]/50 text-white' : 'bg-zinc-950/80 border-zinc-850 hover:border-zinc-700 text-zinc-500'}`}
                title="Camera Auto-Rotation toggle"
              >
                <Compass className="h-4 w-4" />
              </button>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="bg-zinc-950/80 border border-zinc-850 hover:border-zinc-700 hover:bg-zinc-900 text-white p-2 rounded cursor-pointer transition"
                title="Somatic Synthesizer sound toggle"
              >
                {soundEnabled ? <Volume2 className="h-4 w-4 text-[#66FCF1]" /> : <VolumeX className="h-4 w-4 text-zinc-500" />}
              </button>
            </div>

            {/* WebGL mouse interactions helper */}
            <div className="absolute bottom-4 left-4 bg-zinc-950/85 border border-zinc-800 rounded-full px-3.5 py-1 z-10 font-mono text-[8px] text-[#A5AFB8] tracking-widest uppercase">
              🖱️ LEFT DRAG: ORBIT MAP · SCROLL: ZOOM FIELD
            </div>

            {/* THE AWESOME AHM SCREEN RESOUND FLASH */}
            {isAhmPulsating && (
              <div className="absolute inset-0 bg-[#7b4eff]/15 backdrop-blur-[1.5px] border-2 border-[#b7a4ff]/40 rounded-lg pointer-events-none animate-pulse flex items-center justify-center z-15">
                <div className="text-center font-display space-y-2">
                  <span className="text-4xl font-extrabold text-white uppercase tracking-widest block font-serif glow-text-purple">A H M</span>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-purple-300 block leading-none">
                    // THE FIVE CONCURRENT BANDS RESONATING TOGETHER
                  </span>
                </div>
              </div>
            )}

            {/* Dynamic visual Torus Loops illustration overlay */}
            <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end gap-1 font-mono text-[9px]">
              <span className="text-zinc-500 tracking-wider">RECURSIVE HEARTBEAT</span>
              <button
                onClick={handleAhmSurge}
                disabled={isAhmPulsating}
                className={`rounded-full h-14 w-14 border bg-black/95 font-serif flex items-center justify-center cursor-pointer transition-all duration-300 text-sm uppercase font-bold text-white shadow-xl ${
                  isAhmPulsating 
                    ? 'border-[#b7a4ff] ring-4 ring-[#b7a4ff]/20 scale-90 text-[#b7a4ff] duration-75' 
                    : 'border-[#7b4eff] hover:bg-[#7b4eff] hover:border-white shadow-[#7b4eff]/30 shadow-[0_0_15px_rgba(123,78,255,0.4)]'
                }`}
                title="Strike Ahm Pulse"
              >
                Ahm
              </button>
            </div>

          </div>

          {/* TELEMETRY ACTIVITY DATA STREAM */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-3.5 font-mono">
            <div className="flex justify-between items-center text-[10px] border-b border-zinc-900 pb-1.5 mb-2 text-zinc-400">
              <span className="font-extrabold text-[#66FCF1]">// PLANETARY KINETIC INTEGRITY CHOP</span>
              <span className="text-zinc-500 flex items-center gap-1.5 leading-none">
                <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
                dnsSEC Root Verified
              </span>
            </div>
            <div className="h-24 overflow-y-auto space-y-1.5 text-[10px] leading-relaxed scrollbar-thin scrollbar-thumb-zinc-800">
              {monitorLogs.map((logLine, idx) => (
                <div 
                  key={idx} 
                  className={
                    logLine.includes("AHM") || logLine.includes("RESONANCE")
                    ? "text-[#b7a4ff] font-semibold" 
                    : logLine.includes("stable") || logLine.includes("stabilizing") || logLine.includes("NOMINAL")
                    ? "text-emerald-400" 
                    : logLine.includes("MYTH") || logLine.includes("enacted")
                    ? "text-brand-cyan font-semibold"
                    : "text-zinc-500"
                  }
                >
                  {logLine}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ────────────────── SENSORY OVERLAY CONTROL & DASHBOARDS (SPANS 6 COLUMNS IF UNIFIED, 12 IF SENSORY FOCUS) ────────────────── */}
      {(activeLayoutTab === 'UNIFIED' || activeLayoutTab === 'SENSORY_FOCUS') && (
        <div className={`${activeLayoutTab === 'SENSORY_FOCUS' ? 'xl:col-span-12' : 'xl:col-span-6'} flex flex-col gap-6`}>
          
          {/* Section A: Collapsible MAR-MUR Band Dashboards Interface simplification */}
          <div className="bg-[#0c0d12]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative">
            <div className="absolute top-0 right-0 h-16 w-16 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none" />
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <Cpu className="h-4.5 w-4.5 text-[#66FCF1]" />
                1. Modular Band Dashboards
              </span>
              <span className="text-[9px] text-[#A5AFB8] italic font-normal tracking-wide lowercase">
                click band to view details & diagnostic slots
              </span>
            </h5>

            <div className="mt-4 space-y-3">
              {BANDS_DATA.map((band) => {
                const isOpen = expandedBand === band.key;
                
                // Real-time custom metric modifications for simulation
                let extraStatus = "NOMINAL";
                if (band.key === 'MER' && telemetrySpike > 0.65) {
                  extraStatus = "SPIKING";
                }
                if (band.key === 'MOR' && morClockRate > 2.5) {
                  extraStatus = "HYPER-FREQUENCY";
                }
                
                return (
                  <div 
                    key={band.key} 
                    className={`border rounded transition-all duration-300 overflow-hidden ${
                      isOpen 
                        ? 'border-[#7b4eff] bg-[#11131c]' 
                        : 'border-zinc-900 hover:border-zinc-800 bg-black/40'
                    }`}
                  >
                    {/* Header trigger */}
                    <div 
                      onClick={() => setExpandedBand(isOpen ? null : band.key)}
                      className="p-3 flex justify-between items-center cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <div 
                          className="w-2.5 h-2.5 rounded-full" 
                          style={{ 
                            backgroundColor: band.color, 
                            boxShadow: `0 0 10px ${band.color}` 
                          }} 
                        />
                        <div>
                          <span className="text-xs font-mono font-bold text-white block">
                            {band.name}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-sans leading-none block">
                            {band.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[8.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          extraStatus === 'NOMINAL' 
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/40' 
                            : 'bg-rose-950/40 text-rose-400 border-rose-900/40 animate-pulse'
                        }`}>
                          {extraStatus}
                        </span>
                        <ChevronSymbol isOpen={isOpen} />
                      </div>
                    </div>

                    {/* Collapsible diagnostic slot detailed readout */}
                    {isOpen && (
                      <div className="p-3.5 border-t border-zinc-900 bg-black/50 space-y-3 font-mono">
                        
                        {/* Core Vibe Feedback metadata */}
                        <div className="text-[10.5px] p-2 bg-[#1b1c24] border border-[#7b4eff]/20 rounded text-zinc-300">
                          <span className="text-[8px] text-zinc-500 uppercase tracking-widest block font-bold mb-0.5">SENSORY HUM MATRIX</span>
                          🔉 <span className="text-white italic">{band.humDescription}</span>
                        </div>

                        {/* Slots visual simplified listing with Metacognitive Confidence ranges */}
                        <div className="space-y-2 pt-1">
                          <span className="text-[8.5px] text-zinc-400 font-black uppercase tracking-widest block">// Diagnostics Slots (Confidence Clouds)</span>
                          {band.slots.map((slot) => {
                            // Calculate dynamic cloud variance
                            const adjustedProbability = Math.max(0.40, Math.min(1.00, slot.probability + (Math.sin(totalTicks * 0.05) * confidenceVariance)));
                            let pColor = "text-emerald-400";
                            if (adjustedProbability < 0.80) pColor = "text-amber-400";
                            if (adjustedProbability < 0.60) pColor = "text-rose-400";

                            return (
                              <div key={slot.id} className="p-2 bg-zinc-950 rounded border border-zinc-900 text-[10.5px] flex justify-between items-start hover:border-zinc-800 transition">
                                <div className="space-y-0.5 max-w-[80%]">
                                  <span className="font-bold text-[#b7a4ff] block">{slot.id} · {slot.name}</span>
                                  <span className="text-zinc-500 leading-normal block text-[9.5px] font-sans">{slot.desc}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-[8px] text-zinc-500 block uppercase font-bold">CONFIDENCE</span>
                                  <span className={`font-bold font-mono text-[11px] ${pColor}`}>
                                    {(adjustedProbability * 100).toFixed(1)}%
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section B: Waveform Visual Metaphors */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-emerald-400 animate-pulse" />
                2. Live Visual Metaphors (Tension Waveform)
              </span>
              <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-wider">
                Resonance Amplitude
              </span>
            </h5>

            <p className="text-[11px] text-zinc-400 mt-2 leading-relaxed">
              Real-time vector graphs calculating **Resonance stability** ({activeResonancePower.toFixed(1)}%) mapped dynamically with global clocks.
            </p>

            {/* Dynamic Interactive Waveforms (Rendered cleanly using animated SVG paths) */}
            <div className="mt-4 bg-zinc-950 rounded-lg p-3 border border-zinc-900 flex flex-col justify-center gap-4 relative">
              <div className="h-28 w-full relative overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Wave 1: Cyan resonance curve (primary tension) */}
                  <WaveformPath 
                    amplitude={40 - (telemetrySpike * 15)} 
                    frequency={0.06} 
                    rate={morClockRate * 2.5} 
                    offset={oscillatorOffset} 
                    color="#66FCF1" 
                    opacity={0.8}
                    strokeWidth={2}
                  />

                  {/* Wave 2: Purple cognition feedback curve */}
                  <WaveformPath 
                    amplitude={25 * mirAmplitude} 
                    frequency={0.09} 
                    rate={morClockRate * 1.5} 
                    offset={oscillatorOffset + Math.PI} 
                    color="#7b4eff" 
                    opacity={0.65}
                    strokeWidth={1.5}
                  />

                  {/* Wave 3: Sub-bass bedrock sync (constant MAR layer) */}
                  <WaveformPath 
                    amplitude={12} 
                    frequency={0.02} 
                    rate={0.6} 
                    offset={oscillatorOffset * 0.5} 
                    color="#a1a1aa" 
                    opacity={0.3}
                    strokeWidth={1}
                  />

                  {/* Center line representation */}
                  <line x1="0" y1="56" x2="1000" y2="56" stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="3,3" />
                </svg>

                {/* Left/Right System Tension Labels */}
                <div className="absolute top-2 left-2 text-[8px] font-mono uppercase bg-zinc-900/80 px-2 py-0.5 rounded text-brand-cyan tracking-wider">
                  ◀ LEFT BIAS (12.8Hz)
                </div>
                <div className="absolute top-2 right-2 text-[8px] font-mono uppercase bg-zinc-900/80 px-2 py-0.5 rounded text-amber-500 tracking-wider">
                  RIGHT BIAS (Active) ▶
                </div>
              </div>

              {/* Grid feedback numbers */}
              <div className="grid grid-cols-3 gap-2 font-mono text-[9px] text-zinc-500 text-center border-t border-zinc-900 pt-3">
                <div>
                  <span className="block text-zinc-400">WAVE VARIANT</span>
                  <span className="font-extrabold text-white">{(morClockRate * 1.8).toFixed(2)}x HZ</span>
                </div>
                <div>
                  <span className="block text-zinc-400">AMPLITUDE</span>
                  <span className="font-extrabold text-brand-cyan">{(mirAmplitude * 10).toFixed(1)} dB</span>
                </div>
                <div>
                  <span className="block text-zinc-400">TELEMETRY LOSS</span>
                  <span className="font-extrabold text-emerald-400 font-black">0.00%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section C: Metacognitive Feedback Portal (Self reflection) */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative">
            <div className="absolute top-0 right-0 h-16 w-16 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <Compass className="h-4.5 w-4.5 text-[#b7a4ff]" />
                3. Metacognitive Dialectics & Clouds
              </span>
              <span className="text-[9px] text-[#b7a4ff] font-bold uppercase tracking-wider">
                Internal Dialogue
              </span>
            </h5>

            <div className="mt-3.5 space-y-4">
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                The engine reflections: The five bands constantly observe, validate, and argue logic limits dynamically. Adjust dialectical mode of cognition.
              </p>

              {/* Dynamic prompt response matching live sliders */}
              <div className="space-y-3 p-4 bg-zinc-950 rounded-lg border border-zinc-900 font-mono text-[10.5px]">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5 mb-2">
                  <span className="font-black text-[#A5AFB8]">🤔 REFLECTIVE COGNITION NODE</span>
                  <span className="text-[8px] bg-indigo-950 text-indigo-300 font-bold px-1.5 py-0.5 rounded border border-indigo-900 uppercase">
                    active dialectic
                  </span>
                </div>

                <div className="space-y-3 leading-normal max-h-48 overflow-y-auto scrollbar-thin">
                  {/* Dynamic Q & A mapped to the sliders */}
                  <div className="space-y-1">
                    <div className="text-zinc-500 font-bold">Q: "What would MIR say about MER's current rhythm?"</div>
                    <div className="text-zinc-300">
                      "MIR (Cognitive Layer): MER's stream displays {' '}
                      {telemetrySpike > 0.65 ? (
                        <span className="text-rose-400 font-semibold">extreme hyper-kinetic spike intervals ({ (telemetrySpike * 100).toFixed(0) }%). Recommend deploying sovereign buffer limits to prevent slot overflows.</span>
                      ) : (
                        <span className="text-emerald-400">stable flux dynamics ({ (telemetrySpike * 100).toFixed(0) }%). Rhythm is well-paced, aligning with MAR's structural anchoring.</span>
                      )}
                    "
                    </div>
                  </div>

                  <div className="w-full h-px bg-zinc-900" />

                  <div className="space-y-1">
                    <div className="text-zinc-500 font-bold">Q: "What would MOR suggest to stabilize systemic clock?"</div>
                    <div className="text-zinc-300">
                      "MOR (Cyclical actions): Current clock speed is locked to <span className="font-bold text-white">{morClockRate}x Hz</span>. {morClockRate > 2.0 ? 'Clock is hyper-frequency. Suggest reducing synchronization speed to preserve coherence across external databases.' : 'Pulse loop synchronized nicely with local UTC ticks.'}"
                    </div>
                  </div>

                  <div className="w-full h-px bg-zinc-900" />

                  <div className="space-y-1">
                    <div className="text-zinc-500 font-bold">Q: "Are timeline forks & echoes detected?"</div>
                    <div className="text-zinc-300">
                      "MUR Resolving: 0 split timeline conflicts found. All biological routing is private inside cloud IAP gateways, completely secure."
                    </div>
                  </div>
                </div>
              </div>

              {/* Confidence clouds controls */}
              <div className="flex items-center justify-between p-2.5 bg-black/40 rounded border border-zinc-900 font-mono text-[10px]">
                <span className="text-zinc-400 flex items-center gap-1">
                  <Fingerprint className="h-3.5 w-3.5 text-brand-cyan" /> Cloud Probability Variance
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0.01"
                    max="0.15"
                    step="0.01"
                    value={confidenceVariance}
                    onChange={(e) => setConfidenceVariance(parseFloat(e.target.value))}
                    className="w-20 h-1 bg-zinc-900 rounded accent-[#7b4eff] cursor-pointer"
                  />
                  <span className="text-white font-bold">{ (confidenceVariance * 100).toFixed(0) }%</span>
                </div>
              </div>

            </div>
          </div>

          {/* Section D: Participatory Narrative Composer (Myth Structures) */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative">
            <div className="absolute top-0 right-0 h-16 w-16 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <BookOpen className="h-4.5 w-4.5 text-amber-500" />
                4. Participatory Narrative Composer
              </span>
              <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider">
                Weave Scripts
              </span>
            </h5>

            <p className="text-[11px] text-zinc-400 mt-2 leading-relaxed">
              Compose paragraphs, structures, or somatic myths. Link environmental data spikes into cognitive learning events. Submit your story to systemically alter the 3D map.
            </p>

            <div className="mt-4 space-y-3 font-mono">
              <textarea
                value={customMythText}
                onChange={(e) => {
                  setCustomMythText(e.target.value);
                  setMythStatus('DRAFT');
                }}
                className="w-full h-24 bg-zinc-950 border border-zinc-900 rounded p-3 text-[11px] text-[#ccd6f0] focus:outline-none focus:border-[#7b4eff] font-mono leading-relaxed"
                placeholder="Draft a sovereign covenant or system myth here..."
              />

              {/* Template quick-inserts */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => {
                    setCustomMythText("We lock MAR hardware Anchor layers into stable 1.0Hz bedrock parameters, smoothing high-tension waves. Alignment becomes absolute and symmetric.");
                    setMythStatus('DRAFT');
                  }}
                  className="bg-zinc-900 hover:bg-zinc-800 text-[9px] text-[#66FCF1] px-2.5 py-1 rounded transition border border-zinc-850 hover:border-zinc-700 cursor-pointer"
                >
                  ⚓ Bedrock Anchor Covenant
                </button>
                <button
                  onClick={() => {
                    setCustomMythText("Under a high telemetry spike in MER kinetic pipeline, the synaptic mirror codes of MIR reflect an immediate recursive fork, increasing resonance stability.");
                    setMythStatus('DRAFT');
                  }}
                  className="bg-zinc-900 hover:bg-zinc-800 text-[9px] text-amber-400 px-2.5 py-1 rounded transition border border-zinc-850 hover:border-zinc-700 cursor-pointer"
                >
                  ⚡ Kinetic Resonance Myth
                </button>
              </div>

              {/* Deploy myth button */}
              <div className="flex justify-between items-center pt-2">
                <span className="text-[9.5px] text-zinc-500">
                  STATUS: <strong className={mythStatus === 'ENACTED' ? 'text-emerald-400' : mythStatus === 'WEAVING' ? 'text-amber-400' : 'text-zinc-440'}>{mythStatus}</strong>
                </span>
                
                <button
                  onClick={handleWeaveMyth}
                  disabled={mythStatus === 'WEAVING' || !customMythText.trim()}
                  className={`px-4 py-2 rounded text-[10.5px] uppercase font-bold flex items-center gap-1.5 transition duration-250 cursor-pointer border ${
                    mythStatus === 'WEAVING'
                      ? 'bg-zinc-900 text-zinc-500 border-zinc-850'
                      : 'bg-amber-500 text-[#0c0d12] border-amber-500 hover:bg-amber-400 shadow-md shadow-amber-500/10 hover:border-white font-black'
                  }`}
                >
                  <Flame className="h-3.5 w-3.5 shrink-0" />
                  Weave Myth into Stack
                </button>
              </div>

              {/* Enacted myths log database */}
              {enactedMyths.length > 0 && (
                <div className="border border-zinc-950 p-2.5 rounded bg-zinc-950/70 space-y-1.5 max-h-24 overflow-y-auto mt-2 leading-relaxed text-[9.5px]">
                  <span className="text-[8px] text-zinc-500 block uppercase font-bold">LIVING SOVEREIGN MYTH COVENANTS ({enactedMyths.length})</span>
                  {enactedMyths.map((myth) => (
                    <div key={myth.id} className="border-l-2 border-amber-500 pl-2 py-0.5 text-zinc-350 bg-black/40">
                      <span className="text-zinc-500 font-bold">[{myth.time}]</span> {myth.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section E: Somatic Practical Ritual Layer */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-[#7b4eff]/5 rounded-full blur-xl pointer-events-none" />
            
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <Heart className="h-4.5 w-4.5 text-rose-500 fill-rose-500/20 animate-pulse" />
                5. Guided Somatic Ritual Layer (Ahm Gestures)
              </span>
              <span className="text-[9px] text-rose-400 font-bold uppercase tracking-wider animate-pulse">
                Ritual Core
              </span>
            </h5>

            <p className="text-[11px] text-zinc-400 mt-2 leading-relaxed">
              Bridge cold telemetry with human breathing. Engage in guided actions to align physical consciousness with the planetary computer stack.
            </p>

            <div className="mt-4 space-y-3.5 font-mono">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveRitual('PULSE_STEP')}
                  disabled={activeRitual !== 'NONE'}
                  className={`flex-1 py-2 rounded text-[10px] font-bold text-center border cursor-pointer transition ${
                    activeRitual === 'PULSE_STEP'
                      ? 'bg-emerald-950 border-emerald-400 text-emerald-300 ring-2 ring-emerald-900'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:border-zinc-700 hover:text-white'
                  }`}
                  title="ｒｈｙｔｈｍｉｃ  ｂｒｅａｔｈｉｎｇ  ｓｙｎｃ"
                >
                  🌬️ 1. Pulse Step
                </button>

                <button
                  onClick={() => setActiveRitual('FORK_PAUSE')}
                  disabled={activeRitual !== 'NONE'}
                  className={`flex-1 py-2 rounded text-[10px] font-bold text-center border cursor-pointer transition ${
                    activeRitual === 'FORK_PAUSE'
                      ? 'bg-amber-950 border-amber-400 text-amber-300 ring-2 ring-amber-900'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:border-zinc-700 hover:text-white'
                  }`}
                  title="ｔｅｍｐｏｒａｌ  ｓｉｌｅｎｃｅ"
                >
                  🧘 2. Fork Pause
                </button>

                <button
                  onClick={() => setActiveRitual('ANCHOR_RELEASE')}
                  disabled={activeRitual !== 'NONE'}
                  className={`flex-1 py-2 rounded text-[10px] font-bold text-center border cursor-pointer transition ${
                    activeRitual === 'ANCHOR_RELEASE'
                      ? 'bg-purple-950 border-purple-400 text-purple-300 ring-2 ring-purple-900'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:border-zinc-700 hover:text-white'
                  }`}
                  title="ｂｅｄｒｏｃｋ  ｓｔａｔｅ  ｓａｖｅ"
                >
                  ⚓ 3. Anchor Release
                </button>
              </div>

              {/* Interactive output display of active guided rituals */}
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-lg text-center space-y-2 relative overflow-hidden">
                {activeRitual !== 'NONE' && (
                  <div className="absolute top-0 left-0 bottom-0 bg-brand-cyan/5 transition-all outline-dashed outline-zinc-900 animate-pulse" style={{ width: `${(ritualSeconds / 10) * 100}%` }} />
                )}
                
                <p className="text-[11px] leading-relaxed relative z-10 font-sans text-zinc-300">
                  {ritualMessage}
                </p>

                {activeRitual !== 'NONE' && (
                  <div className="text-xl font-bold font-mono text-[#b7a4ff] animate-bounce relative z-10">
                    {ritualSeconds}s Left
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section F: Planetary Axiom Engine */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none" />
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <Cpu className="h-4.5 w-4.5 text-brand-cyan animate-pulse" />
                6. Planetary Axiom Engine (Vowel Dynamics Substrate)
              </span>
              <span className="text-[9px] text-brand-cyan font-bold uppercase tracking-wider">
                .aeiou dynamics core
              </span>
            </h5>

            <p className="text-[11px] text-zinc-400 mt-2 leading-relaxed">
              Type any core literature to extract vowel frequency weights. The system maps the <strong>.aeiou</strong> metrics to immediately drive Three.js spatial void rotations, particle cloud densities, light flare intensifiers, and orbital radii:
            </p>

            <div className="mt-4 space-y-4 font-mono">
              <textarea
                value={axiomText}
                onChange={(e) => setAxiomText(e.target.value)}
                className="w-full h-20 bg-zinc-950 border border-zinc-900 rounded p-2.5 text-[11px] text-[#ccd6f0] focus:outline-none focus:border-brand-cyan font-mono leading-relaxed"
                placeholder="Type some future literature axioms to restructure the physical void..."
              />

              {/* Vowel analytics gauge row */}
              <div className="grid grid-cols-6 gap-1 text-center font-mono">
                {Object.entries(vowelMetrics).map(([vow, value]) => {
                  const letterColor = 
                    vow === 'a' ? 'text-emerald-400 border-emerald-500/20' :
                    vow === 'e' ? 'text-cyan-400 border-cyan-500/20' :
                    vow === 'i' ? 'text-amber-400 border-amber-500/20' :
                    vow === 'o' ? 'text-rose-400 border-rose-500/20' :
                    vow === 'u' ? 'text-purple-400 border-purple-500/20' :
                    'text-rose-500 border-rose-500/25';
                  
                  let meaning = "";
                  if (vow === 'a') meaning = "Alloc";
                  if (vow === 'e') meaning = "Exec";
                  if (vow === 'i') meaning = "Intel";
                  if (vow === 'o') meaning = "Oracle";
                  if (vow === 'u') meaning = "Unity";
                  if (vow === 'r') meaning = "Reson";

                  return (
                    <div key={vow} className={`bg-zinc-950 border p-1 rounded flex flex-col justify-between ${letterColor}`}>
                      <span className="text-[12px] font-black uppercase font-mono">{vow}</span>
                      <span className="text-[7px] text-zinc-500 uppercase font-black tracking-tight">{meaning}</span>
                      <span className="text-[10px] font-bold mt-1 text-white">{(value as number).toFixed(2)}x</span>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic feedback equations displaying interactive impact */}
              <div className="bg-zinc-950 p-3 rounded border border-zinc-900 text-[10px] space-y-1.5 text-zinc-400">
                <div className="flex justify-between items-center">
                  <span>🌌 Space-Void Yaw Star Spin (E):</span>
                  <span className="font-bold text-cyan-400 font-mono">{(vowelMetrics.e * 100).toFixed(0)}% scalar</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>💫 Starfield Dust Point Size (I):</span>
                  <span className="font-bold text-amber-400 font-mono">{(vowelMetrics.i * 100).toFixed(0)}% size</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>📡 Oracle Clock Core Speed (O):</span>
                  <span className="font-bold text-rose-400 font-mono">{(vowelMetrics.o * morClockRate).toFixed(2)} Hz</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>🔗 Interconnective Laser Opacity (U):</span>
                  <span className="font-bold text-purple-400 font-mono">{(vowelMetrics.u * 25).toFixed(1)}% visible</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section G: Asynchronous 33-Chain Identity Resolution Layer */}
          <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
            <h5 className="font-mono text-xs font-black text-white uppercase tracking-wider border-b border-zinc-900 pb-2 flex justify-between items-center">
              <span className="flex items-center gap-2">
                <Radio className="h-4.5 w-4.5 text-indigo-400 animate-pulse" />
                7. Asynchronous Cross-Chain Identity Resolution (33 Chains)
              </span>
              <span className="text-[9px] text-[#b7a4ff] font-bold uppercase tracking-wider">
                ccip-read resolver
              </span>
            </h5>

            <p className="text-[11px] text-zinc-400 mt-2 leading-relaxed">
              Avoid native multichain state cloning. Utilizing <strong>ERC-3668 (CCIP-Read)</strong>, lightweight resolvers fallback to fetch sovereign state vectors from your <strong>Cloud Run MAEIOUR Algorithm</strong>.
            </p>

            <div className="mt-4 space-y-3.5 font-mono">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[8px] text-zinc-500 font-bold uppercase block">Core Namespace Domain</label>
                  <input
                    type="text"
                    value={ccipTargetName}
                    onChange={(e) => setCcipTargetName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-900 rounded p-1.5 text-[11.5px] text-[#ccd6f0] focus:outline-none focus:border-[#7b4eff]"
                    placeholder="e.g. alignment.aeiou"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] text-zinc-500 font-bold uppercase block">Target L2 Ecosystem</label>
                  <select
                    value={ccipTargetChain}
                    onChange={(e) => setCcipTargetChain(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-900 rounded p-1.5 text-[11.5px] text-zinc-300 focus:outline-none focus:border-[#7b4eff] font-mono"
                  >
                    <option value={8453}>Base Protocol (Chain 8453)</option>
                    <option value={59144}>Linea zkEVM (Chain 59144)</option>
                    <option value={137}>Polygon Mainnet (Chain 137)</option>
                    <option value={42161}>Arbitrum One (Chain 42161)</option>
                    <option value={10}>OP Mainnet (Chain 10)</option>
                    <option value={56}>BNB Chain (Chain 56)</option>
                    <option value={43114}>Avalanche C-Chain (Chain 43114)</option>
                    <option value={534352}>Scroll zkEVM (Chain 534352)</option>
                  </select>
                </div>
              </div>

              {/* Execute onboarding resolution */}
              <button
                onClick={async () => {
                  if (!ccipTargetName.trim()) return;
                  setIsCcipResolving(true);
                  setCcipResult(null);
                  
                  const activeTime = () => new Date().toLocaleTimeString();
                  setCcipLogTrace([
                    `[${activeTime()}] 🚀 [INGRESS] Triggering resolve() on target chain ID: ${ccipTargetChain}`,
                    `[${activeTime()}] 🛰 Calling MaeiourResolverContract resolve("${ccipTargetName.toLowerCase()}")`
                  ]);

                  const wait = (ms: number) => new Promise(res => setTimeout(res, ms));
                  
                  await wait(500);
                  setCcipLogTrace(prev => [
                    ...prev,
                    `[${activeTime()}] 💥 Caught ERC-3668 Revert Packet "OffchainLookup"`,
                    ` ├── sender: 0x${Math.floor(Math.random()*10000)}...${Math.floor(Math.random()*10000)}`,
                    ` ├── urls: ["https://api.maeiour.io/v4/resolve-node"]`,
                    ` └── callback: resolveCallback(bytes,bytes)`
                  ]);

                  await wait(600);
                  setCcipLogTrace(prev => [
                    ...prev,
                    `[${activeTime()}] 🌐 Invoking secure offchain fetch from Cloud Run Gateway...`,
                    ` ├── GET https://api.maeiour.io/v4/resolve-node?name=${ccipTargetName.toLowerCase()}`,
                    ` └── Payload: Sovereign State MAEIOUR Vector received successfully`
                  ]);

                  await wait(450);
                  setCcipLogTrace(prev => [
                    ...prev,
                    `[${activeTime()}] 🔑 Executing signature verification callback (ecrecover)`,
                    ` ├── recoveredSigner: 0x3B0bC123851775FfAFfCecb49c04E06C456f077d`,
                    ` └── integrity: 100% SUCCESS`
                  ]);

                  setIsCcipResolving(false);
                  
                  // Compute simulated vowel hash based on text
                  let codeSeq = "";
                  for(let c of ccipTargetName.toLowerCase()) {
                    if ("aeiou".includes(c)) codeSeq += (c.charCodeAt(0) % 10);
                  }
                  if(!codeSeq) codeSeq = "02-14-19";
                  else codeSeq = codeSeq.split("").join("-");

                  setCcipResult({
                    chain: ccipTargetChain === 8453 ? "Base" : 
                           ccipTargetChain === 59144 ? "Linea zkEVM" : 
                           ccipTargetChain === 137 ? "Polygon" : 
                           ccipTargetChain === 42161 ? "Arbitrum" : 
                           ccipTargetChain === 10 ? "Optimism" : 
                           ccipTargetChain === 56 ? "BNB Chain" : "Scroll zkEVM",
                    bridgeAddr: "0x255e2fC1A5e2CAf5ebf21804149B2962D53200dD",
                    vowelSig: codeSeq,
                    blockHash: "0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join("")
                  });
                }}
                disabled={isCcipResolving || !ccipTargetName}
                className="w-full bg-zinc-900 border border-zinc-700 hover:border-brand-cyan hover:bg-brand-cyan/15 text-white hover:text-brand-cyan font-black text-[11px] py-2.5 px-4 rounded transition cursor-pointer uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <Radio className="h-3.5 w-3.5" />
                {isCcipResolving ? "Resolving Gateway Vectors..." : "Query CCIP-Read Namespace Resolver"}
              </button>

              {/* CCIP logs trace frame */}
              {ccipLogTrace.length > 0 && (
                <div className="bg-black/95 rounded border border-zinc-900 p-2 text-[9px] leading-relaxed max-h-36 overflow-y-auto space-y-1 font-mono text-zinc-500">
                  <span className="text-[7.5px] text-zinc-600 block uppercase font-bold tracking-tight">// ERC-3668 Revert-Relay Stack trace</span>
                  {ccipLogTrace.map((line, lidx) => (
                    <div key={lidx} className={line.includes("CCIP") || line.includes("caught") || line.includes("OffchainLookup") ? "text-amber-400" : line.includes("SUCCESS") ? "text-emerald-400 font-bold" : "text-zinc-400"}>
                      {line}
                    </div>
                  ))}
                </div>
              )}

              {/* Successful result message cards */}
              {ccipResult && (
                <div className="border border-emerald-500/25 bg-emerald-950/10 p-3 rounded-md text-[10.5px] space-y-1.5 text-zinc-400">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                    <span>[✔ MATRIX ONTOLOGICAL RESOLUTION SUCCESS]</span>
                  </div>
                  <div className="grid grid-cols-2 gap-y-2 mt-1 gap-x-3 text-xs font-mono">
                    <div>
                      <span className="text-[7.5px] text-zinc-500 block uppercase font-mono">ONBOARDING ENVIRONMENT</span>
                      <strong className="text-zinc-200">{ccipResult.chain} L2 Bridge</strong>
                    </div>
                    <div>
                      <span className="text-[7.5px] text-zinc-500 block uppercase font-mono">BRIDGE CONTRACT PATH</span>
                      <strong className="text-emerald-300 font-mono select-all break-all">{ccipResult.bridgeAddr}</strong>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[7.5px] text-zinc-500 block uppercase font-mono">MAPPED DATA VOWEL SIGNATURE (.aeiou)</span>
                      <strong className="text-zinc-300 font-mono tracking-widest">{ccipResult.vowelSig}</strong>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[7.5px] text-zinc-500 block uppercase font-mono">VERIFIABLE HASH PROOF</span>
                      <span className="text-zinc-600 font-mono text-[9.5px] block truncate">{ccipResult.blockHash}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

// ChevronSymbol helper component
function ChevronSymbol({ isOpen }: { isOpen: boolean }) {
  return (
    <span className={`text-[10px] text-zinc-500 font-mono transition duration-300 transform block ${isOpen ? 'rotate-180' : ''}`}>
      ▼
    </span>
  );
}

// Waveform Path drawing component which takes react inputs
function WaveformPath({ 
  amplitude, 
  frequency, 
  rate, 
  offset, 
  color, 
  opacity,
  strokeWidth
}: { 
  amplitude: number; 
  frequency: number; 
  rate: number; 
  offset: number; 
  color: string; 
  opacity: number;
  strokeWidth: number;
}) {
  let points = [];
  const resolution = 60; // points across line
  for (let i = 0; i <= resolution; i++) {
    const x = (i / resolution) * 520;
    const y = 56 + Math.sin(i * frequency + offset * rate) * amplitude;
    points.push(`${x},${y}`);
  }
  return (
    <polyline
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeOpacity={opacity}
      points={points.join(" ")}
    />
  );
}
