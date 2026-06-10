import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Terminal, 
  Sliders, 
  ShieldCheck, 
  ShieldAlert, 
  Sparkles, 
  Heart, 
  TrendingDown, 
  Layers, 
  Link, 
  Compass, 
  GitBranch, 
  Infinity as InfinityIcon,
  Unlock,
  ChevronRight,
  RefreshCw,
  XCircle,
  Flame,
  Globe2
} from 'lucide-react';
import { sovereignState } from '../utils/sovereignState';

export default function SovereignBridgeConsole() {
  // --- STATE FOR HUMANITY TELEMETRY (Chapter 2.1) ---
  const [neuralCoherence, setNeuralCoherence] = useState<number>(0.9842);
  const [entropy, setEntropy] = useState<number>(14.28);
  const [sovereignty, setSovereignty] = useState<number>(100.00);

  // --- STATE FOR FUTURE TIMELINES (Chapter 5) ---
  const [drift, setDrift] = useState<number>(0.041);
  const [branches, setBranches] = useState<number>(441);
  const [systemLocked, setSystemLocked] = useState<boolean>(true);

  // --- CENTRAL DYNAMIC VALUE ---
  const [parityHealth, setParityHealth] = useState<number>(100.0);
  const [terminalLogs, setTerminalLogs] = useState<{ text: string; type: 'info' | 'success' | 'warning' | 'error' }[]>([
    { text: "SovereignBridgeConsole system pipeline initialized.", type: "info" },
    { text: "Connecting somatic matrix (Ch 2.1) <=> Stochastic predictive pipelines (Ch 5)...", type: "info" },
    { text: "Operational link standard established at zero-latency coherence.", type: "success" }
  ]);
  const [cmdInput, setCmdInput] = useState<string>('');

  // --- AUTOMATIC REBALANCING MODE (TAKING MATTERS INTO NO ONE'S HANDS) ---
  const [isDecentralizing, setIsDecentralizing] = useState<boolean>(false);
  const [rebalanceProgress, setRebalanceProgress] = useState<number>(0);

  // --- MAEIOUR AUTONOMOUS CONGLOMERATE SIMULATOR STATE ---
  const [coherenceCredits, setCoherenceCredits] = useState<number>(550);
  const [isAutoPilotActive, setIsAutoPilotActive] = useState<boolean>(true);
  const [currentCombo, setCurrentCombo] = useState<string>("MAR-KET ⇹ MOR-ALE");
  const [lastAutoAction, setLastAutoAction] = useState<string>("Autonomous blueprint calibration holding at zero-loss index.");

  // Real world loss tracking matching Ch 1, 2, 4, 5 of PDF playbook (mitigatible to zero!)
  const [losses, setLosses] = useState({
    mar: -7.6, // Matter alignment losses
    mer: -0.126, // Energy phase decay losses
    mor: -14.2, // Middle-man rent extraction friction
    mur: -17.6 // Entropic human drift variance
  });

  // Department ratios (summing up to 100%)
  const [departments, setDepartments] = useState({
    rd: 15,
    finance: 15,
    management: 20,
    marketing: 20,
    sales: 15,
    webdev: 15
  });

  // Setup actual countries from pages 450-451 of PDF with active nodes
  const [nodes, setNodes] = useState([
    { id: 'us', country: 'United States', startups: 70872, activeNodes: 3, pAndL: 185 },
    { id: 'in', country: 'India', startups: 12722, activeNodes: 2, pAndL: 94 },
    { id: 'gb', country: 'United Kingdom', startups: 6179, activeNodes: 1, pAndL: 38 },
    { id: 'ca', country: 'Canada', startups: 3240, activeNodes: 0, pAndL: 0 },
    { id: 'id', country: 'Indonesia', startups: 2332, activeNodes: 0, pAndL: 0 },
    { id: 'de', country: 'Germany', startups: 2292, activeNodes: 0, pAndL: 0 }
  ]);

  // Master Operators Syllables lists parsed from pages 645-648 of the Playbook PDF
  const marSyllables = ["MET", "GIN", "KER", "LIN", "TEN", "RON", "RAM", "AUD", "SES", "BLY", "ISH", "TIN", "INE", "INA", "CEL", "KUP", "SHY", "MOT", "ACA", "RER", "TED", "GES", "KED", "BLE", "ROW", "TYR", "OON", "QUE", "KKA", "GAY"];
  const merSyllables = ["ELY", "GER", "CER", "LIN", "INO", "MAN", "LON", "LOT", "MEN", "LES", "ITS", "GES", "GED", "GEE", "CES", "DES", "EST"];
  const mirSyllables = ["ROR", "AGE", "INS", "KER", "ING", "IER", "ZAS", "THS"];
  const morSyllables = ["RIS", "ALE", "TAR", "TAL", "ROW", "BID", "GEN", "ASS", "GUE", "SEL"];

  // --- CANVAS & TIME REFERENCES ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animeFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  // Write manual logs to our terminal panel
  const addLog = (text: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setTerminalLogs(prev => [...prev, { text: `[${new Date().toLocaleTimeString()}] ${text}`, type }].slice(-60));
  };

  // --- COMMAND INTERFACES ---
  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmdInput.trim()) return;

    const cmd = cmdInput.trim().toLowerCase();
    addLog(`usr@maeiour:~$ ${cmdInput}`, 'info');
    setCmdInput('');

    if (cmd === '/anchor') {
      injectSomaticAnchor();
    } else if (cmd === '/decentralize' || cmd === '/surrender') {
      triggerDecentralizedAutonomy();
    } else if (cmd === '/recalibrate') {
      recalibratePipeline();
    } else if (cmd.startsWith('/set-drift ')) {
      const val = parseFloat(cmd.split(' ')[1]);
      if (!isNaN(val)) {
        setDrift(Math.max(-3.14, Math.min(3.14, val)));
        addLog(`Stochastic Timeline drift overwritten: ${val} rad`, 'success');
      } else {
        addLog("Invalid value. Range: -3.14 to 3.14", "error");
      }
    } else if (cmd === '/help') {
      addLog("Available directives: /anchor, /decentralize, /recalibrate, /set-drift [val], /clear", "info");
    } else if (cmd === '/clear') {
      setTerminalLogs([]);
    } else {
      addLog(`Directive '${cmd}' not recognized in 7-dimensional space. Type /help for options.`, 'warning');
    }
  };

  // --- SOMATIC ANCHOR DIRECT INJECTION ---
  const injectSomaticAnchor = () => {
    setEntropy(prev => Math.max(0.1, prev - 4.5));
    setNeuralCoherence(prev => Math.min(1.0, prev + 0.012));
    setSovereignty(100.00); // Reset sovereignty to absolute values
    
    addLog("Somatic Anchor deployed. Physical entropic decay mitigated locally.", "success");
    
    sovereignState.writeTelemetry("WITHIN", "SOMATIC_ANCHOR_DEPLOYED", {
      neural_coherence_target: 1.0,
      entropy_reduction: "4.5_DAMPED",
      origin_domain: "HUMAN_BIOMETRICS_CH2_1"
    });
  };

  // --- RECALIBRATE PIPELINE ---
  const recalibratePipeline = () => {
    setSystemLocked(true);
    setDrift(0.010);
    setEntropy(5.20);
    setNeuralCoherence(0.9995);
    addLog("Standard system calibration applied. Temporal fluctuations damped.", "success");
    sovereignState.writeTelemetry("Z-CORE", "BRIDGE_STATE_RECALIBRATED", {
      calibrated_at: Date.now(),
      coherence_coefficient: 0.9995
    });
  };

  // --- AUTOMATIC REBALANCING OVERRIDE (Take matters into no one's hands) ---
  const triggerDecentralizedAutonomy = () => {
    if (isDecentralizing) return;
    setIsDecentralizing(true);
    setRebalanceProgress(0);
    setSystemLocked(false);
    addLog("Surrendering human controller intervention... Initiating auto-balancing decentralized matrix.", "warning");
    addLog("Applying 7-dimensional Operator sequence: [rew -> raw -> war -> R]", "info");
  };

  // --- STATE FOR MAEIOUR AUTONOMOUS CONGLOMERATE SIMULATOR FUNCTIONS ---
  
  // Construct a randomized formula combo using real pages 645-648 labels
  const formPlaybookFormula = () => {
    const marWord = "MAR-" + marSyllables[Math.floor(Math.random() * marSyllables.length)];
    const merWord = "MER-" + merSyllables[Math.floor(Math.random() * merSyllables.length)];
    const mirWord = "MIR-" + mirSyllables[Math.floor(Math.random() * mirSyllables.length)];
    const morWord = "MOR-" + morSyllables[Math.floor(Math.random() * morSyllables.length)];

    const options = [marWord, merWord, mirWord, morWord];
    // Return a combo representation e.g. "MAR-KET ⇹ MIR-ROR"
    return `${options[Math.floor(Math.random() * 4)]} ⇹ ${options[Math.floor(Math.random() * 4)]}`;
  };

  // Spend coherence credits to manually formulate operators to reduce losses
  const triggerManualFormula = () => {
    if (coherenceCredits < 40) {
      addLog("Insufficient Coherence Credits to formulate. Earn more via active nodes.", "error");
      return;
    }
    
    setCoherenceCredits(prev => prev - 40);
    const newCombo = formPlaybookFormula();
    setCurrentCombo(newCombo);

    // Improve a random loss delta
    const lossTypes: ('mar' | 'mer' | 'mor' | 'mur')[] = ['mar', 'mer', 'mor', 'mur'];
    const chosenType = lossTypes[Math.floor(Math.random() * lossTypes.length)];
    
    setLosses(prev => {
      const updated = { ...prev };
      if (chosenType === 'mar') updated.mar = Math.min(0, updated.mar + 0.35);
      else if (chosenType === 'mer') updated.mer = Math.min(0, updated.mer + 0.015);
      else if (chosenType === 'mor') updated.mor = Math.min(0, updated.mor + 0.55);
      else updated.mur = Math.min(0, updated.mur + 0.65);
      return updated;
    });

    const actionText = `Manual alignment complete: formulated operator [${newCombo}]. Mitigated ${chosenType.toUpperCase()} loss.`;
    setLastAutoAction(actionText);
    addLog(actionText, "success");

    sovereignState.writeTelemetry("WITHIN", "MANUAL_OPERATOR_FORMULATED", {
      formula: newCombo,
      mitigated_axis: chosenType
    });
  };

  // Deploy an active node in a country
  const deployNodeInCountry = (nodeId: string) => {
    const cost = 120;
    if (coherenceCredits < cost) {
      addLog(`Cannot deploy active node. Needs ${cost} Coherence Credits.`, "error");
      return;
    }

    setCoherenceCredits(prev => prev - cost);
    setNodes(prev => prev.map(node => {
      if (node.id === nodeId) {
        const nextNodes = node.activeNodes + 1;
        return {
          ...node,
          activeNodes: nextNodes,
          pAndL: node.pAndL + Math.round((Math.random() * 25 + 15) * nextNodes)
        };
      }
      return node;
    }));

    const nodeCountry = nodes.find(n => n.id === nodeId)?.country || nodeId;
    addLog(`MAEIOUR deployed new active autonomous node in ${nodeCountry}! Coherence multiplier increased.`, "success");
  };

  // Adjust standard department focuses
  const adjustDepartment = (dept: 'rd' | 'finance' | 'management' | 'marketing' | 'sales' | 'webdev', increment: boolean) => {
    setDepartments(prev => {
      const updated = { ...prev };
      const change = increment ? 5 : -5;
      
      // Keep boundaries [5 - 60]
      const newVal = Math.max(5, Math.min(60, updated[dept] + change));
      updated[dept] = newVal;
      
      // Normalize others slightly but let it simply represent active focus distribution
      return updated;
    });
  };

  // Autonomous Sim loop tick implementation
  useEffect(() => {
    if (!isAutoPilotActive) return;

    const interval = setInterval(() => {
      // 1. Calculate department multipliers
      const rdFactor = departments.rd * 1.4;
      const webdevFactor = departments.webdev * 1.1;
      const mktFactor = departments.marketing * 0.9;
      const multiplier = (rdFactor + webdevFactor + mktFactor) * 0.015;

      // 2. Count active country nodes
      const totalActiveNodes = nodes.reduce((sum, node) => sum + node.activeNodes, 0);
      const creditsEarned = Math.round(totalActiveNodes * multiplier * 4);

      if (creditsEarned > 0) {
        setCoherenceCredits(prev => prev + creditsEarned);
      }

      // 3. Autonomous decision formulated
      const randomCombo = formPlaybookFormula();
      setCurrentCombo(randomCombo);

      // Mitigate a random loss delta slightly
      const lossTypes: ('mar' | 'mer' | 'mor' | 'mur')[] = ['mar', 'mer', 'mor', 'mur'];
      const chosenType = lossTypes[Math.floor(Math.random() * lossTypes.length)];
      
      setLosses(prev => {
        const updated = { ...prev };
        if (chosenType === 'mar') updated.mar = Math.min(0, updated.mar + 0.12);
        else if (chosenType === 'mer') updated.mer = Math.min(0, updated.mer + 0.005);
        else if (chosenType === 'mor') updated.mor = Math.min(0, updated.mor + 0.22);
        else updated.mur = Math.min(0, updated.mur + 0.28);
        return updated;
      });

      // Select active country
      const activeCountries = nodes.filter(n => n.activeNodes > 0);
      const randomCountry = activeCountries.length > 0 ? activeCountries[Math.floor(Math.random() * activeCountries.length)].country : "United States";
      
      const text = `Autonomous formulation of [${randomCombo}] in ${randomCountry} node. Mitigated ${chosenType.toUpperCase()} losses. (+${creditsEarned} Cr)`;
      setLastAutoAction(text);
      if (Math.random() < 0.3) {
        addLog(`[AUTO-PILOT] ${text}`, "success");
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPilotActive, nodes, departments]);

  // Handle decentralized rebalancing progress simulation
  useEffect(() => {
    if (!isDecentralizing) return;

    const interval = setInterval(() => {
      setRebalanceProgress(prev => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(interval);
          setIsDecentralizing(false);
          setSystemLocked(true);
          // Optimal harmonious values (Golden ratios & sacred parameters)
          setEntropy(1.618); // Phidian entropy
          setNeuralCoherence(0.9999); // Near absolute coherence
          setDrift(0.0); // Exact zero alignment
          setBranches(1); // One unified path
          addLog("Decentralized auto-coherence loop reached maximum convergence. Parity health solidified at perfect 100%!", "success");
          addLog("Loom of Reality successfully stabilized. Matters remain in NO ONE'S hands.", "success");
          return 100;
        }

        // Slowly pull actual variables towards perfection
        setEntropy(curr => curr + (1.618 - curr) * 0.12);
        setNeuralCoherence(curr => curr + (0.9999 - curr) * 0.12);
        setDrift(curr => curr + (0.0 - curr) * 0.12);
        setBranches(curr => Math.round(curr + (1 - curr) * 0.08));

        if (next % 20 === 0) {
          addLog(`Convergence state: ${next}% stabilized. Re-balancing loss coefficients.`, "info");
        }
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isDecentralizing]);

  // --- REAL-TIME PARITY MATHEMATICS LOOP ---
  useEffect(() => {
    const updateLoop = () => {
      timeRef.current += 1;
      const timeSec = timeRef.current * 0.016; // Approx 60fps equivalent

      // Formula: Ph = 100 * NeuralCoherence - Entropy / 5 - abs(drift * sin(time) * 12)
      // Cap boundaries safely
      const driftFluctuation = Math.abs(drift * Math.sin(timeSec + branches * 0.05));
      const entropyTerm = entropy * 0.35;
      const computedParity = Math.max(0, Math.min(100, (neuralCoherence * 100) - entropyTerm - (driftFluctuation * 15)));
      
      setParityHealth(computedParity);

      // Random stochastic drift if lock is unfortified
      if (!systemLocked && !isDecentralizing && Math.random() < 0.08) {
        setEntropy(curr => Math.max(0.1, Math.min(120, curr + (Math.random() - 0.49) * 0.8)));
        setDrift(curr => Math.max(-3.14, Math.min(3.14, curr + (Math.random() - 0.5) * 0.01)));
      }

      // Draw visualization
      drawCanvas();

      animeFrameRef.current = requestAnimationFrame(updateLoop);
    };

    updateLoop();

    return () => {
      if (animeFrameRef.current) {
        cancelAnimationFrame(animeFrameRef.current);
      }
    };
  }, [neuralCoherence, entropy, drift, branches, systemLocked, isDecentralizing]);

  // --- CANVAS VISUALIZATION DRAW ENGINE ---
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Clear with modern hyper-dark cosmic space theme
    ctx.fillStyle = '#020306';
    ctx.fillRect(0, 0, w, h);

    const time = timeRef.current * 0.02;

    // Draw Matrix Lattice Grid Background (Slightly dynamic)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    const gridOffset = (time * 10) % gridSize;

    for (let x = gridOffset; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = gridOffset; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Coordinates mapping
    const centerX = w / 2;
    const centerY = h / 2;
    const bridgeRadius = Math.min(w, h) * 0.22;
    const radialPulse = Math.sin(time * 2.5) * 6;

    // Outer Aura indicating parity status
    // High parity = Brilliant green aura, low parity = alarm yellow/red
    let statusColor = "57, 255, 20"; // Emerald/Lime green
    if (parityHealth < 85 && parityHealth >= 50) {
      statusColor = "234, 179, 8"; // Amber Yellow
    } else if (parityHealth < 50) {
      statusColor = "239, 68, 68"; // Bright Crimson Red
    }

    const gradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, bridgeRadius + radialPulse);
    gradient.addColorStop(0, `rgba(${statusColor}, 0.12)`);
    gradient.addColorStop(0.5, `rgba(${statusColor}, 0.03)`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, bridgeRadius + radialPulse, 0, Math.PI * 2);
    ctx.fill();

    // Central Parity Ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, bridgeRadius + radialPulse, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${statusColor}, 0.55)`;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 12 + Math.abs(Math.sin(time) * 10)]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sub-harmonic concentric guide ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, bridgeRadius * 0.65, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(0, 255, 255, 0.12)`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw connecting bezier streamers mapping Humanity domain (Left 2.1) & Future Timelines (Right 5)
    // Humanity node focus on Left
    const humanityX = 60;
    const humanityY = centerY;
    ctx.beginPath();
    ctx.arc(humanityX, humanityY, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#06b6d4';
    ctx.fill();
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Draw humanity orbital satellite nodes (Somatic components)
    const numSatellites = 3;
    for (let i = 0; i < numSatellites; i++) {
      const angle = time * 0.8 + (i * Math.PI * 2) / numSatellites;
      const satX = humanityX + Math.cos(angle) * 28;
      const satY = humanityY + Math.sin(angle) * 28;
      ctx.beginPath();
      ctx.arc(satX, satY, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.95)';
      ctx.fill();

      // Connecting fine ring
      ctx.beginPath();
      ctx.moveTo(humanityX, humanityY);
      ctx.lineTo(satX, satY);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.18)';
      ctx.stroke();
    }

    // Future Timelines focus on Right
    const timelinesX = w - 60;
    const timelinesY = centerY;
    ctx.beginPath();
    ctx.arc(timelinesX, timelinesY, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#84cc16';
    ctx.fill();
    ctx.strokeStyle = 'rgba(132, 204, 22, 0.4)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Draw future branches as fractal arcs branching off the main timeline endpoint
    const numBranchesRender = Math.min(12, Math.max(3, Math.round(branches / 35)));
    for (let i = 0; i < numBranchesRender; i++) {
      const spreadAngle = (i - (numBranchesRender - 1) / 2) * (0.15 + Math.abs(drift) * 0.1);
      const bx = timelinesX - 35 * Math.cos(spreadAngle);
      const by = timelinesY + 35 * Math.sin(spreadAngle);

      ctx.beginPath();
      ctx.moveTo(timelinesX, timelinesY);
      ctx.quadraticCurveTo(timelinesX - 20, timelinesY + (by - timelinesY) * 0.5, bx, by);
      ctx.strokeStyle = 'rgba(132, 204, 22, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Mini endpoint signal dots
      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#a3e635';
      ctx.fill();
    }

    // MAIN BEZIER STREAM CRADLE - BRIDGE CONNECTIVITY
    // Smooth curves merging into central node
    // Top streamer (Humanity -> Center)
    ctx.beginPath();
    ctx.moveTo(humanityX, humanityY);
    ctx.bezierCurveTo(centerX - bridgeRadius, centerY - h * 0.15, centerX - bridgeRadius * 0.7, centerY - h * 0.15, centerX, centerY);
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.48)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Bottom streamer (Humanity -> Center)
    ctx.beginPath();
    ctx.moveTo(humanityX, humanityY);
    ctx.bezierCurveTo(centerX - bridgeRadius, centerY + h * 0.15, centerX - bridgeRadius * 0.7, centerY + h * 0.15, centerX, centerY);
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Future stream (Timelines -> Center)
    ctx.beginPath();
    ctx.moveTo(timelinesX, timelinesY);
    ctx.bezierCurveTo(centerX + bridgeRadius, centerY - h * 0.15, centerX + bridgeRadius * 0.7, centerY - h * 0.15, centerX, centerY);
    ctx.strokeStyle = 'rgba(132, 204, 22, 0.48)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(timelinesX, timelinesY);
    ctx.bezierCurveTo(centerX + bridgeRadius, centerY + h * 0.15, centerX + bridgeRadius * 0.7, centerY + h * 0.15, centerX, centerY);
    ctx.strokeStyle = 'rgba(132, 204, 22, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Pulses translating along bezier paths
    const flowOffset = (time * 110) % (centerX - humanityX);
    ctx.beginPath();
    ctx.arc(humanityX + flowOffset, centerY + Math.sin(flowOffset * 0.05) * 20, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#22d3ee';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#22d3ee';
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    const flowOffset2 = (time * 95) % (timelinesX - centerX);
    ctx.beginPath();
    ctx.arc(timelinesX - flowOffset2, centerY + Math.sin(flowOffset2 * 0.05 + Math.PI) * 20, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#bef264';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#bef264';
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    // System Core Focal Anchor Node
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8 + Math.abs(Math.sin(time * 1.5) * 3), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${statusColor}, 1)`;
    ctx.shadowBlur = 15;
    ctx.shadowColor = `rgba(${statusColor}, 0.8)`;
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    // Vector field crosshairs overlay in display center
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(centerX - 15, centerY);
    ctx.lineTo(centerX + 15, centerY);
    ctx.moveTo(centerX, centerY - 15);
    ctx.lineTo(centerX, centerY + 15);
    ctx.stroke();
  };

  // --- RESIZE COMPONENT EVENT HANDLER ---
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const parent = containerRef.current;
      if (canvas && parent) {
        canvas.width = parent.clientWidth;
        canvas.height = Math.max(280, parent.clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // trigger initial resize sizing

    // Create a ResizeObserver as requested by general guidelines
    const observer = new ResizeObserver(() => {
      handleResize();
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="space-y-6">
      
      {/* HEADER BAR AND BRANDING */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0a0d14] border border-zinc-900 rounded-xl p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-lime-500/5 blur-2xl rounded-full pointer-events-none" />
        
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-1.5 rounded bg-cyan-950 border border-cyan-800 text-[9px] font-black text-cyan-400 font-mono tracking-widest uppercase">
              Ch 2.1 ⇹ Ch 5.0
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
            <h2 className="text-sm font-black text-zinc-100 uppercase tracking-widest font-mono">
              Sovereign Bridge Console
            </h2>
          </div>
          <p className="text-xs text-zinc-500 font-mono mt-1 max-w-2xl">
            Correlate biological entropic inputs against multi-branched stochastic potential futures. 
            Calibrating this dynamic bridge ensures the anchoring of somatic sovereignty against chaotic timeline drift.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button 
            type="button"
            onClick={recalibratePipeline}
            className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-mono text-[10px] uppercase font-bold border border-zinc-800 rounded transition-colors flex items-center gap-1"
          >
            <RefreshCw className="h-3 w-3" /> Re-Damp
          </button>
          <button 
            type="button"
            onClick={() => setSystemLocked(prev => !prev)}
            className={`px-3 py-1.5 font-mono text-[10px] uppercase font-bold border rounded transition-colors flex items-center gap-1 ${
              systemLocked
                ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/50 hover:bg-emerald-950/40'
                : 'bg-amber-950/20 text-amber-500 border-amber-900/50 hover:bg-amber-950/40'
            }`}
          >
            {systemLocked ? 'Stochastic Locks Engaged' : 'Free Stochastic Drift'}
          </button>
        </div>
      </div>

      {/* --- GRID SPLIT LAYOUT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* LEFT PANEL: HUMANITY DOMAIN TELEMETRY (3/12 cols) */}
        <div className="lg:col-span-3 bg-[#070a0f] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="border-b border-zinc-800 pb-2.5 flex items-center justify-between">
              <span className="text-xs font-black font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                <Activity className="h-4 w-4" />
                I. Humanity Domain
              </span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Chapter 2.1</span>
            </div>

            {/* Neural Coherence Slider */}
            <div className="bg-black/30 border border-zinc-900/60 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Neural Coherence</span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-1 py-0.2 rounded border border-cyan-900/30">
                  λ: {neuralCoherence.toFixed(4)}
                </span>
              </div>
              <input 
                type="range"
                min="0.50"
                max="1.00"
                step="0.001"
                value={neuralCoherence}
                onChange={(e) => {
                  setNeuralCoherence(parseFloat(e.target.value));
                  if (Math.random() < 0.15) {
                    addLog(`Neural vector shift observed: λ=${e.target.value}`, 'info');
                  }
                }}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#06b6d4]"
              />
              <div className="flex justify-between text-[8px] text-zinc-600 font-mono">
                <span>0.50 SHATTERED</span>
                <span>1.00 COHERENT</span>
              </div>
            </div>

            {/* Systemic Entropic Load Slider */}
            <div className="bg-black/30 border border-zinc-900/60 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Entropic Load</span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-1 py-0.2 rounded border border-cyan-900/30">
                  ΔS: {entropy.toFixed(2)} J/K
                </span>
              </div>
              <input 
                type="range"
                min="0.00"
                max="100.00"
                step="0.05"
                value={entropy}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setEntropy(val);
                  setSovereignty(Math.max(0, 100 - val * 0.85));
                  if (Math.random() < 0.10) {
                    addLog(`Biological entropy vector modified to ${val.toFixed(2)} J/K`, 'warning');
                  }
                }}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#06b6d4]"
              />
              <div className="flex justify-between text-[8px] text-zinc-600 font-mono">
                <span>0.00 ABS COMPOSURE</span>
                <span>100.00 MATRIX NOISE</span>
              </div>
            </div>

            {/* Somatic Sovereignty Quotient Display */}
            <div className="bg-cyan-950/10 border border-cyan-900/30 p-3 rounded-lg space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono font-bold text-cyan-500 uppercase">Sovereignty Quotient</span>
                <span className="text-xs font-mono font-black text-cyan-300">
                  Ψ: {sovereignty.toFixed(2)}%
                </span>
              </div>
              <p className="text-[9px] text-zinc-500 font-mono leading-relaxed uppercase">
                * Dynamic scalar mapping neural feedback integrity. Drops sharply as biological entropy expands.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={injectSomaticAnchor}
              className="w-full py-2 bg-gradient-to-r from-cyan-950/35 to-cyan-900/35 hover:from-cyan-900/60 hover:to-cyan-800/60 border border-cyan-800 font-mono text-[10px] font-black uppercase tracking-widest text-cyan-400 rounded-lg transition-all shadow-md flex items-center justify-center gap-1"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Inject Somatic Anchor
            </button>
            <span className="block text-[8px] font-mono text-zinc-600 text-center uppercase tracking-wide mt-1.5">
              * Resolves physical anomalies locally
            </span>
          </div>
        </div>

        {/* CENTER PANEL: THE REAL-TIME SIGNAL BRIDGE STABILIZER FIELD (6/12 cols) */}
        <div className="lg:col-span-6 bg-black border border-zinc-900 rounded-xl relative flex flex-col justify-between overflow-hidden">
          
          {/* Top Panel Floating Display Data */}
          <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-1.5 bg-black/60 border border-zinc-900 px-2 py-1 rounded backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                STREAM I: HUMANITY LENS (λ/ΔS)
              </span>
            </div>
            
            <div className="flex items-center gap-1.5 bg-black/60 border border-zinc-900 px-2 py-1 rounded backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                STREAM II: DETECTING PATHS (N)
              </span>
            </div>
          </div>

          {/* Core Interactive Canvas Area */}
          <div ref={containerRef} className="flex-grow w-full h-[280px] md:h-[320px] relative">
            <canvas ref={canvasRef} className="w-full h-full block" />
            
            {/* Real-time floating overlay metric */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center">
              <p className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase mb-1">STABILIZER FEED</p>
              <div className="text-3xl font-black font-mono leading-none tracking-tighter"
                   style={{
                     color: parityHealth > 85 ? '#39ff14' : parityHealth > 50 ? '#fbbf24' : '#ef4444',
                     textShadow: `0 0 16px ${parityHealth > 85 ? 'rgba(57, 255, 20, 0.45)' : parityHealth > 50 ? 'rgba(251, 191, 36, 0.45)' : 'rgba(239, 68, 68, 0.45)'}`
                   }}>
                {parityHealth.toFixed(1)}%
              </div>
              <p className="text-[8px] font-mono text-zinc-400 mt-2 uppercase tracking-widest">PARITY HEALTH (Ph)</p>
            </div>
          </div>

          {/* Bottom Diagnostics Strip */}
          <div className="bg-[#04060b] border-t border-zinc-900 p-2 px-3 text-[9px] font-mono flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">RES-PHASE:</span>
              <span className="text-zinc-300">Φ(1.618) LOCK={systemLocked ? "Y" : "N"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">VECTOR FLOW:</span>
              <span className={parityHealth > 75 ? "text-emerald-400" : parityHealth > 50 ? "text-amber-400" : "text-red-400"}>
                {parityHealth > 85 ? "STABLE INTEGRATION" : parityHealth >= 50 ? "FLUCTUATING INTEGRITY" : "DIVERGENT COHERENCE"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">SYSTEM COORDINATOR:</span>
              <span className="text-zinc-300 uppercase">GUEST@MAEIOUR</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: FUTURE TIMELINES (3/12 cols) */}
        <div className="lg:col-span-3 bg-[#070a0f] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="border-b border-zinc-800 pb-2.5 flex items-center justify-between">
              <span className="text-xs font-black font-mono text-lime-400 uppercase tracking-widest flex items-center gap-1.5">
                <GitBranch className="h-4 w-4" />
                II. Future Timelines
              </span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Chapter 5</span>
            </div>

            {/* Stochastic Drift Angle Slider */}
            <div className="bg-black/30 border border-zinc-900/60 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Stochastic Drift</span>
                <span className="text-[10px] font-mono text-lime-400 bg-lime-950/40 px-1 py-0.2 rounded border border-lime-900/30">
                  θ_y: {drift >= 0 ? '+' : ''}{drift.toFixed(3)} rad
                </span>
              </div>
              <input 
                type="range"
                min="-3.141"
                max="3.141"
                step="0.005"
                value={drift}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setDrift(val);
                  if (Math.abs(val) > 1.5 && Math.random() < 0.12) {
                    addLog(`Timeline trajectory drift warning: θ_y=${val.toFixed(3)} rad`, 'warning');
                  }
                }}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#84cc16]"
              />
              <div className="flex justify-between text-[8px] text-zinc-600 font-mono">
                <span>-π PAST REGRET</span>
                <span>+π STOCHASTIC FUTURE</span>
              </div>
            </div>

            {/* Active Probability Branches */}
            <div className="bg-black/30 border border-zinc-900/60 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Converging Paths</span>
                <span className="text-[10px] font-mono text-lime-400 bg-lime-950/40 px-1 py-0.2 rounded border border-lime-900/30">
                  N: {branches} branches
                </span>
              </div>
              <input 
                type="range"
                min="1"
                max="1000"
                step="1"
                value={branches}
                onChange={(e) => {
                  setBranches(parseInt(e.target.value));
                  if (Math.random() < 0.08) {
                    addLog(`Multi-timeline probability field crossed at ${e.target.value} pathways`, 'info');
                  }
                }}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#84cc16]"
              />
              <div className="flex justify-between text-[8px] text-zinc-600 font-mono">
                <span>N=1 COHERENT SINGLE PATH</span>
                <span>N=1000 CHAOTIC BRANCHING</span>
              </div>
            </div>

            {/* Parity Status Display Box */}
            <div className={`border p-3 rounded-lg space-y-1 ${
              parityHealth > 85 
                ? 'bg-emerald-950/10 border-emerald-900/40' 
                : parityHealth > 50 
                  ? 'bg-amber-950/10 border-amber-900/40' 
                  : 'bg-red-950/15 border-red-900/40'
            }`}>
              <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase">
                <span className="text-zinc-400">STATUS ALIGNMENT:</span>
                <span style={{ color: parityHealth > 85 ? '#34d399' : parityHealth > 50 ? '#fbbf24' : '#f87171' }}>
                  {parityHealth > 85 ? 'COHERENT' : parityHealth > 50 ? 'DISSIPATIVE' : 'CRITICAL SHIFT'}
                </span>
              </div>
              <p className="text-[8px] font-mono text-zinc-500 uppercase leading-relaxed mt-1">
                {parityHealth > 85 
                  ? "* Unified somatic-timeline resonance stabilized. Mathematical density is optimal." 
                  : parityHealth >= 50 
                    ? "* Warning: high dimensional drift has decoupled perfect parity validation metrics." 
                    : "* Critical failure: Reality divergence hazard! Deploy Somatic Anchor or Recalibrate now."}
              </p>
            </div>
          </div>

          <div className="bg-[#030509] border border-zinc-900 p-2 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-500 uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${systemLocked ? 'bg-emerald-500' : 'bg-red-500 animate-ping'}`} />
                <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${systemLocked ? 'bg-emerald-500' : 'bg-red-500'}`} />
              </span>
              <span>STATE: {systemLocked ? "DAMP LOCK" : "STOCHASTIC NOISE"}</span>
            </div>
            <span className="text-[8px] text-zinc-600 font-mono uppercase">MAEIOUR v1.08</span>
          </div>
        </div>
      </div>

      {/* --- RECONCILIATIVE CLI & SOVEREIGN TELEMETRY FEEDBACK --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* BRIDGE INTERACTIVE CONSOLE TERMINAL (5/12 cols) */}
        <div className="md:col-span-5 bg-[#030508] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between h-[250px]">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#39ff14] flex items-center gap-1.5">
              <Terminal className="h-4 w-4 text-[#39ff14] animate-pulse" />
              Sovereign Bridge Command Line
            </span>
            <span className="text-[9px] text-zinc-500 font-mono uppercase">Live Audited Logs</span>
          </div>

          {/* Log Window */}
          <div className="flex-grow overflow-y-auto font-mono text-[10px] space-y-1 mb-3 scrollbar-thin scrollbar-thumb-zinc-800 pr-1">
            {terminalLogs.map((log, index) => (
              <div 
                key={index}
                style={{
                  color: log.type === 'success' ? '#39ff14' : log.type === 'warning' ? '#fbbf24' : log.type === 'error' ? '#ef4444' : '#22d3ee'
                }}
                className="leading-tight text-justify font-mono uppercase"
              >
                &gt; {log.text}
              </div>
            ))}
          </div>

          {/* Interactive Shell Input Form */}
          <form onSubmit={handleCommandSubmit} className="flex gap-2">
            <span className="font-mono text-[10px] text-zinc-500 self-center uppercase">usr@maeiour:~$</span>
            <input 
              role="textbox"
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              placeholder="Inject command... (e.g., /anchor, /recalibrate, /help)"
              className="flex-grow bg-black border border-zinc-900/60 rounded px-2.5 py-1 text-[10px] font-mono text-[#39ff14] placeholder-[#39ff14]/30 focus:outline-none focus:border-[#39ff14]/70 uppercase"
            />
            <button 
              type="submit"
              className="px-3 py-1 bg-[#122b16] hover:bg-[#1a3d20] border border-emerald-800 text-[#39ff14] font-mono text-[10px] uppercase font-bold rounded transition-colors"
            >
              Run
            </button>
          </form>
        </div>

        {/* --- CHAPTER 3 CROSSOVER: MAEIOUR AUTONOMOUS PLAYBOOK SIMULATOR (7/12 cols) --- */}
        <div className="md:col-span-7 bg-[#05080c] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#84cc16]/5 blur-2xl rounded-full pointer-events-none" />
          
          <div className="space-y-4">
            {/* Header branding */}
            <div className="border-b border-zinc-900 pb-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="p-1 px-1.5 rounded bg-lime-950 border border-lime-800 text-[8px] font-black text-lime-400 font-mono tracking-widest uppercase">
                  PLAYBOOK SIMULATOR v1.12
                </span>
                <span className="text-[10px] font-mono font-black text-zinc-100 uppercase tracking-widest">
                  Autonomous Builder Continuum
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-mono text-zinc-500 uppercase">AUTOPILOT:</span>
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoPilotActive(prev => !prev);
                    addLog(`Autopilot continuum state changed to: ${!isAutoPilotActive ? "ACTIVE" : "SUSPENDED"}`);
                  }}
                  className={`relative inline-flex h-4 w-9 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isAutoPilotActive ? 'bg-lime-500' : 'bg-zinc-800'}`}
                >
                  <span className={`pointer-events-none inline-block h-3 w-3 transform rounded-full bg-black shadow ring-0 transition duration-200 ease-in-out ${isAutoPilotActive ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </div>

            {/* Scorecard credits and active operators widget */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-black/60 border border-zinc-900 rounded-lg p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Coherence Credits</p>
                  <p className="text-sm font-black font-mono text-[#fbbf24] mt-0.5 flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-[#fbbf24] animate-pulse" />
                    {coherenceCredits} Cr
                  </p>
                </div>
                <div className="text-[8px] text-zinc-600 font-mono text-right font-bold uppercase leading-none">
                  Yield Factor:<br />
                  <span className="text-lime-400">
                    +{(nodes.reduce((sum, n) => sum + n.activeNodes, 0) * (departments.rd * 1.4 + departments.webdev * 1.1) * 0.06).toFixed(1)}/Tick
                  </span>
                </div>
              </div>

              <div className="bg-black/60 border border-zinc-900 rounded-lg p-2.5 flex flex-col justify-between">
                <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Active Formula Synergist</p>
                <div className="flex items-center justify-between gap-1.5 mt-0.5">
                  <span className="text-[10px] font-bold font-mono text-cyan-400 bg-cyan-950/20 px-1.5 py-0.5 border border-cyan-900/30 rounded uppercase tracking-wider">
                    {currentCombo}
                  </span>
                  <button
                    type="button"
                    onClick={triggerManualFormula}
                    className="px-2 py-0.5 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900 border border-cyan-800 text-[8px] font-mono uppercase font-bold rounded transition-colors"
                  >
                    Formulate (-40 Cr)
                  </button>
                </div>
              </div>
            </div>

            {/* Philosophy block alignment */}
            <div className="bg-[#030508]/80 border border-zinc-900/80 p-2.5 rounded-lg space-y-1">
              <div className="text-[9px] font-bold font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                <Heart className="h-3 w-3 text-red-500 fill-red-500" />
                To Take Matters into No One's Hands ⇹ Be Dear to Each Other from All
              </div>
              <p className="text-[9px] font-mono text-zinc-500 leading-normal text-justify uppercase">
                {lastAutoAction}
              </p>
            </div>

            {/* TWO WORKSPACE PRESETS (Tabs) */}
            <div className="bg-black/40 border border-zinc-900 rounded-lg p-3 space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                  Workspace Spectrum calibration
                </span>
                <span className="text-[8px] font-mono text-zinc-600 uppercase">Adjust operator ratios & mitigate leakage</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Panel A: Mitigation scores (Against Losses) */}
                <div className="space-y-2">
                  <span className="text-[9px] font-extrabold font-mono text-red-400 uppercase tracking-wider block">
                    Mitigating Interdependence Loss Deltas:
                  </span>
                  <div className="space-y-1.5">
                    {/* Chapter 1 loss */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[8px] font-mono">
                        <span className="text-zinc-400">CH 1 Matter Alignment (mar)</span>
                        <span className="text-red-400 font-bold">{(losses.mar).toFixed(2)}%</span>
                      </div>
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-900">
                        <div className="bg-cyan-500 h-full transition-all duration-300" style={{ width: `${100 + losses.mar * 10}%` }} />
                      </div>
                    </div>
                    {/* Chapter 2 loss */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[8px] font-mono">
                        <span className="text-zinc-400">CH 2 Energy Reciprocity (mer)</span>
                        <span className="text-red-400 font-bold">{(losses.mer).toFixed(3)} rad</span>
                      </div>
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-900">
                        <div className="bg-cyan-500 h-full transition-all duration-300" style={{ width: `${100 + losses.mer * 500}%` }} />
                      </div>
                    </div>
                    {/* Chapter 4 loss */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[8px] font-mono">
                        <span className="text-zinc-400">CH 4 Organizational Law (mor)</span>
                        <span className="text-red-400 font-bold">{(losses.mor).toFixed(2)}%</span>
                      </div>
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-900">
                        <div className="bg-cyan-500 h-full transition-all duration-300" style={{ width: `${100 + losses.mor * 6}%` }} />
                      </div>
                    </div>
                    {/* Chapter 5 loss */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[8px] font-mono">
                        <span className="text-zinc-400">CH 5 User Experience (mur)</span>
                        <span className="text-red-400 font-bold">{(losses.mur).toFixed(2)}%</span>
                      </div>
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-900">
                        <div className="bg-cyan-500 h-full transition-all duration-300" style={{ width: `${100 + losses.mur * 5}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel B: Global Deployment Active Nodes */}
                <div className="space-y-2">
                  <span className="text-[9px] font-extrabold font-mono text-lime-400 uppercase tracking-wider block">
                    Deploy Active Nodes (PDF Startup Playbook):
                  </span>
                  
                  <div className="overflow-y-auto max-h-[110px] space-y-1.5 pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                    {nodes.map((node) => (
                      <div key={node.id} className="bg-black/50 border border-zinc-900/60 p-1.5 rounded flex items-center justify-between text-[9px] font-mono">
                        <div>
                          <p className="text-zinc-300 font-bold uppercase">{node.country}</p>
                          <p className="text-[8px] text-zinc-500">Playbook Startups Count: {node.startups}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-cyan-400 bg-cyan-950/20 px-1 py-0.2 rounded text-[8px] font-black">
                            {node.activeNodes} Active
                          </span>
                          <button
                            type="button"
                            onClick={() => deployNodeInCountry(node.id)}
                            className="bg-lime-950/30 text-lime-400 hover:bg-lime-900 hover:text-black border border-lime-800/60 text-[8px] font-bold px-1.5 py-0.5 rounded transition-colors"
                          >
                            + Deploy (120)
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Department Calibration Ratios Slider Section */}
            <div className="bg-[#03060b] border border-zinc-900 rounded-lg p-2.5">
              <span className="text-[8px] font-mono font-bold text-zinc-500 uppercase tracking-widest block mb-2">
                III. Six-Department Calibration Ledger (Workforce Allocations)
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {[
                  { key: 'rd', label: 'R&D/Tech' },
                  { key: 'finance', label: 'Finance' },
                  { key: 'management', label: 'MGMT' },
                  { key: 'marketing', label: 'Marketing' },
                  { key: 'sales', label: 'Sales' },
                  { key: 'webdev', label: 'WebDev' }
                ].map((dept) => (
                  <div key={dept.key} className="bg-black/35 border border-zinc-900 p-1 rounded text-center">
                    <p className="text-[7px] font-mono text-zinc-500 uppercase truncate font-bold">{dept.label}</p>
                    <p className="text-[10px] font-bold font-mono text-cyan-400 mt-0.5">
                      {departments[dept.key as keyof typeof departments]}%
                    </p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <button
                        type="button"
                        onClick={() => adjustDepartment(dept.key as any, false)}
                        className="text-[9px] hover:text-red-400 bg-zinc-950 px-1 rounded border border-zinc-800"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustDepartment(dept.key as any, true)}
                        className="text-[9px] hover:text-lime-400 bg-zinc-950 px-1 rounded border border-zinc-800"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-900 mt-3">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#84cc16]">
              <Compass className="h-3.5 w-3.5 text-lime-400 animate-spin" style={{ animationDuration: '10s' }} />
              <span className="uppercase">Unconditioned symmetric protocols reducing loss-coefficients to zero offline</span>
            </div>

            {/* Simulated Surrender Authority Trigger Interaction */}
            <div className="flex items-center gap-2">
              {isDecentralizing && (
                <div className="w-16 bg-zinc-900 h-1.5 rounded-full overflow-hidden self-center border border-zinc-800">
                  <div className="bg-lime-500 h-full transition-all" style={{ width: `${rebalanceProgress}%` }} />
                </div>
              )}
              <button
                type="button"
                onClick={triggerDecentralizedAutonomy}
                disabled={isDecentralizing}
                className="px-3.5 py-1.5 bg-gradient-to-r from-lime-950/40 to-lime-900/40 hover:from-lime-900/60 hover:to-lime-800/60 border border-lime-800/80 text-lime-400 font-mono text-[10px] uppercase font-black tracking-wider rounded-lg transition-all shadow-md flex items-center gap-1.5 disabled:opacity-50"
              >
                <Unlock className="h-3.5 w-3.5" /> 
                {isDecentralizing ? `REBALANCING... ${rebalanceProgress}%` : `Take Matters Into No One's Hands`}
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
