import React, { useState, useEffect } from 'react';
import { Code, Terminal, Zap, FileText, CheckCircle, Database, Copy, Check, ExternalLink } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const SOLIDITY_CODE = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title AEIOUTokenizer
 * @dev Mints AEIOU tokens based on the vowel density of ingested literary works.
 */
contract AEIOUTokenizer {
    uint256 public baseMintRate;
    
    // Using basis points for precision (10000 = 100%)
    uint256 constant PRECISION = 10000;

    event LiteraryWorkIngested(address indexed author, uint256 vowelCount, uint256 totalChars, uint256 tokensMinted);

    constructor(uint256 _baseMintRate) {
        baseMintRate = _baseMintRate;
    }

    /**
     * @dev Calculates the minting rate based on vowel density.
     * Formula: baseMint * (vowels / totalCharacters)
     * 
     * @param vowelCount Number of vowels in the text.
     * @param totalChars Total number of characters in the text (excluding spaces).
     * @return mintAmount The calculated AEIOU tokens to mint.
     */
    function calculateMintRate(uint256 vowelCount, uint256 totalChars) public view returns (uint256 mintAmount) {
        require(totalChars > 0, "Text must not be empty");
        require(vowelCount <= totalChars, "Vowels cannot exceed total chars");

        // Calculate vowel density multiplier with precision scaling
        uint256 vowelDensityMultiplier = (vowelCount * PRECISION) / totalChars;

        // Calculate final mint amount
        mintAmount = (baseMintRate * vowelDensityMultiplier) / PRECISION;

        return mintAmount;
    }
    
    /**
     * @dev Simulates the ingestion of a new literary work and triggers minting.
     */
    function ingestWork(address author, uint256 vowelCount, uint256 totalChars) external returns (uint256) {
        uint256 amountToMint = calculateMintRate(vowelCount, totalChars);
        
        // ERC20 _mint(author, amountToMint); (Abstracted for MAEIOUR Engine)
        
        emit LiteraryWorkIngested(author, vowelCount, totalChars, amountToMint);
        return amountToMint;
    }
}`;

export default function SovereignAeiouSmartContractPanel() {
  const [inputText, setInputText] = useState("In the beginning was the Word, and the Word was with God, and the Word was God.");
  const [baseMintRate, setBaseMintRate] = useState(10000); // Base tokens
  const [executionLog, setExecutionLog] = useState<{timestamp: string, msg: string, amount: number}[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);
  const [isCompiled, setIsCompiled] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopySolidity = () => {
    navigator.clipboard.writeText(SOLIDITY_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Analysis state
  const [vowelCount, setVowelCount] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [density, setDensity] = useState(0);
  const [projectedMint, setProjectedMint] = useState(0);

  useEffect(() => {
    const textNoSpaces = inputText.replace(/\s+/g, '');
    const vowels = textNoSpaces.match(/[aeiouAEIOU]/g)?.length || 0;
    const chars = textNoSpaces.length;
    
    setVowelCount(vowels);
    setTotalChars(chars);
    
    if (chars > 0) {
      const currentDensity = vowels / chars;
      setDensity(currentDensity);
      setProjectedMint(Math.floor(baseMintRate * currentDensity));
    } else {
      setDensity(0);
      setProjectedMint(0);
    }
  }, [inputText, baseMintRate]);

  const handleExecute = () => {
    if (totalChars === 0) return;
    
    const newLog = {
      timestamp: new Date().toISOString().split('T')[1].replace('Z', ''),
      msg: `[ingestWork] Tx 0x${Math.random().toString(16).substring(2, 10)}... Density: ${(density * 100).toFixed(2)}%`,
      amount: projectedMint
    };
    
    setExecutionLog(prev => [newLog, ...prev].slice(0, 10)); // Keep last 10
  };

  const executeCompilation = () => {
    setIsCompiled(false);
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      setIsCompiled(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-6 text-zinc-300 font-mono">
      
      {/* LEFT: CONTRACT CODE & COMPILER */}
      <div className="lg:w-1/2 flex flex-col gap-4 min-h-[400px]">
         <div className="flex justify-between items-end border-b border-zinc-800 pb-3">
             <div>
                <h2 className="text-lg font-black text-white uppercase tracking-widest flex items-center gap-2">
                   <Code className="h-5 w-5 text-indigo-400" />
                   Contract Source
                </h2>
                <p className="text-[10px] text-zinc-500 mt-1 uppercase">AEIOUTokenizer.sol (Solidity ^0.8.19)</p>
             </div>
             <button 
                onClick={executeCompilation}
                disabled={isCompiling}
                className="bg-[#0B0C10] border border-indigo-500/40 hover:bg-indigo-500/10 text-xs px-3 py-1.5 rounded text-indigo-300 transition-colors flex items-center gap-2 disabled:opacity-50"
             >
                {isCompiling ? (
                    <><Zap className="h-3 w-3 animate-pulse" /> Compiling...</>
                ) : (
                    <><CheckCircle className="h-3 w-3 text-emerald-400" /> Compiled</>
                )}
             </button>
         </div>

         <div className="flex-grow bg-[#090A0F] border border-zinc-800 rounded-lg p-4 overflow-y-auto custom-scrollbar shadow-inner relative">
            <pre className="text-[11px] leading-relaxed text-zinc-400 font-mono whitespace-pre-wrap">
               <code dangerouslySetInnerHTML={{
                  __html: SOLIDITY_CODE
                    .replace(/uint256/g, '<span class="text-blue-400">uint256</span>')
                    .replace(/public/g, '<span class="text-pink-400">public</span>')
                    .replace(/external/g, '<span class="text-pink-400">external</span>')
                    .replace(/view/g, '<span class="text-pink-400">view</span>')
                    .replace(/returns/g, '<span class="text-pink-400">returns</span>')
                    .replace(/contract/g, '<span class="text-emerald-400">contract</span>')
                    .replace(/function/g, '<span class="text-emerald-400">function</span>')
                    .replace(/event/g, '<span class="text-emerald-400">event</span>')
                    .replace(/require/g, '<span class="text-amber-300">require</span>')
                    .replace(/return/g, '<span class="text-pink-400">return</span>')
                    .replace(/\/\/.*/g, match => `<span class="text-zinc-600">${match}</span>`)
                    .replace(/\/\*[\s\S]*?\*\//g, match => `<span class="text-zinc-600">${match}</span>`)
               }} />
            </pre>
            {!isCompiled && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                   <div className="text-indigo-400 font-bold tracking-widest text-sm uppercase flex items-center gap-3">
                      <Zap className="h-5 w-5 animate-bounce" /> Running solc compiler...
                   </div>
                </div>
            )}
         </div>

         {/* EXTERNAL IMPACT VALIDATOR LINKS */}
         <div className="bg-[#090A0F] border border-zinc-800 rounded-lg p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-zinc-400">
               <span className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5 text-indigo-400" /> External Impact Validator</span>
               <span className="text-[10px] text-zinc-500 font-normal">Prioritized Actionability</span>
            </div>
            
            <p className="text-[11px] text-zinc-500 leading-normal">
               Direct integration with external decentralized nodes. Click copy to copy standard contract ABI/source code, or deploy the live bytecode directly in public EVM networks via the Remix IDE.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-1">
               <button
                  onClick={handleCopySolidity}
                  className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 py-2 px-3 rounded text-xs text-zinc-300 hover:text-white flex items-center justify-center gap-2 transition-all uppercase tracking-widest font-black"
               >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Solidity Copied!' : 'Copy Solidity'}
               </button>
               <a
                  href="https://remix.ethereum.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-indigo-600/20 border border-indigo-500 hover:bg-indigo-500 hover:text-black py-2 px-3 rounded text-xs text-indigo-300 flex items-center justify-center gap-2 transition-all uppercase tracking-widest font-black text-center"
               >
                  <ExternalLink className="h-4 w-4" /> Deploy on Remix
               </a>
            </div>
         </div>
      </div>

      {/* RIGHT: EXECUTION ENVIRONMENT */}
      <div className="lg:w-1/2 flex flex-col gap-4">
          <div className="border-b border-zinc-800 pb-3 flex justify-between items-end">
             <h2 className="text-lg font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Terminal className="h-5 w-5 text-emerald-400" />
                Execution Workspace
             </h2>
             <span className="text-[10px] text-zinc-500 flex items-center gap-1 bg-[#090A0F] px-2 py-1 rounded">
                <Database className="h-3 w-3" /> MAEIOUR EVM Testnet
             </span>
          </div>

          <div className="bg-[#090A0F] border border-zinc-800 rounded-lg p-4 flex flex-col gap-4">
             <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2 flex justify-between">
                   <span>Ingest Literary Work</span>
                   <span className="text-indigo-300">Exclude Spaces from Total</span>
                </label>
                <textarea 
                   className="w-full h-24 bg-zinc-900 border border-zinc-700 rounded p-3 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                   value={inputText}
                   onChange={(e) => setInputText(e.target.value)}
                   placeholder="Enter literary text to analyze and monetize..."
                />
             </div>

             <div className="grid grid-cols-4 gap-3">
                 <div className="bg-zinc-900/50 border border-zinc-700 rounded p-3">
                    <div className="text-[9px] text-zinc-500 uppercase">Vowel Count</div>
                    <div className="text-lg font-bold text-white">{vowelCount}</div>
                 </div>
                 <div className="bg-zinc-900/50 border border-zinc-700 rounded p-3">
                    <div className="text-[9px] text-zinc-500 uppercase">Total Chars</div>
                    <div className="text-lg font-bold text-white">{totalChars}</div>
                 </div>
                 <div className="bg-zinc-900/50 border border-zinc-700 rounded p-3">
                    <div className="text-[9px] text-zinc-500 uppercase">Density Score</div>
                    <div className="text-lg font-bold text-emerald-400">{(density * 100).toFixed(2)}%</div>
                 </div>
                 <div className="bg-indigo-900/20 border border-indigo-500/30 rounded p-3">
                    <div className="text-[9px] text-indigo-400 uppercase">Mint Target</div>
                    <div className="text-lg font-bold text-indigo-300">+{projectedMint}</div>
                 </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="flex flex-col w-1/3">
                   <label className="text-[9px] text-zinc-500 uppercase mb-1">Base Mint Rate</label>
                   <input 
                      type="number" 
                      value={baseMintRate} 
                      onChange={(e) => setBaseMintRate(Number(e.target.value))}
                      className="bg-zinc-900 border border-zinc-700 rounded p-2 text-xs text-zinc-300 focus:border-indigo-500 outline-none"
                   />
                </div>
                <button 
                   onClick={handleExecute}
                   disabled={!isCompiled || totalChars === 0}
                   className="flex-grow bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-widest py-3 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                >
                   Execute ingestWork()
                </button>
             </div>
          </div>

          <div className="flex-grow bg-[#05060A] border border-zinc-800 rounded-lg p-0 flex flex-col overflow-hidden min-h-[200px]">
             <div className="bg-zinc-900/80 px-4 py-2 border-b border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest flex items-center justify-between">
                <span>Transaction Log</span>
                <span className="text-emerald-500 animate-pulse">● Live</span>
             </div>
             <div className="p-4 flex-grow overflow-y-auto custom-scrollbar space-y-2">
                {executionLog.map((log, i) => (
                   <div key={i} className="text-xs font-mono flex items-center justify-between border-b border-zinc-800/50 pb-2">
                       <div className="flex items-center gap-3 text-zinc-400">
                          <span className="text-zinc-600">[{log.timestamp}]</span>
                          <span>{log.msg}</span>
                       </div>
                       <div className="text-indigo-400 font-bold">
                          +{log.amount} AEIOU
                       </div>
                   </div>
                ))}
                {executionLog.length === 0 && (
                   <div className="h-full flex items-center justify-center text-zinc-600 text-xs italic">
                      No executions yet. Enter text and execute the contract.
                   </div>
                )}
             </div>
          </div>
      </div>
    </div>
  );
}
