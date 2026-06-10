import React, { useState } from 'react';
import { 
  Network, 
  FileText, 
  Terminal, 
  Download, 
  Workflow, 
  Activity, 
  Zap, 
  Box, 
  ShieldCheck, 
  Settings,
  Heart,
  Truck,
  Coins,
  TrendingUp,
  Cpu,
  Globe,
  UserCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#090d16] border border-[#00f2fe]/40 p-3 rounded text-[10px] font-mono shadow-[0_0_15px_rgba(0,242,254,0.1)] text-left max-w-xs space-y-1">
        <div className="text-white border-b border-zinc-900 pb-1 flex items-center justify-between font-black">
          <span className="uppercase text-[#00f2fe]">{data.stage} Info</span>
          <span className="text-[8px] bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 px-1 py-0.2 rounded font-bold">RECON OK</span>
        </div>
        <p className="text-zinc-350 font-bold text-[9px] uppercase mt-1">{data.name}</p>
        <div className="text-[9.5px] text-zinc-400 leading-normal border-t border-zinc-900/60 pt-1">
          {data.description}
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-zinc-900/40 pt-1.5 mt-1 font-mono text-[8.5px]">
          <div>
            <span className="text-zinc-550 block">Accrued Gas Savings</span>
            <span className="text-emerald-400 font-bold font-mono">${data.gasSavings.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-zinc-550 block">Cryptographic Resonance</span>
            <span className="text-purple-400 font-bold font-mono">{data.resonance}%</span>
          </div>
          <div>
            <span className="text-zinc-550 block">System Load Index</span>
            <span className="text-[#00f2fe] font-bold font-mono">{data.load}%</span>
          </div>
          <div>
            <span className="text-zinc-550 block">Relayer Mode</span>
            <span className="text-zinc-350 font-bold font-mono">GASLESS</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

interface ApiSpec {
  id: string;
  title: string;
  band: string;
  layer: string;
  description: string;
  icon: React.ReactNode;
  markdown: string;
}

const API_SPECS: ApiSpec[] = [
  {
    id: 'mar-material-registry',
    title: 'Community-Sourced Material Registry',
    band: 'MAR',
    layer: 'Layer 1: Mass Substrate',
    description: 'A tokenized de-ownership registry for raw physical assets. Bypasses traditional supply chains to route local surplus materials directly to phase-matched originators.',
    icon: <Box className="h-5 w-5 text-amber-500" />,
    markdown: `# Service: Community-Sourced Material Registry (Local Materials Mesh)

- **Band:** MAR (Substance & Form)
- **Layer:** Layer 1 (Mass Substrate)
- **API Base:** \`https://mesh.local/api/materials/v1\`
- **Auth:** Zero-Knowledge Groth16 Proof (Vowel-Phase MAR Token)
  
## Overview
The Material Registry acts as an intractable ledger for physical goods—timber, topsoil, upcycled metals, and 3D printing filament. It does not process monetary purchases. It executes non-arbitrage routing, matching dormant materials with active, phase-locked intents.

## Endpoints

### 1. Register Material (Dormant State)
\`POST /mesh/assets/register\`
- **Input:** \`{ "type": "soil", "mass_kg": 500, "geo_hash": "...", "quality_index": 0.85 }\`
- **Output:** \`{ "status": "LOCKED", "asset_id": "mar-773...", "gross_resonant_output_yield": "PENDING" }\`
- **Logic:** Registers the material into the local mesh. The supplier receives a perpetual GRO participation credit, rather than fiat currency.

### 2. Query Phase-Matched Materials (Active State)
\`GET /mesh/assets/available\`
- **Headers:** \`X-Vowel-Phase: [ZKP_TOKEN]\`
- **Output:** Returns only assets mathematically adjacent to the user's current intent coordinate in the 20x5x40 grid.
- **Logic:** Hides noise. A user building a greenhouse only sees relevant structural materials within a low-friction geographic radius.

### 3. Initiate Harmonic Transfer
\`POST /mesh/assets/transfer\`
- **Input:** \`{ "asset_id": "mar-773...", "intent_strata": 21 }\`
- **Output:** \`{ "status": "CONVERGING", "logistics_mesh_triggered": true }\`
- **Logic:** Binds the material to the originator. Instantiates a \`Kinetic Convergence\` event, notifying local transport nodes (Flow Harmonizers) to move the physical asset.

## Zero-Arbitrage Guarantee
Price equals exactly the required kinetic energy to transport the good + zero friction. The service is strictly governed by the MOR sandbox; exploitation attempts instantly crash the actor's Q-factor below the transaction threshold.
`
  },
  {
    id: 'mer-energy-grid',
    title: 'Decentralized Peer-to-Peer Energy Grid',
    band: 'MER',
    layer: 'Layer 2: Kinetic Velocity',
    description: 'Routes ambient and surplus energy from local micro-solar arrays and kinetic capture directly to active infrastructure nodes.',
    icon: <Zap className="h-5 w-5 text-cyan-500" />,
    markdown: `# Service: Decentralized Peer-to-Peer Energy Grid (Ambient Power Mesh)

- **Band:** MER (Energy & Circulation)
- **Layer:** Layer 2 (Kinetic Velocity)
- **API Base:** \`https://mesh.local/api/energy/v1\`
- **Auth:** Zero-Knowledge Groth16 Proof (Vowel-Phase MER Token)

## Overview
This service maps the real-time ebb and flow of electrical and kinetic energy across a local neighborhood. It treats energy not as a commodity to be metered and billed, but as a continuous circulatory fluid that must reach active processing nodes to prevent systemic stagnation.

## Endpoints

### 1. Announce Surplus Capacity 
\`POST /mesh/power/surplus\`
- **Input:** \`{ "source": "rooftop-solar", "kwh": 3.5, "duration_window_ms": 3600000 }\`
- **Output:** \`{ "status": "BUFFERED", "energy_negentropy_credits": "+3.5" }\`
- **Logic:** Nodes that generate excess power automatically announce their state. No centralized grid operator is required.

### 2. Request Kinetic Injection
\`POST /mesh/power/request\`
- **Input:** \`{ "target_device": "server_node_a", "priority_band": "mer-layer-2" }\`
- **Output:** \`{ "routed_from": ["node_7", "node_12"], "estimated_fulfillment": "99%" }\`
- **Logic:** A user's local hardware requests power based on phase-alignment. The mesh auto-routes the electricity via local smart-inverters, fulfilling the request instantly without a financial transaction. 

### 3. Sync Grid Harmony
\`GET /mesh/power/harmony\`
- **Headers:** \`X-Vowel-Phase: [ZKP_TOKEN]\`
- **Output:** \`{ "grid_balance": 0.98, "deficit_zones": [] }\`
- **Logic:** Available only to "Flow Harmonizers" (MER-R band). Allows them to physically adjust loads or initiate load-shifting operations if the \`grid_balance\` drops below 0.90.

## Vowel-Phase Constraint
Energy flowing through this API can only be drawn by users currently in an active synthesis phase (Kinetic Convergence or Sublime Instantiation). It cannot be hoarded or routed to speculative crypto-mining, as those actions break the MUR somatic well-being threshold for the macro-environment.
`
  },
  {
    id: 'mer-transport-mesh',
    title: 'Kinetic Velocity Transport Mesh',
    band: 'MER',
    layer: 'Layer 2: Kinetic Velocity',
    description: 'Handles non-extractive routing logic for physical haulers, coordinating Flow Harmonizers and autonomous shuttles to move MAR substrate assets with zero arbitrage.',
    icon: <Truck className="h-5 w-5 text-indigo-400" />,
    markdown: `# Service: Kinetic Velocity Transport Mesh (Physical Routing)

- **Band:** MER (Energy & Circulation)
- **Layer:** Layer 2 (Kinetic Velocity)
- **API Base:** \`https://mesh.local/api/transport/v1\`
- **Auth:** Zero-Knowledge Groth16 Proof (Vowel-Phase MER Token)

## Overview
Replaces centralized gig-economy logistics with a local non-extractive mesh. When a physical asset (MAR) requires relocation, this API broadcasts a Kinetic Convergence event to nearby Flow Harmonizers (human drivers or autonomous shuttles) equipped to handle the mass and distance.

## Endpoints

### 1. Announce Haul Capacity
\`POST /mesh/transport/capacity\`
- **Input:** \`{ "vehicle_type": "flatbed", "max_kg": 2000, "active_radius_km": 15 }\`
- **Output:** \`{ "status": "LISTENING", "node_id": "mer-trans-992..." }\`
- **Logic:** Operators log their available capacity. The system idles until a phase-matched transfer event is initiated in the local registry.

### 2. Claim Kinetic Route
\`POST /mesh/transport/claim\`
- **Input:** \`{ "transfer_id": "mar-773-convergence", "node_id": "mer-trans-992..." }\`
- **Output:** \`{ "status": "EN_ROUTE", "routing_vector": [lat, lng], "gro_yield_estimate": 45.2 }\`
- **Logic:** Locks the routing duty to the operator. Provides optimal geographic vectors and ensures the energy expenditure is fully offset by GRO credits.

### 3. Verify Delivery (Phase-Lock)
\`POST /mesh/transport/verify\`
- **Input:** \`{ "transfer_id": "mar-773-convergence", "receiver_zk_proof": "..." }\`
- **Output:** \`{ "status": "DELIVERED", "state": "PHASE_LOCKED" }\`
- **Logic:** Executed when the material reaches the intent originator. The Groth16 proofs intersect, verifying the physical presence without revealing identity, and releasing GRO credits to the Flow Harmonizer.
`
  },
  {
    id: 'mur-somatic-sync',
    title: 'Somatic Well-Being Health Sync',
    band: 'MUR',
    layer: 'Layer 5: Somatic Well-Being',
    description: 'Monitors physical capacity and equilibrium. Ensures operators have the requisite baseline health score to safely execute tasks.',
    icon: <Heart className="h-5 w-5 text-rose-500" />,
    markdown: `# Service: Somatic Well-Being Health Sync (Biological Equilibrium)

- **Band:** MUR (Experience & Health)
- **Layer:** Layer 5 (Somatic Well-Being)
- **API Base:** \`https://mesh.local/api/somatic/v1\`
- **Auth:** Zero-Knowledge Groth16 Proof (Vowel-Phase MUR Token)

## Overview
A fail-safe for the engine's kinetic layers. Before a Flow Harmonizer can accept a heavy transport task, or before an Originator pushes themselves to exhaustion, this local module cross-references wearable data to ensure sufficient somatic equilibrium.

## Endpoints

### 1. Ingest Somatic Telemetry (Local Only)
\`POST /localhost/somatic/ingest\`
- **Input:** \`{ "hrv": 45, "resting_hr": 60, "sleep_deficit_ms": 7200000 }\`
- **Output:** \`{ "status": "PROCESSED", "mur_equilibrium_index": 0.82 }\`
- **Logic:** strictly runs on the local isolate. Never Broadcast. Evaluates the data against the user's historical 30-day baseline to generate a MUR index.

### 2. Request Capability Clearance 
\`GET /mesh/somatic/clearance\`
- **Headers:** \`X-Vowel-Phase: [ZKP_TOKEN]\`
- **Query:** \`?task_type=heavy_lift&duration_est_ms=7200000\`
- **Output:** \`{ "clearance": "DENIED", "reason": "MUR_PHASE_DEFICIT" }\`
- **Logic:** Translates the local MUR index into a binary YES/NO for a specific kinetic task. If the operator's HRV indicates severe fatigue, the task is denied and re-routed.

### 3. Generate Well-Being Attestation
\`POST /mesh/somatic/attestation\`
- **Input:** \`{ "self_assessment_score": 9, "intent_band": "MUR" }\`
- **Output:** \`{ "status": "ATTESTED", "zk_proof": "0x...a1b2", "mur_equilibrium_index": 0.95 }\`
- **Logic:** Combines objective telemetry with the user's subjective assessment to mint a Zero-Knowledge well-being attestation token. This token can be used in the wider mesh (e.g., governing voting weight in MOR sandbox) without exposing raw somatic data.

### 4. Trigger RAW Reset Intervention
\`POST /mesh/somatic/raw_reset_trigger\`
- **Logic:** If the MUR equilibrium drops below 0.30 for consecutive 24 hours, the local mesh forcefully initiates the RAW Reset Protocol (7.83Hz breathing cycle) and freezes all incoming opportunities until baseline is restored.
`
  }
];

export default function SovereignApiGatewayPanel() {
  const [selectedSpec, setSelectedSpec] = useState<ApiSpec>(API_SPECS[0]);
  const [isExporting, setIsExporting] = useState(false);
  const [logMessages, setLogMessages] = useState<string[]>([
    '> INITIALIZING MAEIOUR API MESH...',
    '> CONNECTING TO IPFS DECENTRALIZED REPOSITORY...',
    '> ZERO-KNOWLEDGE PROOF ENGINE ONLINE.'
  ]);

  // Gas-less Metadata-Tx and SLD Accumulation States
  const [bulkSimulationSize, setBulkSimulationSize] = useState<number>(12);
  const [selectedStage, setSelectedStage] = useState<string>("3. Signature");

  const sldAccumulationData = [
    {
      stage: "1. Vetting",
      name: "Sovereign SLD Intent Vetting",
      load: 15,
      resonance: 82,
      gasSavings: parseFloat((bulkSimulationSize * 0.15).toFixed(2)),
      description: "Systems analyze raw inputs (e.g., vowels density, harmony ratio) and reject dissipative characters. Intent matches local criteria for zero-fee eligibility."
    },
    {
      stage: "2. Amalgam",
      name: "MAEIOUR Block-scanned Reserves Pool",
      load: 35,
      resonance: 92,
      gasSavings: parseFloat((bulkSimulationSize * 0.65).toFixed(2)),
      description: "Autonomous algorithms coordinate collateral capital pooled across balances. Money is non-generative; it functions purely as an inert downstream transducer. Autopoietic generativeness originates from spelling, structural grammar, and linguistic consensus."
    },
    {
      stage: "3. Signature",
      name: "EIP-712 Meta-Transaction Signing",
      load: 55,
      resonance: 98,
      gasSavings: parseFloat((bulkSimulationSize * 1.15).toFixed(2)),
      description: "Sovereign wallet issues an off-chain personal message signature. Validates intent at absolute $0.00 MATIC cost with zero MetaMask Raw Data limitations!"
    },
    {
      stage: "4. Relay",
      name: "Polygon Gasless Relayer Broadcast",
      load: 85,
      resonance: 88,
      gasSavings: parseFloat((bulkSimulationSize * 2.35).toFixed(2)),
      description: "Subsidized fee relayers capture the signature proof, wrap it inside gas-funded transaction envelopes, and broadcast the transaction payload onto Polygon Polygon PoS."
    },
    {
      stage: "5. Registry",
      name: "Freename Registry Authority Lock",
      load: 100,
      resonance: 100,
      gasSavings: parseFloat((bulkSimulationSize * 3.75).toFixed(2)),
      description: "Official .aeiou contract resolves metadata mapping instantly. Records update permanently on-chain. Domain ownership reflects in the sovereign's local vault."
    }
  ];

  const currentStageInfo = sldAccumulationData.find(d => d.stage === selectedStage) || sldAccumulationData[2];

  const handleExportMarkdown = () => {
    setIsExporting(true);
    
    // Simulate terminal logs
    const lines = [
      `> COMPILING MARKDOWN SPEC: ${selectedSpec.id}`,
      `> VERIFYING GROTH16 ZK-SNARK INTEGRITY...`,
      `> SECURE EXTRUSION INITIATED.`,
      `> FILE PREPARED FOR DOWNLOAD.`
    ];
    
    let delay = 0;
    lines.forEach((line, i) => {
      setTimeout(() => {
        setLogMessages(prev => [...prev, line]);
        if (i === lines.length - 1) {
          executeDownload();
        }
      }, delay);
      delay += 400;
    });
  };

  const executeDownload = () => {
    try {
      const blob = new Blob([selectedSpec.markdown], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `maeiour_api_${selectedSpec.id}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setTimeout(() => setIsExporting(false), 500);
    } catch (e) {
      console.error(e);
      setIsExporting(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6" id="api-gateway-container">
      
      {/* HEADER SECTION */}
      <section className="bg-neutral-950 border border-brand-teal/20 rounded-lg p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 opacity-10 pointer-events-none">
          <Network className="h-64 w-64 text-brand-cyan animate-pulse" />
        </div>
        <div className="space-y-2 relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <Settings className="h-5 w-5 text-brand-cyan" />
            <span className="text-xs font-mono font-black text-white tracking-widest uppercase">// PASSTHROUGH MESH DEPLOYMENT</span>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-black tracking-widest animate-pulse">
              API GATEWAY ONLINE
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase">
            Service Passthrough Mesh (API Aggregation)
          </h1>
          <p className="text-xs text-zinc-400 max-w-4xl leading-relaxed uppercase">
            DECENTRALIZED MARKDOWN-DEFINED SERVICE ENDPOINTS. THE ENGINE MAKES MAEIOUR A LIFELONG APP FOR EVERYTHING BY INTEGRATING THIRD-PARTY SERVICES THROUGH PURE RESONANCE CRITERIA, NOT CORPORATE PARTNERSHIPS.
          </p>
        </div>
      </section>

      {/* Sovereign Gasless Meta-Transaction Flow Dashboard & SLD Accumulation Map */}
      <section className="bg-neutral-950 border border-[#00f2fe]/15 rounded-lg p-5 shadow-2xl space-y-5 font-mono text-left">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-3 gap-3">
          <div>
            <span className="text-[10px] font-mono font-black text-[#00f2fe] uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#00f2fe] animate-pulse" />
              Sovereign Gas-less Meta-Transaction Flow Dashboard
            </span>
            <h2 className="text-lg font-black text-white uppercase tracking-tight mt-0.5">
              Gasless SLD Accumulation & Relay Map
            </h2>
            <p className="text-[9px] text-zinc-500 uppercase font-mono max-w-3xl leading-relaxed mt-0.5">
              Tracks the on-chain path of subsidized zero-fee sub-domain claims under <strong className="text-white">.aeiou</strong> as they flow from local vetting to the official EVM registry. Supported by downstream reserves, while affirming that money is non-generative.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-[8px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-1 rounded-md font-mono font-bold uppercase flex items-center gap-1">
              <Coins className="h-3 w-3" /> MAEIOUR AMALGAM INTEGRITY
            </span>
            <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-md font-mono font-bold uppercase flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> SLD INVENTORY OPTIMIZED
            </span>
          </div>
        </div>

        {/* Dashboard Grid Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Chart Element - spans 7 columns */}
          <div className="lg:col-span-7 bg-[#05070d]/60 border border-zinc-900 rounded-lg p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[9px] text-zinc-400 uppercase font-black tracking-widest flex items-center gap-1">
                <Network className="h-4 w-4 text-[#00f2fe]" /> Live Route Simulation Graph
              </span>
              <span className="text-[7.5px] text-zinc-550 lowercase italic">// Click points or hover to inspect deep specifications</span>
            </div>

            {/* Recharts chart container */}
            <div className="w-full h-[240px] flex items-center justify-center font-mono select-none">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={sldAccumulationData}
                  margin={{ top: 15, right: 10, bottom: 0, left: -25 }}
                  onClick={(state) => {
                    if (state && state.activeLabel) {
                      setSelectedStage(state.activeLabel);
                    }
                  }}
                >
                  <defs>
                    <linearGradient id="gasSavingsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#151b29" />
                  <XAxis 
                    dataKey="stage" 
                    stroke="#4b5563" 
                    tick={{ fill: '#8590a6', fontSize: 9, fontFamily: 'monospace' }}
                  />
                  <YAxis 
                    yAxisId="left" 
                    stroke="#00f2fe" 
                    tick={{ fill: '#00f2fe', fontSize: 8, fontFamily: 'monospace' }} 
                    domain={[0, 110]}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    stroke="#10b981" 
                    tick={{ fill: '#10b981', fontSize: 8, fontFamily: 'monospace' }} 
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    wrapperStyle={{ fontSize: 8, fontFamily: 'monospace', color: '#8590a6', marginTop: 10 }}
                  />
                  
                  {/* Accumulated Gas Savings representing our subsidized metrics */}
                  <Area 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="gasSavings" 
                    fill="url(#gasSavingsGrad)" 
                    stroke="#10b981" 
                    name="Accrued Gas Savings ($)" 
                    strokeWidth={1.5}
                  />

                  {/* Cryptographic Resonance index representing vowel harmony checks */}
                  <Bar 
                    yAxisId="left" 
                    dataKey="resonance" 
                    fill="#8b5cf6" 
                    barSize={18} 
                    radius={[2, 2, 0, 0]} 
                    name="Cryptographic Resonance (%)" 
                    opacity={0.45}
                  />

                  {/* Operational system load for relay node pool */}
                  <Line 
                    yAxisId="left" 
                    type="monotone" 
                    dataKey="load" 
                    stroke="#00f2fe" 
                    strokeWidth={2} 
                    dot={{ r: 4, stroke: '#00f2fe', fill: '#05070d', strokeWidth: 2 }} 
                    activeDot={{ r: 6 }} 
                    name="System Load Index (%)" 
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Controls, Dynamic Explanations on Click, and State Indicators - spans 5 columns */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 font-mono">
            {/* Interactive Simulator Sliders */}
            <div className="bg-black border border-zinc-900 rounded-lg p-4 space-y-3.5 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-[#00f2fe] uppercase font-bold tracking-widest flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5" /> Simulation Controls
                </span>
                <span className="text-[7.5px] text-zinc-550 uppercase">Active: {bulkSimulationSize} domains</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[8.5px] text-zinc-400">
                  <span>Sovereign SLD Bulk Size (Accumulated Vault)</span>
                  <strong className="text-white bg-zinc-900 px-1.5 py-0.2 rounded font-mono">{bulkSimulationSize}</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={bulkSimulationSize}
                  onChange={(e) => setBulkSimulationSize(parseInt(e.target.value))}
                  className="w-full accent-[#00f2fe] bg-zinc-950 h-1 cursor-pointer rounded"
                />
              </div>

              {/* Dynamic stats row based on bulk size slider */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-900 text-[9px]">
                <div className="bg-zinc-950/80 p-2 border border-zinc-900/65 rounded text-left">
                  <span className="text-zinc-550 block text-[7.5px] uppercase">Net Wallet Cost</span>
                  <span className="text-emerald-400 font-bold block text-xs">$0.00 (Gasless)</span>
                  <p className="text-[6.5px] text-zinc-650 uppercase mt-0.5">Subsidy: ${(bulkSimulationSize * 3.75).toFixed(2)} USD</p>
                </div>
                <div className="bg-zinc-950/80 p-2 border border-zinc-900/65 rounded text-left">
                  <span className="text-zinc-550 block text-[7.5px] uppercase">MAEIOUR Reserve</span>
                  <span className="text-purple-400 font-bold block text-xs">PULSED ACTIVE</span>
                  <p className="text-[6.5px] text-zinc-650 uppercase mt-0.5">Multi-Chain Collateral</p>
                </div>
              </div>
            </div>

            {/* Interactive walkthrough description box */}
            <div className="bg-[#05070d]/60 border border-zinc-900 rounded-lg p-4 flex-grow flex flex-col justify-between space-y-2 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[8.5px] text-zinc-450 uppercase font-black tracking-wider flex items-center gap-1">
                  <Globe className="h-3 w-3 text-purple-400" /> Pipeline Walkthrough
                </span>
                <span className="text-[7px] text-[#00f2fe] uppercase bg-cyan-950/30 border border-cyan-850/50 px-1.5 py-0.5 rounded font-black">
                  Interactive Selection
                </span>
              </div>

              {/* Grid of the 5 clickable selector buttons */}
              <div className="grid grid-cols-5 gap-1.5 py-1">
                {sldAccumulationData.map(node => (
                  <button
                    key={node.stage}
                    type="button"
                    onClick={() => setSelectedStage(node.stage)}
                    className={`px-1 py-1 text-[8px] rounded uppercase font-bold transition-all border text-center cursor-pointer ${
                      selectedStage === node.stage
                        ? 'bg-[#00f2fe]/15 border-[#00f2fe] text-white shadow-[0_0_10px_rgba(0,242,254,0.15)]'
                        : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
                    }`}
                  >
                    Stage {node.stage.split(".")[0]}
                  </button>
                ))}
              </div>

              {/* Dynamic explanations */}
              <div className="bg-black/85 rounded border border-zinc-900 p-2 text-left font-mono">
                <div className="flex items-center gap-2 mb-1">
                  <span className="h-1.5 w-1.5 bg-brand-cyan rounded-full animate-ping" />
                  <span className="text-[9px] font-black text-white uppercase">{currentStageInfo.name}</span>
                </div>
                <p className="text-[8.5px] text-zinc-400 leading-relaxed uppercase">
                  {currentStageInfo.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TWO COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: SPEC SELECTOR & ARCHITECTURE */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-[#06080A] border border-zinc-900 rounded-lg p-5 shadow-xl">
            <h3 className="text-xs font-mono font-black text-white uppercase tracking-widest flex items-center gap-2 mb-4">
              <Workflow className="h-4 w-4 text-brand-cyan" /> Select API Gateway Spec
            </h3>
            
            <div className="space-y-3">
              {API_SPECS.map(spec => (
                <button
                  key={spec.id}
                  onClick={() => setSelectedSpec(spec)}
                  className={`w-full text-left p-4 border rounded-lg transition-all duration-300 ${
                    selectedSpec.id === spec.id
                      ? 'bg-brand-cyan/10 border-brand-cyan text-white shadow-[0_0_15px_rgba(102,252,241,0.15)]'
                      : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    {spec.icon}
                    <div className="text-[10px] font-mono py-0.5 px-2 bg-zinc-900 rounded font-bold text-zinc-300 border border-zinc-800">
                      BAND: {spec.band}
                    </div>
                  </div>
                  <div className={`text-sm font-black uppercase tracking-tight mb-2 ${selectedSpec.id === spec.id ? 'text-white' : 'text-zinc-400'}`}>
                    {spec.title}
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-snug">
                    {spec.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black border border-zinc-900 rounded-lg p-5 shadow-xl relative overflow-hidden flex-grow flex flex-col">
            <h3 className="text-[10px] font-mono font-black text-brand-cyan uppercase tracking-widest flex items-center gap-2 mb-3">
              <Terminal className="h-4 w-4" /> System Integration Logs
            </h3>
            <div className="flex-grow bg-[#0B0C10] border border-zinc-900 rounded p-3 font-mono text-[9px] text-zinc-400 leading-relaxed overflow-y-auto max-h-[250px]">
              {logMessages.map((msg, i) => (
                <div key={i} className={`mb-1 ${msg.includes('SUCCESS') || msg.includes('PREPARED') ? 'text-emerald-400' : 'text-zinc-500'}`}>
                  {msg}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: MARKDOWN VIEWER & EXPORT */}
        <div className="lg:col-span-8">
          <div className="bg-[#06080A] border border-zinc-900 rounded-lg shadow-xl h-full flex flex-col overflow-hidden">
            
            {/* Toolbar */}
            <div className="border-b border-zinc-900 bg-zinc-950/50 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-zinc-400" />
                <div>
                  <div className="text-xs font-mono text-zinc-300 font-bold">{selectedSpec.id}.md</div>
                  <div className="text-[9px] font-mono text-zinc-600">IPFS HOSTED // ZERO-KNOWLEDGE AUTH</div>
                </div>
              </div>
              
              <button
                onClick={handleExportMarkdown}
                disabled={isExporting}
                className={`flex items-center gap-2 px-4 py-2 rounded text-[10px] font-mono font-bold uppercase transition-all duration-300 border ${
                  isExporting 
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-brand-cyan/10 border-brand-cyan/40 text-brand-cyan hover:bg-brand-cyan/20 cursor-pointer shadow-[0_0_10px_rgba(102,252,241,0.1)]'
                }`}
              >
                {isExporting ? (
                  <Activity className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                {isExporting ? 'Compiling...' : 'Export Markdown'}
              </button>
            </div>

            {/* Markdown Display Area */}
            <div className="p-6 bg-[#040508] flex-grow overflow-y-auto">
              {/* Fake syntax highlighting logic for aesthetic */}
              <div className="font-mono text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap selection:bg-brand-cyan/30">
                {selectedSpec.markdown.split('\n').map((line, idx) => {
                  if (line.startsWith('# ')) {
                    return <div key={idx} className="text-xl font-bold text-white mb-4 mt-2">{line}</div>;
                  }
                  if (line.startsWith('## ')) {
                    return <div key={idx} className="text-sm font-bold text-brand-cyan uppercase tracking-wider mb-3 mt-6 border-b border-zinc-900 pb-1">{line}</div>;
                  }
                  if (line.startsWith('### ')) {
                    return <div key={idx} className="text-xs font-bold text-purple-400 mt-4 mb-2">{line}</div>;
                  }
                  if (line.startsWith('- **')) {
                    const parts = line.split('**');
                    return (
                      <div key={idx} className="mb-1 text-zinc-300">
                        <span className="text-zinc-500">- </span>
                        <span className="text-emerald-400 font-bold">{parts[1]}</span>
                        <span>{parts.slice(2).join('**')}</span>
                      </div>
                    );
                  }
                  if (line.startsWith('`')) {
                    const cleanLine = line.replace(/`/g, '');
                    return <div key={idx} className="text-amber-400 bg-amber-950/20 px-2 py-1 rounded border border-amber-900/30 inline-block my-2">{cleanLine}</div>;
                  }
                  return <div key={idx} className="mb-2 text-zinc-400">{line || ' '}</div>;
                })}
              </div>
            </div>

            {/* Footer Status */}
            <div className="bg-zinc-950 p-2 border-t border-zinc-900 flex justify-between items-center text-[9px] font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                <span>ZKP_AUTH: REQUIRED</span>
                <span className="px-2">|</span>
                <span>STATE: {selectedSpec.band}_PHASED</span>
              </div>
              <div className="text-brand-cyan/70">WASM PASSTHROUGH // VERIFIED</div>
            </div>

          </div>
        </div>
      </div>
      
    </div>
  );
}
