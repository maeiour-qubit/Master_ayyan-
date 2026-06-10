/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Zap, 
  Search, 
  RotateCcw, 
  TrendingUp, 
  ShieldCheck, 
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
  BellRing,
  Radio,
  Database,
  Settings2,
  PhoneCall,
  Orbit,
  RadioTower,
  Calculator,
  TreePine,
  Grid,
  Globe2,
  Banknote,
  FileText
} from 'lucide-react';
import { M_MATRIX, R_MATRIX, W_MATRIX } from './data';
import { MatrixRole, MatrixDomain, MatrixType } from './types';
import AlloyDbPanel from './components/AlloyDbPanel';
import AutopoieticOsPanel from './components/AutopoieticOsPanel';
import PhysicalLayerPanel from './components/PhysicalLayerPanel';
import ScreenOverlayDashboard from './components/ScreenOverlayDashboard';
import SovereignEconomicsPanel from './components/SovereignEconomicsPanel';
import SovereignCodex3DPanel from './components/SovereignCodex3DPanel';
import SovereignTrendCodexPanel from './components/SovereignTrendCodexPanel';
import SovereignMediaResonancePanel from './components/SovereignMediaResonancePanel';
import SovereignVolitionCavityPanel from './components/SovereignVolitionCavityPanel';
import SovereignMaeiourNexusPanel from './components/SovereignMaeiourNexusPanel';
import SovereignMatrixCodexPanel from './components/SovereignMatrixCodexPanel';
import SovereignApiGatewayPanel from './components/SovereignApiGatewayPanel';
import SovereignCentrumCallPanel from './components/SovereignCentrumCallPanel';
import SovereignMetaTelemetryPanel from './components/SovereignMetaTelemetryPanel';
import SovereignHyperStochasticPanel from './components/SovereignHyperStochasticPanel';
import SovereignPerpetualEnginePanel from './components/SovereignPerpetualEnginePanel';
import SovereignMatlabSolventPanel from './components/SovereignMatlabSolventPanel';
import SovereignAmalgamationHubPanel from './components/SovereignAmalgamationHubPanel';
import SovereignVenusProjectPanel from './components/SovereignVenusProjectPanel';
import SovereignExpandedTelemetryPanel from './components/SovereignExpandedTelemetryPanel';
import SovereignCodeXGridPanel from './components/SovereignCodeXGridPanel';
import SovereignCommonsTrustPanel from './components/SovereignCommonsTrustPanel';
import SovereignGroverAmplifierPanel from './components/SovereignGroverAmplifierPanel';
import SovereignCoreOrchestratorPanel from './components/SovereignCoreOrchestratorPanel';
import SovereignHybridEquityLedgerPanel from './components/SovereignHybridEquityLedgerPanel';
import SovereignTechnicalAnalysisPanel from './components/SovereignTechnicalAnalysisPanel';
import SovereignDialecticPanel from './components/SovereignDialecticPanel';
import SovereignRegistryExplorerPanel from './components/SovereignRegistryExplorerPanel';
import SovereignUniversalRemixPanel from './components/SovereignUniversalRemixPanel';
import SovereignNavigator from './components/SovereignNavigator';
import SovereignDNSMatrixPanel from './components/SovereignDNSMatrixPanel';
import SovereignAdaptabilityEnginePanel from './components/SovereignAdaptabilityEnginePanel';
import SovereignAirlockTerminal from './components/SovereignAirlockTerminal';
import SovereignContemplationLogPanel from './components/SovereignContemplationLogPanel';
import SovereignInfiniteTaxonomyPanel from './components/SovereignInfiniteTaxonomyPanel';
import SovereignAeiouTldPanel from './components/SovereignAeiouTldPanel';
import SovereignAeiouSmartContractPanel from './components/SovereignAeiouSmartContractPanel';
import SovereignWeb4OwnershipPanel from './components/SovereignWeb4OwnershipPanel';
import SovereignGoogleOmniversePanel from './components/SovereignGoogleOmniversePanel';

import SovereignFormalizationCodex from './components/SovereignFormalizationCodex';
import SovereignMaeiourMiningHub from './components/SovereignMaeiourMiningHub';
import SovereignYoutubeDashboard from './components/youtube-dashboard/SovereignYoutubeDashboard';
import MaeiourSmartHeader from './components/MaeiourSmartHeader';
import SovereignAutonomousAgencyPanel from './components/SovereignAutonomousAgencyPanel';
import SovereignRSEVisualizerPanel from './components/SovereignRSEVisualizerPanel';
import SovereignOmniGridNexusPanel from './components/SovereignOmniGridNexusPanel';
import SovereignAutoPlayGameplayPanel from './components/SovereignAutoPlayGameplayPanel';
import SovereignEternalLifeEnginePanel from './components/SovereignEternalLifeEnginePanel';
import SovereignAntiGravityProtocolPanel from './components/SovereignAntiGravityProtocolPanel';
import SovereignPromptMatrixPanel from './components/SovereignPromptMatrixPanel';
import SovereignGovernanceProposalTerminalPanel from './components/SovereignGovernanceProposalTerminalPanel';
import SovereignSingularitySimulatorPanel from './components/SovereignSingularitySimulatorPanel';
import SovereignContinuumAutomatonPanel from './components/SovereignContinuumAutomatonPanel';
import SovereignConglomerateValuationPanel from './components/SovereignConglomerateValuationPanel';
import SovereignIdeationExportPanel from './components/SovereignIdeationExportPanel';
import SovereignEntityCodexPanel from './components/SovereignEntityCodexPanel';
import SovereignCouldabilityEnginePanel from './components/SovereignCouldabilityEnginePanel';
import SovereignAppRemixerPanel from './components/SovereignAppRemixerPanel';
import SovereignMatrixDisplacementPanel from './components/SovereignMatrixDisplacementPanel';
import SovereignMaeiourAnatomyProtocolPanel from './components/SovereignMaeiourAnatomyProtocolPanel';
import SovereignLifeContextLogPanel from './components/SovereignLifeContextLogPanel';

import SovereignMaeiourUnifiedInterfacePanel from './components/SovereignMaeiourUnifiedInterfacePanel';
import SovereignLogCorePanel from './components/SovereignLogCorePanel';
import SovereignDigitalPlugAndPlayPanel from './components/SovereignDigitalPlugAndPlayPanel';
import SovereignBridgeConsole from './components/SovereignBridgeConsole';
import SovereignPlaybookEngine from './components/SovereignPlaybookEngine';

import { sovereignState } from './utils/sovereignState';
import { initAuth } from './auth';

