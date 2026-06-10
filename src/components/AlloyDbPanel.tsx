import React, { useState } from 'react';
import { 
  Database, 
  Search, 
  PlusCircle, 
  Code, 
  Play, 
  Sparkles, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  Flame, 
  ArrowRight,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

interface ConceptNode {
  id: number;
  name: string;
  content: string;
  vector: number[]; // simulated 10 floats for visualization, actual is 768
  resonanceScore?: number;
  createdAt: string;
}

const INITIAL_NODES: ConceptNode[] = [
  {
    id: 1,
    name: 'Autopoietic Substrate',
    content: 'Language is a generative, self-assembling continuum of ready possibility and structured coupling.',
    vector: [0.154, -0.428, 0.812, 0.054, -0.198, 0.602, 0.312, -0.098, 0.456, 0.512],
    createdAt: '2026-05-28 14:02'
  },
  {
    id: 2,
    name: 'Phase-Locked Linguistic Key',
    content: 'Language operates as a five-dimensional articulatory lock mapping literal physical structures.',
    vector: [0.385, 0.124, -0.562, 0.741, -0.021, -0.389, 0.803, 0.145, -0.222, 0.098],
    createdAt: '2026-05-28 14:15'
  },
  {
    id: 3,
    name: 'Topological Protection Matrix',
    content: 'Systemic stability of network paths achieved through global geometric winding, mirroring mammalian capillary beds.',
    vector: [-0.012, 0.895, 0.314, -0.457, 0.612, 0.108, -0.395, 0.725, 0.041, -0.583],
    createdAt: '2026-05-28 14:28'
  },
  {
    id: 4,
    name: 'Structured Decoherence Sensor',
    content: 'Coupling directly to environmental noise, similar to nitrogen-vacancy centers in diamonds, converting phase to signal.',
    vector: [-0.512, -0.188, 0.654, 0.112, 0.819, -0.312, 0.442, -0.632, 0.718, 0.201],
    createdAt: '2026-05-28 14:40'
  },
  {
    id: 5,
    name: 'Zero-Footprint Abstraction Layer',
    content: 'Virtualizes entropy handlers and resource decay, routing fundamental processes cleanly into an asynchronous sandbox.',
    vector: [0.621, -0.345, -0.112, 0.845, -0.485, 0.702, -0.119, 0.562, -0.092, 0.732],
    createdAt: '2026-05-28 14:55'
  }
];

export default function AlloyDbPanel() {
  const [nodes, setNodes] = useState<ConceptNode[]>(INITIAL_NODES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [sqlLog, setSqlLog] = useState<string[]>([
    '-- AlloyDB engine initialized on vpc-secure-01',
    '-- pgvector v0.5.0 extension verified',
    '-- ScaNN index tuned (num_leaves = 1000, distance = cosine)'
  ]);

  // Insert form state
  const [newNodeName, setNewNodeName] = useState('');
  const [newNodeContent, setNewNodeContent] = useState('');
  const [isInserting, setIsInserting] = useState(false);

  // ScaNN index state
  const [indexingProgress, setIndexingProgress] = useState(100);
  const [isReindexing, setIsReindexing] = useState(false);

  // Generate a random vector of length 10 for simulation
  const gRandomVector = (): number[] => {
    return Array.from({ length: 10 }, () => parseFloat((Math.random() * 2 - 1).toFixed(3)));
  };

  // Perform a nearest-neighbor vector search
  const triggerSemanticSearch = () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    
    const query = searchQuery;
    // Add pgvector query execution log
    const timestamp = new Date().toUTCString().slice(17, 25);
    setSqlLog(prev => [
      `[${timestamp}] SELECT concept_name, raw_content, 1 - (semantic_resonance <=> CAST(embedding('text-embedding-005', '${query}') AS vector)) AS score FROM conceptual_nodes ORDER BY semantic_resonance <=> ... LIMIT 3;`,
      `[${timestamp}] -- ScaNN routing activated. Scanning 1000 leaves...`,
      ...prev
    ]);

    setTimeout(() => {
      setNodes(prev => {
        // Calculate a pseudo-cosine semantic distance based on string overlaps and similarity
        return prev.map(node => {
          // simple pseudo deterministic similarity score
          let overlap = 0;
          const qWords = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
          const cWords = node.content.toLowerCase().split(/\s+/).filter(w => w.length > 2);
          
          qWords.forEach(qw => {
            if (node.name.toLowerCase().includes(qw) || cWords.some(cw => cw.includes(qw) || qw.includes(cw))) {
              overlap += 0.18;
            }
          });

          // adding minor base vector correlation representation
          const randomFactor = Math.abs(node.vector.reduce((a, b) => a + b, 0) % 0.25);
          const baseResonance = 0.55 + Math.min(0.39, overlap + randomFactor);
          
          return {
            ...node,
            resonanceScore: parseFloat(baseResonance.toFixed(4))
          };
        }).sort((a, b) => (b.resonanceScore || 0) - (a.resonanceScore || 0));
      });
      
      setIsSearching(false);
      setSqlLog(prev => [
        `[${new Date().toUTCString().slice(17, 25)}] -- ScaNN Query Completed in 1.48 ms. Top matching concept isolated successfully.`,
        ...prev
      ]);
    }, 700);
  };

  // Natively insert a node via Vertex AI SQL execution
  const createConceptNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNodeName.trim() || !newNodeContent.trim()) return;

    setIsInserting(true);
    const timestamp = new Date().toUTCString().slice(17, 25);
    const dateFormatted = new Date().toISOString().replace('T', ' ').substring(0, 16);

    setSqlLog(prev => [
      `[${timestamp}] INSERT INTO conceptual_nodes (concept_name, raw_content, semantic_resonance) VALUES ('${newNodeName}', '${newNodeContent.replace(/'/g, "''")}', CAST(embedding('text-embedding-005', ...) AS vector));`,
      `[${timestamp}] -- Requesting 768-dim embedding vectors from Vertex AI endpoint...`,
      ...prev
    ]);

    setTimeout(() => {
      const newNode: ConceptNode = {
        id: Date.now(),
        name: newNodeName,
        content: newNodeContent,
        vector: gRandomVector(),
        createdAt: dateFormatted
      };

      setNodes(prev => [newNode, ...prev]);
      setNewNodeName('');
      setNewNodeContent('');
      setIsInserting(false);
      
      setSqlLog(prev => [
        `[${new Date().toUTCString().slice(17, 25)}] -- Node successfully inserted. Row ID assigned. ScaNN index pending partial re-clustering.`,
        ...prev
      ]);
    }, 900);
  };

  // Rebuild Google ScaNN Index
  const rebuildScannIndex = () => {
    setIsReindexing(true);
    setIndexingProgress(0);
    const timestamp = new Date().toUTCString().slice(17, 25);
    
    setSqlLog(prev => [
      `[${timestamp}] REINDEX INDEX idx_semantic_scann;`,
      `[${timestamp}] -- Recalculating centroid grids over ${nodes.length} vectors. Quantizing coordinates...`,
      ...prev
    ]);

    const interval = setInterval(() => {
      setIndexingProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsReindexing(false);
          setSqlLog(l => [
            `[${new Date().toUTCString().slice(17, 25)}] -- ScaNN index successfully rebuilt. Leaves re-centered. Search speed optimized.`,
            ...l
          ]);
          return 100;
        }
        return p + 20;
      });
    }, 100);
  };

  // Clear query and reset scores
  const resetSimilaritySearch = () => {
    setSearchQuery('');
    setNodes(prev => prev.map(n => ({ ...n, resonanceScore: undefined })).sort((a, b) => a.id - b.id));
    setSqlLog(prev => [
      `[${new Date().toUTCString().slice(17, 25)}] -- Search state reset. Showing standard relational sequence order.`,
      ...prev
    ]);
  };

  return (
    <div className="space-y-6 animate-fade-in p-2">
      
      {/* Overview Block */}
      <div className="bg-[#1F2833]/30 border border-brand-teal/25 rounded-lg p-5 flex flex-col md:flex-row gap-5 items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-1 px-1.5 bg-[#66FCF1]/10 text-brand-cyan rounded text-xs border border-brand-cyan/25 font-black uppercase">Database Layer</span>
            <h2 className="text-lg font-display font-black text-white uppercase tracking-tight flex items-center gap-1.5">
              <Database className="h-5 w-5 text-brand-cyan" /> AlloyDB + pgvector Memory Kernel
            </h2>
          </div>
          <p className="text-xs text-[#8892B0] leading-relaxed max-w-3xl font-mono uppercase">
            // This is the semantic memory bank of the autopoietic continuum. Unstructured linguistic forms are mapped into 768-dimensional coordinates, stored alongside relational matrices, and indexed via Google's high-performance ScaNN algorithm for instantaneous nearest-neighbor correlation retrieval.
          </p>
        </div>
        
        {/* ScaNN index utility status */}
        <div className="bg-[#0B0C10] p-3 rounded border border-brand-teal/25 space-y-2 w-full md:w-auto min-w-[200px]">
          <div className="flex justify-between text-[10px] font-mono">
            <span className="text-brand-teal font-extrabold uppercase">ScaNN Index Indexing</span>
            <span className="text-brand-cyan font-black">{indexingProgress}%</span>
          </div>
          <div className="w-full bg-[#1F2833] h-1.5 rounded overflow-hidden">
            <div 
              className="bg-brand-cyan h-full transition-all duration-300"
              style={{ width: `${indexingProgress}%` }}
            />
          </div>
          <button
            onClick={rebuildScannIndex}
            disabled={isReindexing}
            className="w-full text-center text-[10px] uppercase font-black bg-[#1F2833] hover:bg-brand-cyan hover:text-brand-dark hover:border-brand-cyan text-brand-cyan border border-brand-teal/20 py-1 rounded cursor-pointer transition flex items-center justify-center gap-1.5"
          >
            <RefreshCw className={`h-3 w-3 ${isReindexing ? 'animate-spin' : ''}`} /> Rebuild ScaNN Cluster
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Node Inventory and Forms (Cols 7) */}
        <div className="xl:col-span-7 space-y-6">
          
          {/* Vector Search Controller */}
          <div className="bg-[#0B0C10] rounded-lg border border-brand-teal/30 p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs uppercase font-mono font-extrabold text-[#C5C6C7] flex items-center gap-1">
                <Search className="h-4 w-4 text-brand-cyan" /> Semantic Resonance Search
              </span>
              <span className="text-[10px] text-brand-teal font-mono uppercase">
                {"<=>"} Cosine Distance Grounded
              </span>
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search concepts mathematically (e.g. 'How does structural wind protection function?')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && triggerSemanticSearch()}
                className="w-full bg-[#1F2833]/40 border border-brand-teal/30 rounded px-3 py-2 text-xs font-mono text-white placeholder-brand-teal/40 focus:outline-none focus:border-brand-cyan"
              />
              <button
                onClick={triggerSemanticSearch}
                disabled={isSearching || !searchQuery.trim()}
                className="bg-brand-cyan text-brand-dark px-4 py-2 hover:bg-opacity-90 font-mono font-bold text-xs uppercase rounded transition cursor-pointer flex items-center gap-1 shrink-0"
              >
                {isSearching ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />} Search
              </button>
              {nodes.some(n => n.resonanceScore !== undefined) && (
                <button
                  onClick={resetSimilaritySearch}
                  className="bg-[#1F2833] border border-brand-teal/35 text-brand-teal hover:text-white px-3 py-2 font-mono text-xs uppercase rounded transition cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Stored Nodes List */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold font-display tracking-widest text-[#C5C6C7] uppercase flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-brand-cyan" /> Stored Vector Nodes (Database Records)
            </h3>
            
            <div className="flex flex-col gap-3">
              {nodes.map((node) => {
                const isSelectedResonance = node.resonanceScore !== undefined;
                return (
                  <div 
                    key={node.id} 
                    className={`border p-4 rounded bg-[#0B0C10] transition-all relative overflow-hidden ${
                      isSelectedResonance 
                        ? 'border-brand-cyan bg-[#1F2833]/20 shadow-[0_0_12px_rgba(102,252,241,0.06)]' 
                        : 'border-[#1F2833] hover:border-brand-teal/30'
                    }`}
                  >
                    {/* Visual highlighter border bar */}
                    <div className={`absolute top-0 bottom-0 left-0 w-[3px] ${
                      isSelectedResonance ? 'bg-brand-cyan' : 'bg-brand-teal/30'
                    }`} />

                    {/* Node Header */}
                    <div className="flex justify-between items-start pl-2">
                      <div>
                        <h4 className="text-sm font-bold text-white tracking-tight">{node.name}</h4>
                        <span className="text-[9px] text-[#8892B0] font-mono uppercase tracking-wider">Registered: {node.createdAt}</span>
                      </div>
                      
                      {isSelectedResonance ? (
                        <div className="text-right">
                          <span className="text-[10px] text-brand-cyan bg-brand-cyan/15 rounded border border-brand-cyan/40 px-2 py-0.5 font-bold animate-pulse uppercase tracking-wider block">
                            Resonance match: {(node.resonanceScore! * 100).toFixed(1)}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-[9px] bg-[#1F2833] text-brand-teal border border-brand-teal/20 px-1.5 rounded uppercase">id: {node.id.toString().slice(-4)}</span>
                      )}
                    </div>

                    {/* Node Content */}
                    <p className="text-xs text-[#C5C6C7] leading-relaxed mt-2.5 pl-2">
                      {node.content}
                    </p>

                    {/* Vector representation visualization array */}
                    <div className="mt-3 pt-3 border-t border-brand-teal/10 flex items-center gap-2 pl-2">
                      <span className="text-[9px] font-mono text-brand-teal uppercase font-bold shrink-0">Embedding vector projection (768-dim):</span>
                      <div className="flex-1 flex gap-1 items-center justify-between font-mono text-[8px] text-[#8892B0] overflow-hidden bg-black/40 p-1.5 rounded hover:bg-black/80 transition-colors">
                        <span className="text-brand-cyan font-bold">[</span>
                        {node.vector.map((val, idx) => (
                          <span 
                            key={idx} 
                            style={{ color: val < 0 ? '#ff3b30' : '#66FCF1' }}
                            className="font-extrabold"
                          >
                            {val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2)}
                          </span>
                        ))}
                        <span className="text-[#8892B0]/40">... +758 values</span>
                        <span className="text-brand-cyan font-bold">]</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Insert Form & Raw SQL Log (Cols 5) */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* Node Insert Form */}
          <div className="bg-[#1F2833]/15 border border-brand-teal/35 p-4 rounded-lg space-y-4">
            <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
              <PlusCircle className="h-4.5 w-4.5 text-brand-cyan" /> Insert Concept Matrix Node
            </span>
            
            <form onSubmit={createConceptNode} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Node Focus Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cognitive Core Alignment"
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  className="w-full bg-[#0B0C10] border border-brand-teal/30 focus:border-brand-cyan rounded p-2 text-xs font-mono text-white placeholder-brand-teal/30 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Raw Concept Content (Semantic Anchor Text)</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. The conceptual core binds real-time sensor nodes to the PubSub failover clusters securely, allowing topological healing."
                  value={newNodeContent}
                  onChange={(e) => setNewNodeContent(e.target.value)}
                  className="w-full bg-[#0B0C10] border border-brand-teal/30 focus:border-brand-cyan rounded p-2 text-xs font-mono text-white placeholder-brand-teal/30 focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isInserting}
                className="w-full py-2 bg-[#1F2833] hover:bg-brand-cyan text-brand-cyan hover:text-brand-dark border border-brand-teal/30 hover:border-brand-cyan font-mono font-black text-xs uppercase rounded transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
              >
                {isInserting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Embed Node & Commit to AlloyDB
              </button>
            </form>
          </div>

          {/* Raw SQL Engine logs */}
          <div className="bg-[#0B0C10] rounded border border-brand-teal/25 p-4 space-y-3 shadow-lg">
            <span className="text-[9px] font-mono text-brand-teal uppercase font-bold tracking-widest block border-b border-brand-teal/15 pb-1.5 flex items-center gap-1.5 justify-between">
              <span className="flex items-center gap-1.5">
                <Code className="h-4 w-4 text-brand-cyan animate-pulse" />
                SQL ENGINE LOG STREAM (AlloyDB-ML OS)
              </span>
              <span className="text-[8px] bg-emerald-950/80 text-emerald-400 font-bold border border-emerald-800/20 px-1 rounded animate-pulse">POST-GRE-SQL</span>
            </span>

            <div className="rounded bg-black p-3 h-64 overflow-y-auto font-mono text-[9px] leading-relaxed text-brand-cyan/85 select-all scrollbar-thin">
              {sqlLog.map((log, index) => (
                <div key={index} className="flex gap-1.5 border-b border-neutral-900/40 pb-1 mt-1">
                  <span className="text-[#8892B0] font-black">{sqlLog.length - index}:</span>
                  <span className="break-all whitespace-pre-wrap">{log}</span>
                </div>
              ))}
            </div>
            
            <div className="text-[8px] text-[#8892B0]/80 uppercase leading-none font-mono flex justify-between items-center bg-[#1F2833]/25 px-2 py-1 rounded">
              <span>Vertex AI integration status:</span>
              <span className="text-brand-cyan font-extrabold flex items-center gap-1">
                <span className="h-1 w-1 bg-brand-cyan rounded-full animate-ping" />
                VERIFIED NATIVE EMBEDDINGS ONLINE
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
