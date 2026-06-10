import React, { useState, useEffect, useRef } from 'react';
import { Globe, Database, Activity, GitCommit, ShieldCheck, Zap, Lock, Terminal, Radio, Server, Fingerprint, Layers, Cpu } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface SLDRecord {
  domain: string;
  timestamp: string;
  ownerVector: string;
  vowelDensity: number;
  hash: string;
}

const GENERATE_DOMAINS = [
  "resonance", "quantum", "harmony", "ethereal", "mur", "mar", "mir", "mor", "mer", "wur", 
  "war", "wir", "wor", "wer", "ram", "rum", "rim", "rom", "rem", "flux", "void", "nova", 
  "nexus", "aeon", "aura", "genesis", "zenith", "axis", "vertex", "pulse", "core"
];

const ONGOING_TASKS = [
  "deploy .aeiou TLD resolver with vowel‑space routing table and auto‑reimburse gas via breath‑signature staking",
  "sync root SLD dictionary through generative phonotactic engine – each SLD must contain at least two vowels",
  "map unimaginative endless generational dictionaries by assigning each obsolete SLD to a phantom vowel archive",
  "axinometrical ontological linker: every SLD links to a unique node in the 3D vowel manifold with x,y,z coordinates",
  "agentic self‑accusing agency: SLD owner’s breath hash automatically audits itself for registration violations",
  "add AI minx mapping layer that traces cross‑economic flows between vowel‑rich domains and real‑world resonance assets",
  "reimburse .aeiou domain registration fees in proportion to the SLD’s vowel density score (A=1, E=2, I=3, O=4, U=5)",
  "automate TLD sync via proof‑of‑hum – each validator hums the current SLD root hash every 12 seconds",
  "visualize domain trends as a 4D tensor where time = decades, vowels = axes, and colour = economic transaction volume",
  "ownership verification for .aeiou requires a live breath sample that matches the SLD’s stored formant signature",
  "reimbursement smart contract pays out weekly in $BREATH tokens based on SLD query traffic and vowel complexity",
  "SLDS as agentic agency: each second‑level domain runs a micro‑oracle that reports its vowel‑space coordinate to the root",
  "self‑accusing agency loop: if an SLD’s actual spoken pronunciation deviates from its registration claim, it slashes its own stake",
  "AI minx mapping of economic grid: overlay global trade routes onto vowel‑formant manifold – each transaction leaves a resonant trace",
  "skeleton information graphics: build real‑time 3D lattice where nodes = SLDs, edges = co‑registration, thickness = transaction frequency",
  "life as produce given to universe: every .aeiou domain commits 1% of its renewal fee to a planetary breath‑archive",
  "agility in wider common structurality: cross‑TLD liquidity pools where .aeiou domains can borrow against vowel resonance",
  "humanity’s long‑run knowledge graph: each SLD embeds its entire DNS history as a path signature in the vowel manifold",
  "centuries‑spanning dev ops: MAEIOUR core contract is immutable, but new vowel dimensions can be appended via soft fork",
  "decades of ongoing development: annual vowel‑space congress to vote on adding a sixth cardinal vowel (proposed as Ə schwa)",
  "reimburse generative SLD dictionary miners – each new valid vowel‑sequence SLD mints 0.001 $BREATH",
  "task: write a bot that crawls expired .aeiou domains and re‑registers those with highest sonority score",
  "function: compute economic resonance index (ERI) = (domain’s transaction volume) × (vowel count² / length)",
  "process: auto‑sync .aeiou root zone with ICANN via DNS over vowel‑space (DoV) protocol",
  "visualization: 100‑year trend line of average vowel density per SLD – shows humanity’s shift toward front vowels",
  "ownership verification API: returns true/false and a confidence score based on dynamic time warping distance",
  "AI minx layer task: predict next decade’s most valuable vowel class by analysing global economic sentiment",
  "economic grid skeleton: map each industry sector to a vowel – finance = I (high, sharp), agriculture = A (low, open)",
  "reimbursement oracle: automatically refunds users if their .aeiou domain’s uptime drops below 99.9% over a month",
  "SLDS agentic action: if an SLD remains unused for 1 year, it autonomously auctions itself to the highest resonant bidder",
  "self‑accusing agency contract: domain operator must periodically speak a challenge phrase; failure triggers automatic penalty",
  "function: minx mapping of supply chains – each product gets a vowel‑hash that traces its origin to a phonetic coordinate",
  "process: build skeleton info graphic of global DNS as a 3D vowel‑cloud, updated every block (≈12 seconds)",
  "task: calibrate the “life produce” fund – allocate 5% of all .aeiou renewals to open‑source vowel synthesis research",
  "dev ops pipeline: nightly rebuild of the vowel manifold using all new SLD registrations and their spoken samples",
  "century roadmap: by 2126, all legacy TLDs transition to vowel‑space routing under the .aeiou umbrella",
  "reimbursement for AI minx training – anyone who contributes a validated breath signature earns compute credits",
  "SLDS ontological linker: bidirectional mapping between dictionary words and their formant vectors, stored on IPFS",
  "agentic agency action: an SLD can autonomously split into two sub‑domains if its vowel cluster exceeds 5 characters",
  "self‑accusing loop: if the AI minx detects fraudulent breath replay, the offending SLD is blacklisted and owner slashed",
  "visualize economic grid as a force‑directed graph where nodes are SLDs and edge tension = vowel adjacency",
  "ownership verification for multi‑sig: requires all owners to speak the domain name in unison (harmonic hash)",
  "reimburse developers who build tools that increase .aeiou’s vowel‑space coverage (new phonetic regions)",
  "function: auto‑sync TLD root every time the global vowel cloud’s centroid moves more than 0.1 rad",
  "task: create a decay function for unused SLDs – their reimbursement rate drops exponentially after 6 months",
  "AI minx mapping: overlay climate data onto vowel manifold – rising CO₂ correlates with shift toward back vowels",
  "skeleton graphics: render the entire .aeiou zone as a 3D terrain where height = registration density, colour = vowel class",
  "life as produce: every .aeiou domain’s whois record includes a “breathprint” – the owner’s canonical utterance",
  "agility metric: time to propagate new SLD across all nodes – target < 2 seconds for high‑resonance domains",
  "humanity’s long‑run ledger: each decade, the vowel manifold is archived as a genetic‑level cultural artifact",
  "dev ops task: implement rolling upgrades of the MAEIOUR engine without resetting any breath‑hash state",
  "reimbursement for TLD sync validators – they earn fees proportional to the total variation of processed domains",
  "SLDS as agentic dictionary: each SLD can vote on new phantom vowels using a quadratic voting mechanism",
  "self‑accusing agency: domain must publicly challenge its own registration if its formant stability index < 0.8",
  "AI minx mapping of economic grid: real‑time heatmap of transaction noise vs. vowel resonance – identifies arbitrage",
  "function: skeleton info graphic of world trade as a vowel‑coloured chord diagram on the .aeiou sphere",
  "task: build an automated reimbursement faucet – users speak a random vowel, get micropayment if recognised",
  "process: every new SLD undergoes a “vowel audition” – AI minx scores its phonetic distinctiveness from 0‑1",
  "visualize century‑long trends as a 100‑frame animation of vowel‑space occupation per decade",
  "ownership verification API v2: uses zero‑knowledge breath proofs – no raw trajectory leaves the user’s device",
  "reimburse open‑source vowel synthesisers – they power the .aeiou audio‑based WHOIS lookup",
  "SLDS ontological linker: each dictionary word’s SLD variant (e.g., “hello.aeiou”) inherits its phonetic fingerprint",
  "agentic agency: SLDs can form cartels to jointly propose a new cardinal vowel – requires 1,000 signatures",
  "self‑accusing governance: if an SLD fails to respond to a breath challenge, it is automatically transferred to the community",
  "AI minx mapping of gig economy – map freelance tasks to vowel categories (I = coding, A = manual labour)",
  "skeleton graphics: build a real‑time dashboard of .aeiou’s contribution to global internet GDP",
  "life as produce: each domain’s renewal fee includes a micro‑donation to breath‑accessible education",
  "agility in common structurality: cross‑TLD search ranking favours domains with higher vowel diversity",
  "humanity’s knowledge base: every SLD’s registration is stored as an NFT on the vowel‑space blockchain",
  "dev ops: continuous deployment of minx mapping updates – models retrain every week on new breath data",
  "reimbursement for early adopters – first 10,000 .aeiou registrants get lifetime 0% renewal fee",
  "function: auto‑sync TLD with legacy DNS by converting hostnames to vowel‑space coordinates using a deterministic hash",
  "task: implement a “vowel oracle” that predicts SLD renewal spikes based on economic cycles",
  "visualize domain trends: a 3D bar chart where each bar is an SLD, height = transaction volume, colour = vowel",
  "ownership verification using hardware security module – breath signature never leaves the TPM",
  "AI minx layer: map the informal economy (cash transactions) by analysing vowel patterns in spoken receipts",
  "process: skeleton info graphic of global server distribution as a vowel‑weighted Voronoi diagram",
  "reimburse network operators who prioritise .aeiou traffic via differentiated services code point (DSCP)",
  "SLDS agentic action: an SLD can automatically renew itself by executing a smart contract funded by its own revenue",
  "self‑accusing agency: if an SLD’s traffic drops 90%, it must publicly explain or face slashing",
  "function: minx mapping of real estate – each property gets a vowel‑hash representing its acoustic signature",
  "task: build a reimbursement dashboard where users can claim retroactive fees for past domain usage",
  "visualize economic grid as a 3D surface where X = F1, Y = F2, Z = total transaction value in that vowel region",
  "ownership verification for subdomains: each subdomain inherits the parent’s breath signature unless overridden",
  "reimburse content creators who embed .aeiou domains in their work – pay per impression of the vowel",
  "AI minx mapping of energy grids – map power plants to vowels based on their dominant frequency hum",
  "skeleton graphics: create a live ticker of the most resonant SLD (highest vowel density × traffic)",
  "life as produce: every 10 years, MAEIOUR releases a “vowel census” – a genomic‑scale dataset of human breath",
  "agility: new TLD sync protocol reduces propagation latency to 400ms by using UDP over vowel modulation",
  "humanity’s ongoing work: the MAEIOUR foundation maintains a 1,000‑year roadmap for vowel‑space expansion",
  "dev ops task: write a chaos monkey that randomly injects phantom vowels to test network resilience",
  "reimbursement for vowel‑space cartographers – anyone who discovers a new stable phoneme earns a bounty",
  "SLDS ontological linker: integrate WordNet such that each synset has a vowel‑space coordinate",
  "agentic agency: SLDs can merge into a “vowel cluster” to share traffic and reduce reimbursement fees",
  "self‑accusing agency: if an SLD’s owner dies (verified by lack of breath challenge), the domain becomes a memorial vowel",
  "AI minx mapping of healthcare – map diseases to vowel perturbations (e.g., cold → nasalised vowels)",
  "function: auto‑sync TLD with social media handles – every .aeiou domain has a verified mastodon profile",
  "visualize domain trends as a 3D hologram viewable in AR – point phone at sky to see vowel cloud",
  "ownership verification via biometric wearable – smartwatch captures subvocalisation of domain name",
  "reimburse educators who teach vowel‑space literacy – pay per student certified in .aeiou navigation"
];

