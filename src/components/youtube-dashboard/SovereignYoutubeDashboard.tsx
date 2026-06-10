import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Zap, 
  Search, 
  Settings2, 
  Activity, 
  Sliders, 
  TrendingUp, 
  Eye, 
  Database, 
  Cpu, 
  BarChart2, 
  MessageSquare, 
  TrendingDown, 
  Filter, 
  Sparkle, 
  Maximize2, 
  Minimize2, 
  Sparkles, 
  RefreshCw, 
  Layers, 
  AlertTriangle,
  Play, 
  Trash2, 
  Terminal, 
  Plus, 
  BookOpen, 
  SearchIcon,
  Atom,
  Grid
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ReChartsTooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { io, Socket } from 'socket.io-client';
import { VideoData, CommentItem, DashboardModuleState } from './types';
import { SIMULATED_VIDEOS, SIMULATED_COMMENTS, DEFAULT_COMMENTS, INITIAL_MODULES_CONFIG } from './mockData';
export const computeWeightedVowelDensity = (text: string) => {
  if (!text) return { density: 0, frictionCoeff: 0, formula: '0', dominantVowel: 'none' };
  const str = text.toLowerCase();
  
  const vCounts = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  let totalVowels = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i] as keyof typeof vCounts;
    if (vCounts[char] !== undefined) {
      vCounts[char]++;
      totalVowels++;
    }
  }
  
  const density = str.length > 0 ? totalVowels / str.length : 0;
  const consonants = (str.match(/[bcdfghjklmnpqrstvwxyz]/g) || []).length;
  const total = totalVowels + consonants;
  const frictionCoeff = total > 0 ? consonants / total : 0;
  
  let dominantVowel = 'none';
  let maxCount = -1;
  for (const [v, c] of Object.entries(vCounts)) {
    if (c > maxCount) {
      maxCount = c;
      dominantVowel = v;
    }
  }
  
  return {
    density: density.toFixed(4),
    frictionCoeff: frictionCoeff.toFixed(4),
    formula: `Dv=(∑v)/L`,
    dominantVowel: dominantVowel.toUpperCase()
  };
};

