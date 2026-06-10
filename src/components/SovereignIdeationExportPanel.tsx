import React, { useState, useEffect } from 'react';
import { Download, Cpu, FileText, Database, Sparkles, Terminal } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { autonomousLoop } from '../utils/autonomousLoop';

interface Idea {
  id: string;
  band: 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR';
  text: string;
  timestamp: string;
}

const BAND_COLORS = {
  MAR: 'text-cyan-400',
  MER: 'text-fuchsia-400',
  MIR: 'text-emerald-400',
  MOR: 'text-amber-400',
  MUR: 'text-rose-400'
};

const PROMPT_TEMPLATE = `PROMPT: ECONOMIC COMPATIBILITY IDEATION MODE

Directive: Synthesize the MAEIOUR semantic quantum field specifically for economic adaptation, frictionless value generation, and hyper-scalable resource allocation. 

Core Mechanisms:
- Map resource scarcities to corresponding MAR (Matter) and MER (Energy) bands.
- Optimize distribution channels using MOR (Order) algorithms.
- Evaluate utility via MUR (Meaning/Unity) synthesis.
- Formulate execution code via MIR (Information).

Execution:
Translate abstract valuation mechanics into actionable economic primitives. Extract ideas continuously from the void.`;

const IDEAS_DB: Record<string, string[]> = {
  MAR: [
    "Tokenized sub-surface mineral rights via autonomous drones.",
    "Smart-matter modular housing that reconfigures via real-time market demand.",
    "Decentralized 3D printing mesh utilizing regenerative biomaterials.",
    "Synthetic commodity creation via carbon atmospheric extraction.",
    "Automated hydroponic towers governed by semantic growth algorithms.",
    "Quantum-locked physical vaults for hyper-scarce physical artifacts."
  ],
  MER: [
    "Geothermal-kinetic resonance batteries for infinite local storage.",
    "Decentralized power grid routing surplus wattage via semantic value consensus.",
    "Kinetic yield harvesting from urban foot traffic tokenized on-chain.",
    "Solar-orbital beam transmission networks funded by hyper-stochastic DAOs.",
    "Zero-point energy extraction simulations optimized by genetic phonetics."
  ],
  MIR: [
    "Quantum neural index recovering lost linguistic syntax for AI training.",
    "Holographic memory lattices encoding planetary history via light diffraction.",
    "Telepathic-bandwidth interfaces translating neural spikes into smart contracts.",
    "Autonomous truth-verification oracles relying on linguistic root resonance.",
    "Self-writing code repositories generating optimal financial models."
  ],
  MOR: [
    "Algorithmic dispute resolution courts operating on structural meaning consensus.",
    "Decentralized urban zoning dictated by dynamic community intent vectors.",
    "Automated taxation systems with 100% transparency mapped to public goods.",
    "Sovereign legal frameworks compiled directly from MAEIOUR root logic.",
    "Fluid governance DAOs where voting power scales with verified empathy metrics."
  ],
  MUR: [
    "Global synchronization nodes for collective planetary meditation and yield.",
    "Economic incentive structures rewarding verifiable societal coherence.",
    "Value-alignment protocols for superhuman AGI governance.",
    "Digital ecosystems generating universal basic income from collective attention.",
    "Cross-cultural meaning translation engines standardizing global value."
  ]
};

