import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Cpu, 
  Dna, 
  Compass, 
  TrendingUp, 
  Activity, 
  Lock, 
  BookOpen, 
  Play, 
  Pause, 
  RefreshCcw, 
  Layers, 
  CheckCircle2, 
  AlertTriangle,
  RotateCcw,
  Workflow
} from 'lucide-react';

interface PlaybookStep {
  id: string;
  title: string;
  dimension: string;
  strategy: string;
  status: 'pending' | 'active' | 'completed';
  coherenceYield: number;
}

interface Milestone {
  id: string;
  name: string;
  requiredStability: number;
  durationSeconds: number;
  durationProgress: number;
  completed: boolean;
  chapterLocked: string;
}

interface SovereignPlaybookEngineProps {
  operatorAlgebra: {
    mar: number;
    mer: number;
    mir: number;
    mor: number;
    mur: number;
    balance: number;
    temporal: number;
  };
  setOperatorAlgebra: React.Dispatch<React.SetStateAction<{
    mar: number;
    mer: number;
    mir: number;
    mor: number;
    mur: number;
    balance: number;
    temporal: number;
  }>>;
  futureTimeline: {
    mar: number;
    mer: number;
    mir: number;
    mor: number;
    mur: number;
    balance: number;
    temporal: number;
  };
  matrixDrift: number;
}

// Custom particle interface for milestone celebration explosions
interface CanvasParticle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