export default function SovereignYoutubeDashboard() {
  // Persistence state loaders
  const loadModulesConfig = (): DashboardModuleState[] => {
    try {
      const stored = localStorage.getItem('maeiour_yt_modules_config');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read dashboard layout:', e);
    }
    return INITIAL_MODULES_CONFIG.map(m => ({ ...m, isOpen: true, isFocused: false }));
  };

  const [modules, setModules] = useState<DashboardModuleState[]>(loadModulesConfig);
  const [selectedVideo, setSelectedVideo] = useState<VideoData>(SIMULATED_VIDEOS[0]);
  const [customVideoIdInput, setCustomVideoIdInput] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'analytics' | 'modeling' | 'metadata' | 'optimization'>('all');
  const [compareMode, setCompareMode] = useState(false);
  const [comparedModuleIds, setComparedModuleIds] = useState<string[]>([]);
  const [systemLogs, setSystemLogs] = useState<string[]>([
    'SYSTEM INITIALIZED // YouTube Seclusive Dashboard Loaded.',
    'Sovereign .aeiou algorithm parameters bound to browser state.'
  ]);

  const [liveHeartbeat, setLiveHeartbeat] = useState<{views: number, real: number, imag: number} | null>(null);

  useEffect(() => {
    const socket: Socket = io(); // Auto-connects to the local Express server
    
    socket.on('maeiour-anomaly', (data: any) => {
      const time = new Date(data.timestamp).toLocaleTimeString();
      setSystemLogs(prev => [`[${time}] 🚨 ANOMALY: ${data.message} (Views: ${data.views}, Spread: ${data.propagationKm}km)`, ...prev].slice(0, 30));
    });

    socket.on('maeiour-heartbeat', (data: any) => {
      setLiveHeartbeat(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Live text states for modular panels
  const [userInputQuery, setUserInputQuery] = useState('');
  const [aiInferenceResult, setAiInferenceResult] = useState('');
  const [isAiInferenceLoading, setIsAiInferenceLoading] = useState(false);

  // Gradient Descent states
  const [learningRate, setLearningRate] = useState(0.05);
  const [gdIterations, setGdIterations] = useState(5);
  // Decision Tree states
  const [decisionPath, setDecisionPath] = useState<'start' | 'keep_hook' | 'discard_hook' | 'retention_plateau'>('start');
  // Just-In-Time checklist
  const [jitTasks, setJitTasks] = useState<string[]>([
    'Optimize first 10 seconds audio gain',
    'Tune thumbnail chroma saturation near #66FCF1 space',
    'Re-evaluate description for .aeiou density standard'
  ]);
  const [newTaskInput, setNewTaskInput] = useState('');
  // Word2Vec word vector search
  const [word2vecInput, setWord2vecInput] = useState('resonance');
  const [word2vecOutputs, setWord2vecOutputs] = useState<any[]>([]);

  // CNN Thumbnail parameters
  const [cnnFilters, setCnnFilters] = useState(32);
  const [cnnActivation, setCnnActivation] = useState('ReLU');
  const [isCnnRunning, setIsCnnRunning] = useState(false);

  // YouTube algorithm simulation metrics
  const [simClicks, setSimClicks] = useState(12);
  const [simRetention, setSimRetention] = useState(60);
  const [simVelocity, setSimVelocity] = useState(5.0);

  // Keep state persistent
  useEffect(() => {
    localStorage.setItem('maeiour_yt_modules_config', JSON.stringify(modules));
  }, [modules]);

  const addSystemLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setSystemLogs(prev => [`[${time}] ${msg}`, ...prev].slice(0, 15));
  };

  // Comments for active video
  const activeComments = useMemo((): CommentItem[] => {
    return SIMULATED_COMMENTS[selectedVideo.id] || DEFAULT_COMMENTS;
  }, [selectedVideo]);

  // Vowel density math
  const vowelMath = useMemo(() => {
    return computeWeightedVowelDensity(selectedVideo.description + ' ' + selectedVideo.tags.join(' '));
  }, [selectedVideo]);

  // Generate random stats for CNN overlay saliency
  const mockSaliencyMap = useMemo(() => {
    return Array.from({ length: 64 }, () => Math.random() * 100);
  }, [selectedVideo.id]);

  // Handle custom video ingestion
  const handleCustomVideoIngress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customVideoIdInput.trim()) return;

    let matchedVideo = SIMULATED_VIDEOS.find(v => v.id === customVideoIdInput);
    if (matchedVideo) {
      setSelectedVideo(matchedVideo);
      addSystemLog(`Ingested simulated catalogue video ID: ${customVideoIdInput}`);
    } else {
      // Build a realistic fallback based on any video ID entered
      const randomData: VideoData = {
        id: customVideoIdInput,
        title: `Ingested Video Feed Stream #${customVideoIdInput}`,
        channelTitle: 'External Feed Node',
        viewCount: Math.floor(50000 + Math.random() * 950000),
        likeCount: Math.floor(1000 + Math.random() * 50000),
        commentCount: Math.floor(50 + Math.random() * 2000),
        tags: ['custom', 'raw-feed', 'cybernetics', 'interactive'],
        description: `This is a dynamically ingested target stream located with relative coordinates of ID ${customVideoIdInput}. Formants and velocities will be processed client-side.`,
        publishedAt: new Date().toISOString().substring(0, 10),
        duration: '15:45'
      };
      setSelectedVideo(randomData);
      addSystemLog(`Successfully synthesized decupled metrics overlay for ID: ${customVideoIdInput}`);
    }
    setCustomVideoIdInput('');
  };

  // AI Prompt Inference via Express Backend / Simulated Oracle fallback
  const handleAiInference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInputQuery.trim()) return;

    setIsAiInferenceLoading(true);
    addSystemLog(`[INFERENCE] Routing query: "${userInputQuery}"...`);

    try {
      const response = await fetch('/api/gemini/oracle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: userInputQuery,
          vowel: 'E',
          frequency: 312.5,
          city: 'Client-Intelligence',
          vowelDensity: vowelMath.density
        })
      });

      if (!response.ok) {
        throw new Error(`Inference returned status ${response.status}`);
      }

      const data = await response.json();
      setAiInferenceResult(data.response);
      addSystemLog(`[SUCCESS] Decoded response via Gemini proxy portal.`);
    } catch (err: any) {
      console.warn("Express backend missing or disconnected, executing simulation fallback:", err);
      // Fallback
      setTimeout(() => {
        setAiInferenceResult(`[SIMULATION RESPONSE] The query "${userInputQuery}" has been parsed under local MAEIOUR metrics. Based on the calculated vowel density (${vowelMath.density}) and consonant friction coefficient (${vowelMath.frictionCoeff}), the model highlights that optimizing focus frequencies under the MAEIOUR framework reduces system saturation risks.`);
        addSystemLog(`[STANDBY] Resolved algorithmic feedback locally.`);
      }, 700);
    } finally {
      setIsAiInferenceLoading(false);
    }
  };

  // Toggle open state
  const toggleOpenModule = (id: string) => {
    setModules(prev => prev.map(m => m.id === id ? { ...m, isOpen: !m.isOpen } : m));
    addSystemLog(`Toggled module ${id} open state.`);
  };

  // Toggle Isolate State
  const toggleIsolateModule = (id: string) => {
    setModules(prev => {
      const current = prev.find(m => m.id === id);
      const isFocused = current ? !current.isFocused : false;
      return prev.map(m => m.id === id ? { ...m, isFocused, isOpen: true } : { ...m, isFocused: false });
    });
    addSystemLog(`Module ${id} toggled isolation focus.`);
  };

  // Toggle compare states
  const toggleCompareModuleStatus = (id: string) => {
    setComparedModuleIds(prev => {
      if (prev.includes(id)) {
        const next = prev.filter(item => item !== id);
        addSystemLog(`Removed ${id} from split view compare sequence.`);
        return next;
      } else {
        if (prev.length >= 3) {
          addSystemLog(`Maximum split comparison capacity reached (Limit: 3).`);
          return prev;
        }
        const next = [...prev, id];
        addSystemLog(`Added ${id} to split view compare sequence.`);
        return next;
      }
    });
  };

  // Reset entire layout
  const handleResetLayout = () => {
    setModules(INITIAL_MODULES_CONFIG.map(m => ({ ...m, isOpen: true, isFocused: false })));
    setComparedModuleIds([]);
    setCompareMode(false);
    addSystemLog(`Fully restored seclusive dashboard coordinates to factory default.`);
  };

  // Run CNN
  const runCnnSimulation = () => {
    setIsCnnRunning(true);
    addSystemLog(`CNN Forward-Pass initiated. Processing filters: ${cnnFilters}, Activation: ${cnnActivation}.`);
    setTimeout(() => {
      setIsCnnRunning(false);
      addSystemLog(`CNN Forward-Pass completes. Discovered visual heat concentrations in upper-right chroma zone.`);
    }, 1000);
  };

  // Simulated nearest words
  useEffect(() => {
    const wordList: Record<string, typeof word2vecOutputs> = {
      'resonance': [
        { word: 'vibration', distance: 0.94 },
        { word: 'formant', distance: 0.88 },
        { word: 'harmonic', distance: 0.85 },
        { word: 'aeiou', distance: 0.81 }
      ],
      'metrics': [
        { word: 'analytics', distance: 0.96 },
        { word: 'telemetry', distance: 0.91 },
        { word: 'views', distance: 0.83 },
        { word: 'yield', distance: 0.77 }
      ],
      'optimization': [
        { word: 'descent', distance: 0.89 },
        { word: 'parameters', distance: 0.86 },
        { word: 'efficiency', distance: 0.81 },
        { word: 'gradient', distance: 0.79 }
      ]
    };
    const key = word2vecInput.toLowerCase();
    setWord2vecOutputs(wordList[key] || [
      { word: `${key}_vector_a`, distance: parseFloat((0.5 + Math.random() * 0.4).toFixed(2)) },
      { word: `${key}_vector_b`, distance: parseFloat((0.4 + Math.random() * 0.4).toFixed(2)) },
      { word: `${key}_vector_c`, distance: parseFloat((0.3 + Math.random() * 0.4).toFixed(2)) }
    ]);
  }, [word2vecInput]);

  // Isolate active focused module
  const isolatedModule = useMemo(() => {
    return modules.find(m => m.isFocused);
  }, [modules]);

  // Filter modules
  const filteredModules = useMemo(() => {
    return modules.filter(m => {
      const matchTab = activeTab === 'all' || m.category === activeTab;
      return matchTab;
    });
  }, [modules, activeTab]);

  return (
    <div className="flex-grow flex flex-col overflow-hidden bg-[#07090E] text-zinc-100 font-mono text-sm leading-relaxed relative">
      
      {/* Dynamic Header Controls */}
      <div className="bg-[#0b0f19] border-b border-zinc-900 px-6 py-4 flex flex-wrap items-center justify-between gap-4 z-10">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-purple-950/40 border border-purple-500/30 rounded flex items-center justify-center text-purple-400">
            <Grid className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-black uppercase text-white tracking-widest">
                MAEIOUR YouTube Dashboard
              </h2>
              <span className="text-[9px] bg-purple-900/30 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded font-black uppercase tracking-widest animate-pulse">
                Seclusive Interactive Edition
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 uppercase mt-0.5 font-bold">
              // Alphabetically mapped A-Z analytics modules, isolated and interconnected.
            </p>
          </div>
        </div>

        {/* Video selector drop-down */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black text-zinc-500">Active Video Feed:</span>
            <select
              value={selectedVideo.id}
              onChange={(e) => {
                const target = SIMULATED_VIDEOS.find(v => v.id === e.target.value);
                if (target) {
                  setSelectedVideo(target);
                  addSystemLog(`Loaded video feed reference: ${target.title}`);
                }
              }}
              className="bg-black/80 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-300 outline-none focus:border-purple-500"
            >
              {SIMULATED_VIDEOS.map(v => (
                <option key={v.id} value={v.id}>{v.channelTitle} - {v.title.substring(0, 30)}...</option>
              ))}
            </select>
          </div>

          <form onSubmit={handleCustomVideoIngress} className="flex items-center gap-1.5">
            <input
              type="text"
              placeholder="Custom YouTube Video ID"
              value={customVideoIdInput}
              onChange={(e) => setCustomVideoIdInput(e.target.value)}
              className="bg-black/60 border border-zinc-850 rounded px-2.5 py-1 text-xs text-zinc-300 outline-none focus:border-purple-500 w-44"
            />
            <button
              type="submit"
              className="px-2.5 py-1 text-xs font-bold border border-purple-900 bg-purple-950/20 rounded hover:bg-purple-900 hover:text-white transition cursor-pointer text-purple-400 flex items-center gap-1"
            >
              <Play className="h-3 w-3" /> Ingest
            </button>
          </form>
        </div>
      </div>

      {/* Primary Dashboard Grid & Filters Tab */}
      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side: Active Video Reference telemetry info */}
        <div className="w-full md:w-80 border-r border-zinc-900 bg-[#090d16] p-5 flex flex-col space-y-4 overflow-y-auto shrink-0 md:max-h-[calc(100vh-170px)]">
          
          <div className="bg-black/40 border border-zinc-900 p-4 rounded-lg space-y-3 shadow-inner">
            <div className="flex justify-between items-center text-[10px] uppercase text-zinc-500 font-bold tracking-wider">
              <span>Stream Ingestion Live</span>
              <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" />
            </div>
            
            <div>
              <h3 className="font-bold text-white leading-snug">{selectedVideo.title}</h3>
              <p className="text-[10px] text-zinc-400 mt-0.5 mb-2.5">by {selectedVideo.channelTitle}</p>
              
              <div className="relative aspect-video w-full rounded border border-purple-500/20 bg-black/80 overflow-hidden shadow-[0_0_12px_rgba(168,85,247,0.1)] mb-3">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.id}`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-zinc-900/40 p-2 border border-zinc-950 rounded">
                <span className="text-zinc-500 uppercase block text-[8px] font-bold">Views</span>
                <span className="text-white font-black">{liveHeartbeat ? liveHeartbeat.views.toLocaleString() : selectedVideo.viewCount.toLocaleString()}</span>
              </div>
              <div className="bg-zinc-900/40 p-2 border border-zinc-950 rounded">
                <span className="text-zinc-500 uppercase block text-[8px] font-bold">Likes</span>
                <span className="text-white font-black">{selectedVideo.likeCount.toLocaleString()}</span>
              </div>
            </div>

            {liveHeartbeat && (
              <div className="bg-purple-950/20 border border-purple-500/30 p-2 rounded text-[10px] space-y-1">
                <span className="text-purple-400 uppercase font-black tracking-widest block text-[8px]">Live Resonance Telemetry</span>
                <div className="flex justify-between items-center text-zinc-300">
                  <span>Real Value Base:</span>
                  <strong className="text-white">{liveHeartbeat.real.toFixed(4)}</strong>
                </div>
                <div className="flex justify-between items-center text-zinc-300">
                  <span>Latent Resonance (Imag):</span>
                  <strong className="text-[#66FCF1]">{liveHeartbeat.imag.toFixed(4)}</strong>
                </div>
              </div>
            )}

            <div className="text-[10.5px] text-zinc-500 leading-normal border-t border-zinc-900 pt-2 font-sans">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#66FCF1] block mb-1">Decoupled Target Details:</span>
              {selectedVideo.description}
            </div>

            <div className="flex flex-wrap gap-1 border-t border-zinc-900 pt-2">
              {selectedVideo.tags.map(tag => (
                <span key={tag} className="text-[9px] bg-zinc-900 text-zinc-400 border border-zinc-850 px-1.5 py-0.5 rounded">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive quick controls */}
          <div className="space-y-2 border-t border-zinc-900 pt-3">
            <span className="text-[10px] uppercase font-black text-zinc-400 tracking-wider flex items-center gap-1.5">
              <Settings2 className="h-3.5 w-3.5 text-zinc-400" /> Interactive controls
            </span>

            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => setCompareMode(!compareMode)}
                className={`w-full py-1.5 px-3 text-xs font-bold font-mono border rounded transition cursor-pointer text-left flex items-center justify-between ${compareMode ? 'bg-indigo-950/40 border-indigo-500 text-indigo-300' : 'bg-black/60 border-zinc-850 text-zinc-400 hover:text-white'}`}
              >
                <span>Split View Comparison Mode</span>
                <span className="text-[9px] bg-zinc-950 border px-1.5 py-0.5 rounded font-black">{compareMode && comparedModuleIds.length > 0 ? `${comparedModuleIds.length}/3 Selected` : 'Toggled Off'}</span>
              </button>

              <button
                onClick={handleResetLayout}
                className="w-full py-1.5 px-3 text-xs font-bold text-left border border-zinc-850 bg-black/60 text-zinc-400 hover:text-white hover:border-zinc-700 rounded transition cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Revert Dashboard Layout
              </button>
            </div>
          </div>

          {/* System event activity log */}
          <div className="bg-black/60 rounded p-3 border border-zinc-950 flex-grow flex flex-col space-y-1.5 max-h-56">
            <span className="text-[9px] font-black text-zinc-500 tracking-widest uppercase flex items-center gap-1">
              <Terminal className="h-3.5 w-3.5 text-purple-400" /> Live Event Streams:
            </span>
            <div className="overflow-y-auto text-[10px] text-zinc-400 space-y-1 font-mono flex-grow pr-1">
              {systemLogs.map((log, index) => (
                <div key={index} className="border-b border-zinc-950/40 pb-0.5">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Seclusive Interactive Cards Grid */}
        <div className="flex-grow flex flex-col overflow-hidden bg-[#06080d]">
          
          {/* Active Navigation Tabs Filters */}
          <div className="border-b border-zinc-900 px-6 py-2 bg-black/40 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1">
              {(['all', 'analytics', 'modeling', 'metadata', 'optimization'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded text-xs uppercase font-black tracking-wider transition-colors cursor-pointer ${activeTab === tab ? 'bg-purple-950/30 text-[#66FCF1] border border-[#66FCF1]/30 font-bold' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {compareMode && (
              <div className="text-[10.5px] text-indigo-400 bg-indigo-950/10 border border-indigo-900/30 rounded px-2.5 py-0.5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full animate-ping" />
                <span>Side-by-side active comparative clusters (A-Z)</span>
              </div>
            )}
          </div>

          {/* Core Dynamic Content Container */}
          <div className="flex-grow overflow-y-auto p-6 max-h-[calc(100vh-210px)]">
            
            <AnimatePresence mode="wait">
              
              {/* ISOLATED/FOCUSED SINGLE EXPANDED VIEW */}
              {isolatedModule ? (
                <motion.div
                  key="isolated-panel"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-[#0b0f19] border-2 border-purple-500/60 rounded-xl p-6 shadow-2xl space-y-4"
                >
                  <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 bg-purple-900/20 border-2 border-purple-500 rounded-full flex items-center justify-center font-black text-xl text-purple-400">
                        {isolatedModule.letter}
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white">{isolatedModule.title}</h3>
                        <p className="text-xs text-[#66FCF1] uppercase tracking-widest font-black mt-0.5">
                          Keywords: {isolatedModule.keywords.join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleIsolateModule(isolatedModule.id)}
                        className="px-3 py-1.5 text-xs text-zinc-400 border border-zinc-800 bg-[#07090e] hover:text-white rounded flex items-center gap-1.5 cursor-pointer"
                        title="Dismiss Isolation Layout"
                      >
                        <Minimize2 className="h-4 w-4" /> Exit Full-Screen Focus
                      </button>
                    </div>
                  </div>

                  {/* Render the specific analytical panel */}
                  <div className="p-4 bg-black/60 rounded-lg border border-zinc-900 min-h-[400px]">
                    <ModuleDispatcher 
                      id={isolatedModule.id}
                      selectedVideo={selectedVideo}
                      activeComments={activeComments}
                      vowelMath={vowelMath}
                      mockSaliencyMap={mockSaliencyMap}
                      userInputQuery={userInputQuery}
                      setUserInputQuery={setUserInputQuery}
                      aiInferenceResult={aiInferenceResult}
                      isAiInferenceLoading={isAiInferenceLoading}
                      handleAiInference={handleAiInference}
                      learningRate={learningRate}
                      setLearningRate={setLearningRate}
                      gdIterations={gdIterations}
                      setGdIterations={setGdIterations}
                      decisionPath={decisionPath}
                      setDecisionPath={setDecisionPath}
                      jitTasks={jitTasks}
                      setJitTasks={setJitTasks}
                      newTaskInput={newTaskInput}
                      setNewTaskInput={setNewTaskInput}
                      word2vecInput={word2vecInput}
                      setWord2vecInput={setWord2vecInput}
                      word2vecOutputs={word2vecOutputs}
                      cnnFilters={cnnFilters}
                      setCnnFilters={setCnnFilters}
                      cnnActivation={cnnActivation}
                      setCnnActivation={setCnnActivation}
                      runCnnSimulation={runCnnSimulation}
                      isCnnRunning={isCnnRunning}
                      simClicks={simClicks}
                      setSimClicks={setSimClicks}
                      simRetention={simRetention}
                      setSimRetention={setSimRetention}
                      simVelocity={simVelocity}
                      setSimVelocity={setSimVelocity}
                    />
                  </div>
                </motion.div>
              ) : 

              /* COMPARATIVE MULTI-CHANNELS CONSOLE WINDOW */
              compareMode && comparedModuleIds.length > 0 ? (
                <motion.div
                  key="compare-panel-layout"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`grid gap-5 grid-cols-1 md:grid-cols-${Math.min(comparedModuleIds.length, 3)}`}
                >
                  {comparedModuleIds.map(id => {
                    const mod = modules.find(m => m.id === id);
                    if (!mod) return null;
                    return (
                      <div key={id} className="bg-[#0b0f19] border border-indigo-900/50 rounded-lg p-5 shadow-xl flex flex-col space-y-4">
                        <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-indigo-400 bg-indigo-950/60 px-2 rounded">{mod.letter}</span>
                            <strong className="text-white text-xs block uppercase tracking-wider">{mod.title}</strong>
                          </div>
                          <button
                            onClick={() => toggleCompareModuleStatus(id)}
                            className="text-[10px] font-bold text-red-500 hover:text-red-400"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="flex-grow overflow-y-auto max-h-[450px] p-3 bg-black/60 rounded border border-zinc-950">
                          <ModuleDispatcher 
                            id={mod.id}
                            selectedVideo={selectedVideo}
                            activeComments={activeComments}
                            vowelMath={vowelMath}
                            mockSaliencyMap={mockSaliencyMap}
                            userInputQuery={userInputQuery}
                            setUserInputQuery={setUserInputQuery}
                            aiInferenceResult={aiInferenceResult}
                            isAiInferenceLoading={isAiInferenceLoading}
                            handleAiInference={handleAiInference}
                            learningRate={learningRate}
                            setLearningRate={setLearningRate}
                            gdIterations={gdIterations}
                            setGdIterations={setGdIterations}
                            decisionPath={decisionPath}
                            setDecisionPath={setDecisionPath}
                            jitTasks={jitTasks}
                            setJitTasks={setJitTasks}
                            newTaskInput={newTaskInput}
                            setNewTaskInput={setNewTaskInput}
                            word2vecInput={word2vecInput}
                            setWord2vecInput={setWord2vecInput}
                            word2vecOutputs={word2vecOutputs}
                            cnnFilters={cnnFilters}
                            setCnnFilters={setCnnFilters}
                            cnnActivation={cnnActivation}
                            setCnnActivation={setCnnActivation}
                            runCnnSimulation={runCnnSimulation}
                            isCnnRunning={isCnnRunning}
                            simClicks={simClicks}
                            setSimClicks={setSimClicks}
                            simRetention={simRetention}
                            setSimRetention={setSimRetention}
                            simVelocity={simVelocity}
                            setSimVelocity={setSimVelocity}
                          />
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              ) :

              /* DEFAULT SECLUSIVE ALPHABETICAL MATRIX (A-Z list) */
              (
                <motion.div
                  key="default-abc-matrix"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {filteredModules.map(mod => (
                    <div 
                      key={mod.id}
                      className={`bg-[#0a0d15] rounded-lg border transition-all flex flex-col justify-between ${mod.isOpen ? 'border-zinc-900 shadow hover:border-zinc-800' : 'border-zinc-950 bg-black/20 opacity-70'}`}
                    >
                      {/* Interactive Header Unit */}
                      <div className="p-4 flex items-center justify-between border-b border-zinc-950 bg-[#090c12]">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-8 w-8 rounded flex items-center justify-center font-black text-sm ${mod.isOpen ? 'bg-purple-950/60 border border-purple-500/20 text-purple-400' : 'bg-zinc-950 border border-zinc-900 text-zinc-500'}`}>
                            {mod.letter}
                          </div>
                          <div>
                            <span className="text-[11.5px] font-bold text-white uppercase block leading-none">{mod.title}</span>
                            <span className="text-[8.5px] text-zinc-500 font-bold uppercase mt-0.5 tracking-wider font-mono block">
                              {mod.keywords[0]}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {compareMode ? (
                            <button
                              onClick={() => toggleCompareModuleStatus(mod.id)}
                              className={`p-1 border rounded text-[9px] font-bold uppercase ${comparedModuleIds.includes(mod.id) ? 'bg-indigo-950/40 border-indigo-500 text-indigo-400' : 'bg-black border-zinc-850 text-zinc-500 hover:text-zinc-300'}`}
                            >
                              Compare
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => toggleIsolateModule(mod.id)}
                                className="p-1 hover:text-purple-400 text-zinc-600 transition cursor-pointer"
                                title="Expand Isolate Mode"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => toggleOpenModule(mod.id)}
                                className="px-1.5 py-0.5 text-[10px] font-bold text-zinc-500 hover:text-zinc-300 bg-zinc-900 rounded border border-zinc-850 transition cursor-pointer"
                              >
                                {mod.isOpen ? 'Close' : 'Open'}
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Content panel */}
                      {mod.isOpen && (
                        <div className="p-4 flex-grow overflow-hidden">
                          <ModuleDispatcher 
                            id={mod.id}
                            selectedVideo={selectedVideo}
                            activeComments={activeComments}
                            vowelMath={vowelMath}
                            mockSaliencyMap={mockSaliencyMap}
                            userInputQuery={userInputQuery}
                            setUserInputQuery={setUserInputQuery}
                            aiInferenceResult={aiInferenceResult}
                            isAiInferenceLoading={isAiInferenceLoading}
                            handleAiInference={handleAiInference}
                            learningRate={learningRate}
                            setLearningRate={setLearningRate}
                            gdIterations={gdIterations}
                            setGdIterations={setGdIterations}
                            decisionPath={decisionPath}
                            setDecisionPath={setDecisionPath}
                            jitTasks={jitTasks}
                            setJitTasks={setJitTasks}
                            newTaskInput={newTaskInput}
                            setNewTaskInput={setNewTaskInput}
                            word2vecInput={word2vecInput}
                            setWord2vecInput={setWord2vecInput}
                            word2vecOutputs={word2vecOutputs}
                            cnnFilters={cnnFilters}
                            setCnnFilters={setCnnFilters}
                            cnnActivation={cnnActivation}
                            setCnnActivation={setCnnActivation}
                            runCnnSimulation={runCnnSimulation}
                            isCnnRunning={isCnnRunning}
                            simClicks={simClicks}
                            setSimClicks={setSimClicks}
                            simRetention={simRetention}
                            setSimRetention={setSimRetention}
                            simVelocity={simVelocity}
                            setSimVelocity={setSimVelocity}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              )}

            </AnimatePresence>

          </div>
        </div>

      </div>

    </div>
  );
}

/* SUBCOMPONENT DISPATCHER FOR EACH LETTER */
interface DispatcherProps {
  id: string;
  selectedVideo: VideoData;
  activeComments: CommentItem[];
  vowelMath: ReturnType<typeof computeWeightedVowelDensity>;
  mockSaliencyMap: number[];
  userInputQuery: string;
  setUserInputQuery: React.Dispatch<React.SetStateAction<string>>;
  aiInferenceResult: string;
  isAiInferenceLoading: boolean;
  handleAiInference: (e: React.FormEvent) => Promise<void>;
  learningRate: number;
  setLearningRate: React.Dispatch<React.SetStateAction<number>>;
  gdIterations: number;
  setGdIterations: React.Dispatch<React.SetStateAction<number>>;
  decisionPath: string;
  setDecisionPath: React.Dispatch<React.SetStateAction<any>>;
  jitTasks: string[];
  setJitTasks: React.Dispatch<React.SetStateAction<string[]>>;
  newTaskInput: string;
  setNewTaskInput: React.Dispatch<React.SetStateAction<string>>;
  word2vecInput: string;
  setWord2vecInput: React.Dispatch<React.SetStateAction<string>>;
  word2vecOutputs: any[];
  cnnFilters: number;
  setCnnFilters: React.Dispatch<React.SetStateAction<number>>;
  cnnActivation: string;
  setCnnActivation: React.Dispatch<React.SetStateAction<string>>;
  runCnnSimulation: () => void;
  isCnnRunning: boolean;
  simClicks: number;
  setSimClicks: React.Dispatch<React.SetStateAction<number>>;
  simRetention: number;
  setSimRetention: React.Dispatch<React.SetStateAction<number>>;
  simVelocity: number;
  setSimVelocity: React.Dispatch<React.SetStateAction<number>>;
}

function ModuleDispatcher({
  id,
  selectedVideo,
  activeComments,
  vowelMath,
  mockSaliencyMap,
  userInputQuery,
  setUserInputQuery,
  aiInferenceResult,
  isAiInferenceLoading,
  handleAiInference,
  learningRate,
  setLearningRate,
  gdIterations,
  setGdIterations,
  decisionPath,
  setDecisionPath,
  jitTasks,
  setJitTasks,
  newTaskInput,
  setNewTaskInput,
  word2vecInput,
  setWord2vecInput,
  word2vecOutputs,
  cnnFilters,
  setCnnFilters,
  cnnActivation,
  setCnnActivation,
  runCnnSimulation,
  isCnnRunning,
  simClicks,
  setSimClicks,
  simRetention,
  setSimRetention,
  simVelocity,
  setSimVelocity
}: DispatcherProps) {
  
  switch(id) {
    case 'A': {
      // Anomaly Detection
      const anomalyData = [
        { name: '0s', views: 12000, threshold: 14000, anomaly: false },
        { name: '10s', views: 13500, threshold: 14000, anomaly: false },
        { name: '20s', views: 32000, threshold: 14500, anomaly: true }, // Anomaly spike
        { name: '30s', views: 14000, threshold: 15000, anomaly: false },
        { name: '40s', views: 11000, threshold: 14200, anomaly: false },
        { name: '50s', views: 41000, threshold: 15500, anomaly: true }  // Anomaly spike
      ];
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Algorithms monitor second-by-second views spikes and flag potential viral sharing anomalies.
          </p>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={anomalyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#161b22" />
                <XAxis dataKey="name" stroke="#586069" style={{ fontSize: '9px' }} />
                <YAxis stroke="#586069" style={{ fontSize: '9px' }} />
                <ReChartsTooltip contentStyle={{ backgroundColor: '#07090e', borderColor: '#30363d', fontSize: '10px' }} />
                <Line type="monotone" dataKey="views" stroke="#ff3b30" strokeWidth={2} dot={{ r: 4, stroke: '#ff3b30', strokeWidth: 2, fill: '#0a0d15' }} />
                <Line type="monotone" dataKey="threshold" stroke="#8b949e" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[10px] bg-red-950/20 text-red-500 border border-red-900/30 p-2 rounded flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 shrink-0 animate-bounce" />
            <span>Found 2 engagement anomalies. High multi-channel velocity clusters captured!</span>
          </div>
        </div>
      );
    }

    case 'B': {
      // Big Data Stats
      return (
        <div className="space-y-2 text-xs">
          <div className="flex justify-between border-b border-zinc-900 pb-1.5 text-zinc-400">
            <span>Database Records Indexed</span>
            <strong className="text-white">124,591,241 docs</strong>
          </div>
          <div className="flex justify-between border-b border-zinc-900 pb-1.5 text-zinc-400">
            <span>Metadata Pipeline Latency</span>
            <strong className="text-[#66FCF1]">1.2 ms avg</strong>
          </div>
          <div className="flex justify-between border-b border-zinc-900 pb-1.5 text-zinc-400">
            <span>Active Partition Clusts</span>
            <strong className="text-white">64 Nodes</strong>
          </div>
          <div className="flex justify-between pb-0 text-zinc-400">
            <span>System Data Yield Ratio</span>
            <strong className="text-emerald-500">99.98% Cohesion</strong>
          </div>
        </div>
      );
    }

    case 'C': {
      // CNN Classifier (heatmap)
      return (
        <div className="space-y-3 shadow-inner">
          <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-zinc-900">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase block font-bold">Conv Filters:</span>
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="range"
                  min="16"
                  max="128"
                  step="16"
                  value={cnnFilters}
                  onChange={(e) => setCnnFilters(parseInt(e.target.value))}
                  className="w-20 cursor-pointer text-purple-400"
                />
                <span className="text-white text-xs font-black">{cnnFilters}</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 uppercase block font-bold">Activation:</span>
              <select
                value={cnnActivation}
                onChange={(e) => setCnnActivation(e.target.value)}
                className="bg-[#0b0f19] border border-zinc-800 text-[10px] text-white px-1.5 py-0.5 rounded outline-none mt-1"
              >
                <option value="ReLU">ReLU</option>
                <option value="LeakyReLU">LeakyReLU</option>
                <option value="Sigmoid">Sigmoid</option>
              </select>
            </div>
          </div>

          <div className="relative aspect-video bg-[#07090E] border border-zinc-900 rounded overflow-hidden flex items-center justify-center p-[4px]">
            <div className={`h-full w-full bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 absolute inset-0 z-0`} />
            
            {/* Heatmap layout overlays */}
            <div className="absolute inset-2 grid grid-cols-8 grid-rows-8 gap-[1px] opacity-75 z-10 pointer-events-none">
              {mockSaliencyMap.map((val, i) => {
                const intensity = val / 100;
                const r = Math.round(intensity * 140);
                const g = Math.round(15);
                const b = Math.round((1 - intensity) * 160);
                return (
                  <div
                    key={i}
                    style={{ backgroundColor: `rgba(${r + 30}, ${g + 30}, ${b + 40}, 0.65)` }}
                    className="rounded-[1.5px]"
                  />
                );
              })}
            </div>

            <div className="absolute z-20 text-[9px] uppercase font-bold text-[#66FCF1] bg-black/80 px-2 py-1 rounded border border-zinc-850">
              {isCnnRunning ? 'Computing convolutions...' : 'Thumbnail Saliency Map Overlay'}
            </div>
          </div>

          <button
            onClick={runCnnSimulation}
            disabled={isCnnRunning}
            className="w-full py-1 text-xs font-bold border border-purple-500 bg-purple-950/20 hover:bg-purple-900 hover:text-white rounded text-center text-purple-400 transition cursor-pointer"
          >
            {isCnnRunning ? 'Iterating Forward...' : 'Run CNN Forward-Pass'}
          </button>
        </div>
      );
    }

    case 'D': {
      // Decision Tree Explainer
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Simulates viewer branch decisions representing dropoff flows. Click channels below to explore sub-branches:
          </p>
          <div className="flex flex-col gap-1 text-[11px]">
            <button
              onClick={() => setDecisionPath('keep_hook')}
              className={`p-2 rounded text-left border cursor-pointer transition ${decisionPath === 'keep_hook' ? 'bg-purple-950/40 border-purple-500 text-[#66FCF1]' : 'bg-black/60 border-zinc-900 text-zinc-400 hover:text-white'}`}
            >
              <strong>Branch A:</strong> Hook catches attention under 4 seconds.
            </button>
            <button
              onClick={() => setDecisionPath('discard_hook')}
              className={`p-2 rounded text-left border cursor-pointer transition ${decisionPath === 'discard_hook' ? 'bg-purple-950/40 border-purple-500 text-[#66FCF1]' : 'bg-black/60 border-zinc-900 text-zinc-400 hover:text-white'}`}
            >
              <strong>Branch B:</strong> Hook fails. Consonant static causes exit dropoffs.
            </button>
            <button
              onClick={() => setDecisionPath('retention_plateau')}
              className={`p-2 rounded text-left border cursor-pointer transition ${decisionPath === 'retention_plateau' ? 'bg-purple-950/40 border-purple-500 text-[#66FCF1]' : 'bg-black/60 border-zinc-900 text-zinc-400 hover:text-white'}`}
            >
              <strong>Branch C:</strong> Dialogue alignment engages viewers into a plateau loop.
            </button>
          </div>

          <div className="bg-[#07090E] border border-zinc-900 p-2.5 rounded text-[10.5px]">
            <span className="text-[9px] uppercase font-bold text-zinc-500 block mb-1">Causal Resolution:</span>
            {decisionPath === 'start' && 'Select an active decision node above to audit the prediction path.'}
            {decisionPath === 'keep_hook' && '✅ Retention remains above 74% throughout primary segments. Estimated CTR velocity is optimized by 1.25x.'}
            {decisionPath === 'discard_hook' && '❌ Early dropoff rates spike within the first 10 seconds. Recommendation: Clean legacy vocal friction and implement micro-harmonic triggers.'}
            {decisionPath === 'retention_plateau' && '⚡ High-fidelity coherence active. Watch session lengths increase by 3.4 minutes on average.'}
          </div>
        </div>
      );
    }

    case 'E': {
      // Ensemble Metrics
      const ensembleData = [
        { name: 'ARIMA', accuracy: 82, error: 4.5 },
        { name: 'XGBoost', accuracy: 91, error: 2.1 },
        { name: 'RandomForest', accuracy: 87, error: 3.2 }
      ];
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Cross-verifies forecast metrics across multiple base learners to reduce variance bounds.
          </p>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ensembleData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#161b22" />
                <XAxis dataKey="name" stroke="#586069" style={{ fontSize: '9px' }} />
                <YAxis stroke="#586069" style={{ fontSize: '9px' }} />
                <ReChartsTooltip contentStyle={{ backgroundColor: '#07090e', borderColor: '#30363d', fontSize: '10px' }} />
                <Bar dataKey="accuracy" fill="#10b981" />
                <Bar dataKey="error" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      );
    }

    case 'F': {
      // Fourier Transform
      return (
        <div className="space-y-2">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Fourier decomposes historical view waves to detect cyclic circadian rhythms in weekly audiences.
          </p>
          <div className="h-40 bg-black/60 border border-zinc-900 rounded p-2 relative overflow-hidden flex items-center justify-center">
            {/* Draw a neat representation of frequency domain peaks */}
            <svg viewBox="0 0 100 40" className="w-full h-full text-[#66FCF1] stroke-current">
              <path
                d="M 5 35 Q 15 35, 20 10 T 30 35 T 45 10 T 55 35 T 70 5 T 80 35 L 95 35"
                fill="none"
                strokeWidth="1.5"
                className="animate-pulse"
              />
              <line x1="5" y1="35" x2="95" y2="35" stroke="#333" strokeWidth="0.5" />
            </svg>
            <div className="absolute top-2 left-2 text-[8px] text-[#66FCF1]/80 uppercase">Circadian Cycles Isolated</div>
            <div className="absolute bottom-2 right-2 text-[8px] text-[#66FCF1]/80 uppercase">Spikes: 24h & 168h (Weekly)</div>
          </div>
        </div>
      );
    }

    case 'G': {
      // Gradient Descent Optimizer
      return (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-zinc-500">Learning Rate (η):</span>
              <strong className="text-white">{learningRate}</strong>
            </div>
            <input
              type="range"
              min="0.01"
              max="0.2"
              step="0.01"
              value={learningRate}
              onChange={(e) => setLearningRate(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-850 rounded appearance-none cursor-pointer accent-purple-500"
            />

            <div className="flex justify-between text-[11px]">
              <span className="text-zinc-500">GD Descents Iteration Steps:</span>
              <strong className="text-white">{gdIterations} epochs</strong>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={gdIterations}
              onChange={(e) => setGdIterations(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-850 rounded appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          <div className="bg-[#07090E] p-3 rounded border border-zinc-950 text-[10.5px] space-y-1 bg-black/40 shadow-inner">
            <span className="text-[9px] uppercase font-bold text-zinc-500 block mb-1">Optimizing System Weights:</span>
            <div>Calculated Step Velocity: <strong className="text-purple-400">{(learningRate * 6.5).toFixed(3)}</strong></div>
            <div>Residual Target Loss: <strong className="text-red-400">{Math.max(0.01, (1.23 - (learningRate * gdIterations * 0.8))).toFixed(4)}</strong></div>
            <div className="text-[9.5px] text-zinc-500 mt-2 italic font-sans leading-tight">
              // Converging coordinates safely to minimize CPM variance.
            </div>
          </div>
        </div>
      );
    }

    case 'H': {
      // Hierarchical Clustering
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Agglomerative cluster dendrogram indexing. Clicking children nodes isolates cohorts:
          </p>
          <div className="border border-zinc-900 bg-black/60 rounded p-3 text-[11px] space-y-2 font-mono">
            <div className="text-purple-400 font-bold uppercase tracking-wider">▼ Root Cluster (Sovereign Channel Pool)</div>
            <div className="pl-4 border-l border-zinc-800">
              <div className="text-[#66FCF1]">├─▼ High Density Core Vowels (Level 1)</div>
              <div className="pl-4 border-l border-zinc-800 text-zinc-400">
                <div>├── @MAEIOIR Channel Nodes</div>
                <div>└── .aeiou calibration streams</div>
              </div>
              <div className="text-zinc-300">└─▼ High Pacing Entities (Level 2)</div>
              <div className="pl-4 border-l border-zinc-800 text-zinc-400">
                <div>├── @mrbeast cluster</div>
                <div>└── extreme metrics aggregates</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'I': {
      // Inference Engine (AI Prompt Oracle)
      return (
        <div className="space-y-3 shadow-inner">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Prompt the server-side Gemini intelligence engine to audit this video under .aeiou principles.
          </p>
          <form onSubmit={handleAiInference} className="flex gap-1.5">
            <input
              type="text"
              placeholder="Ask the AI Sovereign Oracle something..."
              value={userInputQuery}
              onChange={(e) => setUserInputQuery(e.target.value)}
              className="flex-grow bg-black/60 border border-zinc-850 rounded px-2.5 py-1 text-xs text-zinc-200 outline-none focus:border-purple-500 font-mono"
            />
            <button
              type="submit"
              disabled={isAiInferenceLoading}
              className="px-3 py-1 text-xs font-bold border border-[#66FCF1]/40 bg-[#66FCF1]/10 text-[#66FCF1] rounded hover:bg-[#66FCF1] hover:text-black transition cursor-pointer"
            >
              {isAiInferenceLoading ? '...' : 'Prompt'}
            </button>
          </form>

          {aiInferenceResult && (
            <div className="bg-[#07090E] border border-zinc-900 p-3 rounded-lg text-xs leading-normal font-sans">
              <strong className="text-purple-400 block mb-1 uppercase tracking-widest text-[9px] font-mono">Oracle response:</strong>
              {aiInferenceResult}
            </div>
          )}
        </div>
      );
    }

    case 'J': {
      // Just-In-Time Scheduler
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Dynamic checklists for active video calibration before triggering publication updates.
          </p>
          <div className="space-y-1.5 max-h-44 overflow-y-auto">
            {jitTasks.map((task, idx) => (
              <div key={idx} className="flex justify-between items-center bg-[#07090E] p-2 rounded border border-zinc-950 text-xs">
                <span className="text-zinc-200">• {task}</span>
                <button
                  onClick={() => setJitTasks(prev => prev.filter((_, i) => i !== idx))}
                  className="text-red-400 hover:text-red-300 transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-1.5">
            <input
              type="text"
              placeholder="Add new JIT calibration task..."
              value={newTaskInput}
              onChange={(e) => setNewTaskInput(e.target.value)}
              className="flex-grow bg-black/60 border border-zinc-850 rounded px-2.5 py-1 text-xs text-zinc-300 outline-none focus:border-[#66FCF1] font-mono"
            />
            <button
              onClick={() => {
                if (!newTaskInput.trim()) return;
                setJitTasks(prev => [...prev, newTaskInput]);
                setNewTaskInput('');
              }}
              className="px-2.5 py-1 text-xs font-bold bg-[#1F2833] text-[#66FCF1] border border-zinc-850 rounded hover:text-white hover:border-zinc-700 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      );
    }

    case 'K': {
      // K-Means Comment Clusters
      const clusterCounts = activeComments.reduce((acc, c) => {
        acc[c.cluster] = (acc[c.cluster] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const clusterData = Object.entries(clusterCounts).map(([name, value]) => ({ name, value }));
      const COLORS = ['#66FCF1', '#a78bfa', '#f59e0b', '#3b82f6'];

      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Automatically clusters real-time sentiments and comments using client-side TF-IDF projections.
          </p>
          <div className="h-36 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={clusterData}
                  cx="50%"
                  cy="50%"
                  innerRadius={25}
                  outerRadius={45}
                  fill="#8884d8"
                  paddingAngle={2}
                  dataKey="value"
                >
                  {clusterData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ReChartsTooltip contentStyle={{ backgroundColor: '#07090e', borderColor: '#30363d', fontSize: '9px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[10px] space-y-1 bg-[#07090E] p-2 rounded border border-zinc-950">
            {clusterData.map((c, i) => (
              <div key={i} className="flex justify-between">
                <span className="text-zinc-500">• {c.name}:</span>
                <strong style={{ color: COLORS[i % COLORS.length] }}>{c.value} comment{c.value > 1 ? 's' : ''}</strong>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'L': {
      // LSTM Trend Predictor
      const lstmData = [
        { name: 'Day 1', actual: 45000, predict: 45000 },
        { name: 'Day 2', actual: 48000, predict: 49000 },
        { name: 'Day 3', actual: 52000, predict: 51500 },
        { name: 'Day 4', actual: null, predict: 56000 },
        { name: 'Day 5', actual: null, predict: 61000 },
        { name: 'Day 6', actual: null, predict: 67000 }
      ];
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Computes recurrent long-short memory projections over 7 subsequent intervals.
          </p>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lstmData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#161b22" />
                <XAxis dataKey="name" stroke="#586069" style={{ fontSize: '9px' }} />
                <YAxis stroke="#586069" style={{ fontSize: '9px' }} />
                <ReChartsTooltip contentStyle={{ backgroundColor: '#07090e', borderColor: '#30363d', fontSize: '10px' }} />
                <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="predict" stroke="#a78bfa" strokeDasharray="4 4" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      );
    }

    case 'M': {
      // MAEIOUR Core Metrics (checks descriptions for vowel proportions explicitly)
      return (
        <div className="space-y-3 font-mono">
          <div className="bg-black/60 p-3 rounded-lg border border-zinc-900 space-y-2 text-xs">
            <div className="flex justify-between border-b border-zinc-950 pb-1 text-zinc-400">
              <span>Weighted Vowel Density (Dv):</span>
              <strong className="text-[#66FCF1] font-bold">{vowelMath.density}</strong>
            </div>
            <div className="flex justify-between border-b border-zinc-950 pb-1 text-zinc-400">
              <span>Primary Formant Signature:</span>
              <strong className="text-white font-bold">{vowelMath.dominantVowel.toUpperCase()}</strong>
            </div>
            <div className="flex justify-between border-b border-zinc-950 pb-1 text-zinc-400">
              <span>Consonant Static Friction (ε):</span>
              <strong className="text-amber-500">{vowelMath.frictionCoeff}</strong>
            </div>
            <div className="text-[10px] text-zinc-500 leading-normal pt-1 bg-[#07090e] p-1.5 rounded text-left shadow-inner">
              <span className="text-[8px] uppercase tracking-wider text-[#66FCF1] font-black block mb-0.5">Vocalic Formulation:</span>
              {vowelMath.formula}
            </div>
          </div>
          
          <div className="text-[10px] bg-indigo-950/20 text-indigo-400 border border-indigo-900/40 p-2.5 rounded leading-normal font-sans">
            ⚡ <strong>Vibe Rating:</strong> Vowel density values above 0.35 indicate clean linguistic flow. Your active feed has been validated as harmonic!
          </div>
        </div>
      );
    }

    case 'N': {
      // NLG (Natural Language Generation)
      return (
        <div className="space-y-3 font-mono">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Synthesizes optimized phonetic tag combinations and description layouts client-side:
          </p>
          <div className="bg-black/60 p-3 rounded border border-zinc-950 space-y-2 text-[11px] leading-normal">
            <div>
              <span className="text-zinc-500 block text-[9.5px] uppercase font-bold">Suggested Vowel-Rich Title:</span>
              <strong className="text-purple-400">Sovereign Echoes: Calibrating {selectedVideo.tags[0] || 'harmony'} Space</strong>
            </div>
            <div className="border-t border-zinc-900 pt-1.5">
              <span className="text-zinc-500 block text-[9.5px] uppercase font-bold">Recommended Search Tags:</span>
              <span className="text-[#66FCF1]">#aeiou #resonance_{selectedVideo.id.substring(0,4)} #formant</span>
            </div>
          </div>
        </div>
      );
    }

    case 'O': {
      // Outlier Detection
      return (
        <div className="space-y-2.5">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Flags abnormal retention drops or critical audience feedback drops within streaming intervals.
          </p>
          <div className="bg-black/40 border border-zinc-900 p-3 rounded space-y-1.5 text-xs text-left shadow-inner">
            <span className="text-zinc-500 block text-[9px] uppercase font-bold tracking-wider mb-1">Anomalies Detected:</span>
            <div className="text-red-400 flex items-center justify-between">
              <span>🚨 Skip segment at 02:41s</span>
              <strong>+ 14% drift</strong>
            </div>
            <div className="text-emerald-500 flex items-center justify-between border-t border-zinc-900/60 pt-1.5">
              <span>✅ Low-mid vocal gating steady</span>
              <strong>0.00% anomaly</strong>
            </div>
          </div>
        </div>
      );
    }

    case 'P': {
      // PCA Dimension Reducer
      return (
        <div className="space-y-3 shadow-inner">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Maps multi-dimensional sentence embeddings of active video comments onto a principal 2D Cartesian plane.
          </p>
          <div className="relative aspect-square max-h-[170px] mx-auto bg-black border border-zinc-900 rounded-lg p-2 overflow-hidden flex items-center justify-center">
            {/* Renders dots on coordinate ranges */}
            <div className="absolute inset-2 border-r border-b border-dashed border-zinc-850 pointer-events-none" />
            <div className="absolute left-1/2 top-4 bottom-4 border-l border-zinc-850/40 pointer-events-none" />
            <div className="absolute top-1/2 left-4 right-4 border-t border-zinc-850/40 pointer-events-none" />
            
            {activeComments.map(c => (
              <div
                key={c.id}
                style={{
                  left: `${((c.x || 0.1) + 1) * 45}%`,
                  bottom: `${((c.y || 0.1) + 1) * 45}%`
                }}
                className={`absolute w-3.5 h-3.5 rounded-full border-2 transition-transform cursor-pointer hover:scale-125 hover:z-30 flex items-center justify-center ${c.sentiment === 'positive' ? 'bg-emerald-900/50 border-emerald-500' : c.sentiment === 'negative' ? 'bg-red-950/60 border-red-500' : 'bg-amber-950/50 border-amber-500'}`}
                title={`${c.author}: ${c.text}`}
              >
                <span className="text-[6.5px] text-white font-sans">{c.author.slice(0, 1)}</span>
              </div>
            ))}
          </div>

          <div className="text-[9.5px] text-zinc-500 font-mono text-center flex justify-around uppercase">
            <span>PC1 (Variance: 48%)</span>
            <span>PC2 (Variance: 31%)</span>
          </div>
        </div>
      );
    }

    case 'Q': {
      // Quantum-Inspired Search
      return (
        <div className="space-y-3">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Quantum matching phase search. Calculates complex vowel alignments under wavefields.
          </p>
          <div className="bg-black/60 p-3 rounded border border-zinc-950 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500">Query Phase Alignment:</span>
              <strong className="text-[#66FCF1]">Φ = 0.841 rad</strong>
            </div>
            <div className="flex justify-between border-t border-zinc-900 pt-1.5">
              <span className="text-zinc-500">Grover Amplitude Deflection:</span>
              <strong className="text-white">A = 1.45 Counts</strong>
            </div>
            <div className="text-[9.5px] text-zinc-500 leading-normal font-sans italic pt-1 text-left">
              // Eliminating destructive consonant interference during query iterations.
            </div>
          </div>
        </div>
      );
    }

    case 'R': {
      // Recommendation Engine
      return (
        <div className="space-y-3 font-mono">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Suggests matching channels or related reference nodes by tracking keyword overlap variables:
          </p>
          <div className="space-y-2 max-h-44 overflow-y-auto">
            <div className="p-2.5 bg-black/60 rounded border border-zinc-900 flex justify-between items-center">
              <div>
                <span className="text-[11px] text-white font-bold block">@MAEIOIR Space Core</span>
                <span className="text-[9px] text-zinc-500 uppercase block">100% matched standard</span>
              </div>
              <span className="text-xs text-[#66FCF1] font-black">9.86 Coeff</span>
            </div>
            <div className="p-2.5 bg-black/60 rounded border border-zinc-900 flex justify-between items-center">
              <div>
                <span className="text-[11px] text-white font-bold block">Sovereign Meditation Portal</span>
                <span className="text-[9px] text-zinc-500 uppercase block">vocalic density 0.54</span>
              </div>
              <span className="text-xs text-[#66FCF1] font-black">8.41 Coeff</span>
            </div>
          </div>
        </div>
      );
    }

    case 'S': {
      // Sentiment Analysis
      const positiveCount = activeComments.filter(c => c.sentiment === 'positive').length;
      const neutralCount = activeComments.filter(c => c.sentiment === 'neutral').length;
      const negativeCount = activeComments.filter(c => c.sentiment === 'negative').length;
      const total = Math.max(1, activeComments.length);

      const sentimentPct = [
        { name: 'Positive', value: parseFloat(((positiveCount / total) * 100).toFixed(1)), color: '#10b981' },
        { name: 'Neutral', value: parseFloat(((neutralCount / total) * 100).toFixed(1)), color: '#f59e0b' },
        { name: 'Negative', value: parseFloat(((negativeCount / total) * 100).toFixed(1)), color: '#ef4444' }
      ];

      return (
        <div className="space-y-3 shadow-inner">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Extracts semantic sentiments out of streaming user comment lists.
          </p>
          <div className="h-28 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentPct}
                  cx="50%"
                  cy="50%"
                  innerRadius={15}
                  outerRadius={30}
                  fill="#8884d8"
                  paddingAngle={2}
                  dataKey="value"
                >
                  {sentimentPct.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ReChartsTooltip contentStyle={{ backgroundColor: '#07090e', borderColor: '#30363d', fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[10px] space-y-1 bg-[#07090E] p-2 rounded border border-zinc-950">
            {sentimentPct.map((c, i) => (
              <div key={i} className="flex justify-between">
                <span className="text-zinc-500 font-bold">• {c.name}:</span>
                <strong style={{ color: c.color }}>{c.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'T': {
      // Time Series Forecast
      const forecastData = [
        { name: 'Mon', current: 154000, projected: 154000 },
        { name: 'Tue', current: 161000, projected: 163000 },
        { name: 'Wed', current: 172000, projected: 178000 },
        { name: 'Thu', current: null, projected: 191000 },
        { name: 'Fri', current: null, projected: 204000 }
      ];
      return (
        <div className="space-y-3">
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#161b22" />
                <XAxis dataKey="name" stroke="#586069" style={{ fontSize: '9px' }} />
                <YAxis stroke="#586069" style={{ fontSize: '9px' }} />
                <ReChartsTooltip contentStyle={{ backgroundColor: '#07090e', borderColor: '#30363d', fontSize: '10px' }} />
                <Line type="monotone" dataKey="current" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="projected" stroke="#3b82f6" strokeDasharray="3 3" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      );
    }

    case 'U': {
      // User Segmentation
      const segments = [
        { name: 'Silent Observers', count: '45%' },
        { name: 'Resonant Listeners', count: '38%' },
        { name: 'Algorithm Seekers', count: '17%' }
      ];
      return (
        <div className="space-y-2 text-xs">
          {segments.map((seg, idx) => (
            <div key={idx} className="bg-black/60 p-2.5 rounded border border-zinc-900 flex justify-between">
              <span className="text-zinc-400 font-bold">• {seg.name}</span>
              <strong className="text-[#66FCF1]">{seg.count}</strong>
            </div>
          ))}
        </div>
      );
    }

    case 'V': {
      // Video Object Inspector
      return (
        <div className="space-y-3 text-xs leading-normal">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Scans YouTube thumbnail pixels for human attention triggers and face concentrations client-side.
          </p>
          <div className="bg-black/60 p-3 rounded border border-zinc-950 space-y-1.5">
            <div className="flex justify-between text-zinc-400">
              <span>Face Coordinates Detected</span>
              <strong className="text-white">None (Clean landscape)</strong>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Average Saliency Heat</span>
              <strong className="text-[#66FCF1]">78.4% max focus</strong>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Primary Hue Warmth</span>
              <strong className="text-amber-500">Soft Organic Lavender</strong>
            </div>
          </div>
        </div>
      );
    }

    case 'W': {
      // Word2Vec Embeddings
      return (
        <div className="space-y-3 font-mono">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Calculates cosine similarities of adjacent keywords inside active YouTube collections. Try typing:
            <span className="text-[#66FCF1] block mt-1 underline">resonance / metrics / optimization</span>
          </p>

          <input
            type="text"
            placeholder="Type seed keyword..."
            value={word2vecInput}
            onChange={(e) => setWord2vecInput(e.target.value)}
            className="w-full bg-black/60 border border-zinc-850 rounded px-2.5 py-1 text-xs text-zinc-300 outline-none focus:border-[#66FCF1]"
          />

          <div className="bg-black/60 p-2 text-[11px] rounded border border-zinc-950 space-y-1 max-h-36 overflow-y-auto">
            {word2vecOutputs.map((item, id) => (
              <div key={id} className="flex justify-between text-zinc-400">
                <span>• {item.word}</span>
                <strong className="text-[#66FCF1]">{item.distance}</strong>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'X': {
      // XGBoost Classifier
      return (
        <div className="space-y-2.5 text-xs">
          <p className="text-[11px] text-zinc-500 uppercase leading-normal">
            Ranks feature importance vectors driving video publication ctr velocity outputs.
          </p>
          <div className="bg-black/60 p-3 rounded border border-zinc-950 space-y-1.5 text-xs text-zinc-400 leading-normal">
            <div className="flex justify-between text-white font-bold">
              <span>Feature Factor</span>
              <span>Gain Importance</span>
            </div>
            <div className="flex justify-between border-t border-zinc-900 pt-1.5">
              <span>1. Vowel-Density Ratio</span>
              <strong className="text-emerald-500">0.4521</strong>
            </div>
            <div className="flex justify-between">
              <span>2. Audio Mid-Loudness (LUFS)</span>
              <strong className="text-[#66FCF1]">0.3120</strong>
            </div>
            <div className="flex justify-between">
              <span>3. Chroma Saliency Heat</span>
              <strong className="text-white">0.1425</strong>
            </div>
          </div>
        </div>
      );
    }

    case 'Y': {
      // YouTube Algorithm Simulator
      const customAlgScore = Math.floor((simClicks * (simRetention / 100) * simVelocity * 100));
      return (
        <div className="space-y-3 font-mono">
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500">Click Through Rate (CTR):</span>
              <strong className="text-white">{simClicks}%</strong>
            </div>
            <input
              type="range"
              min="2"
              max="25"
              step="1"
              value={simClicks}
              onChange={(e) => setSimClicks(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-850 rounded appearance-none cursor-pointer accent-purple-500"
            />

            <div className="flex justify-between">
              <span className="text-zinc-500">Relative Retention Range:</span>
              <strong className="text-white">{simRetention}% retention</strong>
            </div>
            <input
              type="range"
              min="10"
              max="95"
              step="5"
              value={simRetention}
              onChange={(e) => setSimRetention(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-850 rounded appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          <div className="bg-[#07090E] p-3 rounded border border-zinc-950 text-center shadow-inner">
            <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Estimated Recommendation Score (Score):</span>
            <strong className="text-xl text-[#66FCF1] font-black">{customAlgScore.toLocaleString()}</strong>
            <p className="text-[9px] text-zinc-500 uppercase mt-1 leading-normal font-sans">
              Adjust sliders above to inspect cumulative performance indices.
            </p>
          </div>
        </div>
      );
    }

    case 'Z': {
      // Zero-Day Vulnerability Check
      return (
        <div className="space-y-3 font-mono">
          <div className="bg-black/60 border border-zinc-950 p-3 rounded text-xs space-y-1.5 leading-normal">
            <div className="text-emerald-500 font-bold uppercase tracking-widest text-[9.5px]">🛡️ Metadata Compliance: PASSED</div>
            <div className="flex justify-between text-zinc-400">
              <span>Dead links audit</span>
              <strong className="text-emerald-500">0 anomalies found</strong>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Secure frame isolation status</span>
              <strong className="text-[#66FCF1]">Safe Isolated Iframe</strong>
            </div>
          </div>
        </div>
      );
    }

    default:
      return <div className="text-zinc-500">Letter configuration dispatcher failed.</div>;
  }
}