export default function App() {
  // Primary Navigation State
  const [mainTab, setMainTab] = useState<'SOVEREIGN_PLAYBOOK_ENGINE' | 'LATTICE' | 'ALLOYDB' | 'AUTOPOIETIC' | 'DIALECTIC_RESONANCE' | 'PHYSICAL_LAYER' | 'SCREEN_OVERLAY' | 'ECONOMICS' | 'CODEX_3D' | 'TREND_CODEX' | 'MEDIA_RESONANCE' | 'VOLITION_CAVITY' | 'NEXUS_FLOW' | 'MATRIX_CODEX' | 'API_GATEWAY' | 'CENTRUM_CALL' | 'META_TELEMETRY' | 'HYPER_STOCHASTIC' | 'PERPETUAL_ENGINE' | 'MATLAB_SOLVENT' | 'AMALGAMATION_HUB' | 'VENUS_PROJECT' | 'EXPANDED_TELEMETRY' | 'CODE_X_GRID' | 'DNS_MATRIX' | 'COMMONS_TRUST' | 'GROVER_AMPLIFIER' | 'CORE_ORCHESTRATOR' | 'HYBRID_EQUITY' | 'TECHNICAL_ANALYSIS' | 'REGISTRY_EXPLORER' | 'UNIVERSAL_REMIX' | 'ADAPTABILITY_ENGINE' | 'AIRLOCK_TERMINAL' | 'INFINITE_TAXONOMY' | 'AEIOU_TLD' | 'AEIOU_SMART_CONTRACT' | 'WEB4_OWNERSHIP' | 'GOOGLE_OMNIVERSE' | 'YOUTUBE_DASHBOARD' | 'FORMALIZATION_CODEX' | 'MAEI_MINING_HUB' | 'AUTONOMOUS_AGENCY' | 'RSE_VISUALIZER' | 'CONTEMPLATION_LOG' | 'OMNI_GRID_NEXUS' | 'AUTO_PLAY_GAMEPLAY' | 'ETERNAL_LIFE_ENGINE' | 'ANTI_GRAVITY' | 'PROMPT_MATRIX' | 'GOVERNANCE_TERMINAL' | 'SINGULARITY_SIMULATOR' | 'CONTINUUM_AUTOMATON' | 'CONGLOMERATE_VALUATION' | 'IDEATION_EXPORT' | 'ENTITY_CODEX' | 'COULDABILITY_ENGINE' | 'APP_REMIXER' | 'MATRIX_DISPLACEMENT' | 'MAEIOUR_ANATOMY' | 'SOVEREIGN_LIFE_CONTEXT_LOG' | 'MAEIOUR_UNIFIED_INTERFACE' | 'SOVEREIGN_LOG_CORE' | 'DIGITAL_PLUG_PLAY' | 'SOVEREIGN_BRIDGE'>('SOVEREIGN_PLAYBOOK_ENGINE');

  // Load sovereign state authentication restore and daily upload trigger
  useEffect(() => {
    initAuth(
      (user, token) => {
        console.log('[App] Auth restored, enabling automated Google Drive daily synchronization');
        sovereignState.checkAndExecuteDailyPush();
      },
      () => {
        console.log('[App] Auth idle or guest session');
      }
    );
  }, []);

  // Background Telemetry Homeostasis Engine (UltimatumPeaceDaemon)
  useEffect(() => {
    // 1. WITHIN loop
    const withinInterval = setInterval(async () => {
      const currentState = sovereignState.getEngineState();
      if (currentState === 'ABSOLUTE_HOMEODYNAMIC') {
        await sovereignState.writeTelemetry("WITHIN", "MATRIX_STATE_CONTROLLER", {
          canvas_phase_stabilized: true,
          chroma_leak_value: 0.000,
          z_axis_alignment: "PERFECT_CONSTANT"
        });
      } else if (currentState === 'SELF_HEALING_RECOVERY') {
        await sovereignState.writeTelemetry("WITHIN", "EXECUTE_AUTO_RECOVERY", {
          target: "Z_AXIS_FLUSH"
        });
        setTimeout(async () => {
          await sovereignState.setEngineState('ABSOLUTE_HOMEODYNAMIC');
          await sovereignState.writeTelemetry("WITHIN", "HOMEOSTASIS_RESTORED", {
            status: "UNCONDITIONED_QUIET"
          });
        }, 1500);
      }
    }, 5000);

    // 2. WITHOUT loop
    const incomingStreams = [
      "The background network noise is operating normally today.",
      "System nominal, checking data logs across the mesh.",
      "Breathe the line. Breathe the line. Focus the center.",
      "Standard atmospheric telemetry parsing correctly.",
      "Align the sequence. Align the sequence. Freeze the frame.",
      "No anomalies detected in the current biological sensor sweep.",
      "Listen to the clock. Listen to the clock. Listen to the clock."
    ];

    const withoutInterval = setInterval(async () => {
      const payload = incomingStreams[Math.floor(Math.random() * incomingStreams.length)];
      await sovereignState.ingestSensorMatrix(payload);
    }, 7500);

    // 3. Z-CORE Loop
    const zCoreInterval = setInterval(async () => {
      sovereignState.incrementParityCheckCount();
      await sovereignState.writeTelemetry("Z-CORE", "IMMUTABILITY_AUDIT", {
        status: "PARITY_VERIFIED",
        chain_length: sovereignState.getLogs().length,
        active_hash: sovereignState.getLastBlockHash().slice(0, 16) + '...'
      });
      
      // Keep check for daily upload alive
      sovereignState.checkAndExecuteDailyPush();
    }, 12000);

    return () => {
      clearInterval(withinInterval);
      clearInterval(withoutInterval);
      clearInterval(zCoreInterval);
    };
  }, []);




  // Primary Dashboard States
  const [wealthScore, setWealthScore] = useState<number>(45000.00);
  const [healthScore, setHealthScore] = useState<number>(92.0);
  const [harmonyScore, setHarmonyScore] = useState<number>(0.84);
  const [excitationHz, setExcitationHz] = useState<number>(12.8);
  const [symmetricBalance, setSymmetricBalance] = useState<number>(0.50);
  const [groundingDb, setGroundingDb] = useState<number>(6.5);
  const [selectedDomain, setSelectedDomain] = useState<MatrixDomain | 'ALL'>('ALL');
  const [currentActiveIndex, setCurrentActiveIndex] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'WAEIOUR' | 'RAEIOUW'>('WAEIOUR');
  
  // Compiler animation state
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compileProgress, setCompileProgress] = useState<number>(100);
  const [lockFortified, setLockFortified] = useState<boolean>(true);
  const [copiedCodeCode, setCopiedCodeCode] = useState<boolean>(false);
  
  // Interactive UI utilities
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bellRingsCount, setBellRingsCount] = useState<number>(0);
  const [bellTriggerActive, setBellTriggerActive] = useState<boolean>(false);
  const [systemAlertLog, setSystemAlertLog] = useState<string[]>([
    'SYSTEM GREETS USER: maeiour.world@gmail.com',
    'B.U.R.N. MAEIOUR Algorithm LOADED // 90 INTERLOCKING CHANNELS READY',
    'THE LOCK PROTOCOL UNFORTIFIED SYSTEM STATUS: STEADY'
  ]);

  // Autogenous Lexeme Kernel States
  const [rotationKey, setRotationKey] = useState<'MAEIOUR' | 'RUOIEAM' | 'WAEIOUR' | 'RAEIOUW'>('MAEIOUR');
  const [activeFacet, setActiveFacet] = useState<'MAROLOGY' | 'MEROLOGY' | 'MIROLOGY' | 'MOROLOGY' | 'MUROLOGY'>('MAROLOGY');
  const [selectedTab, setSelectedTab] = useState<'INSPECTOR' | 'KERNEL'>('KERNEL');
  const [activeMorpheme, setActiveMorpheme] = useState<string>('MER');
  const [lastTickMessage, setLastTickMessage] = useState<string>('Idling...');
  const [dirichletWeights, setDirichletWeights] = useState<Record<string, number>>({
    M: 0.15, A: 0.14, E: 0.15, I: 0.14, O: 0.14, U: 0.14, R: 0.14
  });
  const [alkLog, setAlkLog] = useState<string[]>([
    'KERNEL INITIALIZED // autogenous lexeme network online.',
    'BOOTSTRAPPING CORPUS FEED... [M|A|E|I|O|U|R] templates preloaded.',
    'Linguistic Alloy pentagonal key aligned at standard MAEIOUR.'
  ]);

  // Autopoiesis Loop emulation
  useEffect(() => {
    const morphemes = [
      'MAR', 'MER', 'MIR', 'MOR', 'MUR', 
      'RAM', 'REM', 'RIM', 'ROM', 'RUM', 
      'WAR', 'WER', 'WIR', 'WOR', 'WUR', 
      'RAW', 'REW', 'RIW', 'ROW', 'RUW'
    ];
    
    const initialSeeds: Record<string, string[]> = {
      M: ['Mastery', 'Morphology', 'Meaning', 'Merge', 'Mercy', 'Mirror', 'Moral', 'Momentum', 'Murmur', 'Maturity'],
      A: ['Agency', 'Abstraction', 'Attribution', 'Alignment', 'Archetype'],
      E: ['Ethical', 'Elicitation', 'Etymology', 'Era', 'Ergo', 'Emerge'],
      I: ['Interpretation', 'Innovation', 'Intelligence', 'Irradiate', 'Irrigate'],
      O: ['Openness', 'Observation', 'Oracle', 'Order', 'Origin', 'Orbit'],
      U: ['Universality', 'Unification', 'Usage', 'Urtext', 'Urge'],
      R: ['Resonance', 'Realization', 'Resourcefulness', 'Remedy', 'Remix', 'Ruminate', 'Rhythm', 'Review', 'Room', 'Arrow']
    };

    const gateRecipes: Record<string, string> = {
      MAR: 'Rx(θx) • Ry(θy) • Rz(θz) // Structural compression/expansion',
      MER: 'iSWAP • CZ • CNOT // Merging probability fields',
      MIR: 'H • Z • H // Symmetric reflection of registers',
      MOR: 'Controlled-Phase Rz(φ) // Collapse scheduling boundaries',
      MUR: 'e^{-iHt} unitary time-evolution // Evolve and anneal ambiguity',
      RAM: 'Controlled multi-target CNOT // Tree expansion impulse',
      REM: 'S, S† phase error reweighting // Error-bias correction',
      RIM: 'Cyclic permutations & SWAP rings // Perimeter boundary loops',
      ROM: 'Subspace carving Π // Dynamic layout reallocation',
      RUM: 'Rx(ωt) periodic drive // Floquet pulse sequences',
      WAR: 'Controlled Rk phase-kickback // Wave interference shaping',
      WER: 'Controlled Rk phase-kickback // Wave interference shaping',
      WIR: 'Controlled Rk phase-kickback // Wave interference shaping',
      WOR: 'Controlled Rk phase-kickback // Wave interference shaping',
      WUR: 'Controlled Rk phase-kickback // Wave interference shaping',
      RAW: 'Grover diffusion D & readout tuning // Bias steering',
      REW: 'Grover diffusion D & readout tuning // Bias steering',
      RIW: 'Grover diffusion D & readout tuning // Bias steering',
      ROW: 'Grover diffusion D & readout tuning // Bias steering',
      RUW: 'Grover diffusion D & readout tuning // Bias steering'
    };

    const interval = setInterval(() => {
      // Pick random morpheme
      const randomMorph = morphemes[Math.floor(Math.random() * morphemes.length)];
      setActiveMorpheme(randomMorph);
      
      // Get a matching random seed word based on starting letter of the morpheme
      const startLetter = randomMorph[0];
      const matchingSeeds = initialSeeds[startLetter] || ['Linguistic'];
      const randomSeed = matchingSeeds[Math.floor(Math.random() * matchingSeeds.length)];

      // Generate stochastic nudge over Dirichlet-ish weights
      setDirichletWeights(prev => {
        const next = { ...prev };
        const keys = Object.keys(next);
        const addKey = keys[Math.floor(Math.random() * keys.length)];
        const subKey = keys[Math.floor(Math.random() * keys.length)];
        
        const change = 0.02;
        next[addKey] = Math.min(0.35, (next[addKey] as number) + change);
        if (addKey !== subKey) {
          next[subKey] = Math.max(0.02, (next[subKey] as number) - change);
        }
        
        // Normalize
        let sum = 0;
        keys.forEach(k => {
          sum += (next[k] as number) || 0;
        });
        keys.forEach(k => {
          const currentVal = (next[k] as number) || 0;
          next[k] = parseFloat((currentVal / (sum || 1)).toFixed(3));
        });
        return next;
      });

      const recipe = gateRecipes[randomMorph] || 'Identity transform';
      const timestamp = new Date().toUTCString().slice(17, 25);
      
      setLastTickMessage(`[${timestamp}] SAMPLER EMITTED: ${randomMorph}`);
      
      setAlkLog(prev => {
        const entries = [
          `[${timestamp}] [ALK] Ingesting corpus segment for seed: "${randomSeed}"`,
          `[${timestamp}] [ALK] Intentionsampler: emitting morpheme ${randomMorph}`,
          `[${timestamp}] [ALK] Morpheme compiled to gate family: ${recipe}`,
          `[${timestamp}] [ALK] Key alignment ${rotationKey} -> calibrating resonance...`
        ];
        // append only a few at a time to keep it lively
        const updated = [...entries, ...prev];
        return updated.slice(0, 30);
      });
    }, 2800);

    return () => clearInterval(interval);
  }, [rotationKey]);

  // Audio & Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Core time indicator (UTC representation)
  const [utcTimestamp, setUtcTimestamp] = useState<string>('2026-05-28 00:16:00 UTC');
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      // Add fake drift to make it look hyper-sensory
      const msDrift = Math.floor(Math.random() * 99).toString().padStart(2, '0');
      setUtcTimestamp(now.toISOString().replace('T', ' ').substring(0, 19) + `.${msDrift} UTC`);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // --- MAEIOUR OPERATOR ALGEBRA & PREDICTIVE FUTURE TIMELINE ---
  const [operatorAlgebra, setOperatorAlgebra] = useState({
    mar: 55,
    mer: 48,
    mir: 62,
    mor: 42,
    mur: 56,
    balance: 50,
    temporal: 52
  });

  const [futureTimeline, setFutureTimeline] = useState({
    mar: 50,
    mer: 50,
    mir: 50,
    mor: 50,
    mur: 50,
    balance: 50,
    temporal: 50
  });

  // Calculate Matrix Drift based on quadratic mean absolute deviation
  const matrixDrift = useMemo(() => {
    const diffMar = operatorAlgebra.mar - futureTimeline.mar;
    const diffMer = operatorAlgebra.mer - futureTimeline.mer;
    const diffMir = operatorAlgebra.mir - futureTimeline.mir;
    const diffMor = operatorAlgebra.mor - futureTimeline.mor;
    const diffMur = operatorAlgebra.mur - futureTimeline.mur;
    const diffBalance = operatorAlgebra.balance - futureTimeline.balance;
    const diffTemporal = operatorAlgebra.temporal - futureTimeline.temporal;

    const mse = (
      Math.pow(diffMar, 2) +
      Math.pow(diffMer, 2) +
      Math.pow(diffMir, 2) +
      Math.pow(diffMor, 2) +
      Math.pow(diffMur, 2) +
      Math.pow(diffBalance, 2) +
      Math.pow(diffTemporal, 2)
    ) / 7;

    return Math.min(100, Math.sqrt(mse));
  }, [operatorAlgebra, futureTimeline]);

  // Background observer drifting the predictive vector slightly over cycle tick periods
  useEffect(() => {
    const driftInterval = setInterval(() => {
      setFutureTimeline(prev => ({
        mar: Math.max(15, Math.min(85, Math.round(prev.mar + (Math.random() - 0.5) * 6))),
        mer: Math.max(15, Math.min(85, Math.round(prev.mer + (Math.random() - 0.5) * 6))),
        mir: Math.max(15, Math.min(85, Math.round(prev.mir + (Math.random() - 0.5) * 6))),
        mor: Math.max(15, Math.min(85, Math.round(prev.mor + (Math.random() - 0.5) * 6))),
        mur: Math.max(15, Math.min(85, Math.round(prev.mur + (Math.random() - 0.5) * 6))),
        balance: Math.max(15, Math.min(85, Math.round(prev.balance + (Math.random() - 0.5) * 6))),
        temporal: Math.max(15, Math.min(85, Math.round(prev.temporal + (Math.random() - 0.5) * 6)))
      }));
    }, 4000);

    return () => clearInterval(driftInterval);
  }, []);

  // Filter lists based on domain and search
  const filteredM = useMemo(() => {
    return M_MATRIX.filter(item => {
      const mDomain = selectedDomain === 'ALL' || item.domain === selectedDomain;
      const mSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.focus.toLowerCase().includes(searchQuery.toLowerCase());
      return mDomain && mSearch;
    });
  }, [selectedDomain, searchQuery]);

  const filteredR = useMemo(() => {
    return R_MATRIX.filter(item => {
      const rDomain = selectedDomain === 'ALL' || item.domain === selectedDomain;
      const rSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.focus.toLowerCase().includes(searchQuery.toLowerCase());
      return rDomain && rSearch;
    });
  }, [selectedDomain, searchQuery]);

  const filteredW = useMemo(() => {
    return W_MATRIX.filter(item => {
      const wDomain = selectedDomain === 'ALL' || item.domain === selectedDomain;
      const wSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.focus.toLowerCase().includes(searchQuery.toLowerCase());
      return wDomain && wSearch;
    });
  }, [selectedDomain, searchQuery]);

  // Selected Items for current inspector row
  const currentM = useMemo(() => M_MATRIX.find(i => i.index === currentActiveIndex), [currentActiveIndex]);
  const currentR = useMemo(() => R_MATRIX.find(i => i.index === currentActiveIndex), [currentActiveIndex]);
  const currentW = useMemo(() => W_MATRIX.find(i => i.index === currentActiveIndex), [currentActiveIndex]);

  // Handle live canvas resonance wave generator with key rotation adaptations
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      const parentWidth = rect?.width || 300;
      const parentHeight = rect?.height || 100;
      
      // Set resolution with crisp scaling
      canvas.width = parentWidth;
      canvas.height = Math.max(70, parentHeight);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Micro grids
      ctx.strokeStyle = 'rgba(55, 65, 81, 0.4)';
      ctx.lineWidth = 1;
      const gridSpacing = 30;
      for (let x = 0; x < canvas.width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      const midY = canvas.height / 2;
      const amp = (canvas.height / 3.4) * (0.3 + excitationHz / 40);

      // Key specific phase or parity adjustment
      const parity = rotationKey === 'RUOIEAM' ? -1 : 1;

      // 1. M-Matrix Curve (Vanguard: Amber Projection / Reversed Red)
      ctx.strokeStyle = rotationKey === 'RUOIEAM' ? '#ff3b30' : 'rgba(245, 158, 11, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const factor = x / canvas.width;
        const envelope = factor * (2.0 - symmetricBalance * 1.5);
        
        let yDelta = Math.sin(parity * phase + (x / canvas.width) * Math.PI * 3.5) * amp * envelope;
        
        // Root mode alters structural waveform to stepped intervals
        if (rotationKey === 'RAEIOUW') {
          yDelta = Math.round(yDelta / 10) * 10;
        }

        const y = midY + yDelta;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // 2. R-Matrix Curve (Anchor: Indigo Recoil)
      ctx.strokeStyle = rotationKey === 'WAEIOUR' ? '#a78bfa' : 'rgba(129, 140, 248, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const factor = 1.0 - (x / canvas.width);
        const envelope = factor * (0.5 + symmetricBalance * 1.5);
        
        let yDelta = Math.cos(-phase * 0.8 * parity + (x / canvas.width) * Math.PI * 3.5) * amp * envelope;
        
        if (rotationKey === 'RAEIOUW') {
          yDelta = Math.round(yDelta / 10) * 10;
        }

        const y = midY + yDelta;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. W-Matrix Curve (Resonant Sync: Cyan / Emerald / Quantum Waves)
      ctx.strokeStyle = rotationKey === 'WAEIOUR' ? '#66FCF1' : (rotationKey === 'RAEIOUW' ? '#45A29E' : '#10b981');
      ctx.lineWidth = 2.5;
      ctx.shadowColor = rotationKey === 'WAEIOUR' ? 'rgba(102, 252, 241, 0.6)' : 'rgba(16, 185, 129, 0.3)';
      ctx.shadowBlur = rotationKey === 'WAEIOUR' ? 12 : 8;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        let angle = (x / canvas.width) * Math.PI * 6.5 + phase * 1.2 * parity;
        
        // Wave mode introduces secondary harmonics (superposition of waves)
        let noiseOffset = Math.sin(phase * 4 + x * 0.15) * (4 * Math.max(0, 10 - groundingDb));
        if (rotationKey === 'WAEIOUR') {
          angle += Math.sin((x / canvas.width) * Math.PI * 12) * 0.8;
          noiseOffset += Math.sin(phase * 8) * 6;
        }

        let yDelta = Math.sin(angle) * amp * 0.75 + noiseOffset;
        
        if (rotationKey === 'RAEIOUW') {
          yDelta = Math.round(yDelta / 12) * 12; // extreme lineage quantization
        }

        const y = midY + yDelta;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      phase += 0.04 * (1 + excitationHz / 50);
      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [excitationHz, symmetricBalance, groundingDb, viewMode, rotationKey]);

  // Reality compiler code generator based on live parameters
  const compiledRealityCode = useMemo(() => {
    if (!currentM || !currentR || !currentW) return '// Select a system index slot to compile';

    const cleanMName = currentM.name.replace(/\s+/g, '');
    const cleanRName = currentR.name.replace(/\s+/g, '');
    const cleanWName = currentW.name.replace(/\s+/g, '');

    const keySpecificHeader = (() => {
      switch (rotationKey) {
        case 'RUOIEAM':
          return ` * [TIME REVERSAL PARITY] Antiunitary phase SWAP enabled
 * Register feedback mirrored to decode ethical inversions.
 * Parity shift: SWAP_pi gate family active.`;
        case 'WAEIOUR':
          return ` * [QUANTUM FOURIER WAVEFIELD] Global QFT applied across segments
 * Resonance frequency tuned to ${excitationHz.toFixed(1)}Hz memory.
 * phase_gradient_Rz(theta) engaged.`;
        case 'RAEIOUW':
          return ` * [ANCESTRAL CAUSAL BASE] Lineage uncomputation of registers
 * Permutation matrix PI compiled. Uncomputing ancillae.
 * History restored to etymological origins.`;
        default:
          return ` * [IDENTITY MATRIX FRAME] Default morphological alignment
 * MAROLOGY / MEROLOGY standard calibration.`;
      }
    })();

    const weightLayout = `M:${(dirichletWeights.M * 100).toFixed(1)}% | A:${(dirichletWeights.A * 100).toFixed(1)}% | E:${(dirichletWeights.E * 100).toFixed(1)}% | I:${(dirichletWeights.I * 100).toFixed(1)}% | O:${(dirichletWeights.O * 100).toFixed(1)}% | U:${(dirichletWeights.U * 100).toFixed(1)}% | R:${(dirichletWeights.R * 100).toFixed(1)}%`;

    return `/**
 * ==============================================================
 * MAEIOUR AUTOGENOUS LEXEME KERNEL (THE LOCK GATEWAY)
 * COMPILED AT: ${utcTimestamp}
 * CORE ROTATING KEY: ${rotationKey}
 * RESONATOR WEIGHTS: [ ${weightLayout} ]
${keySpecificHeader}
 * ACTIVE FACET: ${activeFacet} // tumbler alignment: ONLINE
 * SLOT TRIPLET COMPILATION: #${currentActiveIndex} [${currentW.prefix.toUpperCase()}-MATRIX]
 * STABILITY CONFIDENCE: ${lockFortified ? '100% MAXIMUM FORTIFIED' : '45% UNFORTIFIED WARNING'}
 * ==============================================================
 */

import { executeVanguard } from '@maeio/vanguard-${currentM.domain.toLowerCase()}';
import { executeAnchor } from '@maeio/anchor-${currentR.domain.toLowerCase()}';
import { waveSynthesizer } from '@maeio/resonance-wave';
import { lexemeKernel } from '@maeio/autogenous-kernel';

// PRINCIPLE VECTOR SYMMETRY
const WEIGHT_M = ${(1.0 - symmetricBalance).toFixed(3)};
const WEIGHT_R = ${symmetricBalance.toFixed(3)};
const EXCITATION = ${excitationHz.toFixed(2)} Hz;
const GROUNDING_ATTENUATION = -${groundingDb.toFixed(1)} dB;

export async function constructQuantumLexemeSlot${currentActiveIndex}() {
  // 1. Initialize Lexeme Kernel in ${rotationKey} mode
  const kernelInstance = await lexemeKernel.init({
    mode: "${rotationKey}",
    activeFacet: "${activeFacet}",
    dirichletWeights: ${JSON.stringify(dirichletWeights)}
  });

  // 2. Compile Vanguard Outward Impulse
  const vanguardResult = await executeVanguard({
    role: "${currentM.name}",
    objective: "${currentM.focus}",
    actionFactor: WEIGHT_M,
    impulseClass: "${currentM.ontologicalImpulse}"
  });

  // 3. Compile Anchor Inward Recoil
  const anchorResult = await executeAnchor({
    role: "${currentR.name}",
    objective: "${currentR.focus}",
    gravityFactor: WEIGHT_R,
    recoiledWhy: "${currentR.foundationalWhy}"
  });

  // 4. Synthesize Resonance Wave via unitary gate recipes
  return waveSynthesizer.compile({
    derivedTag: "${currentW.prefix.toLowerCase()}-${currentActiveIndex}",
    underlyingVanguard: vanguardResult,
    underlyingAnchor: anchorResult,
    kernelRef: kernelInstance.getMatrixSignature(),
    parameters: {
      voltageHz: EXCITATION,
      noiseCapDc: GROUNDING_ATTENUATION,
      mode: "${viewMode}",
      rotation: "${rotationKey}"
    },
    outcomes: {
      identity: "${currentW.name}",
      focusRange: "${currentW.focus}",
      vibrationIndex: "${currentW.socialVibration}",
      morphemeUnit: "${activeMorpheme}",
      metrics: {
        power: "${currentW.powerConsumption}",
        co2: "${currentW.carbonFootprint}"
      }
    }
  });
}`;
  }, [currentActiveIndex, currentM, currentR, currentW, symmetricBalance, excitationHz, groundingDb, valActiveModeText(), lockFortified, utcTimestamp, rotationKey, activeFacet, dirichletWeights, activeMorpheme]);

  function valActiveModeText() {
    return viewMode;
  }

  // Handle triggered synthesis compiler sequence
  const startCompileEvent = () => {
    setIsCompiling(true);
    setCompileProgress(0);
    
    // Increment logs
    setSystemAlertLog(prev => [
      `[COMPILER TRIGGERED] SOLVING INTERLOCKING CHANNEL FOR INDEX #${currentActiveIndex}`,
      ...prev
    ]);

    const interval = setInterval(() => {
      setCompileProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCompiling(false);
          setLockFortified(true);
          setSystemAlertLog(l => [
            `[COMPILER SUCCESS] SLOT #${currentActiveIndex} ALIGNED INTO CONSTITUTIONAL MATRIX (FORTIFIED)`,
            ...l
          ]);
          return 100;
        }
        return prev + 10;
      });
    }, 80);
  };

  // Silent Core Mechanics Calibration Sweep of the future
  const ringTheAwakeningBell = () => {
    setBellRingsCount(prev => prev + 1);
    setBellTriggerActive(true);

    // Completely silent mechanics of the future near build for humanity
    // Performs mathematical transformation vectors rather than playing audio
    let calibrationSum = 0;
    for (let s = 0; s < 10000; s++) {
      calibrationSum += Math.sin(s * excitationHz) * Math.cos(s * symmetricBalance);
    }
    const derivedSignalCoherence = Math.abs(calibrationSum / 1000).toFixed(4);

    setSystemAlertLog(l => [
      `[CALIBRATION COMPLETED] PURE MATH SILENT FORCE CALIBRATED AT CONCURRENT SCHEDULE INDEX #${bellRingsCount + 1}`,
      `[OS METRICS] COVARIANT INTEGRITY MEASUREMENT COHERENCE: ${derivedSignalCoherence} COUNTS // ZERO FRICTION RESIDUALS.`,
      `[SILENT STATUS] ACTIVE LATCH PROTOCOLS ESTABLISHED DIRECTLY WITH BACKGROUND OS CHANNELS.`,
      ...l
    ]);

    // Briefly pulse parameters
    const oldExcitation = excitationHz;
    setExcitationHz(Math.max(1.0, oldExcitation - 4.5));
    setGroundingDb(Math.min(20.0, groundingDb + 3));

    setTimeout(() => {
      setBellTriggerActive(false);
    }, 1500);
  };

  // Copy Code to Clipboard helper
  const copyToClipboard = () => {
    navigator.clipboard.writeText(compiledRealityCode);
    setCopiedCodeCode(true);
    setSystemAlertLog(l => [`[CLIPBOARD] COMPILED REALITY'S CODE EXPORTED`, ...l]);
    setTimeout(() => setCopiedCodeCode(false), 2000);
  };

  // Trigger download of the Compiled Manifest config representation
  const downloadManifestJSON = () => {
    const rawData = {
      compilerStatus: lockFortified ? 'FORTIFIED' : 'UNFORTIFIED',
      utcTimestamp,
      parameters: {
        excitationHz,
        symmetricBalance,
        groundingDb,
        mode: viewMode
      },
      activeSlot: {
        index: currentActiveIndex,
        vanguard: currentM,
        anchor: currentR,
        waveDerivative: currentW
      }
    };
    const blob = new Blob([JSON.stringify(rawData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `maeiour-real-time-maeiour-slot-${currentActiveIndex}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setSystemAlertLog(l => [`[MANIFEST] DOWNLOADED CONFIG FILE`, ...l]);
  };

  // Quick reset for stabilizers
  const resetTensionMetrics = () => {
    setExcitationHz(12.8);
    setSymmetricBalance(0.50);
    setGroundingDb(6.5);
    setSystemAlertLog(l => [`[TUNER] SYMMETRIC BALANCE & FREQUENCY RESTORED TO DEFAULT CALIBRATION`, ...l]);
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#C5C6C7] antialiased font-mono flex flex-col selection:bg-brand-cyan/25 selection:text-brand-cyan cyber-grid relative">
      
      {/* ────────────────── TOP DOCK HEADER ────────────────── */}
      <MaeiourSmartHeader viewMode={viewMode} utcTimestamp={utcTimestamp} matrixDrift={matrixDrift} />

      {/* ────────────────── MAIN LAYOUT ────────────────── */}
      <div className="flex flex-grow overflow-hidden">
        <SovereignNavigator 
           currentTab={mainTab}
           onSelect={(comp) => setMainTab(comp as any)}
        />
        
        {/* Main Content Area */}
        <div className="flex-grow flex flex-col overflow-hidden bg-[#040508]">


      {mainTab === 'SOVEREIGN_PLAYBOOK_ENGINE' ? (
        <div className="flex-grow overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-zinc-800">
          <SovereignPlaybookEngine 
            operatorAlgebra={operatorAlgebra} 
            setOperatorAlgebra={setOperatorAlgebra} 
            futureTimeline={futureTimeline} 
            matrixDrift={matrixDrift} 
          />
        </div>
      ) : mainTab === 'LATTICE' ? (
        <>
          {/* ────────────────── TUNING SLIDER CONTROL BAR ────────────────── */}
          <section className="bg-[#1F2833]/30 border-b border-brand-cyan/15 px-6 py-4 grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
        
        {/* Excitation Slider */}
        <div className="space-y-1.5 bg-[#0B0C10] p-3 rounded border border-brand-teal/20 hover:border-brand-cyan/30 transition-colors">
          <div className="flex justify-between items-center">
            <label className="text-xs font-mono font-bold tracking-wider text-brand-teal uppercase flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5 text-brand-cyan" /> MAEIOUR MASTER BUS CLOCK
            </label>
            <span className="text-xs font-mono text-brand-cyan bg-[#1F2833] px-1.5 py-0.5 rounded font-bold border border-brand-teal/20">{excitationHz.toFixed(1)} GHz</span>
          </div>
          <input 
            type="range" 
            min="1.0" 
            max="30.0" 
            step="0.2"
            value={excitationHz}
            onChange={(e) => {
              setExcitationHz(parseFloat(e.target.value));
              setLockFortified(false);
            }}
            className="w-full h-1 bg-brand-slate rounded appearance-none cursor-pointer accent-brand-cyan focus:outline-none"
          />
          <span className="block text-[10px] text-[#8892B0] leading-tight font-mono uppercase">
            // Drives core system heartbeat ticks. Modifies background maeiour calculations.
          </span>
        </div>

        {/* Symmetric Balance Slider */}
        <div className="space-y-1.5 bg-[#0B0C10] p-3 rounded border border-brand-teal/20 hover:border-brand-cyan/30 transition-colors">
          <div className="flex justify-between items-center">
            <label className="text-xs font-mono font-bold tracking-wider text-brand-teal uppercase flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-brand-cyan" /> MAEIOUR SCHEDULER BALANCER
            </label>
            <span className="text-xs font-mono text-brand-cyan bg-[#1F2833] px-1.5 py-0.5 rounded font-bold border border-brand-teal/20">{(1 - symmetricBalance).toFixed(2)} M : {symmetricBalance.toFixed(2)} R</span>
          </div>
          <input 
            type="range" 
            min="0.05" 
            max="0.95" 
            step="0.01"
            value={symmetricBalance}
            onChange={(e) => {
              setSymmetricBalance(parseFloat(e.target.value));
              setLockFortified(false);
            }}
            className="w-full h-1 bg-brand-slate rounded appearance-none cursor-pointer accent-brand-cyan focus:outline-none"
          />
          <span className="block text-[10px] text-[#8892B0] leading-tight font-mono uppercase">
            // Balancing index weight: left M-matrix vs right R-matrix process schedules.
          </span>
        </div>

        {/* Grounding Slider */}
        <div className="space-y-1.5 bg-[#0B0C10] p-3 rounded border border-brand-teal/20 hover:border-brand-cyan/30 transition-colors">
          <div className="flex justify-between items-center">
            <label className="text-xs font-mono font-bold tracking-wider text-brand-teal uppercase flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5 text-brand-cyan" /> STABILITY THROTTLING LIMIT
            </label>
            <span className="text-xs font-mono text-brand-cyan bg-[#1F2833] px-1.5 py-0.5 rounded font-bold border border-brand-teal/20">-{groundingDb.toFixed(1)} dB</span>
          </div>
          <input 
            type="range" 
            min="0.0" 
            max="20.0" 
            step="0.5"
            value={groundingDb}
            onChange={(e) => {
              setGroundingDb(parseFloat(e.target.value));
              setLockFortified(false);
            }}
            className="w-full h-1 bg-brand-slate rounded appearance-none cursor-pointer accent-brand-cyan focus:outline-none"
          />
          <span className="block text-[10px] text-[#8892B0] leading-tight font-mono uppercase">
            // Protects system sockets. Attenuates background noise levels safely.
          </span>
        </div>

        {/* Dual Mode Switch */}
        <div className="p-3 bg-[#1F2833]/50 rounded border border-brand-teal/30 flex flex-col justify-between h-full min-h-[72px] hover:border-brand-cyan/30 transition-colors">
          <div className="flex justify-between items-center">
            <span className="text-xs uppercase font-mono text-brand-cyan font-extrabold flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5" /> Ontological Paradigm
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              onClick={() => setViewMode('WAEIOUR')}
              className={`px-2 py-1.5 rounded text-[11px] font-mono uppercase font-black text-center transition cursor-pointer ${
                viewMode === 'WAEIOUR' 
                  ? 'bg-brand-cyan text-brand-dark shadow-[0_0_10px_rgba(102,252,241,0.3)]' 
                  : 'bg-[#0B0C10] text-[#8892B0] hover:text-white hover:bg-[#1F2833]'
              }`}
            >
              Wave (WAEIOUR)
            </button>
            <button
              onClick={() => setViewMode('RAEIOUW')}
              className={`px-2 py-1.5 rounded text-[11px] font-mono uppercase font-black text-center transition cursor-pointer ${
                viewMode === 'RAEIOUW' 
                  ? 'bg-brand-teal text-brand-dark shadow-[0_0_10px_rgba(69,162,158,0.3)]' 
                  : 'bg-[#0B0C10] text-[#8892B0] hover:text-white hover:bg-[#1F2833]'
              }`}
            >
              Root (RAEIOUW)
            </button>
          </div>
        </div>

      </section>

      {/* ────────────────── ACTIVE RESONANCE INTERACTIVE HARMONIZER HEADER ────────────────── */}
      <section className="bg-[#1F2833]/15 border-b border-brand-cyan/15 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Domain Selection Tabs */}
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-xs font-mono text-brand-teal mr-2 uppercase tracking-wider font-extrabold">// filter:</span>
          {(['ALL', 'Matter', 'Energy', 'Info', 'Order', 'User'] as const).map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`px-3 py-1 rounded text-xs font-mono transition cursor-pointer uppercase ${
                selectedDomain === dom
                  ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 font-black shadow-[0_0_8px_rgba(102,252,241,0.15)]'
                  : 'text-[#8892B0] hover:text-white hover:bg-[#1F2833]/30 border border-transparent'
              }`}
            >
              {dom === 'ALL' ? 'ALL DOMAINS' : dom}
            </button>
          ))}
        </div>

        {/* Real-time search */}
        <div className="relative w-full sm:w-64 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-brand-teal/50" />
          <input
            type="text"
            placeholder="Search matching roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0B0C10] border border-brand-teal/30 rounded px-3 py-1.5 pl-9 text-xs font-mono text-white placeholder-brand-teal/40 focus:outline-none focus:border-brand-cyan"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-brand-teal hover:text-white font-mono"
            >
              ×
            </button>
          )}
        </div>

        {/* Global Reset utility */}
        <button
          onClick={resetTensionMetrics}
          className="flex items-center gap-1 px-3 py-1 text-xs font-mono text-brand-teal hover:text-white border border-brand-teal/30 rounded hover:bg-[#1F2833]/40 transition ml-auto sm:ml-0 cursor-pointer uppercase tracking-wider font-extrabold"
          title="Reset matrices parameters"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </section>

      {/* ────────────────── TWO-SPINE CONDUIT LAYOUT (Core Split) ────────────────── */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-0 overflow-y-auto">
        
        {/* ================= COLUMN A: LATTICE MATRIX GRID (7 columns width in XL) ================= */}
        <section className="xl:col-span-8 p-6 flex flex-col gap-6 border-r border-brand-cyan/15 overflow-y-auto max-h-[calc(100vh-180px)]">
          
          {/* Wavefield Visualizer Plot */}
          <div className="bg-[#0B0C10] rounded border border-brand-teal/30 p-4 relative overflow-hidden shadow-lg shadow-black/40">
            <div className="flex justify-between items-center mb-2 z-10 relative">
              <div className="flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-brand-cyan animate-spin-slow" />
                <span className="text-xs font-display font-bold text-white uppercase tracking-wider">
                  LIVE RESONANT WAVEFIELD STIMULUS
                </span>
              </div>
              <span className="text-[10px] font-mono text-brand-teal">
                W-Matrix Interference : {excitationHz.toFixed(1)}Hz // balance bias {(symmetricBalance * 100).toFixed(0)}%
              </span>
            </div>
            
            {/* The animated dynamic Canvas */}
            <div className="relative h-24 bg-black/60 rounded border border-black overflow-hidden flex items-center justify-center">
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
              {bellTriggerActive && (
                <div className="absolute inset-0 bg-brand-cyan/15 backdrop-blur-[1px] flex items-center justify-center animate-pulse z-15">
                  <span className="text-xs font-mono text-brand-cyan font-extrabold tracking-widest uppercase">
                    🛎️ BELLING FREQUENCY DISCHARGE ACTIVE (HARMONIZATION COMPLETE)
                  </span>
                </div>
              )}
            </div>

            {/* Micro Legenda */}
            <div className="grid grid-cols-3 gap-2 mt-2 text-[10px] font-mono text-[#8892B0]">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-brand-teal rounded-full" />
                <span>M-Matrix (Generative Outward)</span>
              </div>
              <div className="flex items-center gap-1 justify-center">
                <span className="h-1.5 w-1.5 bg-brand-cyan rounded-full animate-ping" />
                <span>W-Matrix (Derivative Resonance Sync)</span>
              </div>
              <div className="flex items-center gap-1 justify-end">
                <span className="h-1.5 w-1.5 bg-white/50 rounded-full" />
                <span>R-Matrix (Reflective Inward Anchor)</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="text-xs font-extrabold font-display tracking-widest text-[#C5C6C7] uppercase flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-brand-cyan" /> Systemic Integration Matrix (Slots 1 - 30)
              </h2>
              <span className="text-[11px] font-mono text-brand-cyan bg-[#1F2833] px-2.5 py-0.5 border border-brand-teal/35 rounded">
                [{filteredM.length} SLOT TRIPLETS ONLINE]
              </span>
            </div>
            
            {/* Modular Lattice Matrix Triplet Rows */}
            <div className="flex flex-col gap-4">
              {Array.from({ length: 30 }, (_, index) => {
                const slotIndex = index + 1;
                
                // Fetch relevant item profiles
                const molar = M_MATRIX.find(i => i.index === slotIndex);
                const rolar = R_MATRIX.find(i => i.index === slotIndex);
                const wolar = W_MATRIX.find(i => i.index === slotIndex);
 
                // If domain filtered out, don't show it at all
                const showM = molar && (selectedDomain === 'ALL' || molar.domain === selectedDomain);
                const showR = rolar && (selectedDomain === 'ALL' || rolar.domain === selectedDomain);
                const showW = wolar && (selectedDomain === 'ALL' || wolar.domain === selectedDomain);
                
                // If search query is active and doesn't match any of the three, skip rendering
                const queryMatch = !searchQuery || 
                  (molar && (molar.name.toLowerCase().includes(searchQuery.toLowerCase()) || molar.description.toLowerCase().includes(searchQuery.toLowerCase()) || molar.focus.toLowerCase().includes(searchQuery.toLowerCase()))) ||
                  (rolar && (rolar.name.toLowerCase().includes(searchQuery.toLowerCase()) || rolar.description.toLowerCase().includes(searchQuery.toLowerCase()) || rolar.focus.toLowerCase().includes(searchQuery.toLowerCase()))) ||
                  (wolar && (wolar.name.toLowerCase().includes(searchQuery.toLowerCase()) || wolar.description.toLowerCase().includes(searchQuery.toLowerCase()) || wolar.focus.toLowerCase().includes(searchQuery.toLowerCase())));

                if ((!showM && !showR && !showW) || !queryMatch) return null;

                const isCurrentRowActive = slotIndex === currentActiveIndex;

                return (
                  <div 
                    key={slotIndex}
                    onClick={() => {
                      setCurrentActiveIndex(slotIndex);
                      setLockFortified(false);
                    }}
                    className={`grid grid-cols-1 md:grid-cols-3 gap-2.5 p-3 rounded border transition cursor-pointer text-left ${
                      isCurrentRowActive 
                        ? 'border-brand-cyan bg-[#1F2833]/40 ring-1 ring-brand-cyan/35 shadow-[0_0_15px_rgba(102,252,241,0.08)]' 
                        : 'border-[#1F2833] bg-[#0B0C10] hover:border-brand-teal/40 hover:bg-[#1F2833]/15'
                    }`}
                  >
                    
                    {/* Triplet Left Box: M-Matrix Vanguard */}
                    {molar && (
                      <div className="space-y-1 block pointer-events-none">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="font-extrabold text-brand-teal uppercase tracking-widest tracking-tighter">
                            {molar.prefix}- {slotIndex}. Vanguard
                          </span>
                          <span className="text-[#8892B0] bg-[#1F2833] px-1 py-0.2 rounded border border-brand-teal/20 text-[9px]">{molar.domain}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5 leading-snug">
                          {molar.name}
                        </h4>
                        <p className="text-xs text-brand-teal/90 truncate">{molar.focus}</p>
                        <p className="text-[11px] text-[#8892B0] line-clamp-1 leading-normal">{molar.description}</p>
                      </div>
                    )}

                    {/* Triplet Center Box: W-Matrix Synergy DERIVATION */}
                    {wolar && (
                      <div className="p-2.5 rounded bg-[#1F2833]/30 border border-brand-teal/30 space-y-1 block pointer-events-none relative overflow-hidden">
                        {/* Shimmer background animation */}
                        {isCurrentRowActive && (
                          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent animate-pulse" />
                        )}
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="font-extrabold text-brand-cyan uppercase tracking-widest tracking-tighter flex items-center gap-0.5 description-glow">
                            <span className="h-1 w-1 rounded-full bg-brand-cyan animate-ping mr-1 shadow-[0_0_4px_#66FCF1]" />
                            {wolar.prefix}- {slotIndex}. Wave
                          </span>
                          <span className="text-brand-cyan font-bold bg-[#0B0C10] px-1 rounded-sm text-[9px] border border-brand-cyan/30">DERIVED</span>
                        </div>
                        <h4 className="text-sm font-bold text-teal-100 tracking-tight leading-snug">
                          {wolar.name}
                        </h4>
                        <p className="text-xs text-brand-cyan/85 truncate">{wolar.focus}</p>
                        <p className="text-[11px] text-white/75 line-clamp-1 leading-normal italic">
                          {wolar.description}
                        </p>
                      </div>
                    )}

                    {/* Triplet Right Box: R-Matrix Anchor */}
                    {rolar && (
                      <div className="space-y-1 block pointer-events-none text-right md:text-left">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="font-extrabold text-[#9BB5C9] uppercase tracking-widest tracking-tighter">
                            {rolar.prefix}- {slotIndex}. Anchor
                          </span>
                          <span className="text-[#8892B0] bg-[#1F2833] px-1 py-0.2 rounded border border-brand-teal/20 text-[9px] hidden md:inline">{rolar.domain}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white tracking-tight leading-snug">
                          {rolar.name}
                        </h4>
                        <p className="text-xs text-[#9BB5C9]/85 truncate">{rolar.focus}</p>
                        <p className="text-[11px] text-[#8892B0] line-clamp-1 leading-normal">{rolar.description}</p>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= COLUMN B: COMPILER TERMINAL & INSPECTOR (4 width in XL) ================= */}
        <section className="xl:col-span-4 bg-[#0B0C10] border-l border-brand-cyan/15 p-6 flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-180px)]">
          
          {/* Section: Sub-Tabs Selection */}
          <div className="grid grid-cols-2 gap-2 border-b border-brand-cyan/15 pb-4 shrink-0">
            <button
              onClick={() => setSelectedTab('INSPECTOR')}
              className={`py-2 text-[11px] font-mono font-black tracking-widest uppercase transition-all duration-300 cursor-pointer rounded border text-center ${
                selectedTab === 'INSPECTOR'
                  ? 'bg-brand-cyan text-brand-dark border-brand-cyan shadow-[0_0_12px_rgba(102,252,241,0.25)] font-extrabold'
                  : 'bg-[#1F2833]/30 text-[#8892B0] border-brand-teal/20 hover:text-white hover:bg-[#1F2833]/50'
              }`}
            >
              [INSPECTOR DETAILS]
            </button>
            <button
              onClick={() => setSelectedTab('KERNEL')}
              className={`py-2 text-[11px] font-mono font-black tracking-widest uppercase transition-all duration-300 cursor-pointer rounded border text-center relative ${
                selectedTab === 'KERNEL'
                  ? 'bg-brand-teal text-[#0B0C10] border-brand-teal shadow-[0_0_12px_rgba(69,162,158,0.25)] font-extrabold'
                  : 'bg-[#1F2833]/30 text-brand-cyan border-brand-teal/20 hover:text-white hover:bg-[#1F2833]/50'
              }`}
            >
              <span className="relative flex h-2 w-2 inline-flex mr-1 items-center justify-center align-middle">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan" />
              </span>
              [LEXEME KERNEL]
            </button>
          </div>

          {selectedTab === 'INSPECTOR' && (
            <div className="space-y-6 animate-fade-in">
              {/* Section: Matrix Node Details Inspector */}
              <div className="space-y-3.5 bg-[#1F2833]/15 p-4 rounded border border-brand-teal/25 shadow-lg shadow-black/30">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-[#1F2833] text-brand-cyan border border-brand-teal/30 rounded px-1.5 py-0.5 font-mono uppercase font-extrabold tracking-wider">
                      ACTIVE MATRIX FOCUS
                    </span>
                    <h3 className="text-sm font-display font-black text-white mt-1.5 uppercase flex items-center gap-1">
                      [SLOT #{currentActiveIndex} COORDINATION]
                    </h3>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <span className="text-[#8892B0] block leading-none text-[9px] uppercase tracking-wider font-extrabold mb-1">Domain:</span>
                    <span className="text-brand-cyan font-black tracking-wide text-[11px] bg-[#1F2833] px-1.5 py-0.5 rounded border border-brand-cyan/20">{currentW?.domain}</span>
                  </div>
                </div>

                {/* Triplet breakdown summary */}
                <div className="space-y-3 pt-2">
                  
                  {/* Vanguard row info */}
                  <div className="border-l-2 border-brand-teal pl-3 py-1.5 bg-[#1F2833]/15 rounded-r">
                    <div className="text-[10px] font-mono text-brand-teal font-extrabold uppercase tracking-widest tracking-tight">
                      {currentM?.prefix}- {currentActiveIndex} Vanguard (Generative Outward)
                    </div>
                    <h4 className="text-sm font-bold text-white mt-0.5">{currentM?.name}</h4>
                    <p className="text-xs text-[#8892B0] mt-1 leading-normal">{currentM?.description}</p>

                    {/* Conditional metrics display */}
                    {viewMode === 'WAEIOUR' ? (
                      <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-brand-teal/15 text-[10px] font-mono">
                        <div>
                          <span className="text-[#8892B0]">Power Peak:</span> <span className="text-brand-cyan font-bold">{currentM?.powerConsumption}</span>
                        </div>
                        <div>
                          <span className="text-[#8892B0]">Emission Foot:</span> <span className="text-brand-cyan font-bold">{currentM?.carbonFootprint}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-2 pt-1.5 border-t border-brand-teal/15 text-[10px] font-mono text-brand-teal leading-relaxed">
                        <span className="font-extrabold uppercase tracking-wider">// Ontological Response:</span> {currentM?.ontologicalImpulse}
                      </div>
                    )}
                  </div>

                  {/* Anchor row info */}
                  <div className="border-l-2 border-brand-cyan pl-3 py-1.5 bg-[#1F2833]/15 rounded-r">
                    <div className="text-[10px] font-mono text-brand-cyan font-extrabold uppercase tracking-widest tracking-tight">
                      {currentR?.prefix}- {currentActiveIndex} Anchor (Reflective Inward)
                    </div>
                    <h4 className="text-sm font-bold text-white mt-0.5">{currentR?.name}</h4>
                    <p className="text-xs text-[#8892B0] mt-1 leading-normal">{currentR?.description}</p>

                    {/* Conditional metrics display */}
                    {viewMode === 'WAEIOUR' ? (
                      <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-brand-cyan/15 text-[10px] font-mono">
                        <div>
                          <span className="text-[#8892B0]">Power Absorb:</span> <span className="text-brand-cyan font-bold">{currentR?.powerConsumption}</span>
                        </div>
                        <div>
                          <span className="text-[#8892B0]">Social Oscillation:</span> <span className="text-brand-cyan font-bold text-[9px] truncate block">{currentR?.socialVibration}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-2 pt-1.5 border-t border-brand-cyan/15 text-[10px] font-mono text-brand-cyan leading-relaxed">
                        <span className="font-extrabold uppercase tracking-wider">// Foundational Axis:</span> {currentR?.foundationalWhy}
                      </div>
                    )}
                  </div>

                  {/* Derived wave synergistic info and derivation rationale */}
                  {currentW && (
                    <div className="p-3 bg-[#1F2833]/30 border border-brand-cyan/25 rounded space-y-2 shadow-inner">
                      <span className="text-[10px] font-mono text-brand-cyan font-extrabold uppercase tracking-widest tracking-tight flex items-center gap-1.5">
                        <Zap className="h-3 w-3 animate-pulse text-brand-cyan" />
                        {currentW.prefix}- {currentActiveIndex} Synapsed Wave
                      </span>
                      
                      <div>
                        <h4 className="text-sm font-bold text-white">{currentW.name}</h4>
                        <p className="text-[11px] text-brand-teal mt-0.5 italic">// {currentW.focus}</p>
                        <p className="text-xs text-[#C5C6C7] mt-1 leading-relaxed">{currentW.description}</p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-brand-teal/20 space-y-1">
                        <div className="text-[9px] font-mono uppercase text-brand-teal font-extrabold tracking-widest">// Derivation Harmony Analysis:</div>
                        
                        {viewMode === 'WAEIOUR' ? (
                          <div className="space-y-1 text-[11px] font-mono text-[#8892B0]">
                            <div className="flex justify-between">
                              <span>Sync Consumption:</span>
                              <span className="text-white font-bold">{currentW.powerConsumption}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Carbon Hysteresis:</span>
                              <span className="text-white font-bold">{currentW.carbonFootprint}</span>
                            </div>
                            <div className="flex flex-col pt-1">
                              <span className="text-[9px] text-[#8892B0]/80">Social Resonance Wave:</span>
                              <span className="text-brand-cyan text-xs font-bold leading-normal mt-0.5">{currentW.socialVibration}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1.5 text-[11px] font-mono text-[#8892B0] leading-relaxed pt-1">
                            <div>
                              <span className="text-brand-teal font-bold">// Ontological Dynamic:</span> {currentW.ontologicalImpulse}
                            </div>
                            <div>
                              <span className="text-brand-teal font-bold">// Core Impulse:</span> {currentW.originalImpulse}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Section: Compressive Compiler Doorframe ("The Lock") */}
              <div className="space-y-3.5 bg-[#0B0C10] p-4 rounded border border-brand-teal/25 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 h-16 w-16 bg-brand-cyan/5 rotate-45 transform translate-x-8 -translate-y-8 rounded-full pointer-events-none" />
                
                <div className="flex justify-between items-center relative">
                  <div className="flex items-center gap-1.5">
                    <FileCode2 className="h-4.5 w-4.5 text-brand-cyan" />
                    <h3 className="text-xs font-display font-black tracking-wider text-white uppercase">
                      THE LOCK COMPILER
                    </h3>
                  </div>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-extrabold tracking-wider ${
                    lockFortified 
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40' 
                      : 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/35 animate-pulse'
                  }`}>
                    {lockFortified ? 'FORTIFIED // INTEGRITY LEVEL 1' : 'PENDING ACTION // DRIFT DETECTED'}
                  </span>
                </div>

                <p className="text-[11px] text-[#8892B0] leading-relaxed font-mono uppercase">
                  // Fuses vanguard action & anchor feedback into a single crystalline reality schema doorframe.
                </p>

                {/* Compile button or progress indicator */}
                {isCompiling ? (
                  <div className="space-y-1.5 font-mono">
                    <div className="flex justify-between text-xs text-brand-cyan font-black">
                      <span>RESOLVING MAEIOUR HARMONICS...</span>
                      <span>{compileProgress}%</span>
                    </div>
                    <div className="w-full bg-[#0B0C10] h-1.5 rounded border border-brand-teal/20 overflow-hidden">
                      <div 
                        className="bg-brand-cyan h-full transition-all duration-75 shadow-[0_0_8px_#66FCF1]" 
                        style={{ width: `${compileProgress}%` }} 
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={startCompileEvent}
                      className="w-full py-2 bg-[#1F2833] text-brand-cyan border border-brand-teal/30 hover:bg-brand-cyan hover:text-brand-dark hover:border-brand-cyan font-mono font-black text-xs uppercase rounded transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Cpu className="h-4 w-4 text-inherit" /> Compile Matrix Triplet #{currentActiveIndex}
                    </button>
                  </div>
                )}

                {/* Compiler Output Console */}
                <div className="relative rounded bg-black/80 border border-brand-teal/15 p-3 h-48 overflow-y-auto font-mono text-[10px] leading-relaxed text-brand-cyan/80 select-all scrollbar-thin">
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
                    <button
                      onClick={copyToClipboard}
                      className="bg-[#1F2833] hover:bg-brand-teal/40 hover:border-brand-cyan/40 border border-brand-teal/35 rounded-sm p-1.5 text-brand-teal hover:text-white transition cursor-pointer"
                      title="Copy to clipboard"
                    >
                      {copiedCodeCode ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    </button>
                    <button
                      onClick={downloadManifestJSON}
                      className="bg-[#1F2833] hover:bg-brand-teal/40 hover:border-brand-cyan/40 border border-brand-teal/35 rounded-sm p-1 text-brand-teal hover:text-white transition cursor-pointer"
                      title="Export configuration JSON"
                    >
                      <span className="text-[8px] font-extrabold block px-1">JSON</span>
                    </button>
                  </div>
                  <pre className="whitespace-pre text-brand-cyan/90">{compiledRealityCode}</pre>
                </div>
              </div>

              {/* Section: Live System Logs Terminal */}
              <div className="bg-[#0B0C10] border border-brand-teal/20 rounded p-3 space-y-2">
                <span className="text-[9px] font-mono text-brand-teal uppercase font-bold tracking-widest block border-b border-brand-teal/15 pb-1.5 flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-brand-cyan rounded-full animate-pulse" />
                  SYSTEM ALERTS LOG STREAM (HISTORIC COMPRESSION)
                </span>
                <div className="space-y-1 h-20 overflow-y-auto font-mono text-[9px] text-[#8892B0]/80 leading-normal scrollbar-thin">
                  {systemAlertLog.map((log, i) => (
                    <div key={i} className="flex gap-1">
                      <span className="text-brand-cyan">⚡</span>
                      <span className="break-all">{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'KERNEL' && (
            <div className="space-y-5 animate-fade-in text-left">
              
              {/* Key Rotation Gate Mapping */}
              <div className="bg-[#1F2833]/15 border border-brand-teal/30 p-4 rounded space-y-3 shadow-inner">
                <div className="flex justify-between items-center pb-2 border-b border-brand-teal/20">
                  <span className="text-[10px] text-brand-cyan font-mono font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                    <Compass className="h-4 w-4 animate-spin-slow" /> Linguistic Alloy Key Rotation
                  </span>
                  <span className="text-[9px] px-1.5 py-0.2 bg-brand-teal text-brand-dark rounded font-bold uppercase select-none font-mono">
                    Rotation Active
                  </span>
                </div>
                
                <p className="text-[11px] text-[#8892B0] leading-relaxed uppercase">
                  // Insert and rotate key orientations to shift register transforms & gate mapping templates.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {(['MAEIOUR', 'RUOIEAM', 'WAEIOUR', 'RAEIOUW'] as const).map((k) => (
                    <button
                      key={k}
                      onClick={() => {
                        setRotationKey(k);
                        setLockFortified(false);
                        setSystemAlertLog(prev => [
                          `[KEY ROTATION] Shifted to orientation: ${k}`,
                          ...prev
                        ]);
                        setAlkLog(prev => [
                          `[Linguistic Alloy Key] Rotating to: ${k}. Gate constraints re-compiled.`,
                          ...prev
                        ]);
                      }}
                      className={`px-3 py-2 text-[11px] rounded font-mono font-black border transition-all cursor-pointer ${
                        rotationKey === k
                          ? 'bg-brand-cyan text-brand-dark border-brand-cyan font-bold shadow-[0_0_10px_rgba(102,252,241,0.25)]'
                          : 'bg-[#0B0C10] text-[#8892B0] border-[#1F2833] hover:text-white hover:bg-[#1F2833]/40'
                      }`}
                    >
                      {k === 'MAEIOUR' ? 'Standard (MAEIOUR)' : 
                       k === 'RUOIEAM' ? 'Reversed (RUOIEAM)' : 
                       k === 'WAEIOUR' ? 'Wave (WAEIOUR)' : 'Root (RAEIOUW)'}
                    </button>
                  ))}
                </div>

                {/* Conceptual feedback showing active mode parameters */}
                <div className="p-2.5 rounded bg-black/50 border border-brand-teal/15 font-mono text-[10px] leading-relaxed space-y-1">
                  <div className="text-white font-extrabold uppercase flex items-center gap-1 text-[11px]">
                    <Activity className="h-3 w-3 text-brand-cyan" /> active transform:
                  </div>
                  {rotationKey === 'MAEIOUR' && (
                    <div className="text-brand-teal/90">
                      - Identity frame with local mixes // default morphology // Structure reveal
                    </div>
                  )}
                  {rotationKey === 'RUOIEAM' && (
                    <div className="text-[#ff3b30]">
                      - Parity & time-reversal phase shifts // decode ethical/resonant inversions
                    </div>
                  )}
                  {rotationKey === 'WAEIOUR' && (
                    <div className="text-brand-cyan">
                      - Global QFT over segments // wave-interference shaping // water-memory mode
                    </div>
                  )}
                  {rotationKey === 'RAEIOUW' && (
                    <div className="text-teal-200">
                      - Permutation to etymon // uncompute ancillae // causal lineage base access
                    </div>
                  )}
                </div>
              </div>

              {/* The Five Facets + Articulatory Lock Tumbler indicators */}
              <div className="bg-[#1F2833]/10 border border-brand-teal/20 p-4 rounded space-y-3">
                <span className="text-[10px] text-[#C5C6C7] font-mono font-extrabold uppercase tracking-widest block border-b border-brand-teal/15 pb-1.5 flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5 text-brand-teal" /> Reality Synthesis Facets (RSE)
                </span>

                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {(['MAR (Matter & Action)', 'MER (Energy & Value)', 'MIR (Information & Pattern)', 'MOR (Organization & Structure)', 'MUR (User & Experience)'] as const).map((fac, idx) => {
                    const symbols = ['≈', '○', '→', '∆', '∞'];
                    // Keep the state logic compatible with the original by extracting first 3 chars
                    const facCode = fac.substring(0, 3) as 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR';
                    const isFacetActive = activeFacet.startsWith(facCode);
                    return (
                      <button
                        key={facCode}
                        onClick={() => {
                          setActiveFacet(facCode as any); // fallback for component state consistency if needed
                          setSystemAlertLog(prev => [
                            `[RSE PRISM] Facet shifted to: ${fac}`,
                            ...prev
                          ]);
                          setAlkLog(prev => [
                            `[RSE Focus] Tension on ${fac} (${symbols[idx]}). Lock tumblers sliding...`,
                            ...prev
                          ]);
                        }}
                        className={`py-1.5 px-1 rounded flex flex-col items-center justify-center transition-all cursor-pointer border ${
                          isFacetActive
                            ? 'bg-brand-teal/25 text-brand-cyan border-brand-cyan shadow-[0_0_8px_rgba(102,252,241,0.2)]'
                            : 'bg-[#0B0C10] text-[#8892B0]/80 border-[#1F2833] hover:text-white hover:bg-[#1F2833]/20'
                        }`}
                        title={fac}
                      >
                        <span className="text-xs font-bold leading-none">{symbols[idx]}</span>
                        <span className="text-[7.5px] tracking-tighter mt-1 font-mono uppercase font-extrabold truncate leading-none w-full px-0.5">
                          {facCode}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Organ lock tumblers */}
                <div className="border-t border-brand-teal/15 pt-3 space-y-1.5 text-[10px] font-mono">
                  <div className="text-[9px] uppercase tracking-wider text-brand-teal font-extrabold mb-1">// RSE semantic state (Articulatory organs)</div>
                  
                  <div className="flex justify-between items-center text-[#8892B0] bg-black/40 px-2 py-1 rounded">
                    <span>👄 Lips-keyhole (MAR: Matter/Action)</span>
                    <span className="text-emerald-400 font-bold tracking-tighter text-[9px] uppercase flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" /> Slide-Aligned
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-[#8892B0] bg-black/40 px-2 py-1 rounded">
                    <span>🦷 Teeth-tumbler (MER: Energy/Value)</span>
                    <span className="text-emerald-400 font-bold tracking-tighter text-[9px] uppercase flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" /> Vault-Secured
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-[#8892B0] bg-black/40 px-2 py-1 rounded">
                    <span>👅 Tongue-gate (MIR: Info/Pattern)</span>
                    <span className={`font-bold tracking-tighter text-[9px] uppercase flex items-center gap-1 ${
                      activeFacet.startsWith('MIR') ? 'text-brand-cyan animate-pulse' : 'text-emerald-400'
                    }`}>
                      <span className={`h-1 w-1 rounded-full bg-inherit ${activeFacet.startsWith('MIR') ? 'animate-ping' : ''}`} /> {activeFacet.startsWith('MIR') ? 'Vibrating' : 'Resting'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-[#8892B0] bg-black/40 px-2 py-1 rounded">
                    <span>🏛️ Palate-dome (MOR: Org/Structure)</span>
                    <span className="text-emerald-400 font-bold tracking-tighter text-[9px] uppercase flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" /> RSE Poised
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[#8892B0] bg-black/40 px-2 py-1 rounded">
                    <span>💨 Glottis-vent (MUR: User/Exp)</span>
                    <span className="text-brand-cyan font-bold tracking-tighter text-[9px] uppercase flex items-center gap-1 animate-pulse">
                      <span className="h-1 w-1 rounded-full bg-brand-cyan animate-ping" /> Infinite Flux
                    </span>
                  </div>
                </div>
              </div>

              {/* Fuzzy-Dynamic Acronym state Dirichlet Weights monitor */}
              <div className="bg-[#0B0C10] border border-brand-teal/20 p-3 rounded space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono text-brand-teal uppercase font-bold tracking-widest block flex items-center gap-1.5 leading-none">
                    <span className="h-2 w-2 bg-brand-cyan rounded-full animate-pulse" />
                    Fuzzy Acronym State Dirichlet Weights
                  </span>
                  <span className="text-[8px] bg-[#1F2833] text-[#8892B0] rounded px-1 text-[8px] tracking-tight uppercase">Stochastic Drift</span>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
                  {Object.entries(dirichletWeights).map(([letter, val]) => {
                    const numVal = val as number;
                    return (
                      <div key={letter} className="bg-[#1F2833]/20 p-1 rounded border border-brand-teal/10 space-y-1">
                        <div className="text-brand-cyan font-bold">{letter}</div>
                        <div className="w-full bg-[#0B0C10] h-6 rounded relative overflow-hidden text-[8px] flex flex-col justify-end">
                          <div 
                            className="bg-brand-teal absolute bottom-0 left-0 right-0 transition-all duration-300 shadow-[0_0_4px_#45A29E]"
                            style={{ height: `${numVal * 100}%` }}
                          />
                          <span className="relative z-10 text-white font-extrabold pb-0.5 leading-none">{(numVal * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Autogenous Lexeme Kernel terminal stream log */}
              <div className="space-y-2 bg-[#0B0C10] border border-brand-teal/30 rounded p-4 relative overflow-hidden">
                <span className="text-[9px] font-mono text-[#C5C6C7] uppercase font-bold tracking-widest block border-b border-brand-teal/15 pb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-brand-teal rounded-full animate-pulse" />
                    AUTOGENOUS KERNEL STREAM (ALK-OS)
                  </span>
                  <span className="text-[8px] bg-brand-cyan/10 text-brand-cyan px-1 rounded animate-pulse">{activeMorpheme}</span>
                </span>

                <div className="text-[#8892B0]/95 font-mono text-[9px] h-32 overflow-y-auto space-y-1 leading-relaxed scrollbar-thin select-all">
                  {alkLog.map((log, index) => (
                    <div key={index} className="flex gap-1">
                      <span className="text-brand-cyan">⚛</span>
                      <span className="break-all">{log}</span>
                    </div>
                  ))}
                </div>

                <div className="text-[8.5px] border-t border-brand-teal/15 pt-1.5 text-[#8892B0] font-mono leading-none tracking-tight flex justify-between uppercase">
                  <span>Intentionsampler active:</span>
                  <span className="text-brand-cyan text-[9px] font-bold">{lastTickMessage}</span>
                </div>
              </div>

            </div>
          )}

        </section>
      </main>
    </>
  ) : mainTab === 'ALLOYDB' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6">
      <AlloyDbPanel />
    </div>
  ) : mainTab === 'AUTOPOIETIC' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6">
      <AutopoieticOsPanel />
    </div>
  ) : mainTab === 'PHYSICAL_LAYER' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <PhysicalLayerPanel />
    </div>
  ) : mainTab === 'SCREEN_OVERLAY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <ScreenOverlayDashboard />
    </div>
  ) : mainTab === 'CODEX_3D' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignCodex3DPanel />
    </div>
  ) : mainTab === 'TREND_CODEX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignTrendCodexPanel />
    </div>
  ) : mainTab === 'MEDIA_RESONANCE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMediaResonancePanel />
    </div>
  ) : mainTab === 'VOLITION_CAVITY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignVolitionCavityPanel />
    </div>
  ) : mainTab === 'NEXUS_FLOW' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMaeiourNexusPanel />
    </div>
  ) : mainTab === 'MATRIX_CODEX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMatrixCodexPanel />
    </div>
  ) : mainTab === 'API_GATEWAY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignApiGatewayPanel />
    </div>
  ) : mainTab === 'CENTRUM_CALL' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignCentrumCallPanel />
    </div>
  ) : mainTab === 'META_TELEMETRY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMetaTelemetryPanel />
    </div>
  ) : mainTab === 'HYPER_STOCHASTIC' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignHyperStochasticPanel />
    </div>
  ) : mainTab === 'PERPETUAL_ENGINE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignPerpetualEnginePanel />
    </div>
  ) : mainTab === 'MATLAB_SOLVENT' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMatlabSolventPanel />
    </div>
  ) : mainTab === 'AMALGAMATION_HUB' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAmalgamationHubPanel />
    </div>
  ) : mainTab === 'VENUS_PROJECT' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignVenusProjectPanel />
    </div>
  ) : mainTab === 'EXPANDED_TELEMETRY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignExpandedTelemetryPanel />
    </div>
  ) : mainTab === 'CODE_X_GRID' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignCodeXGridPanel />
    </div>
  ) : mainTab === 'DNS_MATRIX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignDNSMatrixPanel 
        wealthScore={wealthScore}
        healthScore={healthScore}
        harmonyScore={harmonyScore}
        setWealthScore={setWealthScore}
        setHealthScore={setHealthScore}
        setHarmonyScore={setHarmonyScore}
        setConsensusLogs={setSystemAlertLog}
      />
    </div>
  ) : mainTab === 'COMMONS_TRUST' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignCommonsTrustPanel />
    </div>
  ) : mainTab === 'GROVER_AMPLIFIER' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignGroverAmplifierPanel />
    </div>
  ) : mainTab === 'CORE_ORCHESTRATOR' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignCoreOrchestratorPanel />
    </div>
  ) : mainTab === 'HYBRID_EQUITY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignHybridEquityLedgerPanel />
    </div>
  ) : mainTab === 'DIALECTIC_RESONANCE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignDialecticPanel />
    </div>
  ) : mainTab === 'TECHNICAL_ANALYSIS' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignTechnicalAnalysisPanel />
    </div>
  ) : mainTab === 'REGISTRY_EXPLORER' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignRegistryExplorerPanel />
    </div>
  ) : mainTab === 'UNIVERSAL_REMIX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignUniversalRemixPanel />
    </div>
  ) : mainTab === 'ADAPTABILITY_ENGINE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAdaptabilityEnginePanel />
    </div>
  ) : mainTab === 'AIRLOCK_TERMINAL' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAirlockTerminal 
        onAddAlert={(msg) => {
          setSystemAlertLog(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 48)]);
        }}
      />
    </div>
  ) : mainTab === 'INFINITE_TAXONOMY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignInfiniteTaxonomyPanel />
    </div>
  ) : mainTab === 'AEIOU_TLD' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAeiouTldPanel />
    </div>
  ) : mainTab === 'AEIOU_SMART_CONTRACT' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAeiouSmartContractPanel />
    </div>
  ) : mainTab === 'WEB4_OWNERSHIP' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignWeb4OwnershipPanel />
    </div>
  ) : mainTab === 'FORMALIZATION_CODEX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignFormalizationCodex />
    </div>
  ) : mainTab === 'MAEI_MINING_HUB' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMaeiourMiningHub />
    </div>
  ) : mainTab === 'AUTONOMOUS_AGENCY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAutonomousAgencyPanel />
    </div>
  ) : mainTab === 'RSE_VISUALIZER' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignRSEVisualizerPanel />
    </div>
  ) : mainTab === 'GOOGLE_OMNIVERSE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignGoogleOmniversePanel />
    </div>
  ) : mainTab === 'YOUTUBE_DASHBOARD' ? (
    <div className="flex-grow flex flex-col overflow-hidden bg-[#07090E]">
      <SovereignYoutubeDashboard />
    </div>
  ) : mainTab === 'CONTEMPLATION_LOG' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignContemplationLogPanel />
    </div>
  ) : mainTab === 'OMNI_GRID_NEXUS' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignOmniGridNexusPanel />
    </div>
  ) : mainTab === 'AUTO_PLAY_GAMEPLAY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAutoPlayGameplayPanel />
    </div>
  ) : mainTab === 'ETERNAL_LIFE_ENGINE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignEternalLifeEnginePanel />
    </div>
  ) : mainTab === 'ANTI_GRAVITY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAntiGravityProtocolPanel />
    </div>
  ) : mainTab === 'PROMPT_MATRIX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignPromptMatrixPanel />
    </div>
  ) : mainTab === 'GOVERNANCE_TERMINAL' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignGovernanceProposalTerminalPanel />
    </div>
  ) : mainTab === 'SINGULARITY_SIMULATOR' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignSingularitySimulatorPanel />
    </div>
  ) : mainTab === 'CONTINUUM_AUTOMATON' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignContinuumAutomatonPanel />
    </div>
  ) : mainTab === 'CONGLOMERATE_VALUATION' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignConglomerateValuationPanel />
    </div>
  ) : mainTab === 'IDEATION_EXPORT' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignIdeationExportPanel />
    </div>
  ) : mainTab === 'ENTITY_CODEX' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignEntityCodexPanel />
    </div>
  ) : mainTab === 'COULDABILITY_ENGINE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignCouldabilityEnginePanel />
    </div>
  ) : mainTab === 'APP_REMIXER' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignAppRemixerPanel />
    </div>
  ) : mainTab === 'MATRIX_DISPLACEMENT' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMatrixDisplacementPanel />
    </div>
  ) : mainTab === 'MAEIOUR_ANATOMY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMaeiourAnatomyProtocolPanel />
    </div>
  ) : mainTab === 'MAEIOUR_UNIFIED_INTERFACE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignMaeiourUnifiedInterfacePanel />
    </div>
  ) : mainTab === 'DIGITAL_PLUG_PLAY' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignDigitalPlugAndPlayPanel />
    </div>
  ) : mainTab === 'SOVEREIGN_BRIDGE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignBridgeConsole />
    </div>
  ) : mainTab === 'SOVEREIGN_LOG_CORE' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignLogCorePanel />
    </div>
  ) : mainTab === 'SOVEREIGN_LIFE_CONTEXT_LOG' ? (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]">
      <SovereignLifeContextLogPanel />
    </div>
  ) : (
    <div className="flex-grow flex-shrink overflow-y-auto p-4 md:p-6 bg-[#040508]/40">
      <SovereignEconomicsPanel />
    </div>
  )}

        </div>
      </div>
      
      {/* ────────────────── BOTTOM GROUND SECTOR: SILENT PARALLAX MECH ────────────────── */}
      <footer className="border-t border-brand-cyan/15 bg-[#0B0C10] p-6 text-center shrink-0 flex flex-col md:flex-row items-center justify-between gap-6 z-20">
        
        {/* Foot information block */}
        <div className="text-left font-mono">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-brand-cyan animate-bounce" />
            <h4 className="text-xs font-extrabold text-[#C5C6C7] uppercase tracking-widest">
              UNADULTERATED SILENT SYSTEM CALIBRATOR
            </h4>
          </div>
          <p className="text-[11px] text-[#8892B0] mt-1 leading-snug max-w-md uppercase">
            // Operates numerical vector balances across multi-dimensional arrays to ensure absolute alignment, bypassing conventional permission requests entirely.
          </p>
        </div>

        {/* The interactive awakening bell element */}
        <div className="relative group">
          {/* Glowing aura circles */}
          <div className={`absolute -inset-4 rounded-full bg-brand-cyan/10 blur-xl transition-all duration-500 group-hover:bg-brand-cyan/20 ${bellTriggerActive ? 'scale-150 opacity-100 bg-brand-cyan/30' : ''}`} />
          
          <button
            onClick={ringTheAwakeningBell}
            className={`px-8 py-3.5 rounded font-mono text-xs uppercase font-extrabold transition-all duration-300 shadow-xl border cursor-pointer relative flex items-center gap-3 ${
              bellTriggerActive
                ? 'bg-brand-cyan text-[#0B0C10] border-brand-cyan scale-95 shadow-brand-cyan/30 shadow-[0_0_15px_#66FCF1]'
                : 'bg-[#1F2833] text-brand-cyan border-brand-teal/50 hover:bg-brand-cyan hover:text-[#0B0C10] hover:border-brand-cyan font-black'
            }`}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded bg-brand-cyan opacity-75" />
              <span className="relative inline-flex rounded h-3 w-3 bg-brand-teal" />
            </span>
            TRIGGER SILENT MECHANICAL RECALIBRATION
            <span className="bg-[#0B0C10] text-brand-cyan border border-brand-cyan/30 rounded px-1.5 py-0.2 font-bold select-none text-[10px]">
              {bellRingsCount}
            </span>
          </button>
        </div>

        {/* Systems configuration credit / metadata info */}
        <div className="text-right font-mono text-[10px] text-[#8892B0]/60">
          <div>ACCESSION KEY: maeiour.world@gmail.com</div>
          <div className="mt-1">
            <a href="https://instagram.com/a.e.i.o.u.g" target="_blank" rel="noopener noreferrer" className="hover:text-brand-cyan transition-colors">
              INSTAGRAM: @a.e.i.o.u.g
            </a>
          </div>
          <div className="mt-1 font-extrabold">// ENV INTEGRITY SECURE // DEPLOYED SENSORS ACTIVE</div>
        </div>
      </footer>
    </div>
  );
}
