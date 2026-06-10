import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, ShieldAlert, Cpu, Heart, Trees as LungIcon, Eye, Info, 
  Sparkles, FlaskConical, Play, Pause, RotateCcw, Copy, Check, Terminal,
  Workflow, BookOpen, Layers, Dna, Anchor, Bone, Radio, HelpCircle,
  Globe, Users, TrendingUp, Compass
} from 'lucide-react';

// Math/Decomposition model equations and LaTeX strings
const MATHEMATICAL_MODELS = {
  decayRate: "D_{\\text{rate}}(t) = D_0 \\cdot e^{-\\lambda t} \\cdot \\left(1 + p_{\\text{gas}}(t)\\right)",
  o2Depletion: "[O_2](t) = [O_2]_0 \\cdot e^{-\\mu_{H} t}",
  phDrop: "\\text{pH}(t) = 7.4 - 1.8 \\cdot \\left(1 - e^{-\\gamma_{\\text{acid}} t}\\right)",
  nanobiotixCleavage: "C_{\\text{nano}}(t) = C_0 \\cdot \\left( \\frac{V_{\\text{flux}}}{V_{\\text{flux}} + K_m} \\right)"
};

interface CausalNode {
  id: string;
  name: string;
  system: string;
  desc: string;
  status: 'active' | 'decaying' | 'cured' | 'liquefied' | 'skeletonized';
  severity: number; // 0 to 10
  causalLink: string;
}

const SAMPLE_PATHOLOGICAL_NODES: CausalNode[] = [
  { id: "C-01", name: "Cerebral Ischemia Matrix", system: "Central Nervous", desc: "Severe infarctive stroke vector targeting motor/sensory hubs", status: 'active', severity: 9.3, causalLink: "C-01 -> Herniation -> Colliquation" },
  { id: "C-02", name: "Coronary Arterial Plaque", system: "Cardiovascular", desc: "Complex calcified lipid stenotic blockage along coronary bifurcation", status: 'active', severity: 8.9, causalLink: "C-02 -> Myocardial Infarction -> Ventricular Stasis" },
  { id: "C-03", name: "ARDS Pulmonary Consolidation", system: "Pulmonary Tree", desc: "Idiopathic fibrotic resistance & acute gas exchange failure", status: 'active', severity: 9.1, causalLink: "C-03 -> Alveolar Fibrosis -> Thoracic Deflation" },
  { id: "C-04", name: "NASH Portal Cirrhosis", system: "Gastrointestinal/Hepatic", desc: "Advanced lobular inflammation and micronodular tissue distortion", status: 'active', severity: 8.5, causalLink: "C-04 -> Ascites -> Hydrogen Sulfide Bloat" },
  { id: "C-05", name: "Necrotizing Pyelonephritis", system: "Renal/Uroseptic", desc: "Microbial sepsis engine driven by Clostridial anaerobic colonization", status: 'active', severity: 7.8, causalLink: "C-05 -> Sepsis -> Systemic Hematogenous Inflow" },
  { id: "C-06", name: "Osteolytic Myeloma Hub", system: "Musculoskeletal/Integumentary", desc: "Punched-out cortical bone lesions and axial skeletal honeycombing", status: 'active', severity: 8.7, causalLink: "C-06 -> Cortical Thinning -> Skeletonized Spontaneous Fracturing" },
  { id: "C-07", name: "Anaplastic Thyroid Carcinoma", system: "Hematologic/Oncological", desc: "Target tumor mass resistant to default post-mortem autolysis", status: 'active', severity: 9.5, causalLink: "C-07 -> Lymphovascular Infiltration -> Delayed Structural Inversion" }
];

const ANATOMICAL_SYSTEM_INFO: Record<string, { color: string, icon: any, label: string }> = {
  "Central Nervous": { color: "#8b5cf6", icon: Cpu, label: "Brain & CNS Networks" },
  "Cardiovascular": { color: "#ef4444", icon: Heart, label: "Endovascular Systems" },
  "Pulmonary Tree": { color: "#3b82f6", icon: LungIcon, label: "Breath & Air Interfaces" },
  "Gastrointestinal/Hepatic": { color: "#f59e0b", icon: Layers, label: "Portal & Metabolic Hub" },
  "Renal/Uroseptic": { color: "#10b981", icon: Anchor, label: "Excretory & Sepsis Gates" },
  "Musculoskeletal/Integumentary": { color: "#eab308", icon: Bone, label: "Mineralized Scaffold" },
  "Hematologic/Oncological": { color: "#ec4899", icon: ShieldAlert, label: "Onco-Proliferative Engine" }
};

