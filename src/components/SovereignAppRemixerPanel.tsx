import React, { useState } from 'react';
import { LayoutGrid, SplitSquareHorizontal, Square, Columns } from 'lucide-react';

import SovereignCouldabilityEnginePanel from './SovereignCouldabilityEnginePanel';
import SovereignEntityCodexPanel from './SovereignEntityCodexPanel';
import SovereignEconomicsPanel from './SovereignEconomicsPanel';
import SovereignTrendCodexPanel from './SovereignTrendCodexPanel';
import SovereignMatrixCodexPanel from './SovereignMatrixCodexPanel';
import SovereignRegistryExplorerPanel from './SovereignRegistryExplorerPanel';
import SovereignUniversalRemixPanel from './SovereignUniversalRemixPanel';
import SovereignContemplationLogPanel from './SovereignContemplationLogPanel';
import SovereignInfiniteTaxonomyPanel from './SovereignInfiniteTaxonomyPanel';
import SovereignGovernanceProposalTerminalPanel from './SovereignGovernanceProposalTerminalPanel';
import SovereignIdeationExportPanel from './SovereignIdeationExportPanel';
import SovereignPromptMatrixPanel from './SovereignPromptMatrixPanel';
import SovereignMatrixDisplacementPanel from './SovereignMatrixDisplacementPanel';
import SovereignMaeiourAnatomyProtocolPanel from './SovereignMaeiourAnatomyProtocolPanel';
import SovereignLifeContextLogPanel from './SovereignLifeContextLogPanel';
import SovereignMaeiourUnifiedInterfacePanel from './SovereignMaeiourUnifiedInterfacePanel';
import SovereignLogCorePanel from './SovereignLogCorePanel';
import SovereignDigitalPlugAndPlayPanel from './SovereignDigitalPlugAndPlayPanel';

const APP_REGISTRY: Record<string, { name: string, Component: React.FC }> = {
  'DIGITAL_PLUG_PLAY': { name: 'Digital Plug & Play Router', Component: SovereignDigitalPlugAndPlayPanel },
  'SOVEREIGN_LOG_CORE': { name: 'SovereignLogCore Daemon', Component: SovereignLogCorePanel },
  'MAEIOUR_UNIFIED_INTERFACE': { name: 'Unified MAEIOUR Interface', Component: SovereignMaeiourUnifiedInterfacePanel },
  'SOVEREIGN_LIFE_CONTEXT_LOG': { name: 'Sovereign Life Context Log', Component: SovereignLifeContextLogPanel },
  'MAEIOUR_ANATOMY': { name: 'MAEIOUR Anatomy Protocol', Component: SovereignMaeiourAnatomyProtocolPanel },
  'MATRIX_DISPLACEMENT': { name: 'Econ Telemetry & Matrix Displacement', Component: SovereignMatrixDisplacementPanel },
  'COULDABILITY_ENGINE': { name: 'Couldability Engine', Component: SovereignCouldabilityEnginePanel },
  'ENTITY_CODEX': { name: 'Entity Codex', Component: SovereignEntityCodexPanel },
  'ECONOMICS': { name: 'Economics Core', Component: SovereignEconomicsPanel },
  'TREND_CODEX': { name: 'Trend Codex', Component: SovereignTrendCodexPanel },
  'MATRIX_CODEX': { name: 'Matrix Codex', Component: SovereignMatrixCodexPanel },
  'REGISTRY_EXPLORER': { name: 'Registry Explorer', Component: SovereignRegistryExplorerPanel },
  'UNIVERSAL_REMIX': { name: 'Universal Remix Config', Component: SovereignUniversalRemixPanel },
  'CONTEMPLATION': { name: 'Contemplation Log', Component: SovereignContemplationLogPanel },
  'TAXONOMY': { name: 'Infinite Taxonomy', Component: SovereignInfiniteTaxonomyPanel },
  'GOVERNANCE': { name: 'Governance Terminal', Component: SovereignGovernanceProposalTerminalPanel },
  'IDEATION': { name: 'Ideation Export', Component: SovereignIdeationExportPanel },
  'PROMPT_MATRIX': { name: 'Prompt Matrix', Component: SovereignPromptMatrixPanel },
};

type LayoutType = 'SINGLE' | 'SPLIT_V' | 'SPLIT_H' | 'GRID_2X2';