export default function SovereignPlaybookEngine({
  operatorAlgebra,
  setOperatorAlgebra,
  futureTimeline,
  matrixDrift
}: SovereignPlaybookEngineProps) {

  // Components UI state
  const [playbookSteps, setPlaybookSteps] = useState<PlaybookStep[]>([
    { id: 'step-1', title: 'FORMULATE SYMMETRIC LIQUIDITY GATEWAY', dimension: 'MER', strategy: 'Apply exact Φ fraction metrics dynamically to counter middle-man lease charges.', status: 'completed', coherenceYield: 45 },
    { id: 'step-2', title: 'RECURSIVE ATOM-LOCK DEPTH SWEEP', dimension: 'MAR', strategy: 'Align structural assets with YPF Y-Lattice indexes to mitigate Matter decays.', status: 'active', coherenceYield: 60 }
  ]);

  const [activePlaybookStep, setActivePlaybookStep] = useState<PlaybookStep | null>(playbookSteps[1]);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [playbookLevel, setPlaybookLevel] = useState<number>(4);
  const [experience, setExperience] = useState<number>(75);
  const [activeFocalBranch, setActiveFocalBranch] = useState<string>("SOURCE (MAEIOUR)");
  const [celebrationPulsing, setCelebrationPulsing] = useState<boolean>(false);

  // Codex unlocked states
  const [unlockedChapters, setUnlockedChapters] = useState<string[]>(['Chapter 1: MAR Ontology']);

  // Milestones State
  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: 'm1', name: 'Nominal Coherence Calibration', requiredStability: 88, durationSeconds: 10, durationProgress: 0, completed: false, chapterLocked: 'Chapter 2: MER Energy Metrics' },
    { id: 'm2', name: 'Absolute Homeostatic Synthesis', requiredStability: 94, durationSeconds: 20, durationProgress: 0, completed: false, chapterLocked: 'Chapter 3: MIR Information Fractals' },
    { id: 'm3', name: 'Self-Sovereign Transcendence', requiredStability: 97, durationSeconds: 30, durationProgress: 0, completed: false, chapterLocked: 'Chapter 4: MOR Organizational Sovereignty' }
  ]);

  // Real data parsed from the Playbook PDF
  const playbookWords = {
    MAR: ["MET", "GIN", "KER", "LIN", "TEN", "RON", "RAM", "AUD", "SES", "BLY", "ISH"],
    MER: ["ELY", "GER", "CER", "LIN", "INO", "MAN", "LON", "LOT", "MEN", "LES", "ITS"],
    MIR: ["ROR", "AGE", "INS", "KER", "ING", "IER", "ZAS", "THS"],
    MOR: ["RIS", "ALE", "TAR", "TAL", "ROW", "BID", "GEN", "ASS", "GUE", "SEL"],
    MUR: ["XAN", "GA", "PLU", "RK", "LIV", "EJO", "URN", "AL"]
  };

  const sampleActionVerbs = [
    "Synthesize symmetric fractal ledger for",
    "Recalibrate autonomous timeline congruence across",
    "Resolve middle-man structural friction under",
    "Map atomic state vector metrics specifically targeting",
    "Audit entropic human drift variance using",
    "Breathe unconditioned mathematical boundary vectors under"
  ];

  // Ref locks
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const explosionCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Fractal state model for visualizer
  const [treeStructure, setTreeStructure] = useState({
    name: "MAEIOUR Source",
    expanded: true,
    children: [
      { name: "MAR (Matter & Action)", color: "#818cf8", expanded: true, key: 'MAR', desc: 'Symmetric physical lattices, 3D printing & molecular solvents.', subBr: ["MET-allurgy", "GIN-Symmetry", "KER-nel Lattices", "LIN-ear Density"] },
      { name: "MER (Energy & Value)", color: "#10b981", expanded: false, key: 'MER', desc: 'Economic balance metrics, transaction leak counter-forces.', subBr: ["ELY-sium Loci", "GER-manic Equils", "CER-amic Bonds", "LIN-eage Flux"] },
      { name: "MIR (Information & Pattern)", color: "#fbbf24", expanded: false, key: 'MIR', desc: 'Taxonomy hierarchies, DNS codex vectors & stochastic lattices.', subBr: ["ROR-Mirror States", "AGE-nt Automatas", "INS-tance Arrays", "KER-nel Grids"] },
      { name: "MOR (Organization/Structure)", color: "#a78bfa", expanded: false, key: 'MOR', desc: 'Autopoietic Operating Systems, symmetric trusts & contract protocols.', subBr: ["RIS-k Mitigation", "ALE-rt Channels", "TAR-get Nodes", "TAL-isman Matrix"] },
      { name: "MUR (User & Experience)", color: "#06b6d4", expanded: false, key: 'MUR', desc: 'Dialectic seclusive channels, localized feedback alignments.', subBr: ["XAN-adu Echoes", "PLU-rality Vibe", "RK-Wave Resonance", "LIV-e Journals"] }
    ]
  });

  // Particle Celeb State arrays (non-React state to keep animations ultra smooth)
  const particlesRef = useRef<CanvasParticle[]>([]);

  // Trigger celebration explosion effect
  const triggerCelebrationExplosion = () => {
    setCelebrationPulsing(true);
    setTimeout(() => setCelebrationPulsing(false), 800);

    const canvas = explosionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    for (let i = 0; i < 75; i++) {
      particlesRef.current.push({
        x: canvas.width / 2,
        y: canvas.height * 0.4,
        dx: (Math.random() - 0.5) * 12,
        dy: (Math.random() - 0.5) * 12 - 3,
        size: Math.random() * 4 + 2,
        color: ['#10b981', '#06b6d4', '#818cf8', '#fbbf24', '#a78bfa', '#ec4899'][Math.floor(Math.random() * 6)],
        life: 0,
        maxLife: Math.random() * 50 + 40
      });
    }
  };

  // Explosion Particle Canvas Loop
  useEffect(() => {
    let animId: number;
    const canvas = explosionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderLoop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter(p => {
        p.x += p.dx;
        p.y += p.dy;
        p.dy += 0.12; // simulated gravity
        p.life++;

        const radius = Math.max(0, p.size * (1 - p.life / p.maxLife));
        if (radius > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fill();
        }

        return p.life < p.maxLife;
      });

      animId = requestAnimationFrame(renderLoop);
    };

    renderLoop();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Autonomous Playbook Engine interval (Traversing 7D Operator Fractal)
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // 1. Progress Experience
      setExperience(prev => {
        const nextXp = prev + Math.floor(Math.random() * 6) + 3;
        if (nextXp >= 100) {
          setPlaybookLevel(lvl => lvl + 1);
          triggerCelebrationExplosion();
          return nextXp - 100;
        }
        return nextXp;
      });

      // 2. Generate a new custom playbook step by traversing operator dimensions
      const dimensions = ['MAR', 'MER', 'MIR', 'MOR', 'MUR'];
      const chosenDimension = dimensions[Math.floor(Math.random() * dimensions.length)];
      
      const syllables = playbookWords[chosenDimension as keyof typeof playbookWords];
      const partA = syllables[Math.floor(Math.random() * syllables.length)];
      const partB = syllables[Math.floor(Math.random() * syllables.length)];

      const strategyVerb = sampleActionVerbs[Math.floor(Math.random() * sampleActionVerbs.length)];
      const strategyNodeName = `${chosenDimension}-${partA}${partB}`;

      const newStep: PlaybookStep = {
        id: `step-${Date.now()}`,
        title: `${strategyVerb.toUpperCase()} // ${strategyNodeName}`,
        dimension: chosenDimension,
        strategy: `Synthesized under Chapter ${dimensions.indexOf(chosenDimension) + 1} parameters to preserve absolute nominal alignment values.`,
        status: 'pending',
        coherenceYield: Math.floor(Math.random() * 30 + 35)
      };

      setPlaybookSteps(prev => {
        const list = [newStep, ...prev];
        if (list.length > 25) list.pop(); // keep log performant
        return list;
      });

      setActivePlaybookStep(newStep);
      setActiveFocalBranch(strategyNodeName);

    }, 5000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Sovereign Milestone health checker timeline tick
  useEffect(() => {
    const currentStability = Math.round(100 - matrixDrift);

    const interval = setInterval(() => {
      setMilestones(prev => 
        prev.map(milestone => {
          if (milestone.completed) return milestone;

          // If stability meets threshold, increase duration ticks
          if (currentStability >= milestone.requiredStability) {
            const nextProgress = milestone.durationProgress + 1;
            if (nextProgress >= milestone.durationSeconds) {
              // Unlock milestone & unlock accompanying chapter
              setTimeout(() => {
                triggerCelebrationExplosion();
                setUnlockedChapters(chapters => {
                  if (chapters.includes(milestone.chapterLocked)) return chapters;
                  return [...chapters, milestone.chapterLocked];
                });
              }, 100);

              return {
                ...milestone,
                durationProgress: nextProgress,
                completed: true
              };
            }
            return {
              ...milestone,
              durationProgress: nextProgress
            };
          } else {
            // Stability fell below threshold, degrade progress slightly
            return {
              ...milestone,
              durationProgress: Math.max(0, milestone.durationProgress - 0.5)
            };
          }
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [matrixDrift]);

  // Interactive HTML5 Canvas Renderer (Draws MAEIOUR core fractal tree)
  const drawFractalTreeOnCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Responsive Canvas Resizing matching exact container space bounds
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    // Render configuration settings
    const centerX = width / 2;
    const centerY = height / 2;
    const ringRadius = Math.min(width, height) * 0.28;

    // Draw Source Node in the absolute center
    ctx.beginPath();
    ctx.arc(centerX, centerY, 32, 0, Math.PI * 2);
    ctx.fillStyle = '#100f1c';
    ctx.strokeStyle = '#66fcf1';
    ctx.lineWidth = 3;
    ctx.shadowBlur = 18;
    ctx.shadowColor = '#66fcf1';
    ctx.fill();
    ctx.stroke();

    // Text inside local central node
    ctx.shadowBlur = 0;
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText("MAEIOUR", centerX, centerY - 2);
    ctx.font = '8px monospace';
    ctx.fillStyle = '#66fcf1';
    ctx.fillText("SOURCE", centerX, centerY + 8);

    // Draw 5 Outer Dimension Core Branches radiating symmetrically outwards
    treeStructure.children.forEach((child, index) => {
      const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
      const childX = centerX + Math.cos(angle) * ringRadius;
      const childY = centerY + Math.sin(angle) * ringRadius;

      // Draw branch connector line
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(childX, childY);
      ctx.strokeStyle = child.expanded ? '#66fcf1' : '#1f2833';
      ctx.lineWidth = child.expanded ? 2.5 : 1;
      ctx.stroke();

      // Outer Branch Circular indicator node
      ctx.beginPath();
      ctx.arc(childX, childY, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#0a0d14';
      ctx.strokeStyle = child.color;
      ctx.lineWidth = child.expanded ? 3 : 1.5;
      if (child.expanded) {
        ctx.shadowBlur = 12;
        ctx.shadowColor = child.color;
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Render category tags inside branch nodes
      ctx.font = 'black 9px monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(child.key, childX, childY + 3);

      // Render secondary taxonomy sub-branch lines if the item node expanded
      if (child.expanded) {
        child.subBr.forEach((sub, subIndex) => {
          const subAngle = angle + (subIndex - 1.5) * (Math.PI / 4.5);
          const subX = childX + Math.cos(subAngle) * 45;
          const subY = childY + Math.sin(subAngle) * 45;

          ctx.beginPath();
          ctx.moveTo(childX, childY);
          ctx.lineTo(subX, subY);
          ctx.strokeStyle = child.color + '55';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Sub-node bullet circle
          ctx.beginPath();
          ctx.arc(subX, subY, 4, 0, Math.PI * 2);
          ctx.fillStyle = child.color;
          ctx.fill();

          // Sub-node syllable text label
          ctx.font = '8px monospace';
          ctx.fillStyle = '#c5c6c7';
          ctx.fillText(sub, subX + (subX > childX ? 24 : -24), subY + 3);
        });
      }
    });
  };

  // Re-draw tree structure visualizer on update or resize
  useEffect(() => {
    drawFractalTreeOnCanvas();
  }, [treeStructure]);

  useEffect(() => {
    const handleResize = () => drawFractalTreeOnCanvas();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle manual interaction/clicks on Visualizer Fractal Canvas
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const ringRadius = Math.min(rect.width, rect.height) * 0.28;

    // Detect if user clicked center source node
    const isCenter = Math.sqrt((clickX - centerX) ** 2 + (clickY - centerY) ** 2) < 32;
    if (isCenter) {
      setActiveFocalBranch("SOURCE (MAEIOUR)");
      // Excite center nodes
      triggerCelebrationExplosion();
      return;
    }

    // Checking clicks targeting our 5 major branches
    let clickedIndex = -1;
    treeStructure.children.forEach((child, index) => {
      const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
      const childX = centerX + Math.cos(angle) * ringRadius;
      const childY = centerY + Math.sin(angle) * ringRadius;

      const dist = Math.sqrt((clickX - childX) ** 2 + (clickY - childY) ** 2);
      if (dist < 22) {
        clickedIndex = index;
      }
    });

    if (clickedIndex !== -1) {
      const selected = treeStructure.children[clickedIndex];
      // Expand target node and contract others to keep visual layout exceptionally high quality
      setTreeStructure(prev => ({
        ...prev,
        children: prev.children.map((c, i) => ({
          ...c,
          expanded: i === clickedIndex ? !c.expanded : false
        }))
      }));

      // Adjust operator algebra values slightly based on active branch selection expansion
      setOperatorAlgebra(prev => {
        const u = { ...prev };
        if (selected.key === 'MAR') u.mar = Math.min(100, u.mar + 3);
        if (selected.key === 'MER') u.mer = Math.min(100, u.mer + 3);
        if (selected.key === 'MIR') u.mir = Math.min(100, u.mir + 3);
        if (selected.key === 'MOR') u.mor = Math.min(100, u.mor + 3);
        if (selected.key === 'MUR') u.mur = Math.min(100, u.mur + 3);
        return u;
      });

      setActiveFocalBranch(selected.name);
    }
  };

  // Settle single playbook steps as completed manually
  const completeStrategyStep = (id: string, rewards: number) => {
    setPlaybookSteps(prev => 
      prev.map(step => step.id === id ? { ...step, status: 'completed' } : step)
    );
    // Grant extra coherence credits via simulator multipliers
    triggerCelebrationExplosion();
  };

  return (
    <div className={`space-y-6 ${celebrationPulsing ? 'animate-pulse scale-[0.998] transition-all duration-300' : ''}`}>
      
      {/* ────────────────── SECTION 1: TIMELINE METRIC OBSERVER & DESIGN OVERVIEW ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic Matrix Alignment variance overview / Observer Settings */}
        <div className="lg:col-span-8 bg-[#070b13] border border-cyan-500/10 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-zinc-900 pb-3">
              <div className="flex items-center gap-2">
                <Workflow className="h-5 w-5 text-cyan-400" />
                <h3 className="text-sm font-black font-mono tracking-widest uppercase text-white">
                  MAEIOUR Operator Algebra & Future Timelines Predictive Observer
                </h3>
              </div>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded font-mono border uppercase ${matrixDrift <= 15 ? 'text-emerald-400 border-emerald-920 bg-emerald-950/20' : 'text-rose-400 border-rose-920 bg-rose-950/20'}`}>
                Variance Delta: {matrixDrift.toFixed(2)} Volts
              </span>
            </div>

            <p className="text-[10px] text-zinc-400 font-mono text-justify leading-relaxed uppercase mb-4">
              Our background timeline engine tracks live variance. Modifying sliders under
              this interface directly impacts drift metrics. Alignment maintained &lt; 15.0% acts as a temporal amplifier, 
              accumulating extra Coherence Credits and unlocking core codex protocols over set intervals.
            </p>

            {/* Slider list of operator axes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                {/* MAR Matter */}
                <div className="space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900/60">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-zinc-300 font-bold uppercase">Chapter 1 // Matter Algebra (mar)</span>
                    <span className="text-cyan-400 font-bold">{operatorAlgebra.mar}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" min="0" max="100" value={operatorAlgebra.mar}
                      onChange={(e) => setOperatorAlgebra(p => ({ ...p, mar: Number(e.target.value) }))}
                      className="w-fullaccent-cyan-400 h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[8px] font-mono text-zinc-500 min-w-[20px] text-right">T: {futureTimeline.mar}</span>
                  </div>
                </div>

                {/* MER Energy */}
                <div className="space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900/60">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-zinc-300 font-bold uppercase">Chapter 2 // Energy reciprocal (mer)</span>
                    <span className="text-cyan-400 font-bold">{operatorAlgebra.mer}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" min="0" max="100" value={operatorAlgebra.mer}
                      onChange={(e) => setOperatorAlgebra(p => ({ ...p, mer: Number(e.target.value) }))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[8px] font-mono text-zinc-500 min-w-[20px] text-right">T: {futureTimeline.mer}</span>
                  </div>
                </div>

                {/* MIR Pattern */}
                <div className="space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900/60">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-zinc-300 font-bold uppercase">Chapter 3 // Pattern Resonance (mir)</span>
                    <span className="text-cyan-400 font-bold">{operatorAlgebra.mir}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" min="0" max="100" value={operatorAlgebra.mir}
                      onChange={(e) => setOperatorAlgebra(p => ({ ...p, mir: Number(e.target.value) }))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[8px] font-mono text-zinc-500 min-w-[20px] text-right">T: {futureTimeline.mir}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {/* MOR Law */}
                <div className="space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900/60">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-zinc-300 font-bold uppercase">Chapter 4 // Organic Law (mor)</span>
                    <span className="text-cyan-400 font-bold">{operatorAlgebra.mor}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" min="0" max="100" value={operatorAlgebra.mor}
                      onChange={(e) => setOperatorAlgebra(p => ({ ...p, mor: Number(e.target.value) }))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[8px] font-mono text-zinc-500 min-w-[20px] text-right">T: {futureTimeline.mor}</span>
                  </div>
                </div>

                {/* Experience Focus Map */}
                <div className="space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900/60">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-zinc-300 font-bold uppercase">Chapter 5 // UX Experience (mur)</span>
                    <span className="text-cyan-400 font-bold">{operatorAlgebra.mur}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" min="0" max="100" value={operatorAlgebra.mur}
                      onChange={(e) => setOperatorAlgebra(p => ({ ...p, mur: Number(e.target.value) }))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[8px] font-mono text-zinc-500 min-w-[20px] text-right">T: {futureTimeline.mur}</span>
                  </div>
                </div>

                {/* Symmetric Balance / Temp Flows */}
                <div className="space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900/60">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-zinc-300 font-bold uppercase">LCT Timeline Speed balance</span>
                    <span className="text-cyan-400 font-bold">{operatorAlgebra.balance}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" min="0" max="100" value={operatorAlgebra.balance}
                      onChange={(e) => setOperatorAlgebra(p => ({ ...p, balance: Number(e.target.value) }))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-[8px] font-mono text-zinc-500 min-w-[20px] text-right">T: {futureTimeline.balance}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-4 text-[9px] font-mono">
            <span className="text-zinc-500">Note: T represents objective future timeline targets drifting over cycle periods.</span>
            <button
              onClick={() => {
                setOperatorAlgebra({
                  mar: 50,
                  mer: 48,
                  mir: 52,
                  mor: 42,
                  mur: 56,
                  balance: 50,
                  temporal: 50
                });
              }}
              className="text-[#6d28d9] hover:text-[#a78bfa] font-bold uppercase"
            >
              Reset Algebra Calibration
            </button>
          </div>
        </div>

        {/* Real-time progression level dashboard */}
        <div className="lg:col-span-4 bg-[#05080d] border border-zinc-900 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-2xl rounded-full pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Dna className="h-5 w-5 text-purple-400" />
              <span className="text-[10px] font-black text-purple-400 font-mono tracking-widest uppercase">
                MAEIOUR COGNITIVE LEVEL
              </span>
            </div>

            <div className="text-center py-4 bg-black/30 border border-zinc-900/60 rounded-xl mb-4">
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Autonomous Rank</p>
              <p className="text-4xl font-black font-display text-white mt-1">LVL {playbookLevel}</p>
              <p className="text-[9px] text-[#fbbf24] font-mono font-bold uppercase mt-1">Sovereign Grand Strategist</p>
            </div>

            {/* Simulated progression bar to level up */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] font-mono">
                <span className="text-zinc-400 uppercase">Fractal Growth Progress:</span>
                <span className="text-[#a78bfa] font-bold">{experience}%</span>
              </div>
              <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800">
                <div className="bg-purple-500 h-full transition-all duration-300" style={{ width: `${experience}%` }} />
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900 p-2.5 rounded-lg text-[9px] font-mono mt-4 space-y-1">
            <span className="font-bold text-[#c5c6c7]">Active Continuum Focal Target:</span>
            <p className="text-purple-400 font-bold text-[10px] uppercase truncate">{activeFocalBranch}</p>
          </div>
        </div>

      </div>

      {/* ────────────────── SECTION 2 (MOVED): EMBEDDED MILESTONE STABILITY TRACKER & CODEX CHAPTER UNLOCKS ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">

        {/* Milestone stability targets */}
        <div className="lg:col-span-6 bg-[#05080c] border border-zinc-900 rounded-xl p-5 space-y-4">
          <div className="border-b border-zinc-900 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Compass className="h-4.5 w-4.5 text-lime-400" />
              <span className="text-[10px] font-black text-lime-400 font-mono tracking-widest uppercase">
                Sovereign Threshold Milestone Monitor
              </span>
            </div>
            <span className="text-[8px] font-mono text-[#84cc16] bg-lime-950/20 border border-lime-900 px-2 py-0.5 rounded font-black upper">
              NOMINAL COMPLIANCE
            </span>
          </div>

          <p className="text-[10px] text-zinc-400 font-mono text-justify leading-relaxed uppercase">
            Completing calibration goals yields massive particle celebrations, increases experience limits, 
            and unseals highly restricted matrix codex chapters below. Keep Alignment high to progress.
          </p>

          {/* Goal progress checklist */}
          <div className="space-y-3.5 pt-2">
            {milestones.map((ms) => {
              const currentStability = Math.round(100 - matrixDrift);
              const isThresholdMet = currentStability >= ms.requiredStability;
              const progressPct = ms.completed ? 100 : (ms.durationProgress / ms.durationSeconds) * 100;

              return (
                <div key={ms.id} className="bg-black/45 border border-zinc-900 p-3 rounded-lg space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-white uppercase">{ms.name}</h4>
                      <p className="text-[8px] text-zinc-500 mt-0.5">Threshold Target: Stable Coherence Rank &ge; {ms.requiredStability}%</p>
                    </div>
                    {ms.completed ? (
                      <span className="text-[8px] font-black font-mono text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-950 uppercase">
                        UNLOCKED
                      </span>
                    ) : (
                      <span className={`text-[8px] font-black font-mono px-1.5 py-0.5 rounded border uppercase ${isThresholdMet ? 'text-lime-400 bg-lime-950/20 border-lime-900' : 'text-zinc-500 bg-zinc-950 border-zinc-800'}`}>
                        {isThresholdMet ? 'CALIBRATING...' : 'DRIFT TOO HIGH'}
                      </span>
                    )}
                  </div>

                  {/* Progressive trackbar */}
                  <div className="space-y-1">
                    <div className="w-full bg-zinc-950 h-2 rounded overflow-hidden border border-zinc-900">
                      <div 
                        className={`h-full transition-all duration-300 ${ms.completed ? 'bg-emerald-400' : isThresholdMet ? 'bg-lime-400' : 'bg-zinc-800'}`} 
                        style={{ width: `${progressPct}%` }} 
                      />
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                      <span>Chapters Unsealed: {ms.chapterLocked}</span>
                      <span>{ms.completed ? 'COMPLETED' : `${Math.round(ms.durationProgress)}/${ms.durationSeconds} SECS`}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Codex display locks */}
        <div className="lg:col-span-6 bg-[#05080c] border border-zinc-900 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-1.5 border-b border-zinc-900 pb-2">
            <BookOpen className="h-4.5 w-4.5 text-[#fbbf24]" />
            <span className="text-[10px] font-black text-[#fbbf24] font-mono tracking-widest uppercase">
              Maeiour Codex Playbook Chapters
            </span>
          </div>

          <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
            {/* Chapter 1: MAR Ontology */}
            <div className="bg-black/40 border border-zinc-900 rounded-lg p-3 space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono border-b border-zinc-900 pb-1 mb-1">
                <span className="text-cyan-400 font-extrabold uppercase">Chapter 1 // Matter Alignment (mar)</span>
                <span className="text-[8px] text-zinc-500">UNSEALED</span>
              </div>
              <p className="text-[9px] text-zinc-400 font-mono text-justify uppercase leading-normal">
                Structural density depends strictly on perfect matter alignment vectors. With atomic symmetry calibrated 
                above 92%, we resolve physical drift losses completely. Avoid private leverage leases. Maintain direct atomic integrity.
              </p>
            </div>

            {/* Chapter 2: MER Energy Metrics */}
            <div className={`border rounded-lg p-3 space-y-1.5 transition-all ${
              unlockedChapters.includes('Chapter 2: MER Energy Metrics')
                ? 'bg-black/45 border-zinc-900'
                : 'bg-zinc-950/20 border-zinc-900/60 opacity-60'
            }`}>
              <div className="flex justify-between text-[10px] font-mono border-b border-zinc-900 pb-1 mb-1">
                <span className="text-cyan-400 font-extrabold uppercase">Chapter 2 // Energy Reciprocity (mer)</span>
                {!unlockedChapters.includes('Chapter 2: MER Energy Metrics') ? (
                  <span className="text-[8px] text-rose-500 font-black uppercase flex items-center gap-1">
                    <Lock className="h-2.5 w-2.5" /> LOCKED
                  </span>
                ) : (
                  <span className="text-[8px] text-zinc-500 font-bold uppercase">UNSEALED</span>
                )}
              </div>
              <p className="text-[9px] text-zinc-400 font-mono text-justify uppercase leading-normal">
                {unlockedChapters.includes('Chapter 2: MER Energy Metrics') ? (
                  "Energy phase metrics balance at the golden Φ: 1.618 interface. Rent extraction by administrative control is bypassed through localized, unconditioned symmetric loops, preventing terminal decay ratios safely."
                ) : (
                  "Calibrate systems above the Nominal Coherence threshold for 10 seconds to unlock the core energy equations."
                )}
              </p>
            </div>

            {/* Chapter 3: MIR Information Fractals */}
            <div className={`border rounded-lg p-3 space-y-1.5 transition-all ${
              unlockedChapters.includes('Chapter 3: MIR Information Fractals')
                ? 'bg-black/45 border-zinc-900'
                : 'bg-zinc-950/20 border-zinc-900/60 opacity-60'
            }`}>
              <div className="flex justify-between text-[10px] font-mono border-b border-zinc-900 pb-1 mb-1">
                <span className="text-cyan-400 font-extrabold uppercase">Chapter 3 // Pattern Codex (mir)</span>
                {!unlockedChapters.includes('Chapter 3: MIR Information Fractals') ? (
                  <span className="text-[8px] text-rose-500 font-black uppercase flex items-center gap-1">
                    <Lock className="h-2.5 w-2.5" /> LOCKED
                  </span>
                ) : (
                  <span className="text-[8px] text-zinc-500 font-bold uppercase">UNSEALED</span>
                )}
              </div>
              <p className="text-[9px] text-zinc-400 font-mono text-justify uppercase leading-normal">
                {unlockedChapters.includes('Chapter 3: MIR Information Fractals') ? (
                  "The Master Syllabus starts with pure syllable equations: MAR-KET, MER-GER, MIR-ROR, MOR-ALE, MUR-MUR. By establishing symmetric pattern codes across recursive trees, metadata translates into self-executing contracts."
                ) : (
                  "Maintain Stability &ge; 94% for 20 seconds to unseal full recursive pattern syllabus details."
                )}
              </p>
            </div>

            {/* Chapter 4: MOR Organizational Law */}
            <div className={`border rounded-lg p-3 space-y-1.5 transition-all ${
              unlockedChapters.includes('Chapter 4: MOR Organizational Sovereignty')
                ? 'bg-black/45 border-zinc-900'
                : 'bg-zinc-950/20 border-zinc-900/60 opacity-60'
            }`}>
              <div className="flex justify-between text-[10px] font-mono border-b border-zinc-900 pb-1 mb-1">
                <span className="text-cyan-400 font-extrabold uppercase">Chapter 4 // Organizational Law (mor)</span>
                {!unlockedChapters.includes('Chapter 4: MOR Organizational Sovereignty') ? (
                  <span className="text-[8px] text-rose-500 font-black uppercase flex items-center gap-1">
                    <Lock className="h-2.5 w-2.5" /> LOCKED
                  </span>
                ) : (
                  <span className="text-[8px] text-zinc-500 font-bold uppercase">UNSEALED</span>
                )}
              </div>
              <p className="text-[9px] text-zinc-400 font-mono text-justify uppercase leading-normal">
                {unlockedChapters.includes('Chapter 4: MOR Organizational Sovereignty') ? (
                  "We surrender private centralized control structures peer-to-peer. True authority is outsourced to trustless consensus machines. Operating systems organize and coordinate with zero middle-man leakage."
                ) : (
                  "Maintain absolute homeostatic levels &ge; 97% for 30 seconds to decode the total organizational framework."
                )}
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* ────────────────── SECTION 3 (MOVED): AUTONOMOUS INTERACTIVE FRACTAL TREE VISUALIZER (CANVAS) ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
        
        {/* Responsive HTML5 Interactive Canvas */}
        <div className="lg:col-span-8 bg-[#05080c] border border-cyan-500/10 rounded-xl p-5 flex flex-col justify-between min-h-[460px] relative">
          
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-zinc-900 pb-2">
              <div className="flex items-center gap-1.5">
                <Layers className="h-4.5 w-4.5 text-cyan-400" />
                <h3 className="text-xs font-black font-mono tracking-widest uppercase text-white">
                  MAR-MER-MIR-MOR-MUR Taxonomy Operator Fractal
                </h3>
              </div>
              <span className="text-[8px] font-bold font-mono text-zinc-500 uppercase">
                Animate expansions | click nodes to align matrix values
              </span>
            </div>

            <p className="text-[10px] text-zinc-400 font-mono tracking-normal uppercase leading-relaxed">
              Constructed dynamically based on Chapter 5 linguistic formulas. Clicking any branch expands 
              its components, transferring targeted weights onto corresponding operators automatically.
            </p>
          </div>

          {/* Canvas stage */}
          <div className="flex-grow min-h-[300px] mt-4 relative bg-[#010204] border border-zinc-900 rounded-lg overflow-hidden flex items-center justify-center">
            
            <canvas 
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="absolute inset-0 w-full h-full cursor-pointer z-10"
            />
            {/* Celebrate screen burst particles layer */}
            <canvas 
              ref={explosionCanvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              width={650}
              height={320}
            />

            <span className="absolute bottom-3 left-3 text-[8px] font-mono text-zinc-600 uppercase z-20 pointer-events-none">
              Click center to deploy flash metrics. Click outer circles to expand branches.
            </span>
          </div>
        </div>

        {/* Playbook progression list log (iterative scheduler output) */}
        <div className="lg:col-span-4 bg-[#05080c] border border-zinc-900 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex flex-col h-full justify-between gap-4">
            
            <div>
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <Activity className="h-4.5 w-4.5 text-cyan-400" />
                  <span className="text-[10px] font-black font-display tracking-widest uppercase text-[#fbbf24]">
                    AUTONOMOUS GENERATOR SECTOR
                  </span>
                </div>
                <button
                  onClick={() => setIsRunning(p => !p)}
                  className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded border ${isRunning ? 'border-amber-900/50 text-amber-500 bg-amber-950/20' : 'border-zinc-800 text-zinc-400 bg-zinc-900/40'}`}
                >
                  {isRunning ? 'Pause Engine' : 'Resume Engine'}
                </button>
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                <AnimatePresence initial={false}>
                  {playbookSteps.map((step) => (
                    <motion.div 
                      key={step.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className={`p-2.5 rounded-lg border text-[10px] font-mono flex flex-col justify-between gap-2 transition-all ${
                        step.status === 'completed'
                          ? 'border-zinc-900 bg-zinc-950/40 opacity-50'
                          : 'border-cyan-500/10 bg-cyan-950/5'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded border font-mono ${
                            step.dimension === 'MAR' ? 'text-indigo-400 border-indigo-950 bg-indigo-950/20' :
                            step.dimension === 'MER' ? 'text-emerald-400 border-emerald-950 bg-emerald-950/20' :
                            step.dimension === 'MIR' ? 'text-amber-400 border-amber-950 bg-amber-950/20' :
                            step.dimension === 'MOR' ? 'text-purple-400 border-purple-950 bg-purple-950/20' :
                            'text-cyan-400 border-cyan-950 bg-cyan-950/20'
                          }`}>
                            {step.dimension} axis
                          </span>
                          <h4 className="text-white font-extrabold uppercase text-[9.5px] mt-1 leading-tight">{step.title}</h4>
                        </div>
                        {step.status !== 'completed' && (
                          <button
                            onClick={() => completeStrategyStep(step.id, step.coherenceYield)}
                            className="text-[8px] uppercase px-1.5 py-0.5 bg-emerald-950/60 text-emerald-400 border border-emerald-800 rounded font-bold hover:bg-emerald-900 transition-colors"
                          >
                            Adopt
                          </button>
                        )}
                      </div>
                      <p className="text-[9px] text-zinc-400 leading-normal uppercase text-justify">{step.strategy}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <p className="text-[8.5px] text-zinc-500 font-mono uppercase text-center mt-3 pt-3 border-t border-zinc-950">
              Traversing 7-Dimensional recursive levels to synthesize autonomous templates continuously.
            </p>

          </div>
        </div>

      </div>

    </div>
  );
}
