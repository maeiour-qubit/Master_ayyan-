import React, { useState, useEffect } from 'react';
import { Gavel, CheckCircle, Clock, AlertCircle, FileText, Send, Code, Network } from 'lucide-react';

const PARAMETERS = [
  'MINT_RATE_AEIOU',
  'LIT_YIELD_MULTIPLIER',
  'TEXT_SCARCITY_WEIGHT',
  'LEXICAL_VELOCITY_COEFF',
  'POETIC_RESERVE_CAP',
  'CATALOG_EXPANSION_RATE',
  'KNOWLEDGE_DECAY_FLOOR',
  'DEFI_TVL_USD_FLOOR',
  'STABILITY_PEG_MARGIN',
  'INCENTIVE_FADE_EPOCHS'
];

interface Proposal {
  id: string;
  title: string;
  parameter: string;
  proposedValue: string;
  rationale: string;
  status: 'PENDING' | 'PASSED' | 'REJECTED';
  quorumRequired: number;
  votesFor: number;
  votesAgainst: number;
  timestamp: string;
}

export default function SovereignGovernanceProposalTerminalPanel() {
  const [vowelDensity, setVowelDensity] = useState(0.3842);
  const [minVowelHolders, setMinVowelHolders] = useState(500000);
  
  const [formData, setFormData] = useState({
    title: '',
    parameter: PARAMETERS[0],
    proposedValue: '',
    rationale: ''
  });

  const [proposals, setProposals] = useState<Proposal[]>([
    {
      id: "PROP-0092",
      title: "Adjust Mint Rate for Epoch 5",
      parameter: "MINT_RATE_AEIOU",
      proposedValue: "1.25",
      rationale: "Current resonance is too low; increasing mint rate to compensate.",
      status: "PASSED",
      quorumRequired: 185000,
      votesFor: 192000,
      votesAgainst: 45000,
      timestamp: new Date(Date.now() - 86400000).toISOString()
    }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fluctuating Vowel Density
  useEffect(() => {
    const interval = setInterval(() => {
      setVowelDensity(prev => {
        const delta = (Math.random() * 0.01) - 0.005;
        return Math.max(0.25, Math.min(0.45, prev + delta));
      });
      setMinVowelHolders(prev => prev + Math.floor((Math.random() * 100) - 40));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const currentQuorum = Math.floor(minVowelHolders * vowelDensity * 0.05);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.proposedValue) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newProposal: Proposal = {
        id: `PROP-${(proposals.length + 93).toString().padStart(4, '0')}`,
        title: formData.title,
        parameter: formData.parameter,
        proposedValue: formData.proposedValue,
        rationale: formData.rationale,
        status: 'PENDING',
        quorumRequired: currentQuorum,
        votesFor: 0,
        votesAgainst: 0,
        timestamp: new Date().toISOString()
      };

      setProposals([newProposal, ...proposals]);
      setFormData({
        title: '',
        parameter: PARAMETERS[0],
        proposedValue: '',
        rationale: ''
      });
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      <div className="flex flex-col md:flex-row justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Gavel className="h-5 w-5 text-fuchsia-400" /> GOVERNANCE PROPOSAL TERMINAL
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            Matrix Parameter Modification & Vowel-Density Quorum Calculations
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-fuchsia-900/20 border border-fuchsia-500/30 px-4 py-2 rounded-lg flex flex-col justify-center min-w-[140px]">
             <div className="text-[9px] text-fuchsia-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                <Network className="h-3 w-3" /> VOWEL DENSITY
             </div>
             <div className="text-xl font-mono text-white font-black">
                {(vowelDensity * 100).toFixed(2)}%
             </div>
          </div>
          <div className="bg-emerald-900/20 border border-emerald-500/30 px-4 py-2 rounded-lg flex flex-col justify-center min-w-[140px]">
             <div className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                <Gavel className="h-3 w-3" /> LIVE QUORUM REQ.
             </div>
             <div className="text-xl font-mono text-white font-black animate-pulse">
                {currentQuorum.toLocaleString()}
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 overflow-hidden min-h-[500px]">
        {/* DRAFTING INTERFACE */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden shadow-lg">
          <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <FileText className="h-3 w-3 text-brand-cyan" /> DRAFT NEW PROPOSAL
              </h3>
          </div>
          <form onSubmit={handleSubmit} className="flex-1 p-5 overflow-y-auto scroller-custom bg-black/20 space-y-5">
            <div>
              <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest mb-2">Proposal Title</label>
              <input 
                type="text" 
                maxLength={64}
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="w-full bg-zinc-900/50 border border-zinc-700 rounded p-2 text-sm text-white focus:outline-none focus:border-brand-cyan transition-colors"
                placeholder="e.g. Halve Lit Yield Multiplier..."
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest mb-2">Target Parameter</label>
                <select 
                  value={formData.parameter}
                  onChange={e => setFormData({...formData, parameter: e.target.value})}
                  className="w-full bg-zinc-900/50 border border-zinc-700 rounded p-2 text-sm text-white focus:outline-none focus:border-brand-cyan transition-colors font-mono"
                >
                  {PARAMETERS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest mb-2">Proposed Value</label>
                <input 
                  type="text" 
                  value={formData.proposedValue}
                  onChange={e => setFormData({...formData, proposedValue: e.target.value})}
                  className="w-full bg-zinc-900/50 border border-zinc-700 rounded p-2 text-sm text-fuchsia-400 font-mono font-bold focus:outline-none focus:border-brand-cyan transition-colors"
                  placeholder="e.g. 0.85"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest mb-2">Rationale & Matrix Impact</label>
              <textarea 
                rows={5}
                value={formData.rationale}
                onChange={e => setFormData({...formData, rationale: e.target.value})}
                className="w-full bg-zinc-900/50 border border-zinc-700 rounded p-2 text-sm text-zinc-300 focus:outline-none focus:border-brand-cyan transition-colors"
                placeholder="Explain the systemic necessity..."
                required
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded uppercase tracking-widest font-bold text-xs flex items-center justify-center gap-2 transition-all ${isSubmitting ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-fuchsia-600/20 text-fuchsia-400 border border-fuchsia-500/50 hover:bg-fuchsia-600/40 hover:shadow-[0_0_15px_rgba(192,38,211,0.4)]'}`}
              >
                {isSubmitting ? <><Clock className="h-4 w-4 animate-spin" /> SUBMITTING TO BLOCKCHAIN...</> : <><Send className="h-4 w-4" /> SUBMIT PROPOSAL ON-CHAIN</>}
              </button>
              <p className="text-[9px] text-zinc-500 font-mono text-center mt-3 uppercase">
                Requires {currentQuorum.toLocaleString()} AEIOU tokens to reach quorum based on live {(vowelDensity * 100).toFixed(1)}% Vowel Density.
              </p>
            </div>
          </form>
        </div>

        {/* PROPOSAL LEDGER */}
        <div className="bg-[#0B0C10] border border-brand-teal/20 rounded-lg flex flex-col overflow-hidden shadow-lg">
          <div className="p-3 border-b border-brand-teal/20 bg-[#1F2833]/30">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Code className="h-3 w-3 text-emerald-400" /> ON-CHAIN PROPOSALS
              </h3>
          </div>
          <div className="flex-1 overflow-y-auto scroller-custom bg-black/20 p-4 space-y-4">
             {proposals.map(p => (
               <div key={p.id} className="border border-zinc-800 bg-zinc-900/30 rounded p-4 relative overflow-hidden">
                 {/* Status Indicator Bar */}
                 <div className={`absolute top-0 left-0 w-1 h-full ${p.status === 'PASSED' ? 'bg-emerald-500' : p.status === 'REJECTED' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                 
                 <div className="flex justify-between items-start mb-2 pl-2">
                   <div>
                     <span className="text-[10px] text-brand-cyan font-mono font-bold mr-2">{p.id}</span>
                     <h4 className="text-sm font-bold text-white">{p.title}</h4>
                   </div>
                   <div className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded flex items-center gap-1 ${p.status === 'PASSED' ? 'bg-emerald-500/20 text-emerald-400' : p.status === 'REJECTED' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'}`}>
                     {p.status === 'PASSED' ? <CheckCircle className="h-3 w-3" /> : p.status === 'PENDING' ? <Clock className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                     {p.status}
                   </div>
                 </div>

                 <div className="pl-2 space-y-2 mb-3">
                   <div className="flex items-center gap-2 text-xs font-mono">
                     <span className="text-zinc-500">TARGET:</span>
                     <span className="text-fuchsia-400 font-bold bg-fuchsia-900/30 px-1 rounded">{p.parameter}</span>
                     <span className="text-zinc-500">&rarr;</span>
                     <span className="text-emerald-400 font-bold">{p.proposedValue}</span>
                   </div>
                   <p className="text-xs text-zinc-400 leading-relaxed italic border-l-2 border-zinc-700 pl-2">
                     "{p.rationale}"
                   </p>
                 </div>

                 <div className="pl-2 mt-3 pt-3 border-t border-zinc-800/50">
                    <div className="flex justify-between text-[10px] font-mono text-zinc-500 mb-1">
                      <span>QUORUM REQ: {p.quorumRequired.toLocaleString()}</span>
                      <span>{Math.round((p.votesFor / Math.max(p.quorumRequired, 1)) * 100)}% Reached</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden flex">
                      <div className="bg-emerald-500 h-full" style={{ width: `${Math.min(100, (p.votesFor / p.quorumRequired) * 100)}%` }} />
                      <div className="bg-rose-500 h-full" style={{ width: `${Math.min(100, (p.votesAgainst / p.quorumRequired) * 100)}%` }} />
                    </div>
                 </div>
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
