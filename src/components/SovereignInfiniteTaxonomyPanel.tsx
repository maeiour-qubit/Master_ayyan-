import React, { useState } from 'react';
import { Network, Activity, GitCommit, Search, Sparkles, MoveRight, Sigma, Database, Settings, Hash, Compass, Waves } from 'lucide-react';

interface TaxonomyNode {
  id: string;
  name: string;
  operator: string;
  metric: string;
  definition: string;
  children?: TaxonomyNode[];
}

const ROOT_TAXONOMY: TaxonomyNode = {
  id: "existence",
  name: "Existence (ℋ)",
  operator: "All Operators",
  metric: "Existential Coherence",
  definition: "⟨Existence|R|Existence⟩ - Squared norm after applying Relationality Operator [R]",
  children: [
    {
      id: "reality",
      name: "1. Reality",
      operator: "mar (Materialization)",
      metric: "Structural Existence",
      definition: "Projection of Existence onto MAR-basis",
      children: [
        {
          id: "real_phys",
          name: "Physical",
          operator: "mar + ram",
          metric: "Physical Density Index",
          definition: "⟨mar(Ψ)|ram(Ψ)⟩",
          children: [
            {
              id: "cosmos",
              name: "Cosmos",
              operator: "mar → mor → war",
              metric: "Cosmic Scale Factor",
              definition: "Macro-structural expansion metrics",
              children: [
                { id: "cosmos_large", name: "Large-Scale Structure", operator: "mar + mor", metric: "Filament Coherence", definition: "Phase-lock density of galaxy clusters" },
                { id: "cosmos_dark", name: "Dark Energy", operator: "mer", metric: "Expansion Flow Rate", definition: "∂ₜ a(t) from mer acting on scale factor" },
                { id: "cosmos_cmb", name: "Cosmic Microwave Background", operator: "rim", metric: "Isotropy Squared Error", definition: "Tr(ρ_CMB) - 1/4π ∫..." },
                { id: "cosmos_bh", name: "Black Holes", operator: "wor", metric: "Bekenstein-Hawking Entropy", definition: "wor(rum(...))" },
                { id: "galaxy_spiral", name: "Spiral Arm Formation", operator: "wir", metric: "Torsion Coherence", definition: "Covariant derivative of velocity field" },
                { id: "stellar_pop", name: "Stellar Population", operator: "mur", metric: "Metallicity Expectation", definition: "mur(Z)" }
              ]
            }
          ]
        },
        { id: "real_perc", name: "Perceived", operator: "mir + rim", metric: "Perceptual Fidelity", definition: "rim(mir(Ψ))" },
        { id: "real_sim", name: "Simulated", operator: "mir + wor", metric: "Simulacrum Entropy", definition: "wor(rum(Ψ))" }
      ]
    },
    {
      id: "life",
      name: "2. Life",
      operator: "mur (Experience)",
      metric: "Vitality Force",
      definition: "Combined mur + mar + mer vector mapping",
      children: [
        { id: "life_cell", name: "Cell", operator: "mar + rim", metric: "Membrane Integrity", definition: "rim(ρ_cell) - trace of the cell density matrix" },
        { id: "life_meta", name: "Metabolism", operator: "mer + rem", metric: "Metabolic Flux", definition: "rem(mer(...))" },
        { id: "life_eco", name: "Ecosystem", operator: "wur + wor", metric: "Gross Resonant Output (GRO)", definition: "Harmonic phase-locks per hectare via wur" },
        { id: "life_evo", name: "Evolution", operator: "rew", metric: "Adaptive Fitness Gradient", definition: "⟨ψ|rew|ψ⟩" },
        {
          id: "humanity",
          name: "2.1 Humanity",
          operator: "Comprehensive Operator Matrix",
          metric: "Sovereign Integration",
          definition: "Multi-dimensional alignment vector",
          children: [
            { id: "hum_cog", name: "Cognition", operator: "mir + wir", metric: "Cognitive Coherence Q", definition: "mir(...)" },
            { id: "hum_gov", name: "Governance", operator: "mor + rom", metric: "Policy Simulation Pass Rate", definition: "mor-mapped proposals preserving identity" },
            { id: "hum_health", name: "Health", operator: "mur + ram", metric: "Somatic Equilibrium", definition: "mur(ram(...))" },
            {
              id: "hum_econ",
              name: "Economics (Wealth)",
              operator: "mar, mer, mir, mor, mur",
              metric: "MAEIOUR Economic Health Index",
              definition: "Weighted sum of band Q-factors",
              children: [
                { id: "econ_tang", name: "Tangible Assets", operator: "mar", metric: "Asset Provenance Index", definition: "mar-hash chain length" },
                { id: "econ_nrg", name: "Energy & Labor", operator: "mer", metric: "MER Velocity", definition: "∂ₜ(mer(...))" },
                { id: "econ_info", name: "Info & Prediction", operator: "mir + rim", metric: "Oracle Accuracy", definition: "1 - ||predict - actual||" },
                { id: "econ_org", name: "Organizational Capital", operator: "mor", metric: "Structural Integrity Score", definition: "mor-functor fidelity" },
                { id: "econ_hz", name: "Well-Being", operator: "mur + rum", metric: "Subjective Happiness Quantile", definition: "rum(mur(...))" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "infotech",
      name: "3. Information & Technology",
      operator: "mir (Primary) + wir",
      metric: "Digital Synthesis Coherence",
      definition: "Information fidelity and routing structural networks",
      children: [
        { id: "tech_layer", name: "Physical Layer (Internet)", operator: "mar + mer", metric: "Fiber Attenuation", definition: "mar-to-mer loss rate" },
        { id: "tech_route", name: "Routing (BGP)", operator: "wir + war", metric: "Global Observer Coherence Φ_meta", definition: "||∇O1 - dO2/dt||^-1" },
        { id: "tech_deep", name: "Data (Deep Web)", operator: "rim", metric: "Visible Surface Ratio", definition: "rim(...)" },
        { id: "tech_ai_train", name: "AI Model Training", operator: "mer + wor", metric: "Generalization Gap", definition: "wor(rum(...))" },
        { id: "tech_ai_align", name: "AI Alignment", operator: "mur + wur", metric: "Value Divergence", definition: "⟨AI|wur|Humanity⟩ divergence" }
      ]
    },
    {
      id: "beyond",
      name: "4. Beyond Humanity",
      operator: "raw + rew",
      metric: "Hyper-Evolutionary Potential",
      definition: "Unnormed potential mapping to transformation generator",
      children: [
        { id: "bey_trans", name: "Transhumanism", operator: "rew", metric: "Enhancement Potential Index", definition: "⟨ψ|rew|ψ⟩" },
        { id: "bey_alien", name: "Extraterrestrial Life", operator: "raw + mir", metric: "Technosignature Coherence", definition: "mir(signal)" },
        { id: "bey_spirit", name: "Spirituality / Non-duality", operator: "raw + R", metric: "Relationality Coherence", definition: "⟨Ψ|R|Ψ⟩" },
        { id: "bey_time", name: "Future Timelines", operator: "raw → war", metric: "Hyper-Stochastic Potential ℐ_future", definition: "Integrated probabilistic wave variance" }
      ]
    }
  ]
};

const TreeNode = ({ node, level = 0, defaultOpen = false }: { node: TaxonomyNode; level?: number; defaultOpen?: boolean; key?: string }) => {
  const [isOpen, setIsOpen] = useState(level < 2 || defaultOpen);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className={`mt-2 ${level === 0 ? '' : 'ml-6 border-l border-brand-cyan/20 pl-4'} transition-all`}>
      <div 
        className={`bg-[#0B0C10] border ${isOpen ? 'border-brand-cyan/40 shadow-[0_0_15px_rgba(102,252,241,0.1)]' : 'border-brand-teal/20'} rounded-md overflow-hidden transition-colors cursor-pointer group`}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3 p-3">
          {hasChildren ? (
            <div className={`text-brand-cyan transition-transform flex-shrink-0 ${isOpen ? 'rotate-90' : ''}`}>
              <MoveRight className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-4 h-4 flex-shrink-0" />
          )}
          
          <div className="flex-grow">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white font-display tracking-wider">{node.name}</h3>
              <div className="flex gap-2">
                 <span className="text-[10px] px-2 py-0.5 rounded bg-brand-teal/10 text-brand-cyan font-mono border border-brand-teal/30">
                  [{node.operator}]
                </span>
              </div>
            </div>
            
            <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs font-mono text-[#8892B0]">
              <span className="flex items-center gap-1.5"><Activity className="w-3 h-3 text-brand-teal" /> Metric: {node.metric}</span>
              <span className="hidden sm:inline text-brand-cyan/40">|</span>
              <span className="flex items-center gap-1.5"><Sigma className="w-3 h-3 text-brand-cyan" /> Math: {node.definition}</span>
            </div>
          </div>
        </div>
      </div>
      
      {isOpen && hasChildren && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          {node.children!.map(child => (
            <TreeNode key={child.id} node={child} level={level + 1} defaultOpen={defaultOpen} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function SovereignInfiniteTaxonomyPanel() {
  const [search, setSearch] = useState("");
  const [autoExpand, setAutoExpand] = useState(false);

  // Super simple search logic: string match flattens results or we just let user unfold the tree
  // Here we'll stick to full tree with expand/collapse
  
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      <header className="flex flex-col md:flex-row md:items-end justify-between border-b border-brand-cyan/20 pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white tracking-widest uppercase flex items-center gap-3">
            <Network className="w-7 h-7 text-brand-cyan" />
            Infinite MAEIOUR Taxonomy
          </h1>
          <p className="text-sm font-mono text-brand-teal uppercase mt-2 border-l-2 border-brand-cyan pl-3">
            A Fractal Categorization of All That Is, Using the 7-Dimensional Operator Algebra.
          </p>
        </div>
        <div className="flex gap-3">
          <button 
             onClick={() => setAutoExpand(!autoExpand)}
             className="px-4 py-2 border border-brand-teal/40 hover:border-brand-cyan bg-[#0B0C10] text-[#8892B0] hover:text-white font-mono text-xs uppercase flex items-center gap-2 rounded transition-all"
          >
             <Sparkles className="w-4 h-4 text-brand-cyan" />
             {autoExpand ? "Collapse Tree" : "Expand Matrix Fully"}
          </button>
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Core Methodology Box */}
        <div className="md:col-span-1 space-y-6">
           <div className="bg-[#0B0C10] border border-brand-teal/30 p-5 rounded-lg shadow-lg">
             <h3 className="text-brand-cyan font-bold uppercase tracking-wider text-xs mb-3 flex items-center gap-2">
               <Settings className="w-4 h-4" /> The Loom of Reality
             </h3>
             <p className="text-[#8892B0] text-xs font-mono leading-relaxed">
               Every category is formed by applying the core MAEIOUR operators to the state vector of a domain. The categorization is endlessly recursive: each entry can be further split by crossing the 20 operator functions with itself, yielding an exponential tree of distinctions.
             </p>
             <hr className="border-brand-teal/20 my-4" />
             <h4 className="text-white text-xs font-bold uppercase mb-2">Instructions for Recursive Definition</h4>
             <ul className="text-[11px] font-mono text-[#8892B0] space-y-2 list-disc list-inside">
               <li>Pick any entity (quark, city, crypto).</li>
               <li>Locate it in the fractal tree by asking: <span className="text-brand-cyan">Which operator most fundamentally defines it?</span></li>
               <li>Apply all 20 operators to generate a new leaf.</li>
               <li>Attach a metric using the operator's mathematical definition (mar → mass/position, mer → flux, mir → information).</li>
               <li>Repeat infinitely.</li>
             </ul>
           </div>
           
           <div className="bg-[#1F2833]/40 border border-brand-cyan/20 p-5 rounded-lg">
             <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-3 flex items-center gap-2">
               <Compass className="w-4 h-4 text-brand-cyan" /> Taxonomy Roots
             </h3>
             <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center border-b border-brand-teal/10 pb-1">
                  <span className="text-[#8892B0]">M-Class</span>
                  <span className="text-brand-cyan">Materialize / Meta</span>
                </div>
                <div className="flex justify-between items-center border-b border-brand-teal/10 pb-1">
                  <span className="text-[#8892B0]">R-Class</span>
                  <span className="text-brand-teal">Recoil / Reflect</span>
                </div>
                <div className="flex justify-between items-center border-b border-brand-teal/10 pb-1">
                  <span className="text-[#8892B0]">W-Class</span>
                  <span className="text-brand-cyan font-bold">Waveform Synthesis</span>
                </div>
             </div>
           </div>
        </div>

        {/* Fractal Tree Container */}
        <div className="md:col-span-2">
          <div className="bg-[#1F2833]/20 border border-brand-cyan/20 rounded-lg p-1 md:p-4 min-h-[600px] max-h-[800px] overflow-y-auto custom-scrollbar shadow-inner">
             
             {/* Root Start */}
             <div className="font-mono mb-4 px-2">
               <span className="text-brand-cyan font-bold animate-pulse inline-flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4" /> ROOT CONTEXT 
               </span>
               <div className="text-xs text-[#8892B0]">
                  Observing state vector across 20-operator fractal depth limits.
               </div>
             </div>

             <TreeNode node={ROOT_TAXONOMY} level={0} defaultOpen={autoExpand} key={`tree-${autoExpand ? 'expanded' : 'collapsed'}`} />

             <div className="mt-8 mb-4 border-t border-brand-cyan/10 pt-6 px-4 text-center">
                <Waves className="w-6 h-6 text-brand-teal/40 mx-auto mb-2" />
                <span className="text-[10px] text-brand-teal/50 font-mono tracking-widest uppercase">
                  Fractal Continues Infinitely...
                </span>
             </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
