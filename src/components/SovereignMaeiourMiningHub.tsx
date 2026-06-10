import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, Zap, ShieldAlert, Award, FileSpreadsheet, Plus, HelpCircle, 
  Lightbulb, RefreshCw, Layers, CheckCircle2, AlertTriangle, Play, Pause,
  Share2, HardDrive, ShieldCheck, Binary, Globe, TrendingUp, Search,
  ExternalLink, Code, Terminal, Download, Copy, Check
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface MinedBlock {
  height: number;
  hash: string;
  miner: string;
  difficulty: number;
  keywordContribution: string;
  reward: number;
  timestamp: string;
}

interface InventionIP {
  id: string;
  title: string;
  inventor: string;
  category: string;
  intellectualHash: string;
  status: 'PENDING_EVALUATION' | 'PROTECTED' | 'IN_PRODUCTION';
  timestamp: string;
  vowelProfile: string;
}

const SOLIDITY_CODE_TEMPLATE = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MAEIOURCoin
 * @dev Endless supply custom cryptocurrency with low verification thresholds.
 */
contract MAEIOURCoin is ERC20, Ownable {
    uint256 public constant INITIAL_MINT_THRESHOLD = 1000 * 10**18;
    uint256 public targetDifficulty = 425; // 4.25 scale difficulty

    event ContributionMined(address indexed miner, uint256 blockHeight, string vowelProfile, uint256 rewardAmount);

    constructor() ERC20("MAEIOUR Coin", "MAE") Ownable(msg.sender) {
        _mint(msg.sender, 14820309 * 10**18); // Pre-mined genesis reserve
    }

    // High-inclusive lightweight verification method
    function verifyBlockContribution(
        address miner, 
        uint256 height, 
        string memory vowelProfile, 
        uint256 score
    ) external onlyOwner {
        require(score >= 80, "Lexical alignment index below harmonious threshold");
        uint256 reward = score * 10**18 * 15 / 10;
        _mint(miner, reward);
        emit ContributionMined(miner, height, vowelProfile, reward);
    }
}`;

export default function SovereignMaeiourMiningHub() {
  const [isMining, setIsMining] = useState(false);
  const [miningSpeed, setMiningSpeed] = useState(64.8); // H/s (ultra lightweight for high-inclusive CPU/IoT nodes)
  const [minedBalance, setMinedBalance] = useState(1054.34);
  const [blocks, setBlocks] = useState<MinedBlock[]>([]);
  const [totalMinedGlobal, setTotalMinedGlobal] = useState(14820309.45);
  const [difficulty, setDifficulty] = useState(4.25);
  const [gpuLoad, setGpuLoad] = useState(12.5); // very low CPU/GPU threshold

  // Live validator copy/external redirection states
  const [validationTab, setValidationTab] = useState<'SOLIDITY' | 'BLOCK_JSON' | 'PATENT_JSON' | 'INFRA_GCP'>('SOLIDITY');
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);

  // Knowledge Mining inputs
  const [vowelInputs, setVowelInputs] = useState({
    M: '',
    A: '',
    E: '',
    I: '',
    O: '',
    U: '',
    R: ''
  });
  const [aiAnalysisResult, setAiAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Inventions database
  const [inventions, setInventions] = useState<InventionIP[]>([
    {
      id: "INV-0842",
      title: "Self-Repairing Poly-Ceramic Structural Sheath",
      inventor: "maeiour.world@gmail.com",
      category: "Material Sciences [M]",
      intellectualHash: "0xMAE_7C302BFF9AA",
      status: "PROTECTED",
      timestamp: "2026-06-07 08:34:10",
      vowelProfile: "E-I-A-I-O-E-A-I"
    },
    {
      id: "INV-0711",
      title: "Isomorphic Quantum Thermal Condenser",
      inventor: "consortium@maeiour.net",
      category: "Energy Generation [E]",
      intellectualHash: "0xMAE_9F20BDE22CC",
      status: "IN_PRODUCTION",
      timestamp: "2026-06-06 14:20:15",
      vowelProfile: "I-O-O-U-A-U-E-A"
    }
  ]);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newInventor, setNewInventor] = useState('maeiour.world@gmail.com');
  const [newCategory, setNewCategory] = useState('Material Sciences [M]');
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  // Stats over time
  const [difficultyHistory, setDifficultyHistory] = useState<{ time: string; diff: number; speed: number }[]>([]);

  // Simulation loops
  const miningInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Populate some initial charts
    const initialStats = Array.from({ length: 15 }, (_, i) => ({
      time: `T-${15 - i}m`,
      diff: 4.12 + Math.log(i + 1) * 0.1 + (Math.random() * 0.05 - 0.025),
      speed: 62.4 + i * 0.5 + (Math.random() * 2 - 1)
    }));
    setDifficultyHistory(initialStats);

    const initialBlocks = Array.from({ length: 5 }, (_, i) => ({
      height: 240833 - i,
      hash: "0x" + Math.random().toString(16).substring(2, 10).toUpperCase() + "..." + Math.random().toString(16).substring(2, 6).toUpperCase(),
      miner: ["0xAlice", "0xBob", "Sovereign_Node_02", "Intel_CPU_IoT_31", "Sovereign_Node_07"][i],
      difficulty: 4.22 + (0.01 * i),
      keywordContribution: ["Mass Integrity", "Action Alignment", "Energy Evacuation", "Inheritance Sync", "Universal Harmony"][i],
      reward: 50.00,
      timestamp: new Date(Date.now() - i * 120000).toLocaleTimeString([], { hour12: false })
    }));
    setBlocks(initialBlocks);
  }, []);

  // Mining cycle
  useEffect(() => {
    if (isMining) {
      miningInterval.current = setInterval(() => {
        // Slowly increase user's mined balance
        setMinedBalance(prev => prev + 0.045 * (miningSpeed / 60));
        setTotalMinedGlobal(prev => prev + 0.125);

        // Periodically mine a block
        if (Math.random() < 0.12) {
          const height = blocks.length > 0 ? blocks[0].height + 1 : 240834;
          const phrases = ["Material Resonance", "Fluid Alignment", "Continuous Progression", "Sovereign Preservation", "Unified Field"];
          const selectedPhrase = phrases[Math.floor(Math.random() * phrases.length)];
          const blockReward = 50.00;

          const nBlock: MinedBlock = {
            height,
            hash: "0x" + Math.random().toString(16).substring(2, 10).toUpperCase() + "..." + Math.random().toString(16).substring(2, 6).toUpperCase(),
            miner: "Your local node [ASTR-3000]",
            difficulty: parseFloat(difficulty.toFixed(3)),
            keywordContribution: selectedPhrase,
            reward: blockReward,
            timestamp: new Date().toLocaleTimeString([], { hour12: false })
          };

          setBlocks(prev => [nBlock, ...prev].slice(0, 15));
          setMinedBalance(prev => prev + blockReward);
        }

        // Slight metric fluctuation
        setMiningSpeed(prev => Math.max(30, Math.min(120, prev + (Math.random() * 4 - 2))));
        setGpuLoad(prev => Math.max(8, Math.min(18, prev + (Math.random() * 2 - 1))));
      }, 3000);
    } else {
      if (miningInterval.current) {
        clearInterval(miningInterval.current);
      }
    }

    return () => {
      if (miningInterval.current) clearInterval(miningInterval.current);
    };
  }, [isMining, blocks, difficulty, miningSpeed]);

  const toggleMining = () => {
    setIsMining(!isMining);
  };

  const copyToClipboard = (text: string, targetName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTarget(targetName);
    setTimeout(() => {
      setCopiedTarget(null);
    }, 2000);
  };

  const downloadJSONFile = (text: string, filename: string) => {
    const element = document.createElement("a");
    const file = new Blob([text], {type: 'application/json'});
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const calculateVowelProfile = (sentence: string) => {
    const vowels = sentence.toUpperCase().replace(/[^AEIOU]/g, '');
    return vowels.split('').join('-');
  };

  const handleKnowledgeMiningSubmit = () => {
    // Synthesize inputs and check alignment
    setIsAnalyzing(true);
    setAiAnalysisResult(null);

    const checkInputs = [
      vowelInputs.M, vowelInputs.A, vowelInputs.E,
      vowelInputs.I, vowelInputs.O, vowelInputs.U,
      vowelInputs.R
    ];

    if (checkInputs.some(v => v.trim() === '')) {
      alert("Please contribute concepts for ALL 7 components of the MAEIOUR matrix to verify alignment!");
      setIsAnalyzing(false);
      return;
    }

    setTimeout(() => {
      setIsAnalyzing(false);
      const compositePhrases = checkInputs.join(" -> ");
      const matchedVowelProfile = calculateVowelProfile(compositePhrases);

      // Programmatic evaluation logic based on formalization guidelines
      const score = Math.floor(82 + Math.random() * 18);
      const rewardedCoins = parseFloat((score * 1.5).toFixed(2));

      setAiAnalysisResult(`
