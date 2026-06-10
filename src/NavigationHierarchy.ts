export interface RegistryItem {
  id: string;
  name: string;
  component: string; // The case identifier used in setActiveTab
}

export interface Category {
  name: string;
  tabs: RegistryItem[];
}

export const NAVIGATION_HIERARCHY: Category[] = [
  {
    name: "OVERVIEW & TOPOLOGY",
    tabs: [
      { id: "sovereign_playbook_engine", name: "Sovereign Playbook Engine", component: "SOVEREIGN_PLAYBOOK_ENGINE" },
      { id: "digital_plug_play", name: "Digital Plug & Play Router", component: "DIGITAL_PLUG_PLAY" },
      { id: "sovereign_bridge", name: "Sovereign Bridge Console", component: "SOVEREIGN_BRIDGE" },
      { id: "sovereign_log_core", name: "SovereignLogCore Daemon", component: "SOVEREIGN_LOG_CORE" },
      { id: "maeiour_unified_interface", name: "Unified MAEIOUR Interface", component: "MAEIOUR_UNIFIED_INTERFACE" },
      { id: "sovereign_life_context_log", name: "Sovereign Life Context Log", component: "SOVEREIGN_LIFE_CONTEXT_LOG" },
      { id: "maeiour_anatomy", name: "MAEIOUR Anatomy Protocol", component: "MAEIOUR_ANATOMY" },
      { id: "rse_viz", name: "Sovereign RSE Visualizer", component: "RSE_VISUALIZER" },
      { id: "contemplation_log", name: "Maeiour Contemplator", component: "CONTEMPLATION_LOG" },
      { id: "omni_grid_nexus", name: "Omni-Grid Nexus", component: "OMNI_GRID_NEXUS" },
      { id: "auto_play_gameplay", name: "Auto-Play Singularity", component: "AUTO_PLAY_GAMEPLAY" },
      { id: "eternal_life_engine", name: "Eternal Life Engine", component: "ETERNAL_LIFE_ENGINE" },
      { id: "anti_gravity", name: "Anti-Gravity Protocol", component: "ANTI_GRAVITY" },
      { id: "prompt_matrix", name: "10x10 Prompt Matrix", component: "PROMPT_MATRIX" },
      { id: "governance_terminal", name: "Governance Terminal", component: "GOVERNANCE_TERMINAL" },
      { id: "singularity_simulator", name: "Singularity Simulator", component: "SINGULARITY_SIMULATOR" },
      { id: "continuum_automaton", name: "Omni-Automaton Continuum", component: "CONTINUUM_AUTOMATON" },
      { id: "conglomerate_valuation", name: "Conglomerate Valuation", component: "CONGLOMERATE_VALUATION" },
      { id: "ideation_export", name: "Ideation Export Engine", component: "IDEATION_EXPORT" },
      { id: "entity_codex", name: "The 100 Entities Codex", component: "ENTITY_CODEX" },
      { id: "couldability_engine", name: "Couldability Engine v∞", component: "COULDABILITY_ENGINE" },
      { id: "app_remixer", name: "Universal App Remixer", component: "APP_REMIXER" },
      { id: "matrix_displacement", name: "Economic Telemetry & Matrix Displacement", component: "MATRIX_DISPLACEMENT" }
    ]
  },
  {
    name: "CHAPTER 1: MAR (MATTER & ACTION)",
    tabs: [
      { id: "phys_layer", name: "Physical Layer", component: "PHYSICAL_LAYER" },
      { id: "codex_3d", name: "Codex 3D", component: "CODEX_3D" },
      { id: "matlab_sol", name: "Matlab Solvent", component: "MATLAB_SOLVENT" },
      { id: "venus_proj", name: "Venus Project Data", component: "VENUS_PROJECT" },
      { id: "maei_mining", name: "Sovereign Mining & IP Hub", component: "MAEI_MINING_HUB" },
      { id: "perp_eng", name: "Perpetual Engine", component: "PERPETUAL_ENGINE" },
      { id: "airlock_term", name: "Airlock Terminal", component: "AIRLOCK_TERMINAL" },
    ]
  },
  {
    name: "CHAPTER 2: MER (ENERGY & VALUE)",
    tabs: [
      { id: "econ", name: "Economics", component: "ECONOMICS" },
      { id: "tech_anal", name: "Technical Analysis", component: "TECHNICAL_ANALYSIS" },
      { id: "hybrid_eq", name: "Hybrid Equity Ledger", component: "HYBRID_EQUITY" },
      { id: "trend_codex", name: "Trend Codex", component: "TREND_CODEX" },
      { id: "grover_amp", name: "Grover Amplifier", component: "GROVER_AMPLIFIER" },
      { id: "amal_hub", name: "Amalgamation Hub", component: "AMALGAMATION_HUB" },
      { id: "univ_remix", name: "Universal Remix", component: "UNIVERSAL_REMIX" },
    ]
  },
  {
    name: "CHAPTER 3: MIR (INFORMATION & PATTERN)",
    tabs: [
      { id: "form_codex", name: "Formalization Codex", component: "FORMALIZATION_CODEX" },
      { id: "dns_mat", name: "DNS Matrix", component: "DNS_MATRIX" },
      { id: "reg_exp", name: "Registry Explorer", component: "REGISTRY_EXPLORER" },
      { id: "meta_tele", name: "Meta Telemetry", component: "META_TELEMETRY" },
      { id: "exp_tele", name: "Expanded Telemetry", component: "EXPANDED_TELEMETRY" },
      { id: "hyper_stoch", name: "Hyper Stochastic", component: "HYPER_STOCHASTIC" },
      { id: "matrix_cod", name: "Matrix Codex", component: "MATRIX_CODEX" },
      { id: "code_x_grid", name: "Code X Grid", component: "CODE_X_GRID" },
      { id: "inf_tax", name: "Infinite Taxonomy", component: "INFINITE_TAXONOMY" },
      { id: "aeiou_tld", name: ".AEIOU TLD Registry", component: "AEIOU_TLD" },
      { id: "aeiou_sc", name: "AEIOU Smart Contract", component: "AEIOU_SMART_CONTRACT" },
    ]
  },
  {
    name: "CHAPTER 4: MOR (ORGANIZATION & STRUCTURE)",
    tabs: [
      { id: "core_orch", name: "Core Orchestrator", component: "CORE_ORCHESTRATOR" },
      { id: "auto_agency", name: "Autonomous Agency", component: "AUTONOMOUS_AGENCY" },
      { id: "adapt_eng", name: "Adaptability Engine", component: "ADAPTABILITY_ENGINE" },
      { id: "comm_trust", name: "Commons Trust", component: "COMMONS_TRUST" },
      { id: "auto_os", name: "Autopoietic OS", component: "AUTOPOIETIC" },
      { id: "web4_own", name: "Web4 Ownership & Auth", component: "WEB4_OWNERSHIP" },
      { id: "goog_omni", name: "Google Omniverse Hub", component: "GOOGLE_OMNIVERSE" },
      { id: "api_gw", name: "Google API Gateway", component: "API_GATEWAY" },
      { id: "alloy_db", name: "Google AlloyDB Connect", component: "ALLOYDB" },
      { id: "mae_nex", name: "Maeiour Nexus", component: "NEXUS_FLOW" },
    ]
  },
  {
    name: "CHAPTER 5: MUR (USER & EXPERIENCE)",
    tabs: [
      { id: "yt_dashboard", name: "YouTube Seclusive Dashboard", component: "YOUTUBE_DASHBOARD" },
      { id: "cent_call", name: "Centrum Call (Meet Sync)", component: "CENTRUM_CALL" },
      { id: "dialectic", name: "Dialectic Resonance", component: "DIALECTIC_RESONANCE" },
      { id: "vol_cav", name: "Volition Cavity", component: "VOLITION_CAVITY" },
      { id: "media_res", name: "Media Resonance", component: "MEDIA_RESONANCE" },
      { id: "scr_ov", name: "Screen Overlay", component: "SCREEN_OVERLAY" },
    ]
  }
];