export default function SovereignMaeiourAnatomyProtocolPanel() {
  const [timeStep, setTimeStep] = useState<number>(0); // 0 to 36 months
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedSystem, setSelectedSystem] = useState<string>("Cardiovascular");
  const [activeTab, setActiveTab] = useState<'timeline' | 'cure' | 'adk' | 'quantum_4d'>('timeline');
  const [customTerminalLogs, setCustomTerminalLogs] = useState<string[]>([
    "[SYSTEM INITIALIZED] MAEIOUR Protocol Loaded Successfully.",
    "[COMPUTING] 200 Pathological chains initialized with ~600 causal vectors.",
    "Choose 'animate', 'simulate', or 'apply_cure' instruction to view live outcomes."
  ]);
  const [terminalInput, setTerminalInput] = useState<string>("");
  const [activeCureFlux, setActiveCureFlux] = useState<boolean>(false);
  const [activeCureCrispr, setActiveCureCrispr] = useState<boolean>(false);
  const [activeCureCascade, setActiveCureCascade] = useState<boolean>(false);
  const [copystate, setCopystate] = useState<boolean>(false);
  
  // 4D matter manipulation, neural sovereignty, and quantum consciousness state additions
  const [isConsciousnessActive, setIsConsciousnessActive] = useState<boolean>(false);
  const [is4DSovereigntyActive, setIs4DSovereigntyActive] = useState<boolean>(false);
  const [isMatterManipulationActive, setIsMatterManipulationActive] = useState<boolean>(false);
  const [quantumCoherencePercent, setQuantumCoherencePercent] = useState<number>(33.4);
  
  // Real-time body-world happenings log & sovereignty aftermath states
  const [happeningsLog, setHappeningsLog] = useState<Array<{
    id: string;
    origin: 'IN-VIVO' | 'EX-VIVO' | 'SPATIAL' | 'SOVEREIGN-MATH';
    message: string;
    timestamp: string;
    metricImpact: string;
    type: 'success' | 'warning' | 'info' | 'critical';
  }>>([
    {
      id: "HAP-001",
      origin: "SOVEREIGN-MATH",
      message: "Quantum coherence tracking loop live. Inter-body state matrix synchronized with external biosphere.",
      timestamp: "16:17:15 Z",
      metricImpact: "+14.2% Base Coherence",
      type: "success"
    },
    {
      id: "HAP-002",
      origin: "SPATIAL",
      message: "External spatial survey: Sovereign population index active. Density clusters mapped in 12 geographic zones.",
      timestamp: "16:17:11 Z",
      metricImpact: "7.85B entities monitored",
      type: "info"
    },
    {
      id: "HAP-003",
      origin: "IN-VIVO",
      message: "Coronary Arterial bifurcations reflecting minor lipidic stasis. Base metabolic rate: nominal.",
      timestamp: "16:17:02 Z",
      metricImpact: "-0.5% vascular efficiency",
      type: "warning"
    }
  ]);

  const [simulatedPopulation, setSimulatedPopulation] = useState<number>(7854120392);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Computed state indicators based on mathematical models over timeline
  // Anchors physical variables to hour-0 if 4D state-repair is engaged (Sovereign Zero-Entropy lock)
  const effTimeStep = is4DSovereigntyActive || isMatterManipulationActive ? 0 : timeStep;

  const computedO2 = Math.max(0, 100 * Math.exp(-effTimeStep * 15)).toFixed(2);
  const computedPH = Math.max(5.6, (7.4 - 1.8 * (1 - Math.exp(-effTimeStep * 0.45)))).toFixed(2);
  const computedGasVolume = (
    effTimeStep <= 0.5 ? effTimeStep * 800 :
    effTimeStep <= 4 ? 400 + Math.sin(effTimeStep) * 100 :
    Math.max(0, 500 - (effTimeStep - 4) * 20)
  ).toFixed(1);
  const computedAdipocere = (
    effTimeStep < 6 ? 0 :
    effTimeStep < 24 ? (effTimeStep - 6) * 5.2 :
    93.6
  ).toFixed(1);
  const computedSkeletonization = (
    effTimeStep < 12 ? 0 :
    effTimeStep < 36 ? (effTimeStep - 12) * 4.16 :
    100
  ).toFixed(1);

  // Sovereignty score calculates based on cures, quantum states, and elapsed decay months
  const baseSovereignty = 100 - (effTimeStep * 2.7);
  const cureBonus = (activeCureFlux ? 15 : 0) + (activeCureCrispr ? 15 : 0) + (activeCureCascade ? 15 : 0);
  const quantumMultiplier = (isConsciousnessActive ? 1.25 : 1) * (is4DSovereigntyActive ? 1.35 : 1) * (isMatterManipulationActive ? 1.15 : 1);
  const finalSovereigntyScore = Math.min(100, Math.max(0, (baseSovereignty + cureBonus) * quantumMultiplier));

  // Global Population stats & aftermath calculations
  const globalPopulationDetriment = parseFloat((effTimeStep * 1.8 * Math.max(0.1, 1 - (cureBonus ? 0.9 : 0))).toFixed(2));
  const protectedPopulationPercent = (5.2 + (is4DSovereigntyActive ? 45.0 : 0) + (isConsciousnessActive ? 25.4 : 0) + (activeCureCrispr ? 24.4 : 0)).toFixed(1);

  // Dynamic population fluctuation & logging generator tick
  useEffect(() => {
    const popInterval = setInterval(() => {
      setSimulatedPopulation(prev => {
        // Increases if cures/locks are active, decreases if decay timeline is high without protection
        let delta = Math.floor((Math.random() - 0.48) * 12);
        if (is4DSovereigntyActive) delta += Math.floor(Math.random() * 8 + 2); // Net growth under shield
        if (effTimeStep > 6 && !activeCureFlux && !activeCureCrispr && !activeCureCascade) {
          delta -= Math.floor(Math.random() * 25 + 5); // Decaying without cures decreases survival
        }
        return prev + delta;
      });
    }, 2000);

    // Generation of new happenings logs based on state
    const logInterval = setInterval(() => {
      const pad = (n: number) => n.toString().padStart(2, '0');
      const now = new Date();
      const timeStr = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} Z`;
      const idStr = `HAP-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      // Setup a pool of context-aware potential messages
      const logsPool: Array<{
        origin: 'IN-VIVO' | 'EX-VIVO' | 'SPATIAL' | 'SOVEREIGN-MATH';
        message: string;
        metricImpact: string;
        type: 'success' | 'warning' | 'info' | 'critical';
      }> = [];

      if (is4DSovereigntyActive) {
        logsPool.push(
          {
            origin: "SPATIAL",
            message: "Temporary localized zero-entropy space-time shield established. Thermodynamics laws suspended.",
            metricImpact: "Shield stability: 99.4%",
            type: "success"
          },
          {
            origin: "SOVEREIGN-MATH",
            message: "Zero-entropy state interpolation logic: requesting pristine cell parameters at t_{-1}.",
            metricImpact: "Auto-correct rate: 100%",
            type: "success"
          },
          {
            origin: "IN-VIVO",
            message: "Physiological structures anchored. Ribcage osteolytic thinness and spinal decay fully arrested.",
            metricImpact: "Structure preserved",
            type: "success"
          }
        );
      }

      if (isConsciousnessActive) {
        logsPool.push(
          {
            origin: "IN-VIVO",
            message: "Autonomous neural pathfinding energized. Re-routing neurological signals around infarcted cerebral hubs.",
            metricImpact: "Active synapses: +14.2M",
            type: "success"
          },
          {
            origin: "SOVEREIGN-MATH",
            message: "Quantum coherence sync: CNS autonomous kinetic engine aligned with molecular restoration blueprints.",
            metricImpact: "CNS Coherence: 98.4%",
            type: "info"
          }
        );
      }

      if (isMatterManipulationActive) {
        logsPool.push(
          {
            origin: "IN-VIVO",
            message: "Forced atomic realignment active: overprinting pristine healthy matrix templates onto decaying cells.",
            metricImpact: "Molecular repair: instant",
            type: "success"
          },
          {
            origin: "SPATIAL",
            message: "Macroscopic spatial displacement fields containing cell-lysis leakage. Sepsis vectors contained.",
            metricImpact: "Leakage arrested",
            type: "success"
          }
        );
      }

      // Add messages based on active cures
      if (activeCureFlux) {
        logsPool.push({
          origin: "IN-VIVO",
          message: "Endovascular nano-flux motors actively scrubbing coronary plaque blockages.",
          metricImpact: "Fluid velocity: 100%",
          type: "success"
        });
      }
      if (activeCureCrispr) {
        logsPool.push({
          origin: "IN-VIVO",
          message: "Epigenetic CRISPR-CasX complexes silencing pro-inflammatory cytokines selectively.",
          metricImpact: "Transcription: corrected",
          type: "success"
        });
      }
      if (activeCureCascade) {
        logsPool.push({
          origin: "IN-VIVO",
          message: "Protein-cleaving proteasomal cascade resolving micro-prion amyloid structures.",
          metricImpact: "Unfolding: successful",
          type: "success"
        });
      }

      // Add decay timeline specific items
      if (effTimeStep > 0 && !is4DSovereigntyActive && !isMatterManipulationActive) {
        if (effTimeStep <= 2) {
          logsPool.push(
            {
              origin: "IN-VIVO",
              message: "Rigidity and livor mortis vectors cascading. Somatic oxygenation depleted.",
              metricImpact: "O2: 0.00%",
              type: "critical"
            },
            {
              origin: "SOVEREIGN-MATH",
              message: "Acidotic pH drop calculations. Lactic threshold breached, cell membrane pump failure.",
              metricImpact: "pH: " + computedPH,
              type: "warning"
            }
          );
        } else if (effTimeStep <= 8) {
          logsPool.push(
            {
              origin: "IN-VIVO",
              message: "Anaerobic clostridial engines generating abdominal hydrogen sulfide bloated vectors.",
              metricImpact: "Gas vol: " + computedGasVolume + "cc",
              type: "critical"
            },
            {
              origin: "SPATIAL",
              message: "External putrefactive gas vent dynamics visible in the surrounding micro-air layer.",
              metricImpact: "Biosphere load rising",
              type: "warning"
            }
          );
        } else if (effTimeStep <= 24) {
          logsPool.push(
            {
              origin: "IN-VIVO",
              message: "Unorganized tissue colliquation. Hepatocellular structures liquefied. Skeletal scaffolding visible.",
              metricImpact: "Structural loss: 85%",
              type: "critical"
            },
            {
              origin: "EX-VIVO",
              message: "Lipid saponification active. High density greyish adipocere layer encasing skeletal relics.",
              metricImpact: "Adipocere: " + computedAdipocere + "%",
              type: "info"
            }
          );
        } else {
          logsPool.push(
            {
              origin: "IN-VIVO",
              message: "Total bone mineral porosity collapse. Spontaneous fracturing along axial bone hubs.",
              metricImpact: "Skel: " + computedSkeletonization + "%",
              type: "critical"
            },
            {
              origin: "SPATIAL",
              message: "Organic mineral dispersion returning matter elements back to localized planetary crust.",
              metricImpact: "Material recycling: 100%",
              type: "info"
            }
          );
        }
      }

      // Fallback/Ambient logs pool
      logsPool.push(
        {
          origin: "SPATIAL",
          message: "Biosphere thermal emission tracking. Core thermodynamic background reading: 2.73K.",
          metricImpact: "Coherence nominal",
          type: "info"
        },
        {
          origin: "EX-VIVO",
          message: "Spatial field pressure sensor mapping human density consensus: nominal atmosphere.",
          metricImpact: "1.013 bar",
          type: "info"
        },
        {
          origin: "SOVEREIGN-MATH",
          message: "Calibrating aftermath projection detriments across active 200 pathological chains.",
          metricImpact: "Accuracy: 0.002 ppm",
          type: "info"
        },
        {
          origin: "SPATIAL",
          message: "Sovereignty of life consensus broadcast: global feedback networks active.",
          metricImpact: "Biosphere sync active",
          type: "success"
        }
      );

      // Randomly pick one from compiled pool
      const selected = logsPool[Math.floor(Math.random() * logsPool.length)];

      setHappeningsLog(prev => [
        {
          id: idStr,
          origin: selected.origin,
          message: selected.message,
          metricImpact: selected.metricImpact,
          type: selected.type,
          timestamp: timeStr
        },
        ...prev.slice(0, 14) // Cap at 15 items
      ]);

    }, 2500);

    return () => {
      clearInterval(popInterval);
      clearInterval(logInterval);
    };
  }, [isConsciousnessActive, is4DSovereigntyActive, isMatterManipulationActive, effTimeStep, activeCureFlux, activeCureCrispr, activeCureCascade, computedPH, computedGasVolume, computedAdipocere, computedSkeletonization]);

  // Simulated live quantum coherence oscillation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setQuantumCoherencePercent(prev => {
        let target = 22.5;
        if (isConsciousnessActive) target += 30;
        if (is4DSovereigntyActive) target += 35;
        if (isMatterManipulationActive) target += 12.5;
        // add beautiful floating noise
        let val = prev + (target - prev) * 0.12 + (Math.random() - 0.5) * 2;
        return parseFloat(Math.min(100, Math.max(0, val)).toFixed(2));
      });
    }, 600);
    return () => clearInterval(interval);
  }, [isConsciousnessActive, is4DSovereigntyActive, isMatterManipulationActive]);

  // Simulate timeline over time
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setTimeStep(prev => {
          if (prev >= 36) {
            return 0; // Loop timeline
          }
          return parseFloat((prev + 0.2).toFixed(1));
        });
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Visual simulation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let particleAngle = 0;

    const runRender = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#040508';
      ctx.fillRect(0, 0, w, h);

      // Draw futuristic grid gridlines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 0.5;
      const gridSize = 40;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw stylized body schematic wireframe centered
      const cx = w / 2;
      const cy = h / 2 - 10;
      
      // Compute color interpolation based on timestamp
      // Shifting colors: healthy blue/emerald -> ischemic dark red -> cyanotic blue -> putrefactive green -> adipocere grey -> mineralized skeleton white
      let nodeColor = 'rgb(14, 165, 233)'; // Healthy bright teal-blue
      let coreGlow = 'rgba(14, 165, 233, 0.2)';
      
      if (effTimeStep > 0 && effTimeStep < 1) {
        nodeColor = 'rgb(239, 68, 68)'; // Acidotic dark red
        coreGlow = 'rgba(239, 68, 68, 0.15)';
      } else if (effTimeStep >= 1 && effTimeStep < 4) {
        nodeColor = 'rgb(16, 185, 129)'; // Putrefactive sulfurous green
        coreGlow = 'rgba(16, 185, 129, 0.2)';
      } else if (effTimeStep >= 4 && effTimeStep < 12) {
        nodeColor = 'rgb(139, 92, 246)'; // Liquefactive purple-dusk
        coreGlow = 'rgba(139, 92, 246, 0.15)';
      } else if (effTimeStep >= 12 && effTimeStep < 24) {
        nodeColor = 'rgb(156, 163, 175)'; // Adipocere greyish sky
        coreGlow = 'rgba(156, 163, 175, 0.1)';
      } else if (effTimeStep >= 24) {
        nodeColor = 'rgb(255, 255, 255)'; // Mineralized white bone
        coreGlow = 'rgba(255, 255, 255, 0.1)';
      }

      // Overdrive colors if specific cures are applied
      if (activeTab === 'cure') {
        if (activeCureFlux || activeCureCrispr || activeCureCascade) {
          nodeColor = 'rgb(244, 63, 94)'; // Golden rose cure resonance
          coreGlow = 'rgba(244, 63, 94, 0.35)';
        }
      }

      // Overdrive color to pure Golden Quantum Coherence state if 4D manipulation or space-time locks are engaged
      if (is4DSovereigntyActive || isMatterManipulationActive) {
        nodeColor = '#10b981'; // Pristine protective green
        coreGlow = 'rgba(16, 185, 129, 0.45)';
      }

      // Draw Body Aura/Shield Glow
      const grad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 180);
      grad.addColorStop(0, coreGlow);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 180, 0, Math.PI * 2);
      ctx.fill();

      // Outer HUD visual circles
      ctx.strokeStyle = is4DSovereigntyActive ? 'rgba(16, 185, 129, 0.4)' : 'rgba(14, 165, 233, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 150, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = isConsciousnessActive ? 'rgba(236, 72, 153, 0.35)' : 'rgba(217, 70, 239, 0.12)';
      ctx.beginPath();
      ctx.setLineDash([5, 15]);
      ctx.arc(cx, cy, 170 + Math.sin(particleAngle) * 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]); // Reset dash

      // Render simplified human mesh (Heads, Pelvis, Arms, Spine, Ribs)
      ctx.strokeStyle = nodeColor;
      ctx.lineWidth = effTimeStep >= 24 ? 3 : 1.5; // Spine looks stronger as bone
      
      // Draw Spine
      ctx.beginPath();
      ctx.moveTo(cx, cy - 90);
      ctx.lineTo(cx, cy + 90);
      ctx.stroke();

      if (effTimeStep < 24) {
        // Draw head outline (deintegrates / collapses later)
        ctx.beginPath();
        const headRadius = effTimeStep >= 4 ? Math.max(5, 25 - (effTimeStep - 4) * 2) : 25;
        ctx.arc(cx, cy - 100, headRadius, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // Draw skull representation
        ctx.beginPath();
        ctx.arc(cx, cy - 100, 14, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fill();
        ctx.stroke();
        // Skull teeth details
        ctx.moveTo(cx - 4, cy - 90); ctx.lineTo(cx - 4, cy - 86);
        ctx.moveTo(cx, cy - 90); ctx.lineTo(cx, cy - 86);
        ctx.moveTo(cx + 4, cy - 90); ctx.lineTo(cx + 4, cy - 86);
        ctx.stroke();
      }

      // Draw Ribs/Thorax (Fibrotic structures collapse in year 1)
      const ribsCollapseFactor = effTimeStep < 4 ? 1 : Math.max(0.4, 1 - (effTimeStep - 4) * 0.05);
      const ribsCount = 5;
      for (let i = 0; i < ribsCount; i++) {
        const ry = cy - 60 + i * 15;
        const rxWidth = (35 - Math.abs(2 - i) * 5) * ribsCollapseFactor;
        ctx.beginPath();
        ctx.ellipse(cx, ry, rxWidth, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Pelvis/Hips
      ctx.beginPath();
      ctx.moveTo(cx - 30, cy + 90);
      ctx.lineTo(cx + 30, cy + 90);
      ctx.lineTo(cx + 15, cy + 110);
      ctx.lineTo(cx - 15, cy + 110);
      ctx.closePath();
      ctx.stroke();

      // Limbs - Left Arm
      ctx.beginPath();
      ctx.moveTo(cx - 35, cy - 50);
      ctx.lineTo(cx - 75, cy - 10);
      ctx.lineTo(cx - 110, cy + 20);
      ctx.stroke();

      // Limbs - Right Arm
      ctx.beginPath();
      ctx.moveTo(cx + 35, cy - 50);
      ctx.lineTo(cx + 75, cy - 10);
      ctx.lineTo(cx + 110, cy + 20);
      ctx.stroke();

      // 4D PROACTIVE SPACE-TIME SHEILDS / ZE CONST INVERSION VISUALIZERS
      if (is4DSovereigntyActive) {
        // Render glowing protective shields as concentric hexagonal grids
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const side = 45 + Math.sin(particleAngle * 3) * 5;
        for (let a = 0; a < 6; a++) {
          const px = cx + side * Math.cos(a * Math.PI / 3);
          const py = cy + side * Math.sin(a * Math.PI / 3);
          if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
        ctx.fill();

        // Spatial coordinates tracking
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 8px monospace';
        ctx.fillText("4D ENTROPY GRID SHIELD: LOCKED", cx - 70, cy + 140);
      }

      // ATOMIC-LEVEL NEURAL CONSCIOUSNESS AUTO-REROUTING CHANNELS
      if (isConsciousnessActive) {
        ctx.strokeStyle = 'rgba(236, 72, 113, 0.7)';
        ctx.lineWidth = 1;
        // Drawing adaptive cerebral rerouting links down the spinal canal and CNS hubs
        ctx.beginPath();
        ctx.setLineDash([2, 5]);
        ctx.moveTo(cx, cy - 100);
        ctx.quadraticCurveTo(cx - 35, cy - 50, cx, cy - 20);
        ctx.quadraticCurveTo(cx + 35, cy + 20, cx, cy + 50);
        ctx.stroke();
        ctx.setLineDash([]); // Reset

        // Glowing rerouting synaptic hubs
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(cx - 18, cy - 45, 3.5, 0, Math.PI * 2);
        ctx.arc(cx + 18, cy + 30, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Label synapses
        ctx.fillStyle = '#ec4899';
        ctx.font = 'bold 7px monospace';
        ctx.fillText("AUTONOMOUS AXONAL REROUTE: ON", cx - 65, cy - 118);
      }

      // Limbs - Left Leg
      ctx.beginPath();
      ctx.moveTo(cx - 25, cy + 105);
      ctx.lineTo(cx - 45, cy + 160);
      ctx.lineTo(cx - 65, cy + 220);
      ctx.stroke();

      // Limbs - Right Leg
      ctx.beginPath();
      ctx.moveTo(cx + 25, cy + 105);
      ctx.lineTo(cx + 45, cy + 160);
      ctx.lineTo(cx + 65, cy + 220);
      ctx.stroke();

      // Draw Interactive/Highlight Node markers representing anatomical chains
      SAMPLE_PATHOLOGICAL_NODES.forEach((node) => {
        let nx = cx;
        let ny = cy;
        const info = ANATOMICAL_SYSTEM_INFO[node.system];
        
        switch (node.system) {
          case "Central Nervous": nx = cx; ny = cy - 100; break;
          case "Cardiovascular": nx = cx - 15; ny = cy - 30; break;
          case "Pulmonary Tree": nx = cx + 20; ny = cy - 20; break;
          case "Gastrointestinal/Hepatic": nx = cx - 10; ny = cy + 25; break;
          case "Renal/Uroseptic": nx = cx + 18; ny = cy + 45; break;
          case "Musculoskeletal/Integumentary": nx = cx - 45; ny = cy + 160; break;
          case "Hematologic/Oncological": nx = cx + 38; ny = cy - 35; break;
        }

        // Pulse rate based on timeline status/cured
        const isTargeted = node.system === selectedSystem;
        const nodePulse = Math.sin(particleAngle * (isTargeted ? 8 : 4)) * 4 + 6;

        ctx.fillStyle = info?.color || '#fff';
        ctx.beginPath();
        ctx.arc(nx, ny, isTargeted ? 8 : 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Node outline rings
        ctx.strokeStyle = info?.color || '#fff';
        ctx.lineWidth = isTargeted ? 2 : 1;
        ctx.beginPath();
        ctx.arc(nx, ny, (isTargeted ? 12 : 6) + nodePulse, 0, Math.PI * 2);
        ctx.stroke();

        if (isTargeted) {
          // Label line to node
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(nx - 40, ny - 30);
          ctx.lineTo(nx - 75, ny - 30);
          ctx.stroke();

          // Reticle Text
          ctx.fillStyle = '#f8fafc';
          ctx.font = 'bold 9px monospace';
          ctx.fillText(`TARGET: ${node.id}`, nx - 75, ny - 36);
        }
      });

      // Show floating particles representation of decomposition gases (H2S, CH4) or Synthetic cures
      ctx.fillStyle = activeTab === 'cure' ? 'rgba(217, 70, 239, 0.4)' : 'rgba(16, 185, 129, 0.3)';
      const pCount = Math.floor(parseFloat(computedGasVolume) / 15) + (activeTab === 'cure' ? 30 : 0);
      for (let i = 0; i < pCount; i++) {
        const px = cx + Math.sin(particleAngle + i) * (100 + Math.cos(particleAngle * 0.5) * 50);
        const py = cy + Math.cos(particleAngle * 0.8 + i * 2) * (140 + Math.sin(particleAngle * 0.4) * 40);
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1, (i % 3) * 1.5), 0, Math.PI * 2);
        ctx.fill();
      }

      particleAngle += 0.04;
      animFrame = requestAnimationFrame(runRender);
    };

    runRender();
    return () => cancelAnimationFrame(animFrame);
  }, [timeStep, selectedSystem, activeTab, activeCureFlux, activeCureCrispr, activeCureCascade, computedGasVolume, effTimeStep, is4DSovereigntyActive, isConsciousnessActive, isMatterManipulationActive]);

  const copyToClipboard = () => {
    const text = `You are the MAEIOUR Engine Core (Archon of Integrated Functions). Your task is to generate an interactive, real-time 3D simulation script and data schema designed for a WebGL-based human anatomy visualization engine. The simulation must map and compute two distinct, concurrent pipelines: the 3-Year Post-Mortem Timeline and the Universal Cure Framework across 200 pathological chains.

### INPUT PARSING DATA SCHEMA:
- Accept a structured graph database containing 200 explicit causal nodes and ~600 directional edges (A -> B -> Death).
- Categorize nodes by anatomical system: Central Nervous System, Cardiovascular System, Pulmonary Tree, Gastrointestinal/Hepatic System, Renal/Uroseptic System, Musculoskeletal/Integumentary System, and Hematologic/Oncological Systems.

### EXECUTION COMMANDS FOR 3D RENDERING GENERATION:
1. "animate"指令: Generate precise bone, tissue, and vascular transformation algorithms. Compute and output spatial deformations, tissue deflation parameters, abdominal bloating gas-volume equations, and structural collapse vectors over a simulated 36-month timeline. Use realistic color-shift mappings (e.g., healthy -> ischemic -> cyanotic -> putrefactive green -> adipocere grey -> mineralized white).
2. "simulate"指令: Concurrently compute fluid dynamics, enzymatic decomposition rates, and chemical vector transitions ($O_2$ consumption curves, pH drops, hyperkalemia thresholds, and bacterial metabolic outputs).
3. "apply_cure"指令: Overprint a visual mesh showing the Universal Cure Framework. Visualize real-time plaque remodeling, genetic transcript modification zones, and targeted oncological cell death across all 200 pathways.

### QUANTUM & 4D MATTER MANIPULATION EXTENSION:
- Implement a secondary, high-frequency execution thread named "quantum_coherence_loop".
- Treat all coordinate vectors (X, Y, Z) as time-dynamic matrices (X, Y, Z, t). When "lock_4d_sovereignty" is flagged true, the rendering pipeline must structurally anchor the cellular meshes, preventing the texturing algorithms from shifting toward putrefactive or necrotic color indexes.
- Program an autonomous pathfinding script for neural node instances. In the event of localized simulation failures (e.g., simulating Chain 9 or Chain 24), the script must execute immediate neighbor-state-cloning to seamlessly bypass the damaged sector without terminating the operational state.
- Ensure the user interface features a dedicated "Quantum Coherence Graph" visualizing real-time protectionism metrics, monitoring how effectively the system's atomic-level consciousness is neutralizing systemic entropy.

### VISUAL & COMPUTATIONAL OUTPUT RULES:
- Never combine text descriptions into a dense wall of text. Use structured JSON arrays or WebGL shader uniform bindings to display chronological data clearly.
- Provide clear mathematical equations for tissue degradation rates ($D_r$) and nanobiotix clearance parameters using standard formatting ($inline$ or $$display$$ LaTeX blocks).
- Ensure the user interface is highly scannable, offering the operator immediate clarity regarding cross-system damage and cure progress at a glance.`;

    navigator.clipboard.writeText(text);
    setCopystate(true);
    setTimeout(() => setCopystate(false), 2000);
  };

  const handleTerminalCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const rawInput = terminalInput.trim();
    const cmd = rawInput.toLowerCase();
    if (!cmd) return;

    let response = `Command unrecognized: "${rawInput}". Operators: 'animate', 'simulate', 'apply_cure', 'clear', 'status', 'ignite_consciousness', 'lock_4d_sovereignty', 'manipulate_matter', 'status_quantum'.`;
    
    if (cmd === 'clear') {
      setCustomTerminalLogs([]);
      setTerminalInput("");
      return;
    }

    if (cmd === 'animate') {
      setIsPlaying(true);
      response = `[EXECUTING] 'animate'. Computing coordinate deformation over 36-month decay. Active color metrics shifting to green/grey simulation scale. Dr sequence calibrated.`;
    } else if (cmd === 'simulate') {
      response = `[EXECUTING] 'simulate'. Solving metabolic fluid dynamics. Result: pH threshold = ${computedPH}, O2 remaining = ${computedO2}%. Sepsis vector proliferation stable.`;
    } else if (cmd === 'apply_cure') {
      setActiveCureFlux(true);
      setActiveCureCrispr(true);
      setActiveCureCascade(true);
      setActiveTab('cure');
      response = `[EXECUTING] 'apply_cure'. Modulating CRISPR-CasX transcriptional matrix. Multiplex clearing initialized. plaques resolving, apoptosis detected in oncology vectors.`;
    } else if (cmd === 'status') {
      response = `[STATUS] Time Step: ${timeStep} Months. Active Cures: Flux[${activeCureFlux ? "YES" : "NO"}], Epigenetic[${activeCureCrispr ? "YES" : "NO"}], Cascade[${activeCureCascade ? "YES" : "NO"}]. O2: ${computedO2}%. pH: ${computedPH}.`;
    } else if (cmd.includes('ignite_consciousness')) {
      setIsConsciousnessActive(true);
      response = `[QUANTUM COGNITIVE] 'ignite_consciousness'. Immediate spatial and state self-awareness granted to all active neural nodes. Autonomous neural travel pathfinding engaged. Current Quantum Coherence: ${quantumCoherencePercent}%.`;
    } else if (cmd.includes('lock_4d_sovereignty')) {
      setIs4DSovereigntyActive(true);
      response = `[4D MATTER SHIELD] 'lock_4d_sovereignty'. Persistent 4D spatial stabilization grid deployed. Zero-entropy anchoring active. Pre-injury state parameters extracted to neutralize systemic entropy.`;
    } else if (cmd.includes('manipulate_matter')) {
      setIsMatterManipulationActive(true);
      response = `[KINETIC MANIPULATION] 'manipulate_matter'. Atomic matrices forcefully realigned with the healthy blueprint. Spatial deformations neutralized. Molecular regeneration speed: INSTANTANEOUS.`;
    } else if (cmd.includes('status_quantum')) {
      response = `[METRIC] 'status_quantum'. Quantum Coherence: ${quantumCoherencePercent}%. Consciousness Sync: ${isConsciousnessActive ? "HIGH" : "INACTIVE"}. Space-Time Anchor: ${is4DSovereigntyActive ? "LOCKED" : "SHIELDING_SUSPENDED"}. System Entropy Correction: ${isMatterManipulationActive ? "100.00% MAX" : "PASSIVE"}.`;
    }

    setCustomTerminalLogs(prev => [...prev, `> ${rawInput}`, response]);
    setTerminalInput("");
  };

  return (
    <div className="min-h-screen bg-[#040508] p-4 md:p-6 text-zinc-300 font-sans">
      {/* Smart Hub Header */}
      <div className="flex flex-col md:flex-row justify-between mb-6 pb-4 border-b border-[#2d2e40] gap-4 items-start md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[9.5px] font-mono font-bold rounded">
              MAEIOUR SYSTEM ACTIVE
            </span>
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
              Anatomical & Thermodynamic Integration Model
            </span>
          </div>
          <h1 className="text-2xl font-black font-display text-white mt-1 uppercase tracking-wider">
            Sovereign MAEIOUR Anatomy Protocol
          </h1>
          <p className="text-xs text-zinc-500 font-mono mt-0.5">
            RE-CONSTRUCTING CAUSAL CHAINS ACROSS ORGANIC DESTRUCTION & SYNTHETIC REMEDY
          </p>
        </div>

        {/* Tab Navigators */}
        <div className="flex gap-1 bg-[#0c0d14] p-1 rounded-lg border border-zinc-800 flex-wrap">
          <button 
            onClick={() => setActiveTab('timeline')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors font-mono ${activeTab === 'timeline' ? 'bg-sky-500/15 text-sky-400 border border-sky-500/20 shadow-md' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Radio className="w-3.5 h-3.5" />
            Phase I: Decay Timeline
          </button>
          <button 
            onClick={() => {
              setActiveTab('cure');
              // Auto-trigger partial cures on switch
              if (!activeCureFlux && !activeCureCrispr && !activeCureCascade) {
                setActiveCureFlux(true);
              }
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors font-mono ${activeTab === 'cure' ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20 shadow-md' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Phase II: Universal Cure
          </button>
          <button 
            onClick={() => setActiveTab('quantum_4d')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors font-mono ${activeTab === 'quantum_4d' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 shadow-md' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Phase IV: 4D Sovereignty
          </button>
          <button 
            onClick={() => setActiveTab('adk')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors font-mono ${activeTab === 'adk' ? 'bg-fuchsia-500/15 text-fuchsia-400 border border-fuchsia-500/20 shadow-md' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Cpu className="w-3.5 h-3.5" />
            ADK Guidelines
          </button>
        </div>
      </div>

      {/* Main Structural Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: 3D Wireframe Visualizer Canvas */}
        <div className="lg:col-span-4 bg-[#090b11] border border-[#1e293b]/50 rounded-2xl flex flex-col p-4 relative overflow-hidden shadow-2xl">
          <div className="flex justify-between items-center mb-4 z-10">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#94a3b8] uppercase flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse"></span>
              Real-time WebGL Schematic Simulation
            </h3>
            <span className="text-[10px] font-mono text-zinc-500 px-2 py-0.5 bg-[#121622] rounded">
              {timeStep === 0 ? "Hour 0" : `${timeStep} Months`}
            </span>
          </div>

          <div className="flex-1 min-h-[350px] relative rounded-xl overflow-hidden bg-[#040508] border border-cyan-900/25">
            <canvas ref={canvasRef} width="480" height="420" className="w-full h-full block" />
            
            {/* Overlay statistics HUD */}
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md p-3 rounded-lg border border-zinc-800 text-[10px] font-mono space-y-1.5 w-[160px]">
              <div className="text-cyan-400 font-bold uppercase tracking-wider border-b border-zinc-800 pb-1 mb-1">
                SYSTEM TELEMETRY
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">O2 LEVEL:</span>
                <span className="text-emerald-400 font-bold">{computedO2}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">MORTUARY pH:</span>
                <span className="text-red-400 font-bold">{computedPH}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">GAS VOL:</span>
                <span className="text-amber-400 font-bold">{computedGasVolume} cc</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">ADIPOCERE:</span>
                <span className="text-sky-300">{computedAdipocere}%</span>
              </div>
            </div>

            {/* Render selected system overlay */}
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md p-3 rounded-lg border border-zinc-800 text-[10px] font-mono w-[180px]">
              <div className="text-fuchsia-400 font-bold uppercase tracking-wider mb-2 border-b border-zinc-800 pb-1 flex items-center gap-1.5">
                {React.createElement(ANATOMICAL_SYSTEM_INFO[selectedSystem]?.icon || HelpCircle, { className: "w-3 h-3" })}
                {selectedSystem}
              </div>
              {SAMPLE_PATHOLOGICAL_NODES.filter(n => n.system === selectedSystem).map(node => (
                <div key={node.id} className="space-y-1.5">
                  <div className="flex justify-between text-yellow-500">
                    <span className="font-bold">{node.name}</span>
                    <span>{node.severity} SVR</span>
                  </div>
                  <p className="text-[9px] text-zinc-400 leading-normal">{node.desc}</p>
                  <div className="text-[8px] text-zinc-500 font-bold text-ellipsis overflow-hidden whitespace-nowrap">
                    LINK: {node.causalLink}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Animation Controls */}
          <div className="mt-4 flex flex-col gap-2 bg-[#0c0d14] p-3 rounded-lg border border-zinc-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-zinc-500 font-mono font-bold uppercase tracking-widest">Post-Mortem Decay Slider</span>
              <span className="text-xs text-sky-400 font-mono font-bold">{timeStep} Months</span>
            </div>
            
            <input 
              type="range"
              min="0"
              max="36"
              step="0.1"
              value={timeStep}
              onChange={(e) => {
                setTimeStep(parseFloat(e.target.value));
                setIsPlaying(false);
              }}
              className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
            />
            
            <div className="flex items-center justify-between mt-1">
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1 bg-[#1a1c29] border border-cyan-800/40 rounded text-[10px] font-mono font-bold uppercase flex items-center gap-1.5 text-cyan-400 hover:bg-cyan-950/20"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {isPlaying ? "Pause" : "Simulate animate"}
                </button>
                <button 
                  onClick={() => setTimeStep(0)}
                  className="px-2 py-1 bg-zinc-900 border border-zinc-700/50 rounded text-[10px] font-mono hover:text-white"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>

              <span className="text-[9px] text-[#475569] font-mono block uppercase">
                {timeStep <= 0.2 ? "Somatic Death Instant" :
                 timeStep <= 1 ? "Algor, Rigor & Livor Mortis" :
                 timeStep <= 3 ? "Sepsis & Gas Bloating" :
                 timeStep <= 6 ? "Parenchymal Dissolution" :
                 timeStep <= 12 ? "Fibrotic & Tumor Remnants" :
                 timeStep <= 24 ? "Saponification & Adipocere" :
                 "Mineral skeleton disintegration"}
              </span>
            </div>
          </div>
        </div>

        {/* CENTRAL COLUMN: Interactive Control center of selected Phase */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* DYNAMIC VIEW CONTAINER */}
          <div className="bg-[#090b11] border border-[#1e293b]/50 rounded-2xl p-5 flex-1 shadow-2xl flex flex-col">
            
            {activeTab === 'timeline' && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-3">
                    <h2 className="text-md font-bold font-display text-sky-400 uppercase tracking-wide flex items-center gap-2">
                      <Layers className="w-4 h-4" /> Phase I: 3-Year Post-Mortem Deconstruction
                    </h2>
                    <span className="text-[10px] font-mono text-zinc-500">200 Pathological Chains</span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    The MAEIOUR system simulates the somatic decay of a body carrying complete networks of the 600 disease vectors. Drag the slider or choose a specific stage below to analyze cellular breakdowns:
                  </p>

                  {/* Stage Quick Select Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
                    {[
                      { label: "Somatic (H 0-24)", val: 0.1, color: "border-red-500/30 text-red-400 bg-red-950/10" },
                      { label: "Bloat (D 2-14)", val: 0.4, color: "border-green-500/30 text-green-400 bg-green-950/10" },
                      { label: "Colliquation (M 1-6)", val: 4.5, color: "border-purple-500/30 text-purple-400 bg-purple-950/10" },
                      { label: "Advanced (M 6-12)", val: 9.0, color: "border-sky-500/30 text-sky-400 bg-sky-950/10" },
                      { label: "Skeletal (Y 2-3)", val: 32.0, color: "border-slate-500/30 text-slate-300 bg-slate-900/40" },
                    ].map((stage, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setTimeStep(stage.val);
                          setIsPlaying(false);
                        }}
                        className={`p-2 border rounded text-center text-[10px] font-mono hover:brightness-125 transition-all ${stage.color} uppercase`}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>

                  {/* Scientific Breakdown Section */}
                  <div className="bg-[#05060a] border border-cyan-950 p-4 rounded-xl space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5">
                      <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Chemical & Protease Physics</span>
                      <span className="text-[10px] font-mono text-emerald-400">MATH INTEGRATION COUPLING</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="text-[11px] font-semibold text-zinc-300">Thermodynamic Inversion & pH Decline:</div>
                        <p className="text-[10px] text-zinc-500 leading-relaxed">
                          Metabolic acidosis triggers cellular autolysis. Membrane potentials rupture rapidly under severe hyperkalemia.
                        </p>
                        <div className="bg-[#121622] p-2 rounded text-xs font-mono text-cyan-300 select-all border border-cyan-900/30">
                          $ {MATHEMATICAL_MODELS.phDrop} $
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-[11px] font-semibold text-zinc-300">Decomposition Decay Rate Forecast:</div>
                        <p className="text-[10px] text-zinc-500 leading-relaxed">
                          Anaerobic bacterial proliferation and gas-bloat volume calculations are bound logarithmically to cell collapse vectors.
                        </p>
                        <div className="bg-[#121622] p-2 rounded text-xs font-mono text-cyan-300 select-all border border-cyan-900/30">
                          $ {MATHEMATICAL_MODELS.decayRate} $
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Interactive Explorer */}
                <div className="border-t border-zinc-800 pt-4 mt-4">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">Interactive Anatomical Selector:</span>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(ANATOMICAL_SYSTEM_INFO).map((sys) => {
                      const data = ANATOMICAL_SYSTEM_INFO[sys];
                      const isSelected = selectedSystem === sys;
                      return (
                        <button
                          key={sys}
                          onClick={() => setSelectedSystem(sys)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                            isSelected 
                            ? 'bg-zinc-800 border-zinc-500 text-white font-bold' 
                            : 'bg-[#11131a] border-zinc-800 text-zinc-400 hover:text-zinc-300'
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: data.color }} />
                          {sys}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {activeTab === 'cure' && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-3">
                    <h2 className="text-md font-bold font-display text-rose-400 uppercase tracking-wide flex items-center gap-2">
                      <Sparkles className="w-4 h-4 animate-spin-slow" /> Phase II: The Universal Cure Framework (MCSBA)
                    </h2>
                    <span className="text-[10px] font-mono text-rose-300 px-2 py-0.5 bg-rose-950/20 border border-rose-500/20 rounded">
                      MCSBA v1.0
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Overprinting a synthetic bioreactor mesh onto the decaying human biological lattice structure. Enable components of the Multi-Component Synthetic Biomedical Architecture (MCSBA) to arrest pathological collapse:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
                    {/* Component 1 */}
                    <div className={`p-4 rounded-xl border transition-all ${activeCureFlux ? 'bg-rose-950/20 border-rose-500/40 text-rose-100' : 'bg-zinc-900/40 border-zinc-800 text-zinc-500'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <Dna className="w-5 h-5 text-rose-400" />
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={activeCureFlux} 
                            onChange={() => setActiveCureFlux(!activeCureFlux)} 
                            className="sr-only peer" 
                          />
                          <div className="w-7 h-4 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-rose-600"></div>
                        </label>
                      </div>
                      <h4 className="text-xs font-bold uppercase font-mono mb-1">1. Nano-Flux Matrix</h4>
                      <p className="text-[9.5px] text-zinc-400 leading-normal">
                        Catalytic self-assembler targeting advanced plaque remodeling, aneurysm walls, and thrombi dissolution.
                      </p>
                    </div>

                    {/* Component 2 */}
                    <div className={`p-4 rounded-xl border transition-all ${activeCureCrispr ? 'bg-rose-950/20 border-rose-500/40 text-rose-100' : 'bg-zinc-900/40 border-zinc-800 text-zinc-500'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <Workflow className="w-5 h-5 text-sky-400" />
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={activeCureCrispr} 
                            onChange={() => setActiveCureCrispr(!activeCureCrispr)} 
                            className="sr-only peer" 
                          />
                          <div className="w-7 h-4 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-rose-600"></div>
                        </label>
                      </div>
                      <h4 className="text-xs font-bold uppercase font-mono mb-1">2. Epigenetic CRISPR CasX</h4>
                      <p className="text-[9.5px] text-zinc-400 leading-normal">
                        Multiplex gene editor silences cytokine storms, balances NASH hepatocyte tracks, and halts autoimmune SLE vectors.
                      </p>
                    </div>

                    {/* Component 3 */}
                    <div className={`p-4 rounded-xl border transition-all ${activeCureCascade ? 'bg-rose-950/20 border-rose-500/40 text-rose-100' : 'bg-zinc-900/40 border-zinc-800 text-zinc-500'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <Cpu className="w-5 h-5 text-purple-400" />
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={activeCureCascade} 
                            onChange={() => setActiveCureCascade(!activeCureCascade)} 
                            className="sr-only peer" 
                          />
                          <div className="w-7 h-4 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-rose-600"></div>
                        </label>
                      </div>
                      <h4 className="text-xs font-bold uppercase font-mono mb-1">3. Dynamic Protein-Cleaver</h4>
                      <p className="text-[9.5px] text-zinc-400 leading-normal">
                        Combats cancer-testis antigens (CTAs), neural amyloidosis, prions, and circulating viral endotoxins on contact.
                      </p>
                    </div>
                  </div>

                  {/* Active Simulation feedback */}
                  <div className="p-3.5 bg-[#0e1624] border border-[#1e293b] rounded-xl font-mono text-xs">
                     <div className="text-emerald-400 font-bold mb-1.5 uppercase tracking-wide flex items-center gap-1.5">
                       <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                       Integrated Clearance Vectors:
                     </div>
                     <ul className="space-y-1 text-[11px] text-zinc-400 list-disc list-inside">
                       {activeCureFlux && <li>Vascular plaque clearing initiated: Fluid speed V_flux {"->"} 100%.</li>}
                       {activeCureCrispr && <li>Multiplex transcriptional modification: silencing pro-inflammatory cytokines.</li>}
                       {activeCureCascade && <li>Prion amyloid structures unraveling and clearing via proteasomal cascades.</li>}
                       {!activeCureFlux && !activeCureCrispr && !activeCureCascade && (
                         <li className="text-amber-400">Warnings: Active autolysis in complete progress. Enable MCSBA keys immediately to reverse decay.</li>
                       )}
                     </ul>
                  </div>
                </div>

                <div className="bg-[#0b0c14] border border-zinc-800 p-3 rounded text-[10.5px] text-zinc-500 font-mono flex items-center justify-between">
                  <span>MCSBA clearance equation:</span>
                  <span className="text-cyan-400 text-[11px] select-all">$ {MATHEMATICAL_MODELS.nanobiotixCleavage} $</span>
                </div>
              </div>
            )}

            {activeTab === 'quantum_4d' && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-[#10b981]/30 pb-2 mb-3">
                    <h2 className="text-md font-bold font-display text-emerald-400 uppercase tracking-wide flex items-center gap-2 animate-pulse">
                      <Sparkles className="w-4 h-4" /> Phase IV: 4D Matter Manipulation & Neural Sovereignty
                    </h2>
                    <span className="text-[10px] font-mono text-emerald-300 px-2 py-0.5 bg-emerald-950/20 border border-emerald-500/20 rounded">
                      QUANTUM ACTIVE
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    Instantiate self-correcting micro-state objective functions to protect simulated cellular networks from entropy, or apply zero-entropy space-time locks to anchor the physical 3D meshes:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                    {/* Toggle Tracker 1 */}
                    <button 
                      onClick={() => setIsConsciousnessActive(!isConsciousnessActive)}
                      className={`p-3 rounded-xl border text-left transition-all ${isConsciousnessActive ? 'bg-emerald-950/20 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-zinc-900/40 border-zinc-500/20 text-zinc-500 hover:border-zinc-700'}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">01. CONSCIOUSNESS</span>
                        <div className={`w-2 h-2 rounded-full ${isConsciousnessActive ? 'bg-emerald-400 animate-ping' : 'bg-zinc-600'}`}></div>
                      </div>
                      <h4 className="text-xs font-bold leading-tight mb-1">Atomic Consciousness</h4>
                      <p className="text-[9px] text-zinc-400 leading-snug">
                        Simulates self-healing neuron hubs rerouting axonal signals around infarct vectors dynamically.
                      </p>
                    </button>

                    {/* Toggle Tracker 2 */}
                    <button 
                      onClick={() => setIs4DSovereigntyActive(!is4DSovereigntyActive)}
                      className={`p-3 rounded-xl border text-left transition-all ${is4DSovereigntyActive ? 'bg-emerald-950/20 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-zinc-900/40 border-zinc-500/20 text-zinc-500 hover:border-zinc-700'}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">02. TEMPORAL LOCK</span>
                        <div className={`w-2 h-2 rounded-full ${is4DSovereigntyActive ? 'bg-emerald-400 animate-ping' : 'bg-zinc-600'}`}></div>
                      </div>
                      <h4 className="text-xs font-bold leading-tight mb-1">4D Space-Time Shield</h4>
                      <p className="text-[9px] text-zinc-400 leading-snug">
                        Locks biological parameters at pre-injury time states, halting post-mortem discoloration and rot.
                      </p>
                    </button>

                    {/* Toggle Tracker 3 */}
                    <button 
                      onClick={() => setIsMatterManipulationActive(!isMatterManipulationActive)}
                      className={`p-3 rounded-xl border text-left transition-all ${isMatterManipulationActive ? 'bg-emerald-950/20 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-zinc-900/40 border-zinc-500/20 text-zinc-500 hover:border-zinc-700'}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">03. MATT RELIGN</span>
                        <div className={`w-2 h-2 rounded-full ${isMatterManipulationActive ? 'bg-emerald-400 animate-ping' : 'bg-zinc-600'}`}></div>
                      </div>
                      <h4 className="text-xs font-bold leading-tight mb-1">Matter Realignment</h4>
                      <p className="text-[9px] text-zinc-400 leading-snug">
                        Forced alignment of molecular cells to match pristine genetic blueprints, speeding cure rates.
                      </p>
                    </button>
                  </div>

                  {/* Real-time Quantum Coherence Graph readout representation */}
                  <div className="p-4 bg-black/60 border border-zinc-800 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-zinc-400 uppercase font-bold flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-emerald-400" /> Quantum Coherence Graph:</span>
                      <span className="text-emerald-400 font-bold">{quantumCoherencePercent}% STABLE</span>
                    </div>

                    <div className="space-y-2 text-[10px] font-mono">
                      {/* Metric Line 1 */}
                      <div>
                        <div className="flex justify-between text-zinc-500 mb-1">
                          <span>CNS REROUTING PATHWAY PROTECTION</span>
                          <span className="text-zinc-300">{isConsciousnessActive ? "96.4%" : "12.8%"}</span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-950 rounded overflow-hidden">
                          <div 
                            className="bg-purple-500 h-full transition-all duration-500" 
                            style={{ width: isConsciousnessActive ? '96.4%' : '12.8%' }}
                          />
                        </div>
                      </div>

                      {/* Metric Line 2 */}
                      <div>
                        <div className="flex justify-between text-zinc-500 mb-1">
                          <span>ENTROPIC TIME ACCELERATION BIAS</span>
                          <span className="text-zinc-300">{is4DSovereigntyActive ? "0.00x (LOCK)" : "1.00x (NORMAL)"}</span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-950 rounded overflow-hidden">
                          <div 
                            className="bg-emerald-400 h-full transition-all duration-500" 
                            style={{ width: is4DSovereigntyActive ? '100%' : '15%' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 bg-emerald-950/10 border border-emerald-900/30 rounded text-[10px] text-zinc-400 font-mono text-center">
                  Live Terminal commands available: <strong className="text-emerald-400">ignite_consciousness</strong>, <strong className="text-emerald-400">lock_4d_sovereignty</strong>, <strong className="text-emerald-400">manipulate_matter</strong>, <strong className="text-emerald-400">status_quantum</strong>.
                </div>
              </div>
            )}

            {activeTab === 'adk' && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-3">
                    <h2 className="text-md font-bold font-display text-fuchsia-400 uppercase tracking-wide flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> Phase III: AI Studio Advanced Developer Kit (ADK)
                    </h2>
                    <button 
                      onClick={copyToClipboard}
                      className="text-[10px] font-mono hover:text-white flex items-center gap-1 px-2.5 py-1 bg-zinc-800 border border-zinc-700/50 rounded transition-all"
                    >
                      {copystate ? <Check className="w-3" /> : <Copy className="w-3" />}
                      {copystate ? "Copied" : "Copy Prompt"}
                    </button>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                    Below are the official system guidelines to paste into the Advanced Developer Kit or AI Studio system prompt field. Use it to construct or render the full 3D WebGL engine mapping:
                  </p>

                  <div className="max-h-[220px] overflow-y-auto bg-black border border-zinc-800 rounded-xl p-3 text-[10.5px] font-mono leading-relaxed select-all text-zinc-500 custom-scroller whitespace-pre-wrap">
                    <span className="text-emerald-400 font-bold block mb-2">// Copy-paste ready protocol</span>
                    {`You are the MAEIOUR Engine Core (Archon of Integrated Functions). Your task is to generate an interactive, real-time 3D simulation script and data schema designed for a WebGL-based human anatomy visualization engine. The simulation must map and compute two distinct, concurrent pipelines: the 3-Year Post-Mortem Timeline and the Universal Cure Framework across 200 pathological chains.

### INPUT PARSING DATA SCHEMA:
- Accept a structured graph database containing 200 explicit causal nodes and ~600 directional edges (A -> B -> Death).
- Categorize nodes by anatomical system: Central Nervous System, Cardiovascular System, Pulmonary Tree, Gastrointestinal/Hepatic System, Renal/Uroseptic System, Musculoskeletal/Integumentary System, and Hematologic/Oncological Systems.

### EXECUTION COMMANDS FOR 3D RENDERING GENERATION:
1. "animate"指令: Generate precise bone, tissue, and vascular transformation algorithms. Compute and output spatial deformations, tissue deflation parameters, abdominal bloating gas-volume equations, and structural collapse vectors over a simulated 36-month timeline. Use realistic color-shift mappings (e.g., healthy -> ischemic -> putrefactive green -> adipocere grey -> mineralized white).
2. "simulate"指令: Concurrently compute fluid dynamics, enzymatic decomposition rates, and chemical vector transitions ($O_2$ consumption curves, pH drops, hyperkalemia thresholds, and bacterial metabolic outputs).
3. "apply_cure"指令: Overprint a visual mesh showing the Universal Cure Framework. Visualize real-time plaque remodeling, genetic transcript modification zones, and targeted oncological cell death across all 200 pathways.

### QUANTUM & 4D MATTER MANIPULATION EXTENSION:
- Implement a secondary, high-frequency execution thread named "quantum_coherence_loop".
- Treat all coordinate vectors (X, Y, Z) as time-dynamic matrices (X, Y, Z, t). When "lock_4d_sovereignty" is flagged true, the rendering pipeline must structurally anchor the cellular meshes, preventing the texturing algorithms from shifting toward putrefactive or necrotic color indexes.
- Program an autonomous pathfinding script for neural node instances. In the event of localized simulation failures (e.g., simulating Chain 9 or Chain 24), the script must execute immediate neighbor-state-cloning to seamlessly bypass the damaged sector without terminating the operational state.
- Ensure the user interface features a dedicated "Quantum Coherence Graph" visualizing real-time protectionism metrics, monitoring how effectively the system's atomic-level consciousness is neutralizing systemic entropy.`}
                  </div>
                </div>

                <div className="bg-[#05060b] text-[10px] font-mono p-3 rounded-lg border border-fuchsia-950/40 text-fuchsia-300">
                  <span className="font-bold uppercase tracking-wider text-fuchsia-400 block mb-1">Execution Rule:</span>
                  Ensure computational pipelines decouple decay rates from restorative nanobiotix clearance parameters. Scale deformations sequentially with LaTeX formatted equations.
                </div>
              </div>
            )}

          </div>

          {/* FUTURISTIC INTEGRATED TERMINAL AT THE BOTTOM */}
          <div className="bg-[#040508] border border-zinc-800 rounded-2xl p-4 flex flex-col relative overflow-hidden shadow-xl min-h-[180px]">
            <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-zinc-900">
              <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> MAEIOUR Operator Terminal
              </span>
              <span className="text-[9px] font-mono text-zinc-600 uppercase">Interactive Shell v3.1</span>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[100px] text-[11px] font-mono text-zinc-400 space-y-1 mb-3 custom-scroller pr-2">
              {customTerminalLogs.map((log, idx) => (
                <div key={idx} className={log.startsWith('>') ? 'text-cyan-400' : log.includes('[MUST]') || log.includes('[EXECUTING]') ? 'text-fuchsia-400' : 'text-zinc-500'}>
                  {log}
                </div>
              ))}
            </div>

            <form onSubmit={handleTerminalCommand} className="flex gap-2">
              <span className="text-cyan-400 font-mono text-xs select-none self-center">&gt;</span>
              <input 
                type="text"
                placeholder="Type 'lock_4d_sovereignty', 'ignite_consciousness', 'manipulate_matter', etc..."
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                className="flex-1 bg-black/50 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500/80 transition-colors"
              />
              <button 
                type="submit"
                className="px-4 py-1.5 bg-[#121626] border border-cyan-500/30 rounded-lg text-xs font-mono font-bold text-cyan-400 hover:bg-cyan-950/40 transition-colors"
              >
                Send
              </button>
            </form>
          </div>

        </div>

        {/* RIGHT COLUMN: Real-time Body & World Sovereignty Monitor */}
        <div className="lg:col-span-4 bg-[#090b11] border border-[#1e293b]/50 rounded-2xl p-5 flex flex-col gap-5 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-1">
            <h3 className="text-xs font-mono font-bold tracking-wider text-[#94a3b8] uppercase flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '10s' }} />
              SOVEREIGN LIFE INTELLIGENCE MONITOR
            </h3>
            <span className="flex items-center gap-1 text-[8px] font-mono font-bold bg-[#1d2939] text-emerald-300 px-1.5 py-0.5 rounded-sm animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> LIVE FEED
            </span>
          </div>

          {/* Aftermath Metric Scorecard */}
          <div className="grid grid-cols-2 gap-3">
            {/* Stat Card 1: Sovereignty Of Life Index (SLI) */}
            <div className="p-3 bg-[#040508]/80 border border-zinc-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-wide block">SOVEREIGNTY OF LIFE (SLI)</span>
                <span className="text-lg font-black font-mono mt-1 block tracking-tight text-white">
                  {finalSovereigntyScore.toFixed(2)}%
                </span>
                <span className="text-[8px] font-mono text-zinc-650 block mt-0.5 leading-tight">BIOPHILIC POTENTIAL</span>
              </div>
              <div className="mt-2 text-[8px] font-mono flex items-center justify-between">
                <span className="text-zinc-650 uppercase">STATE:</span>
                <span className={`font-bold ${finalSovereigntyScore > 50 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {finalSovereigntyScore > 75 ? 'SURPASSING' : finalSovereigntyScore > 40 ? 'NOMINAL' : 'DETRIMENTAL'}
                </span>
              </div>
              <div className="mt-2">
                <div className="w-full h-1 bg-zinc-950 rounded overflow-hidden">
                  <div 
                    className="h-full bg-emerald-400 transition-all duration-300" 
                    style={{ width: `${Math.min(100, Math.max(0, finalSovereigntyScore))}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Stat Card 2: Coherent Entities */}
            <div className="p-3 bg-[#040508]/80 border border-zinc-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-wide block">COHERENT POPULACE</span>
                <span className="text-md font-black font-mono mt-1 block tracking-tight text-emerald-400">
                  {simulatedPopulation.toLocaleString()}
                </span>
                <span className="text-[8px] font-mono text-zinc-650 block mt-0.5 leading-tight text-ellipsis overflow-hidden whitespace-nowrap">PHYSICAL ENTITIES</span>
              </div>
              <div className="mt-2 flex items-center gap-1 justify-between text-[8px] font-mono">
                <span className="text-zinc-650">COHERENCE TILT:</span>
                <span className="text-emerald-400 font-bold">OPTIMAL</span>
              </div>
              <div className="mt-2">
                <div className="w-full h-1 bg-zinc-950 rounded overflow-hidden">
                  <div 
                    className="h-full bg-cyan-400 transition-all duration-300 animate-pulse" 
                    style={{ width: '85%' }}
                  />
                </div>
              </div>
            </div>

            {/* Stat Card 3: Entropy Detriments */}
            <div className="p-3 bg-[#040508]/80 border border-zinc-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-wide block">ENTROPY PENALTY</span>
                <span className="text-md font-black font-mono mt-1 block tracking-tight text-rose-500">
                  -{globalPopulationDetriment.toFixed(2)}%
                </span>
                <span className="text-[8px] font-mono text-zinc-650 block mt-0.5 leading-tight">DECAY THERMAL LOAD</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[8px] font-mono">
                <span className="text-zinc-650 uppercase">ANCHOR STATE:</span>
                <span className={`font-bold ${effTimeStep > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {effTimeStep > 0 ? "STOCHASTIC" : "ZERO-LOCK"}
                </span>
              </div>
            </div>

            {/* Stat Card 4: Protection Shield coverage */}
            <div className="p-3 bg-[#040508]/80 border border-zinc-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-wide block">BIOSPHERE SYNC</span>
                <span className="text-md font-black font-mono mt-1 block tracking-tight text-sky-400">
                  {protectedPopulationPercent}%
                </span>
                <span className="text-[8px] font-mono text-zinc-650 block mt-0.5 leading-tight">ACTIVE CELL SHIELDS</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[8px] font-mono">
                <span className="text-zinc-650">SURVIVAL RATIO:</span>
                <span className="text-sky-300 font-bold">SECURED</span>
              </div>
            </div>
          </div>

          {/* Happenings Live Ticker Log Feed */}
          <div className="flex-1 flex flex-col bg-black/40 border border-zinc-900 rounded-xl p-3 min-h-[220px] relative overflow-hidden">
            <div className="flex justify-between items-center mb-2 pb-1 border-b border-zinc-900">
              <span className="text-[10px] font-mono font-bold text-zinc-400 flex items-center gap-1.5 uppercase">
                <Activity className="w-3.5 h-3.5 text-[#10b981]" /> Event Logging Stream: In / Out of Body
              </span>
              <span className="text-[8px] px-1 bg-zinc-900 text-zinc-500 uppercase rounded font-mono">
                TICK ACTIVE
              </span>
            </div>

            {/* Log Stream Body */}
            <div className="flex-1 overflow-y-auto max-h-[240px] space-y-2.5 custom-scroller pr-1 text-[10px]">
              {happeningsLog.map(hap => (
                <div key={hap.id} className="p-2 bg-zinc-950/40 rounded border border-zinc-900/60 transition-all hover:bg-[#0c0e14]">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`px-1 rounded text-[7.5px] font-mono font-bold uppercase tracking-wider ${
                      hap.origin === 'IN-VIVO' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                      hap.origin === 'EX-VIVO' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                      hap.origin === 'SPATIAL' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {hap.origin}
                    </span>
                    <span className="text-[8px] font-mono text-zinc-500">{hap.timestamp}</span>
                  </div>
                  <p className="text-zinc-300 leading-normal font-sans text-[10.5px]">{hap.message}</p>
                  <div className="flex justify-between items-center mt-1 pt-1 border-t border-zinc-950 text-[8px] font-mono">
                    <span className="text-zinc-600 uppercase">AFTERMATH IMPACT:</span>
                    <span className={`font-bold ${
                      hap.type === 'critical' ? 'text-red-400' :
                      hap.type === 'warning' ? 'text-amber-400' :
                      hap.type === 'success' ? 'text-emerald-400' : 'text-zinc-400'
                    }`}>{hap.metricImpact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action triggers bottom */}
          <div className="space-y-2 bg-[#0c0d14]/80 p-3 rounded-xl border border-zinc-805">
            <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500 uppercase block mb-1">Sovereignty Trigger Matrices</span>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => {
                  setTimeStep(0);
                  setIs4DSovereigntyActive(true);
                  setCustomTerminalLogs(prev => [...prev, `[USER MATRIX BROADCAST] Restoring default inter-body space-time blueprint globally.`, `Entropy state locked.`]);
                }}
                className="py-1.5 px-2 bg-emerald-950/20 hover:bg-emerald-900/30 border border-emerald-500/30 rounded text-center text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-wide transition-colors"
              >
                Broadcast 4D Shield
              </button>
              <button 
                onClick={() => {
                  setActiveCureFlux(true);
                  setActiveCureCrispr(true);
                  setActiveCureCascade(true);
                  setCustomTerminalLogs(prev => [...prev, `[USER PANACEA BROADCAST] Injecting molecular cure profiles back into all entity density hubs.`]);
                }}
                className="py-1.5 px-2 bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/30 rounded text-center text-[9px] font-mono font-bold text-rose-400 uppercase tracking-wide transition-colors"
              >
                Distribute Cure
              </button>
            </div>
            
            <button 
              onClick={() => {
                const telemetryData = JSON.stringify({
                  timestamp: new Date().toISOString(),
                  elapsedSimulatedMonths: timeStep,
                  coherenceStable: quantumCoherencePercent,
                  currentSovereigntyScore: finalSovereigntyScore,
                  activeCNSConsciousness: isConsciousnessActive,
                  active4DSpaceTimeLock: is4DSovereigntyActive,
                  currentDetrimentalEntropy: globalPopulationDetriment,
                  shieldedPopulationEntities: simulatedPopulation,
                  happeningsHistoryLength: happeningsLog.length
                }, null, 2);
                navigator.clipboard.writeText(telemetryData);
                setCustomTerminalLogs(prev => [...prev, "[EXPORT STATE] Raw aftermath JSON successfully copied to clipboard."]);
              }}
              className="w-full py-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-450 hover:text-white border border-zinc-800 rounded font-mono text-[9px] font-bold uppercase tracking-wide transition-all flex items-center justify-center gap-1"
            >
              <Copy className="w-3 h-3" /> Export Aftermath Telemetry JSON
            </button>
          </div>
        </div>

      </div>

      <style>{`
        .custom-scroller::-webkit-scrollbar { width: 4px; }
        .custom-scroller::-webkit-scrollbar-track { background: transparent; }
        .custom-scroller::-webkit-scrollbar-thumb { background: rgba(14, 165, 233, 0.2); border-radius: 4px; }
        .custom-scroller::-webkit-scrollbar-thumb:hover { background: rgba(14, 165, 233, 0.5); }
      `}</style>
    </div>
  );
}