export default function SovereignAppRemixerPanel() {
  const [layout, setLayout] = useState<LayoutType>('GRID_2X2');
  
  // Store the active app keys for up to 4 quadrants
  const [apps, setApps] = useState<string[]>([
    'MAEIOUR_ANATOMY',
    'MATRIX_DISPLACEMENT',
    'COULDABILITY_ENGINE',
    'ENTITY_CODEX'
  ]);

  const handleAppChange = (index: number, newAppKey: string) => {
    const newApps = [...apps];
    newApps[index] = newAppKey;
    setApps(newApps);
  };

  const renderQuadrant = (index: number) => {
    const appKey = apps[index];
    const { Component } = APP_REGISTRY[appKey] || APP_REGISTRY['COULDABILITY_ENGINE'];
    
    return (
      <div className="flex flex-col h-full bg-[#040508] border border-blue-900/30 rounded-xl overflow-hidden shadow-lg relative group">
        {/* Frame Header - Shows on Hover or at top */}
        <div className="absolute top-0 right-0 z-50 p-2 bg-gradient-to-b from-black/80 to-transparent w-full flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
          <select 
            value={appKey}
            onChange={(e) => handleAppChange(index, e.target.value)}
            className="bg-[#121629]/90 border border-blue-500/50 text-emerald-400 text-[10px] font-bold font-mono px-2 py-1 rounded backdrop-blur-md focus:outline-none"
          >
            {Object.entries(APP_REGISTRY).map(([key, config]) => (
              <option key={key} value={key}>{config.name}</option>
            ))}
          </select>
        </div>
        
        {/* Render App (Scaled slightly if needed, or flex auto) */}
        <div className="flex-1 overflow-auto overflow-x-hidden relative p-1 scroller-remix">
           {/* Add a wrapper to ensure height is calculated properly for nested panels */}
           <div className="h-[200%] w-full min-h-screen origin-top-left transform scale-[0.6] sm:scale-75 md:scale-90 lg:scale-[0.8] xl:scale-90 2xl:scale-100">
             <Component />
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col space-y-4 font-sans text-zinc-300">
      <div className="flex flex-col md:flex-row justify-between border-b border-fuchsia-500/20 pb-4 gap-4 items-center">
        <div>
          <h2 className="text-xl font-display font-black text-fuchsia-400 uppercase tracking-widest flex items-center gap-2">
            <LayoutGrid className="h-5 w-5" /> MULTI-OS REMIX DASHBOARD
          </h2>
          <p className="text-xs text-fuchsia-300/60 mt-1 font-mono uppercase tracking-wider">
            Re-architect realities. Combine apps via structural resonance.
          </p>
        </div>
        
        {/* Layout Selectors */}
        <div className="flex gap-2 bg-[#0B0C10] p-1 rounded-lg border border-zinc-800">
           <button onClick={() => setLayout('SINGLE')} className={`p-2 rounded ${layout === 'SINGLE' ? 'bg-fuchsia-900/40 text-fuchsia-400' : 'text-zinc-500'}`}>
             <Square className="w-4 h-4" />
           </button>
           <button onClick={() => setLayout('SPLIT_V')} className={`p-2 rounded ${layout === 'SPLIT_V' ? 'bg-fuchsia-900/40 text-fuchsia-400' : 'text-zinc-500'}`}>
             <Columns className="w-4 h-4" />
           </button>
           <button onClick={() => setLayout('SPLIT_H')} className={`p-2 rounded ${layout === 'SPLIT_H' ? 'bg-fuchsia-900/40 text-fuchsia-400' : 'text-zinc-500'}`}>
             <SplitSquareHorizontal className="w-4 h-4" />
           </button>
           <button onClick={() => setLayout('GRID_2X2')} className={`p-2 rounded ${layout === 'GRID_2X2' ? 'bg-fuchsia-900/40 text-fuchsia-400' : 'text-zinc-500'}`}>
             <LayoutGrid className="w-4 h-4" />
           </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className={`flex-1 grid gap-4 overflow-hidden ${
        layout === 'SINGLE' ? 'grid-cols-1 grid-rows-1' :
        layout === 'SPLIT_V' ? 'grid-cols-2 grid-rows-1' :
        layout === 'SPLIT_H' ? 'grid-cols-1 grid-rows-2' :
        'grid-cols-2 grid-rows-2'
      }`}>
         {renderQuadrant(0)}
         {layout !== 'SINGLE' && renderQuadrant(1)}
         {(layout === 'GRID_2X2') && renderQuadrant(2)}
         {(layout === 'GRID_2X2') && renderQuadrant(3)}
      </div>

      <style>{`
        .scroller-remix::-webkit-scrollbar { width: 4px; height: 4px; }
        .scroller-remix::-webkit-scrollbar-track { background: transparent; }
        .scroller-remix::-webkit-scrollbar-thumb { background: rgba(217, 70, 239, 0.3); border-radius: 4px; }
        .scroller-remix::-webkit-scrollbar-thumb:hover { background: rgba(217, 70, 239, 0.6); }
      `}</style>
    </div>
  );
}