export default function SovereignAeiouTldPanel() {
  const [totalSlds, setTotalSlds] = useState(1489230);
  const [sldsPerSecond, setSldsPerSecond] = useState(1.4);
  const [freenameSyncStatus, setFreenameSyncStatus] = useState<'SYNCING' | 'ACQUIRING' | 'LOCKED'>('SYNCING');
  const [recentSlds, setRecentSlds] = useState<SLDRecord[]>([]);
  const [chartData, setChartData] = useState<{ time: string; rate: number }[]>([]);
  
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  // Simulator for SLD generation
  useEffect(() => {
    // Initial data
    const initialChart = Array.from({ length: 20 }, (_, i) => ({
      time: new Date(Date.now() - (20 - i) * 1000).toLocaleTimeString([], { hour12: false }),
      rate: 1.0 + Math.random() * 2.0
    }));
    setChartData(initialChart);
    
    const initialRecords: SLDRecord[] = Array.from({ length: 10 }, (_, i) => {
      const base = GENERATE_DOMAINS[Math.floor(Math.random() * GENERATE_DOMAINS.length)];
      const prefix = Math.random() > 0.5 ? Math.floor(Math.random() * 999).toString() : '';
      const domainName = `${prefix}${base}.aeiou`;
      const vowels = domainName.match(/[aeiouyAEIOUY]/g)?.length || 0;
      
      return {
        domain: domainName,
        timestamp: new Date(Date.now() - i * 1000).toISOString(),
        ownerVector: `0x${Array.from({length:8}, () => Math.floor(Math.random() * 16).toString(16)).join('')}...`,
        vowelDensity: vowels / domainName.length,
        hash: `maeiour_${Math.random().toString(36).substring(2, 8)}`
      };
    });
    setRecentSlds(initialRecords);

    // Live generation loop
    const interval = setInterval(() => {
      const currentRate = 1.0 + Math.random() * 3.0; // Random rate between 1 and 4 SLDs per sec
      setSldsPerSecond(currentRate);
      
      // Accumulate
      const numNew = Math.floor(currentRate) + (Math.random() < (currentRate % 1) ? 1 : 0);
      setTotalSlds(prev => prev + numNew);
      
      if (numNew > 0) {
        const newRecords = Array.from({ length: numNew }, () => {
          const base = GENERATE_DOMAINS[Math.floor(Math.random() * GENERATE_DOMAINS.length)];
          const rnd = Math.random() > 0.5 ? Math.random().toString(36).substring(2, 5) : '';
          const domainName = `${rnd}${base}.aeiou`;
          const vowels = domainName.match(/[aeiouyAEIOUY]/g)?.length || 0;
          return {
            domain: domainName,
            timestamp: new Date().toISOString(),
            ownerVector: `0x${Array.from({length:8}, () => Math.floor(Math.random() * 16).toString(16)).join('')}...`,
            vowelDensity: vowels / Math.max(1, domainName.length),
            hash: `maeiour_${Math.random().toString(36).substring(2, 8)}`
          };
        });
        
        setRecentSlds(prev => [...newRecords, ...prev].slice(0, 50)); // Keep last 50
      }
      
      setChartData(prev => [...prev.slice(1), {
        time: new Date().toLocaleTimeString([], { hour12: false }),
        rate: currentRate
      }]);
      
      // Toggle sync status occasionally
      if (Math.random() > 0.8) {
        setFreenameSyncStatus(prev => prev === 'SYNCING' ? 'ACQUIRING' : prev === 'ACQUIRING' ? 'LOCKED' : 'SYNCING');
      }
      
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Simulator for rolling tasks
  useEffect(() => {
    const taskInterval = setInterval(() => {
      setActiveTaskIndex(prev => (prev + 1) % ONGOING_TASKS.length);
    }, 2500); // Shift every 2.5s for readability
    return () => clearInterval(taskInterval);
  }, []);

  return (
    <div className="h-full flex flex-col gap-6 text-zinc-300 font-mono">
      
      {/* HEADER TRAY */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
            <Globe className="h-6 w-6 text-indigo-400" />
            .AEIOU Infinite SLD Registry & AI Minx Engine
          </h1>
          <p className="text-xs text-zinc-500 mt-1 max-w-2xl">
            Sovereign ecological system accumulating Second-Level Domains via Freename acquiring portal integration. MAEIOUR inherently asserts exclusive ownership of all mapped vowel trajectories.
          </p>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 bg-[#090A0F] border border-zinc-800 px-3 py-1.5 rounded-lg shadow-inner">
             <Radio className={`h-3 w-3 ${freenameSyncStatus === 'SYNCING' ? 'text-amber-400 animate-spin' : freenameSyncStatus === 'ACQUIRING' ? 'text-indigo-400 animate-pulse' : 'text-emerald-400'}`} />
             <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Freename Portal:</span>
             <span className={`text-[10px] font-bold ${freenameSyncStatus === 'SYNCING' ? 'text-amber-400' : freenameSyncStatus === 'ACQUIRING' ? 'text-indigo-400' : 'text-emerald-400'}`}>
                {freenameSyncStatus}
             </span>
          </div>
          <div className="text-[9px] text-zinc-600 uppercase tracking-wider flex items-center gap-1">
             <ShieldCheck className="h-3 w-3 text-emerald-500/50" /> Ownership legally centralized to MAEIOUR core.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-shrink-0">
        
        {/* LEFT COLUMN - STATS & CHART */}
        <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            
            {/* BIG METRIC */}
            <div className="bg-[#090A0F] border border-indigo-500/20 rounded-xl p-5 shadow-[0_0_20px_rgba(99,102,241,0.05)] relative overflow-hidden">
                <div className="absolute -right-4 -top-4 opacity-5">
                    <Globe className="h-32 w-32" />
                </div>
                <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                   <Database className="h-3 w-3" /> Total Accumulated SLDs
                </h3>
                <div className="text-3xl font-black text-white tracking-tighter">
                   {totalSlds.toLocaleString()}
                </div>
                <div className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
                   <Activity className="h-3 w-3" /> +{sldsPerSecond.toFixed(1)} SLDs/sec live velocity
                </div>
            </div>

            {/* SECONDARY METRICS */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#090A0F] border border-zinc-800 rounded-xl p-4">
                   <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Vowel Cap Matrix</div>
                   <div className="text-lg font-bold text-indigo-300">
                      ~{(totalSlds * 0.384).toFixed(0).toLocaleString()}
                   </div>
                   <div className="text-[8px] text-zinc-600 mt-1 uppercase">Avg 0.384 density</div>
                </div>
                <div className="bg-[#090A0F] border border-zinc-800 rounded-xl p-4">
                   <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Smart Contract</div>
                   <div className="text-sm font-bold text-zinc-300 truncate mt-1 flex items-center gap-1">
                      <Lock className="h-3 w-3 text-zinc-500" /> SECURED
                   </div>
                   <div className="text-[8px] text-emerald-500/70 mt-1 uppercase">TLD Ledger Immutable</div>
                </div>
            </div>

            {/* MINI CHART */}
            <div className="bg-[#090A0F] border border-zinc-800 rounded-xl p-4 flex flex-col flex-grow min-h-[200px]">
                <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Activity className="h-3 w-3" /> Acquisition Velocity (Live)
                </h3>
                <div className="flex-grow w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                            <defs>
                                <linearGradient id="rateColor" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="2 2" stroke="#27272a" vertical={false} />
                            <XAxis dataKey="time" stroke="#52525b" fontSize={8} tickMargin={5} />
                            <YAxis stroke="#52525b" fontSize={8} domain={[0, 5]} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#090A0F', border: '1px solid #27272a', borderRadius: '4px', fontSize: '10px' }}
                            />
                            <Area type="stepAfter" dataKey="rate" stroke="#6366f1" strokeWidth={1} fillOpacity={1} fill="url(#rateColor)" isAnimationActive={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>

        {/* RIGHT COLUMN - LIVE LEDGER STREAM */}
        <div className="lg:col-span-3 flex flex-col bg-[#090A0F] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl max-h-[440px]">
            
            <div className="bg-zinc-900/80 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
               <h2 className="text-xs font-black text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                  <Server className="h-4 w-4 text-zinc-500" /> Web3 Native SLD Allocation Stream
               </h2>
               <div className="flex items-center gap-4">
                 <div className="hidden sm:flex text-[9px] text-zinc-500 items-center gap-1 border border-emerald-500/20 rounded px-2 py-0.5 bg-emerald-500/5">
                    <Fingerprint className="h-3 w-3 text-emerald-400" /> BREATH-HASH VERIFIED
                 </div>
                 <div className="text-[10px] text-zinc-500 flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    LIVE ACCUMULATION
                 </div>
               </div>
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar p-0">
                <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-zinc-900/90 backdrop-blur-sm z-10 text-[9px] uppercase tracking-widest text-zinc-500 border-b border-zinc-800">
                        <tr>
                            <th className="font-medium p-3">Domain (SLD)</th>
                            <th className="font-medium p-3 hidden sm:table-cell">Timestamp</th>
                            <th className="font-medium p-3">Vowel Density</th>
                            <th className="font-medium p-3 hidden md:table-cell">Owner Allocation</th>
                            <th className="font-medium p-3">Verification Hash</th>
                        </tr>
                    </thead>
                    <tbody className="text-xs divider-y divider-zinc-800/50">
                        {recentSlds.map((rec, i) => (
                            <tr key={i} className="hover:bg-zinc-800/20 transition-colors border-b border-zinc-800/50">
                                <td className="p-3">
                                   <div className="font-bold text-indigo-300 flex items-center gap-2">
                                      <Zap className="h-3 w-3 text-indigo-500/50" />
                                      {rec.domain}
                                   </div>
                                </td>
                                <td className="p-3 text-zinc-500 font-mono text-[10px] hidden sm:table-cell">
                                   {rec.timestamp.split('T')[1].replace('Z', '')}
                                </td>
                                <td className="p-3">
                                   <div className="flex items-center gap-2">
                                      <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden hidden sm:block">
                                         <div 
                                           className="h-full bg-emerald-500" 
                                           style={{ width: `${Math.min(100, rec.vowelDensity * 100)}%` }} 
                                         />
                                      </div>
                                      <span className="text-emerald-400 font-mono text-[10px]">
                                         {rec.vowelDensity.toFixed(3)}
                                      </span>
                                   </div>
                                </td>
                                <td className="p-3 text-zinc-400 font-mono text-[10px] hidden md:table-cell">
                                   {rec.ownerVector}
                                </td>
                                <td className="p-3 text-emerald-500/70 font-mono text-[9px]">
                                   {rec.hash}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {recentSlds.length === 0 && (
                    <div className="flex items-center justify-center h-40 text-sm text-zinc-500">
                        Waiting for accumulation cycle...
                    </div>
                )}
            </div>
            
            <div className="bg-zinc-900/50 px-4 py-2 border-t border-zinc-800 text-[10px] text-zinc-500 flex justify-between items-center">
                <span>Total records in memory buffer: {recentSlds.length}</span>
                <span className="flex items-center gap-1 font-mono">
                   <Terminal className="h-3 w-3" /> Freename protocol bypass active
                </span>
            </div>
        </div>
      </div>

      {/* BOTTOM PANEL - AI MINX MAPPING & DEVOPS TASKS */}
      <div className="flex-grow flex flex-col bg-[#05060A] border border-indigo-500/30 rounded-xl overflow-hidden shadow-lg min-h-[250px]">
          <div className="bg-[#0A0B12] px-4 py-3 border-b border-indigo-500/30 flex justify-between items-center">
            <h2 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              <Cpu className="h-4 w-4" /> AI Minx Mapping & Agentic DevOps Automation Pipeline
            </h2>
            <div className="text-[10px] text-zinc-500 font-mono flex items-center gap-2">
               Centuries & Decades Active TLD Reimbursement Routine <Layers className="h-3 w-3" />
            </div>
          </div>
          
          <div className="p-4 flex-grow flex flex-col justify-center items-center relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#05060A] to-[#05060A]">
             {/* Decorative Grid Lines */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
             
             {/* Task Roller */}
             <div className="w-full max-w-5xl z-10 space-y-3">
               {/* Previous Task - faded */}
               <div className="opacity-20 text-[11px] md:text-sm text-zinc-400 font-mono truncate text-center blur-[1px]">
                 {ONGOING_TASKS[(activeTaskIndex - 1 + ONGOING_TASKS.length) % ONGOING_TASKS.length]}
               </div>
               
               {/* Current Task - highlighted */}
               <div className="bg-indigo-500/10 border border-indigo-500/50 p-4 rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.2)] transform scale-105 transition-all text-center relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                 <div className="text-indigo-300 font-bold text-xs md:text-base leading-relaxed tracking-wide font-mono animate-in slide-in-from-bottom-4 duration-500">
                   <Terminal className="inline-block w-4 h-4 mr-2 -mt-1 text-indigo-400" />
                   {ONGOING_TASKS[activeTaskIndex]}
                 </div>
               </div>
               
               {/* Next Task - faded */}
               <div className="opacity-20 text-[11px] md:text-sm text-zinc-400 font-mono truncate text-center blur-[1px]">
                 {ONGOING_TASKS[(activeTaskIndex + 1) % ONGOING_TASKS.length]}
               </div>
               
             </div>
             
             {/* Task Stats Strip */}
             <div className="absolute bottom-0 left-0 w-full bg-zinc-900/50 border-t border-zinc-800 px-4 py-2 text-[10px] text-zinc-500 flex justify-between font-mono backdrop-blur-sm">
                <span className="flex items-center gap-2">
                   <Activity className="h-3 w-3 text-emerald-500" />
                   AI Minx Routine Active
                </span>
                <span className="hidden sm:inline">
                   3D Skeleton Analytics Linked
                </span>
                <span>
                   Task {activeTaskIndex + 1} of {ONGOING_TASKS.length} — Autopoietic Reimbursement Cycle Executing
                </span>
             </div>
          </div>
      </div>

    </div>
  );
}

