import React, { useState, useMemo, useEffect } from 'react';
import { 
  Sparkles, 
  Terminal, 
  Search, 
  Play, 
  Cpu, 
  Layers, 
  Sliders, 
  Check, 
  Copy,
  Table,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  SlidersHorizontal,
  Coins,
  Flame,
  ShieldCheck,
  Activity,
  Leaf,
  Wind,
  Server,
  Zap,
  Network,
  Globe,
  RefreshCw,
  AlertTriangle,
  Code
} from 'lucide-react';
import { BIG_QUERY_DASHBOARDS_100, BigQueryDashboardItem } from '../data/bigQueryQueriesData';

// System log data template
interface SystemLog {
  timestamp: string;
  category: 'TOKENOMICS' | 'SOCIAL' | 'ENVIRONMENT' | 'GAS_INFRA' | 'SYSTEM';
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARN' | 'ALERT';
}

export default function SovereignUniversalRemixPanel() {
  // Main Panel Tab
  const [activeRemixTab, setActiveRemixTab] = useState<'AUTOPOIETIC_CALCULUS' | 'BIGQUERY_REPORTER'>('AUTOPOIETIC_CALCULUS');

  // ==========================================
  // STATE DEFINITIONS FOR THE MULTIDIVISIONAL RSE SYSTEM
  // ==========================================
  
  // Tab 1: The Tokenomics & Game-Theoretic Engine
  const [mBase, setMBase] = useState<number>(10.0);
  const [yieldFC, setYieldFC] = useState<number>(0.45); // Friction reduction coeff (0.00 to 1.00)
  const [yieldRCT, setYieldRCT] = useState<number>(1.20); // Civic contribution score (0.00 to 10.00)
  const [harmResonance, setHarmResonance] = useState<number>(1.15); // Harmony resonance ratio (0.50 to 1.618)

  // Tab 2: Restorative Social Architecture & De-Escalation Loops
  const [civilServiceTrust, setCivilServiceTrust] = useState<number>(75); // Trust rating (1 to 100)
  const [sociopoliticalSafety, setSociopoliticalSafety] = useState<number>(0.80); // Safety index (0.00 to 1.00)
  const [penalWellnessRatio, setPenalWellnessRatio] = useState<number>(0.18); // Budget ratio (0.10 to 0.25)

  // Tab 3: Environmental IoT Feedback Loops
  const [aqiCurr, setAqiCurr] = useState<number>(22.5); // PM2.5 curr (0.0 to 100.0)
  const [particulateLimit, setParticulateLimit] = useState<number>(12.0); // Safe limit (5.0 to 30.0)
  const [co2Ceiling, setCo2Ceiling] = useState<number>(450.0); // Critical limit (350.0 to 600.0)
  const [aqiAnomalySens, setAqiAnomalySens] = useState<number>(1.25); // Sensitivity weight (1.00 to 3.00)

  // Tab 4: Multi-Chain Liquid Architecture & Cloud Infrastructure Mapping
  const [vpcPortCoeff, setVpcPortCoeff] = useState<number>(4.5); // VPC port coefficient (1.0 to 10.0)
  const [compReinvestFee, setCompReinvestFee] = useState<number>(0.024); // Reinvest fee ETH (0.005 to 0.100)

  // System Simulator Stats & Logs State
  const [simulationEpoch, setSimulationEpoch] = useState<number>(142);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([
    { timestamp: '21:07:03', category: 'SYSTEM', message: 'MAEIOUR Calculus Engine initialized. Ledger sync completed.', type: 'INFO' },
    { timestamp: '21:07:22', category: 'TOKENOMICS', message: 'Calculated mint base anchor standard. System capacity set at 10.0.', type: 'INFO' },
    { timestamp: '21:08:11', category: 'ENVIRONMENT', message: 'Ambient particulate matter registered at 22.5 PM2.5. Stable drift detected.', type: 'SUCCESS' },
    { timestamp: '21:09:40', category: 'SOCIAL', message: 'Civic trust polling recorded a stable 75.0% consensus across wellness sectors.', type: 'INFO' },
  ]);

  // Code inspection type
  const [inspectCodeType, setInspectCodeType] = useState<'SOLIDITY_INTERFACE' | 'TYPESCRIPT_MATRIX' | 'YAML_CONFIGURATION'>('TYPESCRIPT_MATRIX');
  const [copiedCodeCode, setCopiedCodeCode] = useState<boolean>(false);

  // ==========================================
  // MATHEMATICAL DERIVATIVES & CALCULUS (MAEIOUR AlgorithmS)
  // ==========================================

  // Engine 1 calculations
  const mintRateAeioui = useMemo(() => {
    // formula: M_base * (1 + (FC / (RCT + 1))) * harmResonance
    return mBase * (1 + (yieldFC / (yieldRCT + 1))) * harmResonance;
  }, [mBase, yieldFC, yieldRCT, harmResonance]);

  const treasuryBurnFactor = useMemo(() => {
    // formula: min(0.50, 0.05 * (1 + 1 / harmResonance))
    return Math.min(0.50, 0.05 * (1 + (1 / harmResonance)));
  }, [harmResonance]);

  // Engine 2 calculations
  const zoneDeescalationCoeff = useMemo(() => {
    // formula: (CIVIL_SERVICE_TRUST_RATING * SOCIOPOLITICAL_SAFETY_INDEX) / (1 + PENAL_TO_WELLNESS_RATIO)
    return (civilServiceTrust * sociopoliticalSafety) / (1 + penalWellnessRatio);
  }, [civilServiceTrust, sociopoliticalSafety, penalWellnessRatio]);

  const divHealingYield = useMemo(() => {
    // formula: Y_base * (2.0 - ZONE_DEESCALATION_COEFF_normalized) 
    // Normalized zoneDeescalationCoeff maps 0-100 down to 0.0 - 1.0 for proportional incentive adjustment
    const normalizedDeescalation = Math.min(1.0, Math.max(0.0, zoneDeescalationCoeff / 100));
    const yBase = 50.0;
    return yBase * (2.0 - normalizedDeescalation);
  }, [zoneDeescalationCoeff]);

  // Engine 3 calculations
  const ecologicalDeficitIndex = useMemo(() => {
    // formula: max(0, (AQI_CURR - PARTICULATE_LIMIT_PPM) / CO2_EMISSION_CEILING_PPM) * AQI_ANOMALY_SENSITIVITY
    const initialFraction = (aqiCurr - particulateLimit) / co2Ceiling;
    return Math.max(0, initialFraction) * aqiAnomalySens;
  }, [aqiCurr, particulateLimit, co2Ceiling, aqiAnomalySens]);

  const isEnvironmentalAlertTriggered = useMemo(() => {
    return ecologicalDeficitIndex > 0.75;
  }, [ecologicalDeficitIndex]);

  // Engine 4 calculations
  const gasSponsorLimitEth = useMemo(() => {
    // formula: min(GAS_max, (SECURE_VPC_PORT_COEFF * alpha) / COMP_REINVEST_FEE_ETH)
    const gasMax = 0.005;
    const alpha = 0.0001;
    return Math.min(gasMax, (vpcPortCoeff * alpha) / compReinvestFee);
  }, [vpcPortCoeff, compReinvestFee]);

  const educFeeSinkPercent = useMemo(() => {
    // formula: 0.02 * (1 + SECURE_VPC_PORT_COEFF)
    return 0.02 * (1 + vpcPortCoeff) * 100; // Multiply by 100 to get clean percentage
  }, [vpcPortCoeff]);

  // ==========================================
  // ORIGINAL BIGQUERY PORTION STATE MANAGEMENT
  // ==========================================
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<BigQueryDashboardItem>(BIG_QUERY_DASHBOARDS_100[0]);
  const [copiedQuery, setCopiedQuery] = useState<boolean>(false);
  const [frictionThresholdSlider, setFrictionThresholdSlider] = useState<number>(65);

  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simResults, setSimResults] = useState<{
    headers: string[];
    rows: any[];
    executionTimeMs: number;
    rowsCount: number;
  } | null>(null);

  const categories = useMemo(() => {
    return ['ALL', ...Array.from(new Set(BIG_QUERY_DASHBOARDS_100.map(item => item.category)))];
  }, []);

  const filteredItems = useMemo(() => {
    return BIG_QUERY_DASHBOARDS_100.filter(item => {
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.sql.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const copyToClipboard = () => {
    let sqlText = selectedItem.sql;
    if (selectedItem.id === 17) {
      sqlText = sqlText.replace('65.0', frictionThresholdSlider.toFixed(1));
    }
    navigator.clipboard.writeText(sqlText);
    setCopiedQuery(true);
    setTimeout(() => setCopiedQuery(false), 2000);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimResults(null);
    
    setTimeout(() => {
      let headers: string[] = [];
      let rows: any[] = [];
      
      const frictionInputSim = frictionThresholdSlider;
      
      if (selectedItem.category.includes("Core Compliance")) {
        if (selectedItem.id === 1) {
          headers = ["avg_7d_friction", "threshold_breached", "nodes_checked"];
          rows = [[(34.2 + (Math.random() * 8)).toFixed(2), frictionInputSim > 60 ? "YES" : "NO", "824"]];
        } else if (selectedItem.id === 2) {
          headers = ["auto_resolution_rate", "bypass_veto_percentage", "engine_cycles"];
          rows = [[(88.92 + (Math.random() * 4)).toFixed(2), "100.00", "9,842"]];
        } else if (selectedItem.id === 3) {
          headers = ["total_human_interventions", "days_checked", "unresolved_count"];
          rows = [[Math.floor(12 + Math.random() * 8), "30", "0"]];
        } else if (selectedItem.id === 5) {
          headers = ["overall_compliance_score", "evaluation_rating", "active_tethers"];
          const score = 100 - (32.4 + (Math.random() * 5));
          rows = [[score.toFixed(2), score > 70 ? "OPTIMAL" : "CRITICAL", "12"]];
        } else {
          headers = ["metric_name", "calculated_index_score", "bigquery_sync_success", "active_status"];
          rows = [
            [selectedItem.title, (42.5 + Math.random() * 20).toFixed(2), "1", "ACTIVE"],
            ["Auxiliary Thread M1", (30.12).toFixed(2), "1", "ACTIVE"]
          ];
        }
      } else if (selectedItem.category.includes("Time-series")) {
        headers = ["puzzle_date", "average_observed_friction", "clamped_target_index", "standard_dev_sigma"];
        rows = [
          ["2026-06-06", (32.4 + Math.random() * 6).toFixed(2), frictionInputSim.toFixed(1), "2.12"],
          ["2026-06-05", (35.12).toFixed(2), frictionInputSim.toFixed(1), "2.05"],
          ["2026-06-04", (29.80).toFixed(2), frictionInputSim.toFixed(1), "2.18"],
          ["2026-06-03", (41.22).toFixed(2), frictionInputSim.toFixed(1), "3.10"],
          ["2026-06-02", (38.90).toFixed(2), frictionInputSim.toFixed(1), "2.95"],
        ];
      } else {
        headers = ["puzzle_domain", "total_runs", "input_friction_avg", "output_friction_avg", "compliance_status"];
        rows = [
          ["supply_chain_logistics", "1483", (41.5).toFixed(2), (32.4).toFixed(2), "🟢 NOMINAL"],
          ["cloud_compute_bottleneck", "824", (72.8).toFixed(2), (61.2).toFixed(2), "🔴 OVERLOADED"],
          ["weather_telemetry_grid", "2402", (18.4).toFixed(2), (18.1).toFixed(2), "🟢 NOMINAL"],
          ["decentralized_capital_mesh", "110", (52.1).toFixed(2), (48.9).toFixed(2), "🟢 NOMINAL"]
        ];
      }

      setSimResults({
        headers,
        rows,
        executionTimeMs: Math.floor(Math.random() * 120) + 15,
        rowsCount: rows.length
      });
      setIsSimulating(false);
    }, 850);
  };

  // ==========================================
  // CALCULUS MATRIX AUTOMATION SIMULATOR EVENT
  // ==========================================
  const triggerSimulatedEpoch = () => {
    const nextEpoch = simulationEpoch + 1;
    setSimulationEpoch(nextEpoch);

    // Compute random events / shifts
    const tokenImpact = Math.random() > 0.5 ? 0.02 : -0.02;
    const trustImpact = Math.random() > 0.5 ? 1 : -1;
    const safetyImpact = Math.random() > 0.5 ? 0.01 : -0.01;
    const aqiImpact = (Math.random() * 10 - 4.5); // Can spike AQI randomly

    // Shift corresponding weights slightly for dynamic animation feedback
    setYieldFC(prev => parseFloat(Math.min(1.00, Math.max(0.00, prev + tokenImpact)).toFixed(2)));
    setCivilServiceTrust(prev => Math.min(100, Math.max(1, prev + trustImpact)));
    setSociopoliticalSafety(prev => parseFloat(Math.min(1.00, Math.max(0.00, prev + safetyImpact)).toFixed(2)));
    setAqiCurr(prev => parseFloat(Math.min(100.0, Math.max(0.0, prev + aqiImpact)).toFixed(2)));

    // Generate specific human-readable ledgers
    const formatTimeNow = () => {
      const now = new Date();
      return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    };

    const newLogs: SystemLog[] = [];
    const timeStr = formatTimeNow();

    // Context logger based on metrics
    if (aqiCurr + aqiImpact > particulateLimit) {
      newLogs.push({
        timestamp: timeStr,
        category: 'ENVIRONMENT',
        message: `Epoch ${nextEpoch}: AQI drift triggered. EDI calculated at ${((aqiCurr + aqiImpact - particulateLimit) / co2Ceiling * aqiAnomalySens).toFixed(4)}.`,
        type: (aqiCurr + aqiImpact - particulateLimit) / co2Ceiling * aqiAnomalySens > 0.75 ? 'ALERT' : 'WARN'
      });
    } else {
      newLogs.push({
        timestamp: timeStr,
        category: 'ENVIRONMENT',
        message: `Epoch ${nextEpoch}: Ecosystem atmospheric reading compliant at ${(aqiCurr + aqiImpact).toFixed(1)} PM2.5.`,
        type: 'SUCCESS'
      });
    }

    newLogs.push({
      timestamp: timeStr,
      category: 'TOKENOMICS',
      message: `Epoch ${nextEpoch}: Autopoietic distribution routine finished. Transferred to treasury pool with ${treasuryBurnFactor * 100}% dynamic burn factor.`,
      type: 'INFO'
    });

    if (zoneDeescalationCoeff < 50) {
      newLogs.push({
        timestamp: timeStr,
        category: 'SOCIAL',
        message: `Epoch ${nextEpoch}: Zone under high friction vector coefficient. Increased yield allocation target ($DIV_HEALING_YIELD) to ${divHealingYield.toFixed(2)}.`,
        type: 'WARN'
      });
    } else {
      newLogs.push({
        timestamp: timeStr,
        category: 'SOCIAL',
        message: `Epoch ${nextEpoch}: Conflict de-escalation indexes are stable. Civil trust standing is compliant at ${civilServiceTrust}%.`,
        type: 'SUCCESS'
      });
    }

    setSystemLogs(prev => [...newLogs, ...prev].slice(0, 15));
  };


  // ==========================================
  // SMART CONTRACTS / TYPESCRIPT EXPORTER DICTIONARY
  // ==========================================
  const generatedCodeString = useMemo(() => {
    if (inspectCodeType === 'TYPESCRIPT_MATRIX') {
      return `/**
 * @title MAEIOUR MAEIOUR System Autopoietic Calculus Matrix
 * @dev Codified derivatives linking fiscal variables, social wellness, and GKE infrastructure.
 * Generated Epoch: ${simulationEpoch} UTC
 */

export interface MAEIOURSystemConfig {
  mBase: number;             // Base minting factor
  yieldFC: number;           // Friction coefficient (0.00 - 1.00)
  yieldRCT: number;          // Civic contribution rating (0.00 - 10.00)
  harmResonance: number;     // Integration resonance coefficient
  civilServiceTrust: number; // Restorative trust level (1 - 100)
  sociopoliticalSafety: number; // Safety sentiment vector (0.00 - 1.00)
  penalWellnessRatio: number;   // Punitive-to-social asset budget division
  aqiCurr: number;           // Live environmental sensory tracking
  particulateLimit: number;  // Atmospheric particulate safety roof
  co2Ceiling: number;        // Carbon threshold ceiling before containment state
  aqiAnomalySens: number;    // Sensor filter weight multiplier
  vpcPortCoeff: number;      // VPC port scale parameter
  compReinvestFee: number;   // computing infrastructure fee rate in ETH
}

export class MAEIOURCalculusEngine {
  public static calculateAutopoieticMint(cfg: MAEIOURSystemConfig): { mintRate: number; burnFactor: number } {
    const mintRate = cfg.mBase * (1 + (cfg.yieldFC / (cfg.yieldRCT + 1))) * cfg.harmResonance;
    const burnFactor = Math.min(0.50, 0.05 * (1 + (1 / cfg.harmResonance)));
    return { mintRate, burnFactor };
  }

  public static calculateRestorativeSocialDynamics(cfg: MAEIOURSystemConfig): { deescalationCoeff: number; divHealingYield: number } {
    const deescalationCoeff = (cfg.civilServiceTrust * cfg.sociopoliticalSafety) / (1 + cfg.penalWellnessRatio);
    // Norm: scale the de-escalation score (0-100) down towards 0.0 - 1.0
    const normScore = Math.min(1.0, Math.max(0.0, deescalationCoeff / 100));
    const divHealingYield = 50.0 * (2.0 - normScore);
    return { deescalationCoeff, divHealingYield };
  }

  public static calculateEcologicalDeficit(cfg: MAEIOURSystemConfig): { index: number; emergencyTrigger: boolean } {
    const rawRatio = (cfg.aqiCurr - cfg.particulateLimit) / cfg.co2Ceiling;
    const index = Math.max(0, rawRatio) * cfg.aqiAnomalySens;
    const emergencyTrigger = index > 0.75;
    return { index, emergencyTrigger };
  }

  public static calculateGasSponsorship(cfg: MAEIOURSystemConfig): { sponsorLimitEth: number; guildSinkPercent: number } {
    const gasMax = 0.005;
    const alpha = 0.0001;
    const sponsorLimitEth = Math.min(gasMax, (cfg.vpcPortCoeff * alpha) / cfg.compReinvestFee);
    const guildSinkPercent = 0.02 * (1 + cfg.vpcPortCoeff) * 100;
    return { sponsorLimitEth, guildSinkPercent };
  }
}`;
    } else if (inspectCodeType === 'SOLIDITY_INTERFACE') {
      return `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title IMAEIOURAutopoieticEngine
 * @notice Immutable consensus boundary rules for the MAEIOUR Web3 Tokenomics & Ecological loops.
 * @dev Direct implementation of the mathematical derivatives for token ingress and gas subsidies.
 */
interface IMAEIOURAutopoieticEngine {
    
    struct SystemState {
        uint256 yieldFC;           // Scaled 1e18 (0 to 1e18 representing 0.0 to 1.0)
        uint256 yieldRCT;          // Scaled 1e18 (0 to 10e18 representing 0.0 to 10.0)
        uint256 harmResonance;     // Scaled 1e18 (0.50e18 to 1.618e18)
        uint256 civilServiceTrust; // Scaled 1e18 (1e18 to 100e18)
        uint256 sociopoliticalSafety; // Scaled 1e18 (0.0 to 1.0e18)
        uint256 penalWellnessRatio;   // Scaled 1e18 (0.10e18 to 0.25e18)
        uint256 aqiCurr;           // Scaled 1e18 PM2.5 count
        uint256 particulateLimit;  // Scaled 1e18 PM2.5 limit count
        uint256 co2Ceiling;        // Scaled 1e18 carbon ceiling limit
        uint256 aqiAnomalySens;    // Scaled 1e18 (1.0e18 to 3.0e18)
        uint256 vpcPortCoeff;      // Scaled 1e18 VPC weight factor
        uint256 compReinvestFee;   // Computing fee in Wei
    }

    /**
     * @notice Computes standard autopoietic block distribution rates
     * @param state Current epoch variables
     * @return mintRate Computed block subsidy minting rate (1e18 precision)
     * @return burnFactor Transaction burn fee allocation percent (1e18 precision)
     */
    function getMiningYield(SystemState calldata state) external view returns (uint256 mintRate, uint256 burnFactor);

    /**
     * @notice Computes localized de-escalation levels and outputs restorative wellness dividends
     * @dev Triggered on community reconciliation milestones
     */
    function getDeescalationIncentive(SystemState calldata state) external view returns (uint256 deescalationCoeff, uint256 divHealingYield);

    /**
     * @notice Checks environmental IoT sensors and triggers defensive automated fee shifts if air quality decays
     */
    function inspectEcologicalSovereignty(SystemState calldata state) external view returns (uint256 ecologicalIndex, bool emergencyActive);

    /**
     * @notice Manages dynamic account abstraction gas subsidy bounds based on cloud-computing VPC loads
     */
    function getGasSponsorshipCap(SystemState calldata state) external view returns (uint256 limitWei, uint256 academicGuildSinkPercent);
}`;
    } else {
      return `# =====================================================================
# RSE SYSTEM BLUEPRINT SPECIFICATION CONFIGURATION (MAEIOUR_YAML)
# =====================================================================
version: "3.2"

system:
  id: "maeiour_maeiour_cluster_2026"
  base_mint_constant: ${mBase.toFixed(1)}
  account_abstraction_entrypoint: "0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789"
  target_reconciliation_bonus: 50.0

parameters:
  tokenomics:
    mitigation_factor_fc: ${yieldFC}
    civic_contribution_rct: ${yieldRCT}
    harmony_resonance_hr: ${harmResonance}
  
  social_restorative:
    civic_trust_rating_ctr: ${civilServiceTrust}
    sociopolitical_safety_index: ${sociopoliticalSafety}
    penal_wellness_investment_ratio: ${penalWellnessRatio}
  
  environmental_sensory:
    current_atmospheric_aqi: ${aqiCurr}
    baseline_safety_particulates: ${particulateLimit}
    co2_discharge_ceiling: ${co2Ceiling}
    filtration_sensitivity: ${aqiAnomalySens}
  
  compute_architecture:
    vpc_port_coefficient: ${vpcPortCoeff}
    gke_computing_investment_fee: ${compReinvestFee}
`;
    }
  }, [inspectCodeType, mBase, yieldFC, yieldRCT, harmResonance, civilServiceTrust, sociopoliticalSafety, penalWellnessRatio, aqiCurr, particulateLimit, co2Ceiling, aqiAnomalySens, vpcPortCoeff, compReinvestFee, simulationEpoch, zoneDeescalationCoeff, divHealingYield, treasuryBurnFactor]);

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(generatedCodeString);
    setCopiedCodeCode(true);
    setTimeout(() => setCopiedCodeCode(false), 2000);
  };

  return (
    <div id="sovereign-universal-remix-container" className="flex flex-col gap-6 font-mono text-zinc-300">
      
      {/* PANEL INTRO BRAND HEADER */}
      <section className="bg-[#050A0F] border border-[#66FCF1]/20 rounded-lg p-5 shadow-xl relative overflow-hidden text-left">
        <div className="absolute top-0 right-0 p-1.5 bg-[#66FCF1]/10 text-[#66FCF1] text-[8px] tracking-widest border-b border-l border-[#66FCF1]/20">
          MAEIOUR COCKPIT // PARALLEL COMPLIANCE MODULE
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded bg-[#66FCF1]/10 border border-[#66FCF1]/30">
            <Cpu className="h-5.5 w-5.5 text-[#66FCF1]" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">
              MAEIOUR Universal Autopoietic Remix Configuration Workspace
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-4xl mt-0.5">
              Formulate and codify the math, governance thresholds, and environment sensors of the <strong className="text-[#66FCF1]">MAEIOUR System</strong>. Adjust key variables in real-time to watch token issuance, restorative de-escalation indexes, GKE gas sponsorships, and ecological tethers execute their interconnected feedback triggers.
            </p>
          </div>
        </div>

        {/* WORKSPACE SELECTION TABS */}
        <div className="flex gap-2 mt-4 border-t border-zinc-900 pt-4">
          <button
            onClick={() => setActiveRemixTab('AUTOPOIETIC_CALCULUS')}
            className={`px-3 py-1.5 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition flex items-center gap-1.5 ${
              activeRemixTab === 'AUTOPOIETIC_CALCULUS' 
                ? 'bg-[#66FCF1]/20 text-[#66FCF1] border border-[#66FCF1]/35' 
                : 'bg-zinc-950/40 text-zinc-500 hover:text-white border border-transparent'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            🧬 Autopoietic Calculus Matrix
          </button>
          <button
            onClick={() => setActiveRemixTab('BIGQUERY_REPORTER')}
            className={`px-3 py-1.5 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition flex items-center gap-1.5 ${
              activeRemixTab === 'BIGQUERY_REPORTER' 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'bg-zinc-950/40 text-zinc-500 hover:text-white border border-transparent'
            }`}
          >
            <Table className="h-3.5 w-3.5" />
            📊 100 BigQuery Reporting Suite
          </button>
        </div>
      </section>

      {/* RENDER VIEW: AUTOPOIETIC CALCULUS */}
      {activeRemixTab === 'AUTOPOIETIC_CALCULUS' && (
        <div className="space-y-6 text-left anim-fade-in">
          
          {/* SIMULATION STEPPER TRIGGER ROW */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-0.5">
              <span className="text-[9px] text-[#66FCF1] font-black uppercase tracking-wider block">EPISODIC SIMULATOR</span>
              <div className="flex items-center gap-2">
                <span className="text-zinc-500 text-xs">Current Ledger Epoch:</span>
                <strong className="text-white text-sm bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">#{simulationEpoch}</strong>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={triggerSimulatedEpoch}
                className="px-3.5 py-2 bg-[#66FCF1]/10 hover:bg-[#66FCF1]/20 border border-[#66FCF1]/30 hover:border-[#66FCF1]/60 text-[#66FCF1] rounded text-[10px] font-black uppercase transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5 animate-spin-slow" />
                Simulate Epoch Block & Update System state
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: CONTROL SUITES (7 columns on xl screens) */}
            <div className="xl:col-span-7 space-y-6">
              
              {/* MAEIOUR Algorithm I: TOKENOMICS BLOCK */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-900/60 pb-2">
                  <div className="flex items-center gap-2 text-[#66FCF1]">
                    <Coins className="h-4.5 w-4.5" />
                    <h3 className="font-extrabold uppercase text-xs font-mono tracking-tight text-white">
                      I & IV. Tokenomics & Game-Theoretic Engine
                    </h3>
                  </div>
                  <span className="text-[8px] bg-sky-500/10 text-sky-400 px-1.5 py-0.5 rounded border border-sky-500/20 uppercase font-bold">
                    Layer I (Consensus)
                  </span>
                </div>

                <p className="text-[11px] font-sans text-zinc-400 leading-relaxed">
                  Controls autopoietic emission rates based on environmental friction factor mitigation (F_c), qualitative civic records (R_ct), and social feedback consensus (H_r).
                </p>

                {/* Formula Header Box */}
                <div className="bg-black/40 p-3 rounded font-mono text-[10px] border border-zinc-900 relative overflow-x-auto text-zinc-350">
                  <span className="text-[8px] text-zinc-600 block mb-1">INGRESS FORMULA:</span>
                  <div className="text-white font-bold whitespace-nowrap">
                    MINT_RATE_AEIOU = M_base × (1 + YIELD_F_C_MINUS_COEFF / (YIELD_R_CT_PLUS_VAL + 1)) × HARM_RESONANCE_RATIO
                  </div>
                </div>

                {/* Core Sliders Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  
                  {/* Slider 1: mBase */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">M_base (Base Epoch Anchor)</span>
                      <span className="text-white font-black">{mBase.toFixed(1)} AEIOU</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="30" 
                      step="0.5" 
                      value={mBase}
                      onChange={(e) => setMBase(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-600 block">Baseline epoch coin weight standard (Constant anchor).</span>
                  </div>

                  {/* Slider 2: yieldFC */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">YIELD_F_C_MINUS_COEFF (Friction Factor)</span>
                      <span className="text-[#66FCF1] font-black">{yieldFC.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.00" 
                      max="1.00" 
                      step="0.01" 
                      value={yieldFC}
                      onChange={(e) => setYieldFC(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-600 block">Lower friction factors signify cleaner network transaction flow.</span>
                  </div>

                  {/* Slider 3: yieldRCT */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">YIELD_R_CT_PLUS_VAL (Civic Rating)</span>
                      <span className="text-[#66FCF1] font-black">{yieldRCT.toFixed(1)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.0" 
                      max="10.0" 
                      step="0.1" 
                      value={yieldRCT}
                      onChange={(e) => setYieldRCT(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-600 block">Aggregated citizen contribution scores across registered pools.</span>
                  </div>

                  {/* Slider 4: harmResonance */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">HARM_RESONANCE_RATIO (Hr)</span>
                      <span className="text-[#66FCF1] font-black">{harmResonance.toFixed(3)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.500" 
                      max="1.618" 
                      step="0.001" 
                      value={harmResonance}
                      onChange={(e) => setHarmResonance(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-600 block">Golden ratio-capped alignment score of civic feedback networks.</span>
                  </div>

                </div>

                {/* Engine 1 Output Card */}
                <div className="bg-zinc-950 p-3.5 rounded border border-zinc-900/80 grid grid-cols-2 gap-4">
                  <div className="border-r border-zinc-900 pb-1">
                    <span className="text-[8px] text-zinc-500 block uppercase font-bold">Dynamic Block Ingress Yield</span>
                    <strong className="text-white text-base font-black font-mono block pt-0.5">{mintRateAeioui.toFixed(4)} <span className="text-xs text-zinc-400 font-bold">AEIOU</span></strong>
                  </div>
                  <div>
                    <span className="text-[8px] text-zinc-500 block uppercase font-bold flex items-center gap-1">
                      <Flame className="h-3 w-3 text-orange-400" /> Dynamic Fee-Burn rate
                    </span>
                    <strong className="text-[#66FCF1] text-base font-black font-mono block pt-0.5">{(treasuryBurnFactor * 100).toFixed(2)}%</strong>
                  </div>
                </div>

              </div>

              {/* MAEIOUR Algorithm II: RESTORATIVE SOCIAL DE-ESCALATION */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-900/60 pb-2">
                  <div className="flex items-center gap-2 text-rose-400">
                    <ShieldCheck className="h-4.5 w-4.5" />
                    <h3 className="font-extrabold uppercase text-xs font-mono tracking-tight text-white">
                      II. Restorative Social Architecture & De-Escalation Curves
                    </h3>
                  </div>
                  <span className="text-[8px] bg-rose-500/10 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/20 uppercase font-bold">
                    Layer II (Social)
                  </span>
                </div>

                <p className="text-[11px] font-sans text-zinc-400 leading-relaxed font-normal">
                  Shifts active public resources dynamically toward citizen conflict resolution structures by assessing regional trust consensus against traditional punitive costs.
                </p>

                {/* Formula Header Box */}
                <div className="bg-black/40 p-3 rounded font-mono text-[10px] border border-zinc-900 relative overflow-x-auto text-zinc-350">
                  <span className="text-[8px] text-zinc-600 block mb-1">DE-ESCALATION COEFFICIENT FORMULA:</span>
                  <div className="text-white font-bold whitespace-nowrap">
                    ZONE_DEESCALATION_COEFF = (CIV_SERVICE_TRUST × SOCIOPOLITICAL_SAFETY) / (1 + PENAL_TO_WELLNESS_RATIO)
                  </div>
                </div>

                {/* Core Sliders Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  
                  {/* Slider 1: trustRating */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">CIV_TRUST</span>
                      <span className="text-white font-black">{civilServiceTrust}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="100" 
                      step="1" 
                      value={civilServiceTrust}
                      onChange={(e) => setCivilServiceTrust(parseInt(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-650 block">Polling trust coefficient in community-led mediation.</span>
                  </div>

                  {/* Slider 2: sociopoliticalSafety */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">SAFETY INDEX</span>
                      <span className="text-[#66FCF1] font-black">{sociopoliticalSafety.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.00" 
                      max="1.00" 
                      step="0.01" 
                      value={sociopoliticalSafety}
                      onChange={(e) => setSociopoliticalSafety(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-650 block">Continuous safety consensus across designated sectors.</span>
                  </div>

                  {/* Slider 3: penalWellnessRatio */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">PENAL_WELLNESS</span>
                      <span className="text-[#66FCF1] font-black">{penalWellnessRatio.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.10" 
                      max="0.25" 
                      step="0.01" 
                      value={penalWellnessRatio}
                      onChange={(e) => setPenalWellnessRatio(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-650 block">Proportional budget scaling limits for penal expenditures.</span>
                  </div>

                </div>

                {/* Engine 2 Outputs */}
                <div className="bg-zinc-950 p-3.5 rounded border border-zinc-900/80 grid grid-cols-2 gap-4">
                  <div className="border-r border-zinc-900 pb-1">
                    <span className="text-[8px] text-zinc-500 block uppercase font-bold">Zone De-escalation Coefficient</span>
                    <strong className="text-white text-base font-black font-mono block pt-0.5">{zoneDeescalationCoeff.toFixed(3)}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] text-zinc-500 block uppercase font-bold flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-amber-400" /> Proportional Incentive Healing Div
                    </span>
                    <strong className="text-[#66FCF1] text-base font-black font-mono block pt-0.5">{divHealingYield.toFixed(3)} AEIOU</strong>
                  </div>
                </div>

              </div>

              {/* MAEIOUR Algorithm III: ENVIRONMENTAL IoT CONTROL */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-900/60 pb-2">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Leaf className="h-4.5 w-4.5" />
                    <h3 className="font-extrabold uppercase text-xs font-mono tracking-tight text-white">
                      III. Environmental IoT Feedback Loops
                    </h3>
                  </div>
                  <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase font-bold">
                    Layer III & V (Ecology)
                  </span>
                </div>

                <p className="text-[11px] font-sans text-zinc-400 leading-relaxed font-normal">
                  Aggregates air particulates and system anomaly sensors to verify local environmental safety limits, automatically shifting network fees towards biocarbon reserves.
                </p>

                {/* Formula Header Box */}
                <div className="bg-black/40 p-3 rounded font-mono text-[10px] border border-zinc-900 relative overflow-x-auto text-zinc-350">
                  <span className="text-[8px] text-zinc-600 block mb-1">ECOLOGICAL DEFICIT INDEX (EDI) FORMULA:</span>
                  <div className="text-white font-bold whitespace-nowrap">
                    EDI = max(0, (AQI_CURR - PARTICULATE_LIMIT_PPM) / CO2_EMISSION_CEILING_PPM) × AQI_ANOMALY_SENSITIVITY
                  </div>
                </div>

                {/* Core Sliders Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-1">
                  
                  {/* Slider 1: aqiCurr */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[9px] leading-tight">
                      <span className="text-zinc-500 font-semibold block truncate">AQI CURR (PM2.5)</span>
                      <span className="text-white font-bold">{aqiCurr}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.0" 
                      max="100.0" 
                      step="0.5" 
                      value={aqiCurr}
                      onChange={(e) => setAqiCurr(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[7.5px] text-zinc-650 block">Current PPM recording.</span>
                  </div>

                  {/* Slider 2: particulateLimit */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[9px] leading-tight">
                      <span className="text-zinc-500 font-semibold block truncate">SAFE LIMIT PM2.5</span>
                      <span className="text-[#66FCF1] font-bold">{particulateLimit}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5.0" 
                      max="30.0" 
                      step="0.5" 
                      value={particulateLimit}
                      onChange={(e) => setParticulateLimit(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[7.5px] text-zinc-650 block">Baseline particulate cap.</span>
                  </div>

                  {/* Slider 3: co2Ceiling */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[9px] leading-tight">
                      <span className="text-zinc-500 font-semibold block truncate">CO2 ROOF CEILING</span>
                      <span className="text-[#66FCF1] font-bold">{co2Ceiling}</span>
                    </div>
                    <input 
                      type="range" 
                      min="350" 
                      max="600" 
                      step="5" 
                      value={co2Ceiling}
                      onChange={(e) => setCo2Ceiling(parseInt(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[7.5px] text-zinc-650 block">Critical ambient CO2 max.</span>
                  </div>

                  {/* Slider 4: aqiAnomalySens */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[9px] leading-tight">
                      <span className="text-zinc-500 font-semibold block truncate">ANOMALY SENS</span>
                      <span className="text-[#66FCF1] font-bold">{aqiAnomalySens.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1.00" 
                      max="3.00" 
                      step="0.05" 
                      value={aqiAnomalySens}
                      onChange={(e) => setAqiAnomalySens(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[7.5px] text-zinc-650 block">Damping filter sensitivity.</span>
                  </div>

                </div>

                {/* Outputs and Automatic Event Actions Display */}
                <div className="bg-zinc-950 p-3.5 rounded border border-zinc-900/80 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                    <div>
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Ecological Deficit Index (EDI)</span>
                      <strong className="text-white text-base font-black font-mono block pt-0.5">
                        {ecologicalDeficitIndex.toFixed(5)}
                      </strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Autonomous Tether Response Status</span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border inline-block ${
                        isEnvironmentalAlertTriggered 
                          ? 'bg-rose-500/15 text-rose-400 border-rose-500/25 animate-pulse' 
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                      }`}>
                        {isEnvironmentalAlertTriggered ? '⚠️ CRITICAL (EDI > 0.75)' : '🟢 NOMINAL COMPLIANT'}
                      </span>
                    </div>
                  </div>

                  {/* Dynamic Action Flags */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[9px] font-mono leading-relaxed text-zinc-400">
                    <div className={`p-2 rounded border ${isEnvironmentalAlertTriggered ? 'bg-[#66FCF1]/10 text-white border-[#66FCF1]/30' : 'bg-zinc-950 border-zinc-900/60'}`}>
                      <strong className="block text-white mb-0.5">1. Biocarbon Capture Fee Routing:</strong>
                      {isEnvironmentalAlertTriggered ? (
                        <span className="text-[#66FCF1] font-bold">» ACTIVE: Routing 15% cumulative fees instantly back to soil/greenspace zones.</span>
                      ) : (
                        <span className="text-zinc-500">» STANDBY: Core environmental balance satisfied.</span>
                      )}
                    </div>
                    <div className={`p-2 rounded border ${isEnvironmentalAlertTriggered ? 'bg-amber-500/10 text-white border-amber-500/30' : 'bg-zinc-950 border-zinc-900/60'}`}>
                      <strong className="block text-white mb-0.5">2. ZERO Hunger Protocol Sovereign Mint:</strong>
                      {isEnvironmentalAlertTriggered ? (
                        <span className="text-amber-400 font-bold">» TRIGGERED: Spawning localized backup energy funding for vertical farm stacks.</span>
                      ) : (
                        <span className="text-zinc-500">» STANDBY: Reserve energy stores adequate.</span>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* MAEIOUR Algorithm IV: MULTI-CHAIN ACCOUNT ABSTRACTION & CLOUD GAS */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-900/60 pb-2">
                  <div className="flex items-center gap-2 text-sky-400">
                    <Server className="h-4.5 w-4.5" />
                    <h3 className="font-extrabold uppercase text-xs font-mono tracking-tight text-white">
                      IV. Multi-Chain Liquid Architecture & Cloud Infrastructure Mapping
                    </h3>
                  </div>
                  <span className="text-[8px] bg-sky-500/10 text-sky-400 px-1.5 py-0.5 rounded border border-sky-500/20 uppercase font-bold">
                    Layer VI (Infrastructure)
                  </span>
                </div>

                <p className="text-[11px] font-sans text-zinc-400 leading-relaxed font-normal">
                  Sponsors zero-knowledge gas fees dynamically for transaction registries, balancing Google Kubernetes Engine operational cost loads against academic sink allocations.
                </p>

                {/* Formula Header Box */}
                <div className="bg-black/40 p-3 rounded font-mono text-[10px] border border-zinc-900 relative overflow-x-auto text-zinc-350">
                  <span className="text-[8px] text-zinc-600 block mb-1">DYNAMIC GAS SPONSORSHIP LIMIT FORMULA:</span>
                  <div className="text-white font-bold whitespace-nowrap">
                    GAS_SPONSOR_LIMIT_ETH = min(0.005 ETH, (SECURE_VPC_PORT_COEFF × 0.0001) / COMP_REINVEST_FEE_ETH)
                  </div>
                </div>

                {/* Core Sliders Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  
                  {/* Slider 1: vpcPortCoeff */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">SECURE_VPC_PORT_COEFF</span>
                      <span className="text-white font-black">{vpcPortCoeff.toFixed(1)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1.0" 
                      max="10.0" 
                      step="0.1" 
                      value={vpcPortCoeff}
                      onChange={(e) => setVpcPortCoeff(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-600 block">VPC network socket routing coefficient weight.</span>
                  </div>

                  {/* Slider 2: compReinvestFee */}
                  <div className="space-y-1.5 bg-zinc-900/40 p-2.5 rounded border border-zinc-900/60">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">COMP_REINVEST_FEE_ETH</span>
                      <span className="text-[#66FCF1] font-black">{compReinvestFee.toFixed(3)} ETH</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.005" 
                      max="0.100" 
                      step="0.001" 
                      value={compReinvestFee}
                      onChange={(e) => setCompReinvestFee(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-[#66FCF1]"
                    />
                    <span className="text-[8px] text-zinc-600 block">Proportional cloud node GKE operation investment allocation.</span>
                  </div>

                </div>

                {/* Multi-Chain Outputs & Registry Details */}
                <div className="bg-zinc-950 p-3.5 rounded border border-zinc-900/80 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-zinc-900/60 pb-3">
                    <div>
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Account Abstraction entrypoint</span>
                      <span className="text-[10px] text-[#66FCF1] font-bold block truncate">0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-zinc-500 block uppercase font-bold">Dynamic Gas Sponsorship Cap</span>
                      <strong className="text-white text-sm font-black block pt-0.5">{gasSponsorLimitEth.toFixed(6)} ETH</strong>
                    </div>
                  </div>

                  {/* Programmatic fee routing division */}
                  <div className="flex justify-between items-center text-[10.5px]">
                    <span className="text-zinc-400">Academic Guild fee Sink Split (EDUC_FEE_SINK_PERCENT):</span>
                    <strong className="text-[#66FCF1] font-bold">{educFeeSinkPercent.toFixed(1)}% of Tx volume</strong>
                  </div>
                </div>

              </div>

            </div>

            {/* RIGHT COLUMN: ACTIVE SYSTEM LEDGERS & CODE SPECS (5 columns on xl screens) */}
            <div className="xl:col-span-5 space-y-6">
              
              {/* SYSTEM LIVE EXECUTABLE LEDGERS SIMULATOR */}
              <div className="bg-black/85 border border-[#66FCF1]/10 rounded-lg p-5 flex flex-col gap-4 shadow-xl">
                <span className="text-xs font-mono font-black text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-900 pb-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Localized Ledger Diagnostics
                </span>

                <div className="space-y-2 h-[190px] overflow-y-auto pr-1 select-all font-mono text-[9px] text-zinc-400 leading-normal scrollbar-thin">
                  {systemLogs.map((log, index) => {
                    let textClass = 'text-zinc-500';
                    let categoryBadge = 'border-zinc-800 bg-zinc-950 text-zinc-400';

                    if (log.category === 'TOKENOMICS') categoryBadge = 'border-[#66FCF1]/20 bg-[#66FCF1]/5 text-[#66FCF1]';
                    if (log.category === 'ENVIRONMENT') categoryBadge = 'border-[#20FF80]/20 bg-[#20FF80]/5 text-[#20FF80]';
                    if (log.category === 'SOCIAL') categoryBadge = 'border-rose-500/25 bg-rose-500/5 text-rose-400';
                    if (log.category === 'GAS_INFRA') categoryBadge = 'border-sky-500/25 bg-sky-500/5 text-sky-400';

                    if (log.type === 'SUCCESS') textClass = 'text-emerald-400';
                    if (log.type === 'WARN') textClass = 'text-amber-400';
                    if (log.type === 'ALERT') textClass = 'text-rose-500 font-bold animate-pulse';

                    return (
                      <div key={index} className="pb-1.5 border-b border-zinc-900/50 flex flex-col gap-1">
                        <div className="flex justify-between text-[8px] font-bold">
                          <span className="text-zinc-500">{log.timestamp} UTC</span>
                          <span className={`px-1 rounded border ${categoryBadge}`}>{log.category}</span>
                        </div>
                        <p className={`line-clamp-2 ${textClass}`}>
                          {log.message}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="text-[10px] text-zinc-500 leading-relaxed font-sans border-t border-zinc-900 pt-3">
                  This console replicates real-time state telemetry events computed inside web3 oracle nodes, validating consensus and updating structural tethers automatically.
                </div>
              </div>

              {/* LIVE CODE COMPLIANCE SPEC EXPORTER */}
              <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                  <span className="text-xs font-mono font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Code className="h-4 w-4 text-[#66FCF1]" />
                    Engine Code Exporter
                  </span>
                  
                  {/* Copy Button */}
                  <button
                    onClick={copyCodeToClipboard}
                    className="p-1 px-2.5 bg-zinc-950 border border-zinc-900 rounded hover:bg-zinc-900 hover:text-white text-zinc-400 text-[8.5px] font-mono font-bold transition-all uppercase flex items-center gap-1 cursor-pointer"
                  >
                    {copiedCodeCode ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        COPIED!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        COPY SPEC
                      </>
                    )}
                  </button>
                </div>

                {/* Sub-selector of Code Type */}
                <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-1 rounded font-mono text-[8.5px] font-bold border border-zinc-900">
                  <button
                    onClick={() => setInspectCodeType('TYPESCRIPT_MATRIX')}
                    className={`py-1 rounded text-center cursor-pointer transition ${inspectCodeType === 'TYPESCRIPT_MATRIX' ? 'bg-[#66FCF1]/10 text-[#66FCF1]' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    TS Calculus Matrix
                  </button>
                  <button
                    onClick={() => setInspectCodeType('SOLIDITY_INTERFACE')}
                    className={`py-1 rounded text-center cursor-pointer transition ${inspectCodeType === 'SOLIDITY_INTERFACE' ? 'bg-[#66FCF1]/10 text-[#66FCF1]' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    Solidity ABI
                  </button>
                  <button
                    onClick={() => setInspectCodeType('YAML_CONFIGURATION')}
                    className={`py-1 rounded text-center cursor-pointer transition ${inspectCodeType === 'YAML_CONFIGURATION' ? 'bg-[#66FCF1]/10 text-[#66FCF1]' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    YAML Blueprint
                  </button>
                </div>

                {/* Code viewport container */}
                <div className="bg-zinc-950 border border-zinc-900 rounded p-4.5 font-mono text-[9px] leading-relaxed max-h-[300px] overflow-y-auto overflow-x-auto text-zinc-350 select-all whitespace-pre scrollbar-thin">
                  {generatedCodeString}
                </div>

                <p className="text-[10px] text-zinc-500 leading-normal font-sans">
                  The above interface binds our 4-engine ecosystem directly to on-chain environments. Move sliders to update contract parameters, then export the code definitions directly!
                </p>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* RENDER VIEW: ORIGINAL BIGQUERY REPORTING SUITE */}
      {activeRemixTab === 'BIGQUERY_REPORTER' && (
        <div className="space-y-6 text-left anim-fade-in">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-4 flex flex-col gap-2 shadow-md">
              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                BigQuery Materialized Views
              </span>
              <div className="text-2xl font-black text-white">100 Production-Ready</div>
              <p className="text-[10px] text-zinc-600 leading-tight">
                Comprehensive categorization mapping raw transactions into instant analytics tables.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-4 flex flex-col gap-2 shadow-md">
              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse" />
                Real-Time Stream Buffer
              </span>
              <div className="text-2xl font-black text-white">maeiour_analytics_2026</div>
              <p className="text-[10px] text-zinc-600 leading-tight">
                Table logs ingestion pipelines are fully synced using the underlying local ledger WAL records.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-4 flex flex-col gap-2 shadow-md">
              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                Cloud Task Orchestration
              </span>
              <div className="text-2xl font-black text-white">ARIMA_PLUS / ML On-tap</div>
              <p className="text-[10px] text-zinc-600 leading-tight">
                Automated anomaly detection models compiled and active across operating sectors.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: QUERY DISCOVERY INDEX (5 COLUMNS) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-4 flex flex-col gap-3 shadow-lg">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                  <span className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-emerald-400" />
                    Select Category Sector
                  </span>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-col gap-1 max-h-48 overflow-y-auto pr-1">
                  {categories.map((cat, idx) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-left px-3 py-2 rounded text-[10px] uppercase font-black tracking-wider transition-all duration-150 cursor-pointer ${
                        selectedCategory === cat 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-zinc-950/40 text-zinc-500 hover:text-white border border-transparent'
                      }`}
                    >
                      {cat === 'ALL' ? 'ALL DASHBOARD GROUPS' : `${idx}. ${cat}`}
                    </button>
                  ))}
                </div>

                {/* Search Input Box */}
                <div className="relative mt-2">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-600" />
                  <input 
                    type="text" 
                    placeholder="Type query keywords (e.g. friction)..."
                    value={searchQuery}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded py-2 pl-8 pr-4 text-[10px] focus:ring-1 focus:ring-emerald-500 outline-none"
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* SCRIPT SELECTOR SCROLLVIEW */}
              <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-4 flex flex-col gap-2 shadow-lg">
                <div className="text-[10px] text-zinc-500 uppercase font-black pb-2 border-b border-zinc-900 flex justify-between">
                  <span>Matching Dashboards: {filteredItems.length}</span>
                  <span>SLOTS CAPACITY: 2000</span>
                </div>

                <div className="flex flex-col gap-1.5 max-h-80 overflow-y-auto pr-1">
                  {filteredItems.map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedItem(item);
                        setSimResults(null);
                      }}
                      className={`text-left p-2.5 rounded transition-all duration-150 text-[10px] border cursor-pointer ${
                        selectedItem.id === item.id 
                          ? 'bg-zinc-950 border-emerald-500/40 shadow-inner' 
                          : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800 hover:bg-zinc-950/80'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-extrabold text-zinc-500">#{item.id}</span>
                        <span className="text-[8px] px-1 py-0.5 rounded bg-zinc-900/60 text-zinc-400 capitalize max-w-[120px] truncate">
                          {item.category.split(' ')[0]}
                        </span>
                      </div>
                      <div className={`font-black uppercase tracking-tight text-[11px] ${selectedItem.id === item.id ? 'text-white' : 'text-zinc-300'}`}>
                        {item.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: QUERY COMPILER WORKSPACE (7 COLUMNS) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="bg-[#0B0C10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 p-1.5 bg-zinc-950 text-emerald-400 border-b border-l border-zinc-900 text-[8px] font-black tracking-widest flex items-center gap-1">
                  <Terminal className="h-3 w-3 text-emerald-500" />
                  BIGQUERY COMPILER WORKSPACE v3.1
                </div>

                <div>
                  <span className="text-[10px] text-emerald-400 font-extrabold uppercase block tracking-wider mb-0.5">
                    // COMPILING SCRIPT #{selectedItem.id}
                  </span>
                  <h3 className="text-sm font-black text-white uppercase tracking-tight">
                    {selectedItem.title}
                  </h3>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                {/* WHAT-IF CONFIG SLIDER */}
                <div className="bg-zinc-950 border border-zinc-900 p-3 rounded flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500">
                    <span className="flex items-center gap-1 uppercase font-bold">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400" />
                      Dynamic What-If Threshold Param Config:
                    </span>
                    <span className="text-[#66FCF1] font-black">{frictionThresholdSlider}% Friction Clamp</span>
                  </div>
                  <input 
                    type="range" 
                    min="35" 
                    max="90" 
                    step="0.5" 
                    value={frictionThresholdSlider}
                    onChange={(e) => {
                      setFrictionThresholdSlider(parseFloat(e.target.value));
                      setSimResults(null); 
                    }}
                    className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                {/* EXPANDED SQL CODE COMPILER VIEWER */}
                <div className="bg-zinc-950 border border-zinc-900 rounded-lg p-4 font-mono text-[10px] leading-relaxed relative flex flex-col">
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={copyToClipboard}
                      className="p-1 px-2.5 bg-zinc-900 border border-zinc-800 rounded hover:bg-zinc-800 hover:text-white text-zinc-400 text-[9px] font-bold transition-all uppercase flex items-center gap-1 cursor-pointer"
                    >
                      {copiedQuery ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          COPIED!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          COPY
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="text-zinc-300 font-mono text-[10px] overflow-x-auto whitespace-pre pt-4 font-normal">
                    {selectedItem.sql}
                  </pre>
                </div>

                {/* INTERACTIVE CONTROLS */}
                <div className="flex gap-3 justify-end items-center">
                  <button
                    type="button"
                    onClick={handleRunSimulation}
                    disabled={isSimulating}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/40 text-black rounded text-[10px] font-black tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    {isSimulating ? (
                      <>
                        <span className="animate-spin h-3.2 w-3.2 border-2 border-black border-t-transparent rounded-full" />
                        QUEUING GOOGLE CLOUD SLOT...
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        RUN SIMULATED BIGQUERY STACK
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* SIMULATED BIGQUERY WORKSPACE OUTPUT PANEL */}
              {simResults && (
                <div className="bg-zinc-950 border border-zinc-900 rounded-lg p-4 flex flex-col gap-3 font-mono animate-fadeIn">
                  <div className="flex justify-between items-center pb-2 border-b border-zinc-900 text-[10px] text-zinc-500">
                    <span className="flex items-center gap-1.5 uppercase font-bold text-white">
                      <Table className="h-3.5 w-3.5 text-zinc-400" />
                      Console Query Output Execution Result:
                    </span>
                    <span>
                      TIME: {simResults.executionTimeMs}ms // ROWS INFERRED: {simResults.rowsCount}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-[10px]">
                      <thead>
                        <tr className="border-b border-zinc-900 text-zinc-500 uppercase tracking-widest font-black">
                          {simResults.headers.map((h, i) => (
                            <th key={i} className="pb-2 px-2">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {simResults.rows.map((row, idx) => (
                          <tr key={idx} className="border-b border-zinc-900/40 hover:bg-zinc-900/30 text-zinc-300">
                            {row.map((cell: any, i: number) => (
                              <td key={i} className="py-2.5 px-2 font-mono text-emerald-400 font-bold">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center gap-1.5 bg-[#050A0F] border border-emerald-500/20 p-2.5 rounded text-[9px] text-zinc-400">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                    <span>
                      Query execution completed successfully using standard Google Cloud BigQuery Sandbox protocols. Outputs committed safely to telemetry.
                    </span>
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
