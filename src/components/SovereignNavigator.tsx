import React, { useState } from 'react';
import { 
  ChevronRight, 
  ChevronDown, 
  Database, 
  Layers, 
  Cpu, 
  Globe
} from 'lucide-react';
import { NAVIGATION_HIERARCHY } from '../NavigationHierarchy';

interface NavigatorProps {
  onSelect: (component: string) => void;
  currentTab: string;
}

export default function SovereignNavigator({ onSelect, currentTab }: NavigatorProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(NAVIGATION_HIERARCHY.map(c => c.name));

  const toggleCategory = (name: string) => {
    setExpandedCategories(prev => 
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
  };

  const getIconForCategory = (name: string) => {
    if (name.includes("MAR")) return <Database className="h-4 w-4" />;
    if (name.includes("MER")) return <Globe className="h-4 w-4" />;
    if (name.includes("MIR")) return <Layers className="h-4 w-4" />;
    if (name.includes("MOR")) return <Cpu className="h-4 w-4" />;
    if (name.includes("MUR")) return <ChevronRight className="h-4 w-4" />;
    return <ChevronRight className="h-4 w-4" />;
  };

  return (
    <div className="w-64 bg-[#050A0F] border-r border-zinc-900 flex flex-col h-full overflow-y-auto">
      <div className="p-4 border-b border-zinc-900">
        <h2 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">// Reality Synthesis Eng. (RSE)</h2>
      </div>
      
      <div className="flex-grow py-2">
        {NAVIGATION_HIERARCHY.map((category) => (
          <div key={category.name} className="mb-1">
            <button 
              onClick={() => toggleCategory(category.name)}
              className="w-full flex items-center justify-between px-4 py-2 hover:bg-zinc-900/50 text-[10px] uppercase tracking-widest font-bold text-zinc-400"
            >
              <div className="flex items-center gap-2">
                {getIconForCategory(category.name)}
                {category.name}
              </div>
              {expandedCategories.includes(category.name) ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
            </button>
            
            {expandedCategories.includes(category.name) && (
              <div className="bg-black/20">
                {category.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => onSelect(tab.component)}
                    className={`w-full text-left px-8 py-1.5 text-[10px] tracking-wider transition-colors ${
                      currentTab === tab.component 
                        ? 'text-indigo-400 bg-indigo-950/20 border-l-2 border-indigo-500' 
                        : 'text-zinc-600 hover:text-zinc-300'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