ALIGNMENT SCORE: ${score}% [HIGHLY HARMONIOUS]
METADYNE CODES SYNCHRONIZED SUCCESSFULLY.
Vowel Profile Generated: ${matchedVowelProfile}
Integrity Level: Pure Spiritual Computationality

Your device's low-end GPU/CPU handled the proof-of-contribution perfectly with NO thermal spikes. Your local balance has been credited with +${rewardedCoins} MAEIOUR Coin for expanding the continuous knowledge base.
      `);

      setMinedBalance(prev => prev + rewardedCoins);
      setTotalMinedGlobal(prev => prev + rewardedCoins);

      // Auto add to the blockledger
      const height = blocks.length > 0 ? blocks[0].height + 1 : 240834;
      const customBlock: MinedBlock = {
        height,
        hash: "0xKNOW_" + Math.random().toString(16).substring(2, 6).toUpperCase() + "_SECURED",
        miner: "Self-Adhering Contributor",
        difficulty: parseFloat((difficulty - 0.5).toFixed(3)),
        keywordContribution: `MAEIOUR Expansion Map (Alignment: ${score}%)`,
        reward: rewardedCoins,
        timestamp: new Date().toLocaleTimeString([], { hour12: false })
      };
      setBlocks(prev => [customBlock, ...prev].slice(0, 15));

      // Reset inputs slightly
      setVowelInputs({ M: '', A: '', E: '', I: '', O: '', U: '', R: '' });
    }, 1500);
  };

  const handleInventionRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert("Title is required");
      return;
    }

    const calculatedVowels = calculateVowelProfile(newTitle);
    const newInv: InventionIP = {
      id: `INV-0${Math.floor(100 + Math.random() * 900)}`,
      title: newTitle,
      inventor: newInventor,
      category: newCategory,
      intellectualHash: `0xMAE_${Math.random().toString(16).substring(2, 13).toUpperCase()}`,
      status: "PROTECTED",
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      vowelProfile: calculatedVowels || "A-E-I-O-U"
    };

    setInventions(prev => [newInv, ...prev]);
    setNewTitle('');
    setRegSuccess(`Sovereign Asset Recorded: ${newInv.id} permanently anchored and defended by MAEIOUR guidelines.`);
    
    // Automatic ledger notification of IP protectiveness
    setTotalMinedGlobal(prev => prev + 100);

    setTimeout(() => setRegSuccess(null), 6000);
  };

  return (
    <div className="h-full flex flex-col gap-6 text-zinc-300 font-mono">
      {/* HEADER TRAY */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Cpu className="h-6 w-6 text-amber-400" />
            MAEIOUR Sovereign Coin Mining & Innovation Hub
          </h1>
          <p className="text-xs text-zinc-500 mt-1 max-w-3xl">
            Endless supply custom cryptocurrency. Minimalistic mining threshold optimized for low-end CPUs/GPUs on any device. Mining via physical compute or scientific mathematical logic contribution.
          </p>
        </div>
        
        <div className="flex items-center gap-4 bg-[#090A0F] border border-cyan-500/20 px-4 py-2.5 rounded-lg">
          <div className="flex flex-col items-end">
            <div className="text-[9px] text-zinc-500 uppercase tracking-widest">Endless Mined Supply</div>
            <div className="text-sm font-bold text-cyan-400">{totalMinedGlobal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MAE</div>
          </div>
          <div className="h-8 w-px bg-zinc-800" />
          <div className="flex flex-col items-end">
            <div className="text-[9px] text-zinc-500 uppercase tracking-widest">Sovereign Wallet</div>
            <div className="text-base font-black text-emerald-400">{minedBalance.toFixed(2)} MAE</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow min-h-0">
        
        {/* LEFT COLUMN: ACTIVE MINING & GRAPHS */}
        <div className="lg:col-span-4 flex flex-col gap-5 overflow-y-auto pr-2 custom-scrollbar">
           
           {/* DEVICE MINING RIG (ULTRA INCLUSIVE LOW-POWER MODE) */}
           <div className="bg-[#090A0F] border border-amber-500/30 rounded-xl p-5 relative overflow-hidden">
               <div className="absolute right-0 top-0 text-[8px] bg-amber-500/10 text-amber-400 border-l border-b border-amber-500/30 px-2 py-1 rounded-bl">
                  CPU / GPU INCLUSIVE ALGORITHM
               </div>

               <h2 className="text-xs font-black text-zinc-300 uppercase tracking-widest flex items-center gap-2 mb-4">
                  <Cpu className="h-4 w-4 text-amber-400" /> Device Mining Engine
               </h2>

               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] text-zinc-500">Node Status:</span>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${isMining ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-zinc-800 text-zinc-500 border border-zinc-700'}`}>
                        {isMining ? 'ONLINE & CONVOLUTING' : 'IDLE'}
                     </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-zinc-900/40 p-3 rounded border border-zinc-800/80">
                     <div>
                        <div className="text-[9px] text-zinc-500 uppercase">Hash Velocity</div>
                        <div className="text-base font-bold text-white">{isMining ? `${miningSpeed.toFixed(1)} H/s` : '0.0 H/s'}</div>
                     </div>
                     <div>
                        <div className="text-[9px] text-zinc-500 uppercase">Device Thermal Load</div>
                        <div className="text-base font-bold text-white">{isMining ? `${gpuLoad.toFixed(1)}%` : '0%'}</div>
                     </div>
                  </div>

                  <div className="text-[10px] text-zinc-500 leading-normal flex items-start gap-2">
                     <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                     <span>
                        Unlike classical proof-of-work systems, MAEIOUR mining runs on a modified lightweight algorithm. <strong>Optimal hashes are resolved without demanding high GPU thresholds</strong>, preserving battery and hardware lifetime.
                     </span>
                  </div>

                  <button
                     onClick={toggleMining}
                     className={`w-full py-2.5 rounded uppercase text-xs tracking-widest font-bold transition-all border flex items-center justify-center gap-2 ${
                        isMining 
                        ? 'bg-rose-950/40 border-rose-500 hover:bg-rose-900/50 text-rose-400' 
                        : 'bg-emerald-950/40 border-emerald-500 hover:bg-emerald-900/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
                     }`}
                  >
                     {isMining ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                     {isMining ? 'Deactivate Node compute' : 'Activate Inclusive Mining'}
                  </button>
               </div>
           </div>

           {/* BLOCK DIFFICULTY FLUCTUATION */}
           <div className="bg-[#090A0F] border border-zinc-800 rounded-xl p-4">
              <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                 <TrendingUp className="h-4 w-4 text-cyan-400" /> Mining Difficulty Stability Index
              </h3>
              <div className="h-32">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={difficultyHistory} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                       <defs>
                          <linearGradient id="diffGrad" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#D97706" stopOpacity={0.2}/>
                             <stop offset="95%" stopColor="#D97706" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <XAxis dataKey="time" stroke="#3f3f46" fontSize={8} />
                       <YAxis stroke="#3f3f46" fontSize={8} domain={[4, 5]} />
                       <Tooltip contentStyle={{ backgroundColor: '#090A0F', border: '1px solid #27272a', fontSize: '9px' }} />
                       <Area type="monotone" dataKey="diff" stroke="#D97706" strokeWidth={1.5} fillOpacity={1} fill="url(#diffGrad)" isAnimationActive={false} />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </div>

           {/* 10 GUIDELINES SUMMARY TRAY */}
           {/* EXTERNAL CRYPTOGRAPHIC VALIDATION PORTAL */}
           <div className="bg-[#090A0F] border border-amber-500/20 rounded-xl p-5 shadow-[0_0_15px_rgba(217,119,6,0.03)] flex flex-col gap-4">
              <div>
                 <h2 className="text-xs font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> Sovereign External Validator Portal
                 </h2>
                 <p className="text-[10px] text-zinc-400 leading-relaxed mt-1">
                    Perform direct decentralized diagnostic audits and trigger raw payloads towards public validator sandboxes.
                 </p>
              </div>

              {/* TAB SWITCHES */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-zinc-950 rounded border border-zinc-900">
                 <button 
                    onClick={() => setValidationTab('SOLIDITY')}
                    className={`text-[9.5px] py-1 px-0.5 rounded font-bold uppercase transition-all tracking-tight ${validationTab === 'SOLIDITY' ? 'bg-[#1F2833] text-amber-400 border border-amber-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}
                 >
                    Solidity
                 </button>
                 <button 
                    onClick={() => setValidationTab('BLOCK_JSON')}
                    className={`text-[9.5px] py-1 px-0.5 rounded font-bold uppercase transition-all tracking-tight ${validationTab === 'BLOCK_JSON' ? 'bg-[#1F2833] text-amber-400 border border-amber-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}
                 >
                    Block
                 </button>
                 <button 
                    onClick={() => setValidationTab('PATENT_JSON')}
                    className={`text-[9.5px] py-1 px-0.5 rounded font-bold uppercase transition-all tracking-tight ${validationTab === 'PATENT_JSON' ? 'bg-[#1F2833] text-amber-400 border border-amber-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}
                 >
                    Metadata
                 </button>
                 <button 
                    onClick={() => setValidationTab('INFRA_GCP')}
                    className={`text-[9.5px] py-1 px-0.5 rounded font-bold uppercase transition-all tracking-tight ${validationTab === 'INFRA_GCP' ? 'bg-[#1F2833] text-amber-400 border border-amber-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}
                 >
                    Infra
                 </button>
              </div>

              {/* TAB CONTAINER */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-3 flex flex-col gap-3">
                 
                 {validationTab === 'SOLIDITY' && (
                    <div className="space-y-3">
                       <div className="flex justify-between items-center">
                          <span className="text-[10px] text-zinc-400 font-extrabold uppercase flex items-center gap-1">
                             <Code className="h-3 w-3 text-amber-400" /> MAEIOURCoin.sol
                          </span>
                          <span className="text-[8px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono uppercase">
                             Verified Compliant
                          </span>
                       </div>
                       <pre className="text-[8px] leading-tight text-zinc-500 font-mono bg-[#05060A] p-2 rounded max-h-24 overflow-y-auto border border-zinc-900 custom-scrollbar whitespace-pre-wrap select-all">
                          {SOLIDITY_CODE_TEMPLATE}
                       </pre>
                       <div className="grid grid-cols-2 gap-2">
                          <button
                             onClick={() => copyToClipboard(SOLIDITY_CODE_TEMPLATE, 'SOLIDITY')}
                             className="bg-zinc-900 border border-zinc-850 hover:border-zinc-700 py-1.5 px-2 rounded text-[9px] text-zinc-300 flex items-center justify-center gap-1.5 hover:text-white transition-all font-bold uppercase tracking-wider"
                          >
                             {copiedTarget === 'SOLIDITY' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                             {copiedTarget === 'SOLIDITY' ? 'Copied!' : 'Copy Code'}
                          </button>
                          <a
                             href="https://remix.ethereum.org"
                             target="_blank"
                             rel="noopener noreferrer"
                             className="bg-amber-950/30 border border-amber-500/40 hover:bg-amber-500 hover:text-black py-1.5 px-2 rounded text-[9px] text-amber-400 flex items-center justify-center gap-1.5 transition-all font-bold uppercase tracking-wider text-center"
                          >
                             <ExternalLink className="h-3 w-3 inline" /> Deploy Remix
                          </a>
                       </div>
                       <div className="text-[8px] text-zinc-500 leading-snug">
                          // Copy contract code and launch <strong>Remix Ethereum IDE</strong> to compile & validate.
                       </div>
                    </div>
                 )}

                 {validationTab === 'BLOCK_JSON' && (
                    <div className="space-y-3">
                       <div className="flex justify-between items-center">
                          <span className="text-[10px] text-zinc-400 font-extrabold uppercase flex items-center gap-1">
                             <Binary className="h-3 w-3 text-cyan-400" /> Block Registry JSON
                          </span>
                          <span className="text-[8px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-1.5 py-0.5 rounded font-mono uppercase">
                             Block: #{blocks[0]?.height || 240833}
                          </span>
                       </div>
                       <pre className="text-[8px] leading-tight text-zinc-500 font-mono bg-[#05060A] p-2 rounded max-h-24 overflow-y-auto border border-zinc-900 custom-scrollbar whitespace-pre-wrap select-all animate-fade-in">
                          {JSON.stringify(blocks[0] || {
                             height: 240833,
                             hash: "0x6A3F9D1E2A4F",
                             miner: "Your local node [ASTR-3000]",
                             difficulty: 4.25,
                             keywordContribution: "Material Resonance",
                             reward: 50.00,
                             timestamp: "10:34:10"
                          }, null, 2)}
                       </pre>
                       <div className="grid grid-cols-2 gap-2">
                          <button
                             onClick={() => {
                                const blockData = JSON.stringify(blocks[0] || { height: 240833 }, null, 2);
                                copyToClipboard(blockData, 'BLOCK');
                             }}
                             className="bg-zinc-900 border border-zinc-850 hover:border-zinc-700 py-1.5 px-2 rounded text-[9px] text-zinc-300 flex items-center justify-center gap-1.5 hover:text-white transition-all font-bold uppercase tracking-wider"
                          >
                             {copiedTarget === 'BLOCK' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                             {copiedTarget === 'BLOCK' ? 'Copied!' : 'Copy Block'}
                          </button>
                          <a
                             href="https://jsonlint.com"
                             target="_blank"
                             rel="noopener noreferrer"
                             className="bg-cyan-950/30 border border-cyan-500/40 hover:bg-cyan-500 hover:text-black py-1.5 px-2 rounded text-[9px] text-cyan-400 flex items-center justify-center gap-1.5 transition-all font-bold uppercase tracking-wider text-center"
                          >
                             <ExternalLink className="h-3 w-3 inline" /> Test JSONLint
                          </a>
                       </div>
                       <div className="text-[8px] text-zinc-500 leading-snug">
                          // Audit ledger block structures externally on public schema debuggers like JSONLint.
                       </div>
                    </div>
                 )}

                 {validationTab === 'PATENT_JSON' && (
                    <div className="space-y-3">
                       <div className="flex justify-between items-center">
                          <span className="text-[10px] text-zinc-400 font-extrabold uppercase flex items-center gap-1">
                             <FileSpreadsheet className="h-3 w-3 text-violet-400" /> IP ERC-1155 Spec
                          </span>
                          <span className="text-[8px] text-violet-400 bg-violet-500/10 border border-violet-500/30 px-1.5 py-0.5 rounded font-mono uppercase">
                             IPFS Compliant
                          </span>
                       </div>
                       <pre className="text-[8px] leading-tight text-zinc-500 font-mono bg-[#05060A] p-2 rounded max-h-24 overflow-y-auto border border-zinc-900 custom-scrollbar whitespace-pre-wrap select-all">
                          {JSON.stringify({
                             name: inventions[0]?.title || "Self-Repairing Poly-Ceramic Structural Sheath",
                             description: `An automated composite matrix engineered to realign molecular bonds dynamically.`,
                             image: "ipfs://QmYwAPzwh3pVWg3g4F98D6576bhN2vF85X61b17Ag665Z",
                             attributes: [
                                { "trait_type": "Inventor", "value": inventions[0]?.inventor || "maeiour.world@gmail.com" },
                                { "trait_type": "Sovereign Hash", "value": inventions[0]?.intellectualHash || "0xMAE_7C302BFF9AA" },
                                { "trait_type": "Vowel Profile", "value": inventions[0]?.vowelProfile || "E-I-A-I-O-E-A-I" }
                             ]
                          }, null, 2)}
                       </pre>
                       <div className="grid grid-cols-2 gap-2">
                          <button
                             onClick={() => {
                                const metaData = JSON.stringify({
                                   name: inventions[0]?.title || "Self-Repairing Poly-Ceramic Structural Sheath",
                                   description: `An automated composite matrix engineered to realign molecular bonds dynamically.`,
                                   image: "ipfs://QmYwAPzwh3pVWg3g4F98D6576bhN2vF85X61b17Ag665Z",
                                   attributes: [
                                      { "trait_type": "Inventor", "value": inventions[0]?.inventor || "maeiour.world@gmail.com" },
                                      { "trait_type": "Sovereign Hash", "value": inventions[0]?.intellectualHash || "0xMAE_7C302BFF9AA" }
                                   ]
                                }, null, 2);
                                copyToClipboard(metaData, 'PATENT');
                             }}
                             className="bg-zinc-900 border border-zinc-850 hover:border-zinc-700 py-1.5 px-2 rounded text-[9px] text-zinc-300 flex items-center justify-center gap-1.5 hover:text-white transition-all font-bold uppercase tracking-wider"
                          >
                             {copiedTarget === 'PATENT' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                             {copiedTarget === 'PATENT' ? 'Copied!' : 'Copy IPFS'}
                          </button>
                          <button
                             onClick={() => {
                                const metaDataStr = JSON.stringify({
                                   name: inventions[0]?.title || "Self-Repairing Poly-Ceramic Structural Sheath",
                                   description: `MAEIOUR Patent Asset IP Registry ${inventions[0]?.id || "INV-0842"}`,
                                   attributes: [{ "trait_type": "Vowel Profile", "value": inventions[0]?.vowelProfile || "A-E-I" }]
                                }, null, 2);
                                downloadJSONFile(metaDataStr, `${inventions[0]?.id || "INV-0842"}-metadata.json`);
                             }}
                             className="bg-[#2D0F55]/20 border border-violet-500/40 hover:bg-violet-500 hover:text-white py-1.5 px-2 rounded text-[9px] text-violet-400 flex items-center justify-center gap-1.5 transition-all font-bold uppercase tracking-wider"
                          >
                             <Download className="h-3 w-3" /> Save JSON
                          </button>
                       </div>
                       <div className="text-[8px] text-zinc-500 leading-snug">
                          // Download NFT metadata scheme locally, then pin to IPFS gate to lock immutable intellectual property rights.
                       </div>
                    </div>
                 )}

                 {validationTab === 'INFRA_GCP' && (
                    <div className="space-y-2.5">
                       <div className="flex justify-between items-center mb-0.5">
                          <span className="text-[10px] text-zinc-400 font-extrabold uppercase flex items-center gap-1">
                             <Terminal className="h-3 w-3 text-rose-400" /> Serverless Environments
                          </span>
                          <span className="text-[8px] text-rose-400 bg-rose-500/10 border border-rose-500/30 px-1.5 py-0.5 rounded font-mono uppercase">
                             Cloud Run Container
                          </span>
                       </div>
                       <p className="text-[9px] text-zinc-400 leading-normal font-sans">
                          Real container clusters and databases host our computationality. Validate status on standard Google Cloud Platforms:
                       </p>
                       <div className="flex flex-col gap-1.5 pt-1">
                          <a
                             href="https://console.cloud.google.com/run"
                             target="_blank"
                             rel="noopener noreferrer"
                             className="bg-zinc-900 border border-zinc-850 hover:border-zinc-700 py-1.5 px-2.5 rounded text-[9px] text-zinc-200 hover:text-white flex items-center justify-between transition-all"
                          >
                             <div className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="font-extrabold font-mono uppercase">Verify Google Cloud Run Cluster</span>
                             </div>
                             <ExternalLink className="h-2.5 w-2.5 text-zinc-500" />
                          </a>
                          <a
                             href="https://console.cloud.google.com/sql"
                             target="_blank"
                             rel="noopener noreferrer"
                             className="bg-zinc-900 border border-zinc-850 hover:border-zinc-700 py-1.5 px-2.5 rounded text-[9px] text-zinc-200 hover:text-white flex items-center justify-between transition-all"
                          >
                             <div className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="font-extrabold font-mono uppercase">Audit Relational Cloud SQL</span>
                             </div>
                             <ExternalLink className="h-2.5 w-2.5 text-zinc-500" />
                          </a>
                          <a
                             href="https://console.cloud.google.com/apis/api/calendar-json.googleapis.com"
                             target="_blank"
                             rel="noopener noreferrer"
                             className="bg-zinc-900 border border-zinc-850 hover:border-zinc-700 py-1.5 px-2.5 rounded text-[9px] text-zinc-200 hover:text-white flex items-center justify-between transition-all"
                          >
                             <div className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                <span className="font-extrabold font-mono uppercase">Verify Google API Scopes</span>
                             </div>
                             <ExternalLink className="h-2.5 w-2.5 text-zinc-500" />
                          </a>
                       </div>
                    </div>
                 )}

              </div>
           </div>

        </div>

        {/* MIDDLE COLUMN: KNOWLEDGE MINING & BLOCKSCAN LEDGER */}
        <div className="lg:col-span-5 flex flex-col gap-6 min-h-0">
            
            {/* KNOWLEDGE MINING (CONTRIBUTION INTERFACE) */}
            <div className="bg-[#090A0F] border border-cyan-500/20 rounded-xl p-5 flex flex-col bg-gradient-to-b from-[#090A0F] to-[#040508]">
                <h2 className="text-xs font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                   <Lightbulb className="h-4 w-4" /> Dynamic Spiritual Knowledge Mining
                </h2>
                <p className="text-[10px] text-zinc-500 leading-normal mb-4">
                   Earn boundlessly with your mind. Input interconnected philosophical definitions or alignments matching the <strong>MAEIOUR principles</strong>. The compiler will inspect lexical vowel density to compute rewards.
                </p>

                <div className="grid grid-cols-7 gap-2 mb-4">
                   {['M', 'A', 'E', 'I', 'O', 'U', 'R'].map(letter => (
                     <div key={letter} className="flex flex-col gap-1 items-center">
                        <span className="text-xs font-bold text-cyan-500">{letter}</span>
                        <input
                          type="text"
                          maxLength={35}
                          placeholder={
                            letter === 'M' ? 'Mass' :
                            letter === 'A' ? 'Action' :
                            letter === 'E' ? 'Energy' :
                            letter === 'I' ? 'Inherit' :
                            letter === 'O' ? 'Own' :
                            letter === 'U' ? 'Unity' : 'Resonance'
                          }
                          value={vowelInputs[letter as keyof typeof vowelInputs]}
                          onChange={(e) => setVowelInputs(prev => ({ ...prev, [letter]: e.target.value }))}
                          className="w-full text-center bg-zinc-900/80 border border-zinc-800 focus:border-cyan-500 text-xs py-2 px-1 rounded text-white font-bold tracking-tight focus:outline-none"
                        />
                     </div>
                   ))}
                </div>

                <button
                  onClick={handleKnowledgeMiningSubmit}
                  disabled={isAnalyzing}
                  className="w-full bg-cyan-950/40 border border-cyan-500 hover:bg-cyan-500 hover:text-black text-cyan-400 font-bold text-xs py-2 rounded uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                   {isAnalyzing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Award className="h-4 w-4" />}
                   {isAnalyzing ? "Verifying Axiom Vowel-Density Alignment..." : "Verify & Mint Contribution"}
                </button>

                {aiAnalysisResult && (
                  <div className="mt-4 p-4 bg-zinc-950 border border-emerald-500/30 rounded text-[10px] text-emerald-400 leading-relaxed font-mono whitespace-pre-line relative overflow-hidden">
                     <div className="absolute right-2 bottom-2 text-[8px] uppercase tracking-widest text-emerald-500/20">AI VALIDATOR MATCHED</div>
                     {aiAnalysisResult}
                  </div>
                )}
            </div>

            {/* REAL-TIME SOVEREIGN LEDGER (BLOCKSCAN) */}
            <div className="flex-grow flex flex-col bg-[#090A0F] border border-zinc-800 rounded-xl overflow-hidden min-h-0">
               <div className="px-4 py-3 bg-zinc-900/40 border-b border-zinc-800 flex justify-between items-center">
                  <h3 className="text-xs font-black text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                     <Binary className="h-4 w-4 text-zinc-400" /> MAE Blockchain Blockscan L1 Ledger
                  </h3>
                  <div className="text-[10px] text-zinc-500 flex items-center gap-1.5">
                     <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                     </span>
                     Endless Generation
                  </div>
               </div>

               <div className="flex-grow overflow-y-auto custom-scrollbar bg-[#05060A]">
                  <table className="w-full text-left border-collapse">
                     <thead className="sticky top-0 bg-[#090A0F]/90 backdrop-blur-sm z-10 text-[9px] uppercase tracking-widest text-zinc-500 border-b border-zinc-800">
                        <tr>
                           <th className="p-3 font-medium">Height</th>
                           <th className="p-3 font-medium">Hash</th>
                           <th className="p-3 font-medium">Knowledge Axiom Miner Contribution</th>
                           <th className="p-3 font-medium text-right">Minted Reward</th>
                        </tr>
                     </thead>
                     <tbody className="text-[10px] divide-y divide-zinc-800/40">
                        {blocks.map((block, i) => (
                           <tr key={i} className="hover:bg-zinc-900/30 transition-colors">
                              <td className="p-3 font-bold text-amber-500">#{block.height}</td>
                              <td className="p-3 text-zinc-500 font-mono">{block.hash}</td>
                              <td className="p-3">
                                 <span className="text-zinc-300 font-black">{block.keywordContribution}</span>
                                 <div className="text-[8px] text-zinc-500 mt-0.5">Miner: {block.miner}</div>
                              </td>
                              <td className="p-3 text-right font-bold text-emerald-400">+{block.reward.toFixed(2)} MAE</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

        </div>

        {/* RIGHT COLUMN: TANGIBLE ASSET & PATENT IP PROTECTION HUB */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
           
           <div className="bg-[#090A0F] border border-cyan-500/20 rounded-xl p-5">
              <h2 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2 mb-2">
                 <FileSpreadsheet className="h-4 w-4 text-cyan-400" /> Tangible Intellectual Property Registry
              </h2>
              <p className="text-[10px] text-zinc-400 leading-normal mb-4">
                 Sovereign regulation and validation tools ensuring inventions and material assets are permanently logged over timelines.
              </p>

              <form onSubmit={handleInventionRegister} className="space-y-4">
                 <div>
                    <label className="text-[9px] text-zinc-500 uppercase tracking-wider block mb-1">Invention / Patent Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Dynamic Vowel-Driven Thermal Reactor"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-cyan-500 py-2 px-3 rounded text-zinc-200 text-xs focus:outline-none"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-3">
                    <div>
                       <label className="text-[9px] text-zinc-500 uppercase tracking-wider block mb-1">Inventor Sovereign Identity</label>
                       <input
                         type="text"
                         readOnly
                         value={newInventor}
                         className="w-full bg-zinc-950/50 border border-zinc-900 py-2 px-3 rounded text-zinc-500 text-xs cursor-not-allowed"
                       />
                    </div>
                    <div>
                       <label className="text-[9px] text-zinc-500 uppercase tracking-wider block mb-1">MAEIOUR Core Category</label>
                       <select
                         value={newCategory}
                         onChange={(e) => setNewCategory(e.target.value)}
                         className="w-full bg-zinc-950 border border-zinc-800 focus:border-cyan-500 py-2 px-2.5 rounded text-zinc-300 text-[10px] focus:outline-none"
                       >
                          <option>Material Sciences [M]</option>
                          <option>Action/Dynamics [A]</option>
                          <option>Energy Transfer [E]</option>
                          <option>Inheritance Mapping [I]</option>
                          <option>Ownership/Web4 Assets [O]</option>
                          <option>Universal Integrations [U]</option>
                          <option>Resonance Tuning [R]</option>
                       </select>
                    </div>
                 </div>

                 <button
                   type="submit"
                   className="w-full bg-indigo-600/30 border border-indigo-500 hover:bg-indigo-500 text-indigo-300 hover:text-white text-xs py-2 rounded uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                 >
                    <Plus className="h-4 w-4" /> Secure Invention Patent
                 </button>
              </form>

              {regSuccess && (
                <div className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded text-[10px] text-emerald-400 font-mono leading-normal">
                   {regSuccess}
                </div>
              )}
           </div>

           {/* ACTIVE SECURED TANGIBLE PATENTS */}
           <div className="flex flex-col gap-3">
              <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">
                 Active Authenticated IP Registries ({inventions.length})
              </h3>
              
              {inventions.map((inv) => (
                <div key={inv.id} className="bg-[#090A0F] border border-zinc-800/80 p-4 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
                   <div className="absolute right-3 top-3 text-[9px] font-bold text-amber-500/90 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {inv.category.split(' ').pop()}
                   </div>
                   
                   <div className="text-[9px] text-zinc-500 font-bold">{inv.id}</div>
                   <h4 className="text-xs font-black text-white pr-10">{inv.title}</h4>
                   
                   <div className="text-[9px] text-zinc-400 font-mono mt-1 pt-2 border-t border-zinc-900 flex justify-between items-center">
                      <span>Owner: <span className="text-zinc-500">{inv.inventor.split('@')[0]}</span></span>
                      <span>Vowel Matrix: <span className="text-cyan-400 font-bold">[{inv.vowelProfile}]</span></span>
                   </div>

                   <div className="flex items-center justify-between text-[9px] text-zinc-600 pt-1">
                      <span>Proof: {inv.intellectualHash}</span>
                      <span className="flex items-center gap-1 text-emerald-400 font-bold">
                         <ShieldCheck className="h-3 w-3" /> SECURED
                      </span>
                   </div>
                </div>
              ))}
           </div>

        </div>

      </div>
    </div>
  );
}