export default function SovereignIdeationExportPanel() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [customPrompt, setCustomPrompt] = useState(PROMPT_TEMPLATE);

  useEffect(() => {
    // Generate initial ideas
    const newIdeas = [];
    for(let i=0; i<15; i++) {
        newIdeas.push(generateIdea());
    }
    setIdeas(newIdeas);

    const onTick = () => {
      setIdeas(prev => [generateIdea(), ...prev].slice(0, 500));
    };

    autonomousLoop.registerCallback(onTick);
    const uiInterval = setInterval(onTick, 3000);

    return () => {
        autonomousLoop.unregisterCallback(onTick);
        clearInterval(uiInterval);
    };
  }, []);

  const generateIdea = (): Idea => {
      const bands = ['MAR', 'MER', 'MIR', 'MOR', 'MUR'] as const;
      const band = bands[Math.floor(Math.random() * bands.length)];
      const textList = IDEAS_DB[band];
      const text = textList[Math.floor(Math.random() * textList.length)];
      
      return {
          id: `IDN-${Date.now().toString().slice(-6)}-${Math.floor(Math.random()*1000)}`,
          band,
          text: `${text} [v.${(Math.random()*10).toFixed(2)}]`,
          timestamp: new Date().toISOString()
      };
  };

  const exportPDF = () => {
      setIsExporting(true);
      
      setTimeout(() => {
          const doc = new jsPDF();
          doc.setFont("helvetica", "bold");
          doc.setFontSize(18);
          doc.text("MAEIOUR ENDLESS IDEATION LOG", 20, 20);
          
          doc.setFontSize(10);
          doc.setFont("helvetica", "normal");
          let y = 30;

          // Generate 2000 lines
          const exportList = [];
          for(let i=0; i<2000; i++) {
              exportList.push(generateIdea());
          }

          doc.text(`Total Automated Concepts Generated: ${exportList.length}`, 20, y);
          y += 10;
          
          exportList.forEach((idea) => {
              if (y > 275) {
                  doc.addPage();
                  y = 20;
              }
              doc.setFont("helvetica", "bold");
              doc.text(`[${idea.band}] ${idea.id} - ${idea.timestamp}`, 20, y);
              doc.setFont("helvetica", "normal");
              
              const lines = doc.splitTextToSize(idea.text, 170);
              doc.text(lines, 20, y + 5);
              y += 5 + (lines.length * 5) + 5;
          });

          doc.save("MAEIOUR_Ideation_Log_1MB.pdf");
          setIsExporting(false);
      }, 1500);
  };

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      <div className="flex flex-col md:flex-row justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-400" /> ENDLESS IDEATION ENGINE
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            Autonomous Intellectual Property Generation across MAR MER MIR MOR MUR Bands
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-amber-900/20 border border-amber-500/30 px-4 py-2 rounded-lg flex flex-col justify-center min-w-[140px]">
             <div className="text-[9px] text-amber-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                <Database className="h-3 w-3" /> ACTIVE CONCEPT CACHE
             </div>
             <div className="text-xl font-mono text-white font-black">
                {ideas.length} / &infin;
             </div>
          </div>
          <button 
             onClick={exportPDF}
             disabled={isExporting}
             className={`bg-cyan-900/40 border border-cyan-500/50 px-4 py-2 rounded-lg flex flex-col justify-center items-center min-w-[140px] transition-all ${isExporting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-cyan-900/60 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] cursor-pointer'}`}
          >
             <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                {isExporting ? <Cpu className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4 animate-bounce" />} 
                {isExporting ? 'COMPILING 1MB...' : 'EXPORT 1MB LOG PDF'}
             </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 overflow-hidden min-h-[500px]">
        {/* CUSTOM PROMPT GENERATOR */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden shadow-lg h-full">
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                   <Terminal className="h-3 w-3 text-emerald-400" /> CREATE YOUR OWN IDEATION PROMPT
               </h3>
               <p className="text-[9px] text-zinc-400 font-mono mt-1 uppercase">For Economical Compatibility & Custom Routing</p>
           </div>
           <div className="flex-1 p-4 flex flex-col gap-3">
               <label className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest flex items-center gap-2">
                   Prompt Editor
               </label>
               <textarea 
                   className="w-full h-full min-h-[300px] bg-black/40 border border-zinc-700 rounded-lg p-3 text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                   value={customPrompt}
                   onChange={e => setCustomPrompt(e.target.value)}
                   spellCheck={false}
               />
               <button className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/40 py-2 rounded text-xs font-bold font-mono tracking-widest uppercase transition-colors">
                   INJECT PROMPT TO MATRIX
               </button>
           </div>
        </div>

        {/* LIVE IDEATION LOG */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col items-stretch overflow-hidden shadow-lg h-full">
           <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
               <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                   <FileText className="h-3 w-3 text-brand-cyan" /> REAL-TIME IDEATION STREAM 
               </h3>
           </div>
           <div className="flex-1 overflow-y-auto scroller-custom bg-black/20 p-4 space-y-3">
               {ideas.map((idea) => (
                   <div key={idea.id} className="border border-zinc-800 bg-zinc-900/30 rounded p-3 relative overflow-hidden group animate-in fade-in slide-in-from-left-2">
                       <div className="flex items-center gap-2 mb-2">
                           <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 ${BAND_COLORS[idea.band]}`}>
                               {idea.band}
                           </span>
                           <span className="text-[9px] font-mono text-zinc-500">{idea.id}</span>
                           <span className="text-[9px] font-mono text-zinc-500 ml-auto">{idea.timestamp.substring(11, 19)}</span>
                       </div>
                       <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                           {idea.text}
                       </p>
                   </div>
               ))}
           </div>
        </div>
      </div>

      <style>{`
        .scroller-custom::-webkit-scrollbar { width: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(34, 211, 238, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(34, 211, 238, 0.6); }
      `}</style>
    </div>
  );
}
