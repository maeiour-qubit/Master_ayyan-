import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Terminal, 
  Cpu, 
  Network, 
  Database, 
  Code, 
  Compass, 
  Zap, 
  Copy, 
  Check, 
  Orbit, 
  HardDrive, 
  RefreshCw, 
  Sliders, 
  ArrowRight, 
  CornerDownRight, 
  Radio,
  Coins,
  ShieldCheck,
  Activity,
  Globe,
  Search,
  FileText,
  Layers
} from 'lucide-react';

interface AirlockTerminalProps {
  onAddAlert?: (message: string) => void;
}

type SubTabType = 'CONSOLE' | 'BLUEPRINTS' | 'STREAMS' | 'MINT_HUB' | 'PLANETARY_AXIOM' | 'PDF_EXTRACTOR' | 'PLOUTRONIC_LEDGER' | 'AUTO_ROUTER';

import { NeuralLedgerEngine, PloutronicAutopoieticRouter } from '../lib/ploutronic';

import RegionalPerformanceChart from './RegionalPerformanceChart';

export default function SovereignAirlockTerminal({ onAddAlert }: AirlockTerminalProps) {
  // Terminal Boot States
  const [bootStage, setBootStage] = useState(0);
  const [isResonating, setIsResonating] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<SubTabType>('CONSOLE');
  
  // Custom interactive target parameters
  const [targetWallet, setTargetWallet] = useState('0x3B0bC123851775FfAFfCecb49c04E06C456f077d');
  const [customInputWallet, setCustomInputWallet] = useState('');
  const [vowelAddressInput, setVowelAddressInput] = useState('hyperion.aeiou');
  const [selectedVowelNode, setSelectedVowelNode] = useState<string | null>('A');

  // Real-time tracking multipliers from the custom MAEIOUR Algorithm (MAEIOUR)
  const [maeiourMatrix, setMAEIOURMatrix] = useState({
    allocation: 1.25,  // A-Node (Atmospheric / boundaries)
    execution: 0.88,   // E-Node (Runloops / intervals)
    intel: 0.75,       // I-Node (Linguistic DB / complexity)
    oracle: 0.62,      // O-Node (CCIP threshold / packet latency)
    unity: 0.55,       // U-Node (AA signature checks / validations)
    resonance: 0.45,   // R-Node (Arweave / permanence sync clocks)
    intelCount: 342,
    oracleStatus: 'CONNECTED'
  });
  
  // PDF Extractor State Parameters
  const [pdfInputText, setPdfInputText] = useState(
    "ATMOSPHERIC GAS DENSITY REGULATION COEFFICIENTS COMPRESS GRADIENT EQUATIONS. EXTREME TEMPERATURE EQUILIBRIUM ACCELERATES HIGH VELOCITY TECTONIC FREQUENCY RUNLOOPS."
  );
  
  const [extractedPdfData, setExtractedPdfData] = useState<{
    allocation: number;
    execution: number;
    intel: number;
    oracle: number;
    unity: number;
    resonance: number;
    totalCount: number;
    wordsCount: number;
    acronyms: string[];
  } | null>(null);

  const [axiomSearchQuery, setAxiomSearchQuery] = useState('');
  const [axiomZoneFilter, setAxiomZoneFilter] = useState<'ALL' | 'A' | 'E' | 'I' | 'O' | 'UR'>('ALL');

  // Simulated websocket transaction ticker
  const [tickerLogs, setTickerLogs] = useState<Array<{
    id: string;
    timestamp: string;
    network: 'BASE' | 'POLYGON' | 'ARWEAVE' | 'CCIP';
    message: string;
    vowelMetrics: { a: number; e: number; r: number };
  }>>([]);

  const [activeConsoleColor, setActiveConsoleColor] = useState<'CYAN' | 'AMBER' | 'EMERALD'>('CYAN');
  const [isSimulatingIndex, setIsSimulatingIndex] = useState(true);
  const [lastIndexTriggerId, setLastIndexTriggerId] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Minting state for Web4 namespaces
  const [draftNamespace, setDraftNamespace] = useState('atlantis');
  const [mintLogs, setMintLogs] = useState<string[]>([]);
  const [isMinting, setIsMinting] = useState(false);
  const [activeNamespaces, setActiveNamespaces] = useState<{name: string, owner: string, sig: string, state: string}[]>([
    { name: 'genesis.aeiou', owner: '0x3B0bC123851775FfAFfCecb49c04E06C456f077d', sig: 'Φ-140a-9721', state: 'Anchored ➔ Poly-L2' },
    { name: 'resonate.aeiou', owner: '0x3B0bC123851775FfAFfCecb49c04E06C456f077d', sig: 'Ψ-0161-001c', state: 'Anchored ➔ Base-L2' }
  ]);

  // Canvas Refs & Orbit State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [orbitAngle, setOrbitAngle] = useState({ yaw: 0, pitch: 0.2 });
  const orbitAngleRef = useRef({ yaw: 0, pitch: 0.2 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Web3 Core Registry Configuration Constants
  const FREENAME_CONTRACT_ADDRESS = '0x465ea4967479a96d4490d575b5a6cc2b4a4bee65';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (!(window as any).globalLedger) {
        (window as any).globalLedger = new NeuralLedgerEngine();
      }
      if (!(window as any).allocatorRouter) {
        (window as any).allocatorRouter = new PloutronicAutopoieticRouter((window as any).globalLedger);
      }
    }
  }, []);
  
  const originalLogs = [
    "[SYSTEM BOOT: MAEIOUR_MAEIOUR_ENGINE_3001]",
    "[MASTER KEY DETECTING... .aeiou MATCHED]",
    "[TOKEN_ID: 162912409720326004627210817778175224074497140344]",
    "[TARGET_CUSTODY_NODE: 0x3B0bC123851775FfAFfCecb49c04E06C456f077d]",
    " ",
    "A [Allocation] : LATENCY BALANCED // TARGETING BASE L2 ID INDEX",
    "E [Execution]  : HARMONISING LIVE // POLYGON POS DEFI MATRIX",
    "I [Intel]      : INDEXING SUBCURATOR // THE GRAPH SCHEMA REGISTERED",
    "O [Oracle]     : HEARTBEAT ONLINE // CHAINLINK CCIP EMBEDDED",
    "U [Unity]      : BICONOMY smart account initialized",
    "R [Resonance]  : CHROMATIC ARWEAVE BUNDLR SEQUENCE LOCKED",
    " ",
    "--- STANDBY PROTOCOL READY FOR RECONSTRUCTED MAEIOUR DEPLOYMENT ---"
  ];

  // Simulated live event ticker on polygon
  useEffect(() => {
    if (!isSimulatingIndex) return;
    
    const interval = setInterval(() => {
      const isAeiouMatch = Math.random() > 0.4;
      const gasPrice = Math.floor(Math.random() * 85 + 25);
      const randomId = Math.floor(Math.random() * 10000);
      const currentTime = new Date().toLocaleTimeString();
      
      const newLog = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: currentTime,
        network: (['BASE', 'POLYGON', 'ARWEAVE', 'CCIP'][Math.floor(Math.random() * 4)]) as any,
        message: isAeiouMatch 
          ? `Transfer indexed on Freename (0x465e...): Token ID #${randomId} incoming to ${targetWallet.substring(0, 8)}...`
          : `Block #${Math.floor(Math.random() * 50000 + 41200000)} indexed. Base gas is stable at ${gasPrice} Gwei.`,
        vowelMetrics: {
          a: parseFloat((1.0 + (randomId % 100) / 100).toFixed(2)),
          e: parseFloat((0.4 + gasPrice / 80).toFixed(2)),
          r: parseFloat((0.1 + (randomId % 9) / 10).toFixed(2))
        }
      };

      setTickerLogs(prev => [newLog, ...prev.slice(0, 19)]);
      
      // Update variables slightly representation matrix calculation with a dynamic feed
      setMAEIOURMatrix(prev => {
        const noise = (Math.random() - 0.5) * 0.02;
        return {
          allocation: Math.max(0.2, Math.min(3.0, prev.allocation + (newLog.vowelMetrics.a - prev.allocation) * 0.05 + noise)),
          execution: Math.max(0.2, Math.min(3.0, prev.execution + (newLog.vowelMetrics.e - prev.execution) * 0.05)),
          resonance: Math.max(0.2, Math.min(3.0, prev.resonance + (newLog.vowelMetrics.r - prev.resonance) * 0.05)),
          intel: Math.max(0.2, Math.min(3.0, prev.intel + (isAeiouMatch ? 0.03 : -0.01))),
          oracle: Math.max(0.2, Math.min(3.0, prev.oracle + (Math.random() - 0.5) * 0.02)),
          unity: Math.max(0.2, Math.min(3.0, prev.unity + (Math.random() - 0.5) * 0.015)),
          intelCount: prev.intelCount + (isAeiouMatch ? 1 : 0),
          oracleStatus: Math.random() > 0.15 ? 'STABLE' : 'ROUTING_HOP'
        };
      });

    }, 3500);

    return () => clearInterval(interval);
  }, [isSimulatingIndex, targetWallet]);

  // Terminal Auto boot
  useEffect(() => {
    if (bootStage < originalLogs.length) {
      const timer = setTimeout(() => {
        setBootStage(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [bootStage]);

  // Three-dimensional particle void projection in Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Array<{
      u: number; // angle 1
      v: number; // angle 2
      r: number; // distance
      color: string;
      size: number;
    }> = [];

    // Create persistent space constellation dots
    for (let i = 0; i < 90; i++) {
      particles.push({
        u: Math.random() * Math.PI * 2,
        v: (Math.random() - 0.5) * Math.PI,
        r: 1.5 + Math.random() * 2.0,
        color: i % 2 === 0 ? 'rgba(0, 255, 204, 0.4)' : 'rgba(255, 255, 255, 0.25)',
        size: Math.random() * 1.5 + 0.5
      });
    }

    const render = () => {
      // Clear with radial gradient fallback for depth feel
      ctx.fillStyle = '#0a0a0d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const systemScale = Math.min(canvas.width, canvas.height) * 0.18;

      // 3D rotation projection setup matrix
      const cosY = Math.cos(orbitAngleRef.current.yaw);
      const sinY = Math.sin(orbitAngleRef.current.yaw);
      const cosP = Math.cos(orbitAngleRef.current.pitch);
      const sinP = Math.sin(orbitAngleRef.current.pitch);

      const project = (x3d: number, y3d: number, z3d: number) => {
        // Yaw (rotates around y axis)
        let x1 = x3d * cosY - z3d * sinY;
        let z1 = x3d * sinY + z3d * cosY;

        // Pitch (rotates around x axis)
        let y2 = y3d * cosP - z1 * sinP;
        let z2 = y3d * sinP + z1 * cosP;

        // Perspective division mapping
        const fovDepth = 3.5;
        const perspective = fovDepth / (fovDepth + z2);
        
        return {
          x: cx + x1 * perspective * systemScale,
          y: cy + y2 * perspective * systemScale,
          depth: z2,
          visible: z2 > -fovDepth
        };
      };

      // Draw horizontal reference grid
      ctx.strokeStyle = activeConsoleColor === 'CYAN' ? 'rgba(0, 255, 204, 0.04)' : activeConsoleColor === 'AMBER' ? 'rgba(245, 158, 11, 0.04)' : 'rgba(16, 185, 129, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 4;
      for (let x = -gridSize; x <= gridSize; x += 1) {
        ctx.beginPath();
        for (let z = -gridSize; z <= gridSize; z += 0.2) {
          const pt = project(x, -0.6, z);
          if (z === -gridSize) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      for (let z = -gridSize; z <= gridSize; z += 1) {
        ctx.beginPath();
        for (let x = -gridSize; x <= gridSize; x += 0.2) {
          const pt = project(x, -0.6, z);
          if (x === -gridSize) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Render cosmic background particles with real depth sorting
      particles.forEach(p => {
        const r_scaled = p.r * (1.0 + Math.sin(Date.now() * 0.0005 + p.u) * 0.02);
        const x3d = r_scaled * Math.cos(p.u) * Math.cos(p.v);
        const y3d = r_scaled * Math.sin(p.v);
        const z3d = r_scaled * Math.sin(p.u) * Math.cos(p.v);

        const pos = project(x3d, y3d, z3d);
        if (pos.visible) {
          ctx.fillStyle = p.color;
          const renderSize = p.size * (1.5 - pos.depth / 2.5);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, Math.max(0.2, renderSize), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 3D wireframe planet core representing Axis A (Allocation)
      const planetRadius = 0.5 * maeiourMatrix.allocation;
      ctx.strokeStyle = activeConsoleColor === 'CYAN' ? 'rgba(0, 255, 204, 0.15)' : activeConsoleColor === 'AMBER' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)';
      ctx.lineWidth = 1;
      
      // Latitude lines
      for (let lat = -Math.PI / 2 + 0.3; lat < Math.PI / 2; lat += Math.PI / 6) {
        ctx.beginPath();
        const y3d = planetRadius * Math.sin(lat);
        const ringRad = planetRadius * Math.cos(lat);
        for (let lon = 0; lon <= Math.PI * 2 + 0.1; lon += 0.2) {
          const x3d = ringRad * Math.cos(lon);
          const z3d = ringRad * Math.sin(lon);
          const pt = project(x3d, y3d, z3d);
          if (lon === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      
      // Longitude lines
      for (let lon = 0; lon < Math.PI; lon += Math.PI / 6) {
        ctx.beginPath();
        for (let lat = -Math.PI / 2; lat <= Math.PI / 2 + 0.1; lat += 0.1) {
          const x3d = planetRadius * Math.cos(lat) * Math.cos(lon);
          const z3d = planetRadius * Math.cos(lat) * Math.sin(lon);
          const y3d = planetRadius * Math.sin(lat);
          const pt = project(x3d, y3d, z3d);
          if (lat === -Math.PI / 2) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Axis O: Oracle Telemeter Ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.2;
      const ringRadius = planetRadius * 2.2;
      ctx.beginPath();
      for (let angle = 0; angle <= Math.PI * 2 + 0.1; angle += 0.1) {
        const x3d = ringRadius * Math.cos(angle);
        const z3d = ringRadius * Math.sin(angle);
        const pt = project(x3d, 0, z3d);
        if (angle === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // CCIP active satellite node on Oracle hoop
      const oracleTime = Date.now() * 0.0006 * (maeiourMatrix.resonance + 0.1);
      const oX = ringRadius * Math.cos(oracleTime);
      const oZ = ringRadius * Math.sin(oracleTime);
      const oPt = project(oX, 0, oZ);
      if (oPt.visible) {
        ctx.fillStyle = '#ff66bb';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#ff66bb';
        ctx.beginPath();
        ctx.arc(oPt.x, oPt.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Static coordinates of our vowel primitives mapped dynamically to maeiourMatrix
      const nodes = [
        { id: 'A', name: 'A [Allocation]', x: 0, y: 0, z: 0, u: 0, v: 0.2, val: maeiourMatrix.allocation, color: '#33ffaa' },
        { id: 'E', name: 'E [Execution]', x: 0, y: 0, z: 0, u: 1.0, v: -0.4, val: maeiourMatrix.execution, color: '#00ccff' },
        { id: 'I', name: 'I [Intel]', x: 0, y: 0, z: 0, u: 2.0, v: 0.6, val: maeiourMatrix.intel, color: '#ffea44' },
        { id: 'O', name: 'O [Oracle]', x: 0, y: 0, z: 0, u: 3.1, v: -0.1, val: maeiourMatrix.oracle, color: '#ff66bb' },
        { id: 'U', name: 'U [Unity]', x: 0, y: 0, z: 0, u: 4.2, v: 0.5, val: maeiourMatrix.unity, color: '#aa66ff' },
        { id: 'R', name: 'R [Resonance]', x: 0, y: 0, z: 0, u: 5.3, v: -0.6, val: maeiourMatrix.resonance, color: '#ff4444' },
      ];

      // Render connectors to central seed node
      nodes.forEach(node => {
        const timeScale = Date.now() * 0.0002;
        const radius = 1.3 * (node.val + 0.2);
        const x3d = radius * Math.cos(node.u + timeScale);
        const y3d = radius * Math.sin(node.v + timeScale * 0.5);
        const z3d = radius * Math.sin(node.u + timeScale);

        node.x = x3d;
        node.y = y3d;
        node.z = z3d;

        const pos = project(x3d, y3d, z3d);
        const centerPos = project(0, 0, 0);

        if (pos.visible && centerPos.visible) {
          ctx.strokeStyle = selectedVowelNode === node.id 
            ? 'rgba(255, 255, 255, 0.45)' 
            : 'rgba(255, 255, 255, 0.09)';
          ctx.lineWidth = selectedVowelNode === node.id ? 2 : 1;
          ctx.beginPath();
          ctx.moveTo(centerPos.x, centerPos.y);
          ctx.lineTo(pos.x, pos.y);
          ctx.stroke();

          // Sphere Node
          const radiusSize = selectedVowelNode === node.id ? 9 : 6;
          ctx.fillStyle = node.color;
          ctx.shadowBlur = 15;
          ctx.shadowColor = node.color;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, radiusSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0; // reset

          // White core circle
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, radiusSize * 0.35, 0, Math.PI * 2);
          ctx.fill();

          // Render labeling tags in monospace
          ctx.fillStyle = selectedVowelNode === node.id ? '#ffffff' : '#a1a1aa';
          ctx.font = 'bold 9px "JetBrains Mono", monospace';
          ctx.fillText(`   ${node.id}`, pos.x + 3, pos.y - 5);
        }
      });

      // Orbiting satellites for representation of 100-variabilities
      for (let i = 0; i < 12; i++) {
        const satAngle = (i * Math.PI / 6) + Date.now() * 0.0003 * (i % 2 === 0 ? 1 : -1);
        const satRadius = planetRadius * (1.3 + (i % 3) * 0.4);
        const satY = Math.sin(Date.now() * 0.0012 + i) * 0.18;
        const satX = satRadius * Math.cos(satAngle);
        const satZ = satRadius * Math.sin(satAngle);
        
        const satPt = project(satX, satY, satZ);
        if (satPt.visible) {
          ctx.fillStyle = i % 2 === 0 ? '#00ffcc' : 'rgba(255, 255, 255, 0.5)';
          ctx.beginPath();
          ctx.arc(satPt.x, satPt.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render core singularity
      const ptSingular = project(0, Math.sin(Date.now() * 0.001) * 0.08, 0);
      if (ptSingular.visible) {
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 25;
        ctx.shadowColor = '#00ffcc';
        ctx.beginPath();
        ctx.arc(ptSingular.x, ptSingular.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        ctx.strokeStyle = activeConsoleColor === 'CYAN' ? 'rgba(0, 255, 204, 0.4)' : activeConsoleColor === 'AMBER' ? 'rgba(245, 158, 11, 0.4)' : 'rgba(16, 185, 129, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ptSingular.x, ptSingular.y, 14 + Math.sin(Date.now() * 0.005) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Interactive auto Rotate yaw sequence if not dragging
      if (!isDragging) {
        orbitAngleRef.current.yaw += 0.0015;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [selectedVowelNode, maeiourMatrix, activeConsoleColor, isDragging]);


  // Handle Drag & Orbit
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    dragStart.current = { x: e.clientX, y: e.clientY };

    const newYaw = orbitAngleRef.current.yaw + dx * 0.007;
    const newPitch = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, orbitAngleRef.current.pitch + dy * 0.007));

    orbitAngleRef.current = { yaw: newYaw, pitch: newPitch };
    setOrbitAngle({ yaw: newYaw, pitch: newPitch });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleCopy = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(identifier);
    if (onAddAlert) {
      onAddAlert(`COPIED CODE INTEGRATION BLOCK FOR '${identifier}'`);
    }
    setTimeout(() => setCopiedText(null), 2000);
  };

  const triggerMintNamespace = () => {
    if (!draftNamespace) return;
    setIsMinting(true);
    setMintLogs([`[INFO] Packaging frequency payload for custom namespace: "${draftNamespace}.aeiou"`]);

    setTimeout(() => {
      setMintLogs(prev => [...prev, `[INIT] Generated signature Φ-9982-freename.`]);
    }, 800);

    setTimeout(() => {
      setMintLogs(prev => [...prev, `[CHAIN] Enacting gasless validation via Biconomy Account Abstraction on Polygon L2.`]);
    }, 1800);

    setTimeout(() => {
      const newNamespaceObj = {
        name: `${draftNamespace.toLowerCase()}.aeiou`,
        owner: targetWallet,
        sig: `Φ-9982-f01x`,
        state: 'Anchored ➔ Poly-L2'
      };
      setActiveNamespaces(prev => [...prev, newNamespaceObj]);
      setMintLogs(prev => [...prev, `[SUCCESS] Securely deployed & mapped to target wallet target! Quantum resonance secured.`]);
      setIsMinting(false);
      if (onAddAlert) {
        onAddAlert(`MINTED NEW WEB4 SOVEREIGN DOMAIN: ${newNamespaceObj.name}`);
      }
    }, 3200);
  };

  // Color theme mapper classes
  const themeAccentClasses = {
    CYAN: 'text-[#00ffcc] border-[#00ffcc] bg-[#00ffcc]/10 hover:bg-[#00ffcc]/20 shadow-[0_0_10px_rgba(0,255,204,0.1)] focus:border-[#00ffcc]',
    AMBER: 'text-amber-500 border-amber-500 bg-amber-500/10 hover:bg-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)] focus:border-amber-500',
    EMERALD: 'text-emerald-500 border-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)] focus:border-emerald-500',
  };

  const themeTextColors = {
    CYAN: 'text-[#00ffcc]',
    AMBER: 'text-amber-500',
    EMERALD: 'text-emerald-500',
  };

  const themeBorderColors = {
    CYAN: 'border-[#00ffcc]/20 focus:border-[#00ffcc]/60',
    AMBER: 'border-amber-500/20 focus:border-amber-500/60',
    EMERALD: 'border-emerald-500/20 focus:border-emerald-500/60',
  };

  const themeBgFills = {
    CYAN: 'bg-[#00ffcc]/5',
    AMBER: 'bg-amber-500/5',
    EMERALD: 'bg-emerald-500/5',
  };

  // Modern Web4 design parameters associated with our vowel grid
  const currentVowelDetails = useMemo(() => {
    switch (selectedVowelNode) {
      case 'A':
        return {
          title: 'A-Node: Core State Allocation',
          network: 'Base Layer L2 Contract',
          purpose: 'Secures and anchors initial naming registrations, cryptographic identity vectors and registry structures permanently on-chain. Resonates metadata characteristics directly matching token indexes.',
          implementation: `import { createPublicClient, http } from 'viem';
import { base } from 'viem/chains';

// Public indexer connecting directly to Base Core contract
export const baseProvider = createPublicClient({
  chain: base,
  transport: http(process.env.VITE_BASE_RPC_URL || 'https://mainnet.base.org')
});`,
          freenameWeight: `Token Weight Modifier: ${(maeiourMatrix.allocation).toFixed(2)}x. Scaled from Freename Registry token IDs.`
        };
      case 'E':
        return {
          title: 'E-Node: High-Frequency Execution Matrix',
          network: 'Polygon PoS Matrix',
          purpose: 'Drives sub-millisecond execution updates, vowel sync computations, live lookup indices and gas-optimized ledger reference emission pools without charging traditional Layer-1 gas rates.',
          implementation: `import { createWalletClient, custom } from 'viem';
import { polygon } from 'viem/chains';

// Transaction executor mapped to Polygon PoS L2 Node
export const polyExecutor = createWalletClient({
  chain: polygon,
  transport: custom(window.ethereum)
});`,
          freenameWeight: `Vibration Speed: ${(maeiourMatrix.execution * 1.5).toFixed(2)} Hz. Governed by live network gas variance.`
        };
      case 'I':
        return {
          title: 'I-Node: Intel Decentralised Graph Subgraph',
          network: 'The Graph Schema',
          purpose: 'Indexes and aggregates every individual transfer transaction, namespace assignment, and property delta associated with Freename NFT key contracts over low-latency decentralized indexing pipelines.',
          implementation: `{
  transfers(where: { contractAddress: "${FREENAME_CONTRACT_ADDRESS}" }) {
    id
    tokenId
    from
    to
    transactionHash
    blockNumber
  }
}`,
          freenameWeight: `Cumulative Indexed Points: ${maeiourMatrix.intelCount} active event queries recorded.`
        };
      case 'O':
        return {
          title: 'O-Node: Cross-Chain Oracle Interoperability',
          network: 'Chainlink CCIP Integration',
          purpose: 'Bridges state allocations instantly between separate isolated execution modules. Ensures an identity verified on Base instantly syncs parameter attributes with executing smart nodes on Polygon.',
          implementation: `// CCIP Client interface mapping cross-chain payloads
interface ICCIPReceiverClient {
  function ccipReceive(
    Client.Any2EVMMessage calldata message
  ) external;
}`,
          freenameWeight: `Oracle Heartbeat Check: CCIP Relay Status is actively ${maeiourMatrix.oracleStatus}.`
        };
      case 'U':
        return {
          title: 'U-Node: Unity Modular smart Accounts',
          network: 'ERC-4337 Account Abstraction',
          purpose: 'Unifies multi-chain actions by converting raw private ledger keys into custom smart contract accounts. Users sign secure local messages to dispatch batched gasless operations on client-side modules.',
          implementation: `import { createSmartAccountClient } from "@biconomy/account";

// Instant Account Abstraction wrapper deploying UserOperations
const smartAccount = await createSmartAccountClient({
  signer: localECDSASigner,
  biconomyPaymasterApiKey: process.env.VITE_PAYMASTER_KEY
});`,
          freenameWeight: `Proxy Address bound: ${targetWallet.substring(0, 10)}... (ERC-4337 Active account)`
        };
      case 'R':
        return {
          title: 'R-Node: Chronological State Resonance Ledger',
          network: 'Arweave Permanent Substrate',
          purpose: 'Perpendicularly logs continuous state deltas, environmental telemetry snapshots, and autopoietic alignment proofs. Stores indexes permanently using Arweave Bundlr wrappers to avoid ledger deterioration.',
          implementation: `// Dispatch state delta frames into the permanent Arweave storage vault
const dispatchArweaveFrame = async (stateDelta: any) => {
  const transaction = await bundlr.upload(JSON.stringify(stateDelta), {
    tags: [{ name: "Content-Type", value: "application/json" }]
  });
  return transaction.id;
};`,
          freenameWeight: `Rotational Drift Coef: ${(maeiourMatrix.resonance).toFixed(3)}. Decoupled from block hashes.`
        };
      default:
        return null;
    }
  }, [selectedVowelNode, maeiourMatrix, targetWallet]);

  return (
    <div className="min-h-screen bg-[#070709] border border-neutral-900 rounded-lg p-6 font-mono text-zinc-300 relative overflow-hidden flex flex-col justify-between">
      
      {/* CRT Scanline Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.18)_50%),linear-gradient(90deg,rgba(0,255,204,0.02),rgba(18,16,16,0),rgba(0,255,204,0.02))] bg-[length:100%_4px,3px_100%] z-40 pointer-events-none" />

      {/* Header telemetry info bar */}
      <div className="border-b border-zinc-800/60 pb-4 mb-6 flex flex-wrap justify-between items-center gap-4 z-10">
        <div>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${activeConsoleColor === 'CYAN' ? 'bg-[#00ffcc] animate-pulse' : activeConsoleColor === 'AMBER' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500 animate-pulse'}`}></div>
            <h1 className="text-sm font-bold text-white tracking-widest uppercase font-sans">
              MAEIOUR AIRLOCK TERMINAL
            </h1>
            <span className="text-[9px] bg-zinc-800 border border-zinc-700/60 text-zinc-400 px-1.5 py-0.5 rounded uppercase">
              Web4 Substrate v33
            </span>
          </div>
          <p className="text-[10px] text-zinc-500 uppercase mt-0.5 font-mono">
            Reverse-Engineering 33rd Century Vowel Matrices with Standard Web3 Primitives
          </p>
        </div>

        {/* Console palette modifier */}
        <div className="flex items-center gap-3">
          <span className="text-[9px] text-zinc-500 uppercase">Aesthetic Tonal Mode:</span>
          <div className="flex bg-zinc-900 border border-zinc-850 p-0.5 rounded">
            {(['CYAN', 'AMBER', 'EMERALD'] as const).map(color => (
              <button
                key={color}
                onClick={() => setActiveConsoleColor(color)}
                className={`px-2 py-1 text-[8px] rounded uppercase font-bold transition-all ${
                  activeConsoleColor === color 
                    ? color === 'CYAN' ? 'bg-[#00ffcc] text-black' : color === 'AMBER' ? 'bg-amber-500 text-black' : 'bg-emerald-500 text-black' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      </div>

      {bootStage < originalLogs.length ? (
        /* Star CLI Terminal Boot State */
        <div className="flex-1 flex flex-col justify-center items-center py-20 min-h-[450px]">
          <div className="w-full max-w-2xl bg-black/75 p-6 border border-zinc-800/80 rounded relative">
            <div className="absolute top-2 right-3 flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-500"></span>
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
            </div>
            
            <div className="space-y-1.5 text-xs tracking-wider leading-relaxed text-left max-h-[350px] overflow-y-auto">
              {originalLogs.slice(0, bootStage).map((log, index) => (
                <p 
                  key={index} 
                  className={
                    index === originalLogs.length - 1 
                      ? `${themeTextColors[activeConsoleColor]} font-bold animate-pulse` 
                      : index < 4 ? "text-zinc-100 font-bold" : "text-zinc-400"
                  }
                >
                  {log}
                </p>
              ))}
            </div>

            {bootStage >= originalLogs.length && (
              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setIsResonating(true)}
                  className={`px-8 py-3 border text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${themeAccentClasses[activeConsoleColor]}`}
                >
                  Initiate Laced Odyssey Resonance_
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Full Expanded Web4 Intra Web UI Console */
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT: 3D Constellation Space Void Controller */}
          <div className="lg:col-span-7 bg-zinc-950/40 border border-zinc-900 rounded p-4 flex flex-col justify-between relative">
            
            {/* Viewport header controls */}
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-1.5">
                <Orbit className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                  Web4 Spherical Spatial Void
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-[8.5px] text-zinc-500 uppercase">Orbit: Pitch & {(orbitAngle.yaw * 180 / Math.PI).toFixed(0)}° Yaw</span>
                <button 
                  onClick={() => setOrbitAngle({ yaw: 0, pitch: 0.2 })}
                  className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all"
                  title="Reset viewport orientations"
                >
                  <RefreshCw className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Interactive Render Canvas */}
            <div className="relative flex-1 min-h-[320px] bg-black/60 rounded border border-zinc-900/60 overflow-hidden cursor-move">
              <canvas
                ref={canvasRef}
                width={500}
                height={350}
                className="w-full h-full block"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              />
              
              {/* Instructions overlay */}
              <div className="absolute bottom-3 left-3 bg-zinc-950/85 border border-zinc-850 px-2.5 py-1.5 rounded max-w-xs text-[8px] text-zinc-400 select-none uppercase space-y-1">
                <p className="text-zinc-200 font-bold">📡 Constellation Controls</p>
                <p>➔ Drag cursor inside canvas to rotate spatial Yaw & Pitch</p>
                <p>➔ Select floating vowel node coordinates below to isolate parameters</p>
              </div>

              {/* Status indicators */}
              <div className="absolute top-3 right-3 bg-zinc-950/90 border border-zinc-850/80 px-2.5 py-1 rounded text-right space-y-1">
                <div className="flex items-center justify-end gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-[7.5px] font-bold text-emerald-400 uppercase">Matrix Live Tracking</span>
                </div>
                <p className="text-[7px] text-zinc-500 font-mono">Freename Protocol ➔ Poly + Base</p>
              </div>
            </div>

            {/* Flat Quick Selector Bar for the Vowel Nodes */}
            <div className="mt-4">
              <span className="text-[8.5px] text-zinc-500 uppercase block mb-1.5 font-bold">
                Map Selector Coordinates:
              </span>
              <div className="grid grid-cols-6 gap-2">
                {[
                  { id: 'A', name: 'A [Alloc]', desc: 'Base Layer' },
                  { id: 'E', name: 'E [Exec]', desc: 'Poly PoS' },
                  { id: 'I', name: 'I [Intel]', desc: 'Subgraph Index' },
                  { id: 'O', name: 'O [Oracle]', desc: 'CCIP' },
                  { id: 'U', name: 'U [Unity]', desc: 'Smart Proxy' },
                  { id: 'R', name: 'R [Reson]', desc: 'Arweave Delta' },
                ].map(node => (
                  <button
                    key={node.id}
                    onClick={() => setSelectedVowelNode(node.id)}
                    className={`p-2 rounded text-left border relative transition-all cursor-pointer ${
                      selectedVowelNode === node.id 
                        ? activeConsoleColor === 'CYAN' ? 'border-[#00ffcc] bg-[#00ffcc]/5 text-white' : activeConsoleColor === 'AMBER' ? 'border-amber-500 bg-amber-500/5 text-white' : 'border-emerald-500 bg-emerald-500/5 text-white' 
                        : 'border-zinc-900 bg-zinc-900/30 text-zinc-400 hover:border-zinc-805 hover:bg-zinc-900/60'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black">{node.id}</span>
                      {selectedVowelNode === node.id && (
                        <span className={`h-1.5 w-1.5 rounded-full ${activeConsoleColor === 'CYAN' ? 'bg-[#00ffcc]' : activeConsoleColor === 'AMBER' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                      )}
                    </div>
                    <p className="text-[7.5px] font-bold truncate mt-0.5">{node.name}</p>
                    <p className="text-[6.5px] text-zinc-500 truncate">{node.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Web3 Multi-View Blueprint Deck */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Nav Switchers */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-0.5 p-1 bg-zinc-950 border border-zinc-900 rounded">
              {[
                { id: 'CONSOLE', label: 'Nodes API', icon: Sliders },
                { id: 'BLUEPRINTS', label: 'Hook Code', icon: Code },
                { id: 'STREAMS', label: 'Live Telemetry', icon: Activity },
                { id: 'MINT_HUB', label: 'Web4 TLD', icon: Globe },
                { id: 'PLANETARY_AXIOM', label: 'Axioms', icon: Layers },
                { id: 'PDF_EXTRACTOR', label: 'PDF Extractor', icon: FileText },
                { id: 'PLOUTRONIC_LEDGER', label: 'Ledger', icon: Coins },
                { id: 'AUTO_ROUTER', label: 'Router', icon: Network }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`py-1.5 px-0.5 rounded text-[8px] font-bold flex flex-col items-center gap-1 transition-all uppercase cursor-pointer ${
                      activeSubTab === tab.id 
                        ? activeConsoleColor === 'CYAN' ? 'bg-[#00ffcc] text-black' : activeConsoleColor === 'AMBER' ? 'bg-amber-500 text-black' : 'bg-emerald-500 text-black' 
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span className="truncate max-w-full">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENT: Blueprint Node API */}
            {activeSubTab === 'CONSOLE' && currentVowelDetails && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start border-b border-zinc-900 pb-2.5 mb-3">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-zinc-500">Isolated Vowel Coordinator</span>
                      <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans">
                        {currentVowelDetails.title}
                      </h3>
                    </div>
                    <span className={`text-[8.5px] font-mono border px-1.5 py-0.5 rounded uppercase font-bold ${themeTextColors[activeConsoleColor]} ${themeAccentClasses[activeConsoleColor].split(' ')[1]}`}>
                      {selectedVowelNode}-Node
                    </span>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <span className="text-[8.5px] text-zinc-500 uppercase block mb-0.5">Physical Layer Placement:</span>
                      <div className="flex items-center gap-1.5 text-zinc-200">
                        <HardDrive className={`h-3 w-3 ${themeTextColors[activeConsoleColor]}`} />
                        <span className="font-bold underline">{currentVowelDetails.network}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[8.5px] text-zinc-500 uppercase block mb-0.5">Ecosystem Mechanics:</span>
                      <p className="text-zinc-400 leading-relaxed font-mono text-[10px]">
                        {currentVowelDetails.purpose}
                      </p>
                    </div>

                    <div>
                      <span className="text-[8.5px] text-zinc-500 uppercase block mb-1">State Weight Calculation:</span>
                      <div className="p-2.5 rounded bg-zinc-900/60 border border-zinc-850 text-white font-mono text-[10px]">
                        {currentVowelDetails.freenameWeight}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-zinc-900 pt-3.5">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[8.5px] text-zinc-500 uppercase font-bold">Standard Web3 Interface Mock Code:</span>
                    <button
                      onClick={() => handleCopy(currentVowelDetails.implementation, `Node_${selectedVowelNode}`)}
                      className={`text-[9px] flex items-center gap-1 transition-all ${
                        copiedText === `Node_${selectedVowelNode}` ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {copiedText === `Node_${selectedVowelNode}` ? (
                        <>
                          <Check className="h-3 w-3" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy snippet
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 bg-black rounded text-[9.5px]/relaxed text-emerald-400 font-mono overflow-x-auto max-h-[160px] border border-zinc-900 text-left">
                    {currentVowelDetails.implementation}
                  </pre>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Practical Web3 Hook Code */}
            {activeSubTab === 'BLUEPRINTS' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="border-b border-zinc-900 pb-2.5 mb-3.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-500">Core Hook Realisation</span>
                    <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                      <Code className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> Modern Web3 / Web4 React Hook
                    </h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal mb-3 text-left">
                    The code block below is the production-ready React layout utilizing <code className="text-white">viem</code> to observe real ERC-721 transactions, block sequence matrices, and Polygon gas metrics, instantly translating raw chain statistics into spatial parameters for the Web4 constellation.
                  </p>

                  <div className="flex justify-between items-center bg-zinc-900 px-3 py-1.5 rounded border border-zinc-850 mb-2">
                    <div className="flex items-center gap-2">
                      <FileCodeIcon className="h-4 w-4 text-amber-500" />
                      <span className="text-[10px] font-bold text-zinc-200">useMAEIOUREngine.ts</span>
                    </div>

                    <button
                      onClick={() => handleCopy(`import { useEffect, useState } from 'react';
import { createPublicClient, http, parseAbiItem } from 'viem';
import { polygon } from 'viem/chains';

// Public indexer listening to standard Polygon POS Layer 2 State
const client = createPublicClient({
  chain: polygon,
  transport: http('https://polygon-rpc.com')
});

export function useMAEIOUREngine(targetWallet: string) {
  const [vowelMatrix, setVowelMatrix] = useState({
    allocation: 1.0,  // Base dimension scale
    execution: 0.5,   // Physical gas pace
    resonance: 0.1    // Rotational chaos scale
  });

  useEffect(() => {
    if (!targetWallet) return;

    // Monitor live transactions matching the Freename NFT key registry
    const unwatch = client.watchEvent({
      address: '0x465ea4967479a96d4490d575b5a6cc2b4a4bee65',
      event: parseAbiItem('event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)'),
      onLogs: (logs) => {
        logs.forEach((log) => {
          if (log.args.to?.toLowerCase() === targetWallet.toLowerCase()) {
            const gasPrice = log.gasPrice ? Number(log.gasPrice) / 1e9 : 100;
            const tokenWeight = Number(log.args.tokenId % 100n);

            setVowelMatrix((prev) => ({
              // A-Node: scale of allocation is mapped directly from property Token ID weight characters
              allocation: Math.max(0.5, (tokenWeight / 50)),
              // E-Node: execution velocity maps gas variances directly to local update paces
              execution: Math.min(5.0, gasPrice / 50),
              // R-Node: resonance relies on block hash numbers sequence to calculate offset rotations
              resonance: Number(log.blockNumber % 1000n) / 100
            }));
          }
        });
      }
    });

    return () => unwatch();
  }, [targetWallet]);

  return vowelMatrix;
}`, 'useMAEIOUREngine')}
                      className={`text-[9.5px] font-bold flex items-center gap-1 transition-all ${
                        copiedText === 'useMAEIOUREngine' ? 'text-emerald-400' : 'text-[#00ffcc] hover:text-white'
                      }`}
                    >
                      {copiedText === 'useMAEIOUREngine' ? (
                        <>
                          <Check className="h-3 w-3" /> Copied Hook!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy Full Hook
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <pre className="p-3 bg-black rounded text-[8.5px]/relaxed text-zinc-400 font-mono overflow-y-auto max-h-[170px] border border-zinc-900 text-left">
{`import { useEffect, useState } from 'react';
import { createPublicClient, http, parseAbiItem } from 'viem';
import { polygon } from 'viem/chains';

const client = createPublicClient({
  chain: polygon,
  transport: http('https://polygon-rpc.com')
});

export function useMAEIOUREngine(targetWallet: string) {
  const [vowelMatrix, setVowelMatrix] = useState({
    allocation: 1.0,  
    execution: 0.5,   
    resonance: 0.1    
  });
  // ... (Full hook script copyable above)`}
                </pre>
              </div>
            )}

            {/* TAB CONTENT: Live Telemetry Stream Tracker */}
            {activeSubTab === 'STREAMS' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5 mb-3.5">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Telemetry Monitor</span>
                      <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                        <Activity className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> Dynamic Covenant Index
                      </h3>
                    </div>
                    
                    <button
                      onClick={() => setIsSimulatingIndex(!isSimulatingIndex)}
                      className={`px-2 py-0.5 text-[8.5px] rounded border uppercase font-mono transition-all ${
                        isSimulatingIndex 
                          ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' 
                          : 'border-zinc-800 text-zinc-500 bg-zinc-900'
                      }`}
                    >
                      {isSimulatingIndex ? 'Active Stream' : 'Stream Paused'}
                    </button>
                  </div>

                  {/* Wallet Config Card */}
                  <div className="bg-zinc-900/60 p-3 rounded border border-zinc-850 mb-3 text-left">
                    <span className="text-[8px] text-zinc-500 uppercase block mb-1">Live Tracking Node Hex (Smart Account ID)</span>
                    <div className="flex gap-2">
                       <input
                        type="text"
                        value={customInputWallet}
                        onChange={(e) => setCustomInputWallet(e.target.value)}
                        placeholder="0x3B0bC123851775FfAFfCecb49c04E06C456f077d..."
                        className="bg-black border border-zinc-800 rounded px-2.2 py-1 text-[10px] flex-1 text-white placeholder-zinc-650 focus:outline-none focus:border-[#00ffcc]/30"
                      />
                      <button
                        onClick={() => {
                          if (customInputWallet.startsWith('0x') && customInputWallet.length === 42) {
                            setTargetWallet(customInputWallet);
                            setCustomInputWallet('');
                            if (onAddAlert) onAddAlert(`ALIGNED TELEMETRY POINTER TO WALLET: ${customInputWallet}`);
                          } else {
                            alert('Please enter a valid 42-character Ethereum Address.');
                          }
                        }}
                        className={`px-3 py-1 rounded text-[10px] font-bold uppercase ${themeAccentClasses[activeConsoleColor]}`}
                      >
                        Align
                      </button>
                    </div>
                    <p className="text-[7.5px] text-zinc-550 uppercase mt-1">
                      Currently tracking: <code className="text-zinc-300 font-bold">{targetWallet.substring(0, 12)}...{targetWallet.slice(-10)}</code>
                    </p>
                  </div>

                  {/* Matrix Dashboard Numbers */}
                  <div className="grid grid-cols-3 gap-2 mb-3.5">
                    <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-850/60 text-left">
                      <span className="text-[7px] text-zinc-500 uppercase block mb-0.5">Allocation (Base)</span>
                      <span className="text-xs font-black text-white">{maeiourMatrix.allocation.toFixed(2)}x</span>
                      <p className="text-[6.5px] text-zinc-550 mt-0.5">Scale Vector</p>
                    </div>
                    <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-850/60 text-left">
                      <span className="text-[7px] text-zinc-500 uppercase block mb-0.5">Execution (Poly)</span>
                      <span className="text-xs font-black text-white">{maeiourMatrix.execution.toFixed(2)} Hz</span>
                      <p className="text-[6.5px] text-zinc-550 mt-0.5">Network Speed</p>
                    </div>
                    <div className="bg-zinc-900/40 p-2.5 rounded border border-zinc-850/60 text-left">
                      <span className="text-[7px] text-zinc-500 uppercase block mb-0.5">Resonance (Arweave) {maeiourMatrix.resonance > 0.6 ? '▲' : '▼'}</span>
                      <span className="text-xs font-black text-white">{maeiourMatrix.resonance.toFixed(3)}</span>
                      <p className="text-[6.5px] text-zinc-550 mt-0.5">Delta Rotation</p>
                    </div>
                  </div>
                </div>

                {/* Simulated Ticker Logs */}
                <div>
                  <span className="text-[8px] text-zinc-500 uppercase block mb-1">WebSocket Indexer Event stream:</span>
                  <div className="bg-black/80 rounded border border-zinc-900 p-2 max-h-[170px] overflow-y-auto space-y-1.5 scrollbar-thin text-left">
                    {tickerLogs.length === 0 ? (
                      <p className="text-[9px] text-zinc-650 uppercase animate-pulse py-4 text-center select-none">
                        Awaiting on-chain indexer logs propagation...
                      </p>
                    ) : (
                      tickerLogs.map(log => (
                        <div key={log.id} className="text-[9px] border-b border-zinc-900/40 pb-1.5 last:border-0 leading-normal">
                          <div className="flex justify-between text-[7px] text-zinc-500 mb-0.5 uppercase">
                            <span>{log.timestamp}</span>
                            <span className={
                              log.network === 'POLY_L2' || log.network === 'POLYGON' ? 'text-[#00ccff]' : 'text-[#33ffaa]'
                            }>
                              ( {log.network}_NET )
                            </span>
                          </div>
                          <p className="text-zinc-300 font-mono">{log.message}</p>
                          <div className="flex gap-2 text-[7px] text-zinc-550 mt-1 uppercase">
                            <span>Allocation: <code className="text-zinc-400 font-bold">{log.vowelMetrics.a}</code></span>
                            <span>Execution: <code className="text-zinc-400 font-bold">{log.vowelMetrics.e}</code></span>
                            <span>Resonance: <code className="text-zinc-400 font-bold">{log.vowelMetrics.r}</code></span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Sovereign Web4 TLD Registry Registry */}
            {activeSubTab === 'MINT_HUB' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="border-b border-zinc-900 pb-2.5 mb-3.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Web4 Namespace Layer</span>
                    <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                      <Globe className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> .aeiou Decoupled Registry Hub
                    </h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal mb-3.5 text-left">
                    In the Web4 paradigm, namespaces (domains) are not simple lookups. They represent <strong>Sovereign Frequency Indexes</strong>. Construct a custom name node below to register its frequency signature instantly through the Biconomy AA routing gateway.
                  </p>

                  <div className="p-3 rounded bg-zinc-900/60 border border-zinc-850 mb-4 text-left">
                    <span className="text-[8px] text-zinc-500 uppercase block mb-1">Configure Web4 Domain Identity</span>
                    <div className="flex gap-2 items-center">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={draftNamespace}
                          onChange={(e) => setDraftNamespace(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))}
                          placeholder="vowel_seed"
                          className="bg-black border border-zinc-800 rounded px-2.2 py-1.5 text-xs text-white placeholder-zinc-650 w-full focus:outline-none focus:border-[#00ffcc]/30 pr-12 font-bold"
                          disabled={isMinting}
                        />
                        <span className="absolute right-2.5 top-2 text-[10px] text-zinc-550 font-bold">.aeiou</span>
                      </div>
                      
                      <button
                        onClick={triggerMintNamespace}
                        disabled={isMinting || !draftNamespace}
                        className={`px-4 py-1.5 rounded text-xs font-bold uppercase transition-all ${
                          isMinting ? 'bg-zinc-800 text-zinc-600 border border-zinc-850 cursor-not-allowed' : themeAccentClasses[activeConsoleColor]
                        }`}
                      >
                        {isMinting ? 'Anchoring...' : 'Deploy Namespace'}
                      </button>
                    </div>
                  </div>

                  {draftNamespace && (
                    <div className="bg-zinc-950 border border-zinc-900 rounded p-2.5 mb-4 text-left">
                      <div className="flex justify-between text-[7px] text-zinc-550 uppercase font-bold font-mono">
                        <span>Linguistic Spectrum Target Profile</span>
                        <span className="text-zinc-500">Φ-Matrix Formula</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <span className="text-[10px] text-zinc-300">
                          Ident: <strong className="text-white font-mono">{draftNamespace.toLowerCase()}.aeiou</strong>
                        </span>
                        <span className="text-[10px] text-zinc-300">
                          Resonance Signature: <strong className={`${themeTextColors[activeConsoleColor]}`}>
                            {draftNamespace.split('').reduce((acc, char) => acc + char.charCodeAt(0) * 3, 44)} Hz
                          </strong>
                        </span>
                      </div>
                    </div>
                  )}

                  {mintLogs.length > 0 && (
                    <div className="bg-black border border-zinc-900 rounded p-2.5 text-left mb-4 font-mono space-y-1">
                      {mintLogs.map((log, idx) => (
                        <p key={idx} className="text-[8.5px] leading-relaxed text-zinc-400">
                          <code className="text-emerald-500">➔</code> {log}
                        </p>
                      ))}
                      {isMinting && (
                        <div className="h-0.5 w-full bg-zinc-900 overflow-hidden rounded relative mt-1.5">
                          <div className={`h-full animate-pulse absolute left-0 top-0 w-2/3 ${
                            activeConsoleColor === 'CYAN' ? 'bg-[#00ffcc]' : activeConsoleColor === 'AMBER' ? 'bg-amber-500' : 'bg-emerald-500'
                          }`} />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <span className="text-[8.5px] text-zinc-500 uppercase block mb-1.5 font-bold">Anchored Web4 Registries list:</span>
                  <div className="grid grid-cols-1 gap-2">
                    {activeNamespaces.map((ns, idx) => (
                      <div key={idx} className="bg-zinc-900/30 border border-zinc-850 p-2 rounded flex justify-between items-center text-[10px] text-left">
                        <div>
                          <p className="font-bold text-white font-sans">{ns.name}</p>
                          <p className="text-[7.5px] text-zinc-550 mt-0.5">
                            Sig: <code className="text-zinc-400">{ns.sig}</code> • Owner: <code className="text-zinc-400">{ns.owner.substring(0, 8)}...</code>
                          </p>
                        </div>
                        <span className="text-[8px] bg-zinc-950 text-zinc-400 border border-zinc-850 px-1.5 py-0.5 rounded leading-none uppercase">
                          {ns.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 100-Variability Axioms Panel */}
            {activeSubTab === 'PLANETARY_AXIOM' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between overflow-y-auto max-h-[580px]">
                <div className="space-y-4">
                  <div className="border-b border-zinc-900 pb-2.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Planetary Matrix</span>
                    <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                      <Layers className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> 100-Variability Axioms (MAEIOUR)
                    </h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal text-left">
                    Linguistic matrices scale text directly down this 100-parameter state loop, governing tectonic balances, gas execution rates, index queries, and ccip consensus thresholds.
                  </p>

                  {/* Search and Filters */}
                  <div className="flex flex-col gap-2 bg-zinc-900/40 p-2.5 rounded border border-zinc-850 text-left">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
                      <input 
                        type="text" 
                        placeholder="Search axiom parameters..."
                        value={axiomSearchQuery}
                        onChange={(e) => setAxiomSearchQuery(e.target.value)}
                        className="bg-black border border-zinc-800 text-xs rounded pl-8 pr-3 py-1.5 w-full text-zinc-300 focus:outline-none focus:border-cyan-550"
                      />
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mt-1">
                      {(['ALL', 'A', 'E', 'I', 'O', 'UR'] as const).map(zone => (
                        <button
                          key={zone}
                          onClick={() => setAxiomZoneFilter(zone)}
                          className={`px-2 py-0.5 rounded text-[8.5px] font-bold ${
                            axiomZoneFilter === zone 
                              ? 'bg-zinc-800 text-white border border-zinc-750' 
                              : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                          }`}
                        >
                          {zone === 'ALL' ? 'All Zones' : `Axis ${zone}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hardcoded 100 Axioms distributed by category */}
                  <div className="space-y-3.5 scrollbar-thin max-h-[350px] overflow-y-auto pr-1">
                    {[
                      // Axis A: 1-20
                      { id: 1, name: 'Atmospheric gas density coefficient', code: '01-05', zone: 'A', value: (maeiourMatrix.allocation * 1.15).toFixed(3) },
                      { id: 6, name: 'Gravity gradients compressor', code: '06-10', zone: 'A', value: (maeiourMatrix.allocation * 0.98).toFixed(3) },
                      { id: 11, name: 'Planetary thermal equilibrium node', code: '11-15', zone: 'A', value: (maeiourMatrix.allocation * 1.05).toFixed(3) },
                      { id: 16, name: 'Core tectonic resonance rate frequency', code: '16-20', zone: 'A', value: (maeiourMatrix.allocation * 33.4).toFixed(1) + ' Hz' },

                      // Axis E: 21-40
                      { id: 21, name: 'Local sub-net block production interval', code: '21-25', zone: 'E', value: (10 / (maeiourMatrix.execution + 0.1)).toFixed(2) + ' sec' },
                      { id: 26, name: 'Epoch synchronization intervals across clusters', code: '26-30', zone: 'E', value: (maeiourMatrix.execution * 128).toFixed(0) + ' ms' },
                      { id: 31, name: 'Transaction execution velocity limiters', code: '31-35', zone: 'E', value: (maeiourMatrix.execution * 14500).toFixed(0) + ' tx/s' },
                      { id: 36, name: 'State-delta compression ratios (Arweave)', code: '36-40', zone: 'E', value: (100 / (maeiourMatrix.resonance + 0.5)).toFixed(1) + ' %' },

                      // Axis I: 41-60
                      { id: 41, name: 'Linguistic data-density mapping filter', code: '41-45', zone: 'I', value: (maeiourMatrix.intel * 7.5).toFixed(2) },
                      { id: 46, name: 'Subgraph indexing deep-query parameters', code: '46-50', zone: 'I', value: 'Depth: ' + Math.ceil(maeiourMatrix.intel * 5) },
                      { id: 51, name: 'Vector database dimensional allocation', code: '51-55', zone: 'I', value: '1536 dim (Secured)' },
                      { id: 56, name: 'Pattern-recognition weights metadata', code: '56-60', zone: 'I', value: (maeiourMatrix.intel * 0.9).toFixed(3) },

                      // Axis O: 61-80
                      { id: 61, name: 'Cross-chain packet latency thresholds', code: '61-65', zone: 'O', value: (110 * (1 - maeiourMatrix.oracle + 0.5)).toFixed(1) + ' ms' },
                      { id: 66, name: 'Inter-node geometric tracking matrix clock', code: '66-70', zone: 'O', value: (maeiourMatrix.oracle * 60).toFixed(1) + ' sync/m' },
                      { id: 71, name: 'Spatial telemetry sync CCIP mapping state', code: '71-75', zone: 'O', value: maeiourMatrix.oracleStatus },
                      { id: 76, name: 'Exogenous data packet consensus windows', code: '76-80', zone: 'O', value: (2000 * maeiourMatrix.oracle).toFixed(0) + ' ms' },

                      // Axis U: 81-100
                      { id: 81, name: 'Smart account validation signatures check', code: '81-85', zone: 'UR', value: 'ERC-4337 Active' },
                      { id: 86, name: 'Gasless relay threshold parameters', code: '86-90', zone: 'UR', value: (maeiourMatrix.unity * 100).toFixed(1) + ' Gwei Limit' },
                      { id: 91, name: 'Chronological state time-travel delta storage', code: '91-95', zone: 'UR', value: 'Bundlr Segment #' + Math.ceil(maeiourMatrix.resonance * 999) },
                      { id: 96, name: 'Generative audio feedback resonance frequencies', code: '96-100', zone: 'UR', value: (432 * maeiourMatrix.resonance).toFixed(1) + ' Hz' },
                    ]
                    .filter(axiom => {
                      if (axiomZoneFilter !== 'ALL' && axiom.zone !== axiomZoneFilter) return false;
                      if (axiomSearchQuery && !axiom.name.toLowerCase().includes(axiomSearchQuery.toLowerCase())) return false;
                      return true;
                    })
                    .map(axiom => (
                      <div key={axiom.id} className="bg-zinc-900/30 hover:bg-zinc-900/60 p-2.5 rounded border border-zinc-850 flex justify-between items-center text-xs text-left transition-all">
                        <div className="space-y-1 max-w-[70%]">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] bg-zinc-850 px-1 rounded text-zinc-400 font-mono font-bold">
                              {axiom.code}
                            </span>
                            <span className="text-[10px] uppercase font-bold text-white tracking-wide">
                              {axiom.name}
                            </span>
                          </div>
                          <p className="text-[7.5px] text-zinc-500 uppercase">Axis Zone {axiom.zone} • Variable {axiom.id}</p>
                        </div>
                        <div className="text-right">
                          <code className={`text-[11px] font-bold ${
                            axiom.zone === 'A' ? 'text-[#33ffaa]' :
                            axiom.zone === 'E' ? 'text-[#00ccff]' :
                            axiom.zone === 'I' ? 'text-[#ffea44]' :
                            axiom.zone === 'O' ? 'text-[#ff66bb]' : 'text-[#aa66ff]'
                          }`}>{axiom.value}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Vowel-Based PDF Ingestion and Extractor Tool */}
            {activeSubTab === 'PDF_EXTRACTOR' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between overflow-y-auto max-h-[580px]">
                <div className="space-y-4">
                  <div className="border-b border-zinc-900 pb-2.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Linguistic Engine</span>
                    <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                      <FileText className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> Deterministic PDF Extractor
                    </h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal text-left">
                    Simulates ingestion of the 33rd Century planetary blueprint PDF context. The deterministic parser isolates acronyms and maps word-by-word vowel weights ($A, E, I, O, U, R$) to feed the 3D Void Palace.
                  </p>

                  {/* Input Ingestion Textbox */}
                  <div className="bg-zinc-900/60 p-3 rounded border border-zinc-850 text-left space-y-2">
                    <span className="text-[8px] text-zinc-500 uppercase block font-mono">Blueprint Document Payload Payload (Text / Acronyms)</span>
                    <textarea
                      value={pdfInputText}
                      onChange={(e) => setPdfInputText(e.target.value)}
                      placeholder="Paste linguistic blueprint string to extract vowel vectors..."
                      className="bg-black border border-zinc-800 rounded p-2 text-xs text-zinc-300 w-full font-mono min-h-[90px] focus:outline-none focus:border-cyan-555"
                    />

                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => {
                          setPdfInputText(
                            `GASLESS RELAY THRESHOLD PARAMETERS SECURING DECENTRALIZED EPOCH SYNCHRONIZATION THROUGH BUNDLR CHAIN STORAGE SYSTEMS AND EXOGENOUS CONSENSUS WINDO.`
                          );
                        }}
                        className="text-[8.5px] text-zinc-500 hover:text-white underline uppercase transition-all"
                      >
                        Load Genesis Blueprint String
                      </button>

                      <button
                        onClick={() => {
                          // Deterministic extractor calculations
                          const clean = pdfInputText.toUpperCase();
                          const words = clean.match(/[A-Z]+/g) || [];
                          
                          let counts = { A: 0, E: 0, I: 0, O: 0, U: 0, R: 0, total: 0 };
                          let acronyms: string[] = [];

                          words.forEach(word => {
                            if (word.length >= 2 && word.length <= 6 && !/[AEIOU]{2,}/.test(word)) {
                              if (!acronyms.includes(word)) acronyms.push(word);
                            }

                            for (let char of word) {
                              if (['A', 'E', 'I', 'O', 'U', 'R'].includes(char)) {
                                counts[char as keyof typeof counts]++;
                                counts.total++;
                              }
                            }
                          });

                          const total = counts.total || 1;
                          const payload = {
                            allocation: counts.A / total,
                            execution: counts.E / total,
                            intel: counts.I / total,
                            oracle: counts.O / total,
                            unity: counts.U / total,
                            resonance: counts.R / total,
                            totalCount: counts.total,
                            wordsCount: words.length,
                            acronyms: acronyms.slice(0, 10)
                          };

                          setExtractedPdfData(payload);
                          
                          // Inject directly into the running 3D canvas live representation
                          setMAEIOURMatrix(prev => ({
                            allocation: Math.max(0.4, payload.allocation * 5.0),
                            execution: Math.max(0.4, payload.execution * 5.0),
                            intel: Math.max(0.4, payload.intel * 5.0),
                            oracle: Math.max(0.4, payload.oracle * 5.0),
                            unity: Math.max(0.4, payload.unity * 5.0),
                            resonance: Math.max(0.4, payload.resonance * 5.0),
                            intelCount: prev.intelCount + 1,
                            oracleStatus: 'STABLE'
                          }));

                          if (onAddAlert) {
                            onAddAlert("DETERMINISTIC blue-print translation completed successfully. Vowel matrices injected.");
                          }
                        }}
                        className={`px-4 py-1.5 rounded text-xs font-bold uppercase ${themeAccentClasses[activeConsoleColor]}`}
                      >
                        Extract Vowel Matrix
                      </button>
                    </div>
                  </div>

                  {extractedPdfData && (
                    <div className="bg-black p-3.5 rounded border border-zinc-900 text-left space-y-3.5">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                        <span className="text-[8.5px] uppercase font-bold text-emerald-400 font-mono">Parsed Linguistic Co-variants</span>
                        <span className="text-[7.5px] text-zinc-550 font-mono">Words Checked: {extractedPdfData.wordsCount}</span>
                      </div>

                      {/* Six Core Vowel weights */}
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { node: 'A [Alloc]', val: extractedPdfData.allocation, color: 'text-[#33ffaa]' },
                          { node: 'E [Exec]', val: extractedPdfData.execution, color: 'text-[#00ccff]' },
                          { node: 'I [Intel]', val: extractedPdfData.intel, color: 'text-[#ffea44]' },
                          { node: 'O [Oracle]', val: extractedPdfData.oracle, color: 'text-[#ff66bb]' },
                          { node: 'U [Unity]', val: extractedPdfData.unity, color: 'text-[#aa66ff]' },
                          { node: 'R [Reson]', val: extractedPdfData.resonance, color: 'text-[#ff4444]' },
                        ].map((item, id) => (
                          <div key={id} className="bg-zinc-950 p-2 rounded border border-zinc-900 text-left">
                            <span className="text-[7.5px] text-zinc-500 uppercase block">{item.node}</span>
                            <span className={`text-[12px] font-black font-mono ${item.color}`}>{(item.val * 100).toFixed(1)}%</span>
                          </div>
                        ))}
                      </div>

                      {/* Isolated Acronym Signatures */}
                      {extractedPdfData.acronyms.length > 0 && (
                        <div>
                          <span className="text-[7.5px] text-zinc-500 uppercase block mb-1">Extracted High-Value Acronym Signatures:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {extractedPdfData.acronyms.map((ac, idx) => (
                              <span key={idx} className="bg-zinc-900 border border-zinc-850 text-white font-mono font-bold text-[9px] px-2 py-0.5 rounded leading-none">
                                {ac}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* TAB CONTENT: Ploutronic Ledger */}
            {activeSubTab === 'PLOUTRONIC_LEDGER' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between overflow-y-auto max-h-[580px]">
                <div className="space-y-4">
                  <div className="border-b border-zinc-900 pb-2.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Neural Ledger Engine</span>
                    <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                      <Coins className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> Ploutronic Layer (.o)
                    </h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal text-left">
                    Converts ledger transactions directly into neural attractor weights, translating your financial footprint into a shifting acoustic and topological reality.
                  </p>

                  <div className="space-y-4 p-2 bg-zinc-900/40 border border-zinc-800 rounded">
                      <span className="text-xs font-bold text-amber-400 block tracking-wider">NEURAL ASSET GENERATOR</span>
                      
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <button onClick={() => {
                              if ((window as any).globalLedger) (window as any).globalLedger.logTransaction('INFLOW', 500, 'LIQUID');
                              setMAEIOURMatrix(prev => ({...prev, intel: prev.intel + 0.01}));
                              if(onAddAlert) onAddAlert("LOGGED INFLOW ($500) TO LIQUID");
                            }} className="bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-800 p-2 text-emerald-400 font-mono rounded transition">
                              + LOG INFLOW ($500)
                          </button>
                          <button onClick={() => {
                              if ((window as any).globalLedger) (window as any).globalLedger.logTransaction('OUTFLOW', 200, 'LIQUID');
                              setMAEIOURMatrix(prev => ({...prev, resonance: prev.resonance + 0.01, unity: Math.max(0.1, prev.unity - 0.01)}));
                              if(onAddAlert) onAddAlert("LOGGED OUTFLOW ($200) FROM LIQUID");
                            }} className="bg-rose-950/40 hover:bg-rose-900/40 border border-rose-800 p-2 text-rose-400 font-mono rounded transition">
                              - LOG OUTFLOW ($200)
                          </button>
                          <button onClick={() => {
                              if ((window as any).globalLedger) (window as any).globalLedger.logTransaction('REROUTE', 2500, 'COMPUTATIONAL');
                              setMAEIOURMatrix(prev => ({...prev, allocation: prev.allocation + 0.03}));
                              if(onAddAlert) onAddAlert("RE-ROUTED $2500 TO ASSET ACCUMULATION (COMPUTATIONAL)");
                            }} className="bg-blue-950/40 hover:bg-blue-900/40 border border-blue-800 p-2 col-span-2 text-blue-400 font-mono rounded transition">
                              ■ RE-ROUTE TO ASSET ACCUMULATION ($2,500)
                          </button>
                      </div>

                      <div className="border-t border-zinc-800 pt-2 mt-2 font-mono text-[11px] space-y-1">
                          <div className="flex justify-between"><span>Asset Mass Balance:</span><span className="text-white font-bold">${(maeiourMatrix.allocation * 25000).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span></div>
                          <div className="flex justify-between"><span>Velocity Divergence:</span><span className="text-cyan-400 font-bold">${((maeiourMatrix.intel - maeiourMatrix.resonance) * 12000).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span></div>
                          <div className="flex justify-between"><span>Resonance Yield Multiplier:</span><span className="text-amber-400 font-bold">{(maeiourMatrix.execution * 1.5).toFixed(2)}x</span></div>
                      </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Auto Router */}
            {activeSubTab === 'AUTO_ROUTER' && (
              <div className="bg-zinc-950/50 border border-zinc-900 rounded p-4 flex-1 flex flex-col justify-between overflow-y-auto max-h-[580px]">
                <div className="space-y-4">
                  <div className="border-b border-zinc-900 pb-2.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Classifier & Allocator Fusion</span>
                    <h3 className="text-sm font-extrabold text-white uppercase mt-0.5 font-sans flex items-center gap-1.5">
                      <Network className={`h-4 w-4 ${themeTextColors[activeConsoleColor]}`} /> Autopoietic Router
                    </h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal text-left">
                    Ingests regional performance metrics to automatically route specific .aeiou frequency sweeps and trigger on-chain smart contract transactions to underperforming geometric nodes.
                  </p>

                  <div className="space-y-3 p-3 bg-zinc-900/60 border border-zinc-800 rounded mt-4 text-left">
                      <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-cyan-400 tracking-wider">AUTO-ROUTER ENGINE</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-950 border border-blue-800 text-blue-400 font-mono">ON-CHAIN BRIDGE READY</span>
                      </div>
                      
                      <div className="space-y-2 text-[11px] font-mono">
                          <div className="p-2 bg-black/30 border border-zinc-900 rounded flex justify-between items-center">
                              <span>US East Node Health:</span>
                              <span className="text-emerald-400 font-bold">{(maeiourMatrix.allocation).toFixed(3)}</span>
                          </div>
                          <div className="p-2 bg-black/30 border border-zinc-900 rounded flex justify-between items-center">
                              <span>EU West Node Health:</span>
                              <span className="text-rose-400 font-bold animate-pulse">{(maeiourMatrix.resonance * 0.3).toFixed(3)}</span>
                          </div>
                      </div>
                      
                      <RegionalPerformanceChart />

                      <button onClick={() => {
                        if ((window as any).allocatorRouter) (window as any).allocatorRouter.analyzeRegionalPerformance('EU WEST', 0.15);
                        setMAEIOURMatrix(prev => ({...prev, unity: prev.unity + 0.1}));
                        if (onAddAlert) {
                          onAddAlert("SIMULATED EU WEST REVENUE DROP. INJECTING PROTECTIVE .U FREQUENCY.");
                        }
                      }} className="w-full text-center text-[10px] bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 py-2 rounded text-zinc-400 transition font-mono mt-2">
                          MANUALLY SIMULATE REGIONAL REVENUE DROP (EU WEST)
                      </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* Footer telemetry tracker status */}
      <div className="mt-6 border-t border-zinc-900 pt-4 flex flex-wrap justify-between items-center gap-4 text-[9px] text-zinc-500 uppercase z-10 font-mono">
        <div className="flex items-center gap-4">
          <span>COV_FGR: <strong className="text-zinc-300">AEIOUR_V33</strong></span>
          <span>NET: <strong className="text-zinc-300">MULTI_CHAIN_DECOUPLED</strong></span>
          <span>SYSTEM_PING: <strong className="text-emerald-500">0.02 ms</strong></span>
        </div>
        
        <div>
          <span>REVERSE-ENGINEER SYSTEM STACK // SECURED_BY_MAEIOUR_BLUEPRINTS</span>
        </div>
      </div>

    </div>
  );
}

// Inline support helpers for styling
function FileCodeIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="m10 13-2 2 2 2" />
      <path d="m14 17 2-2-2-2" />
    </svg>
  );
}
