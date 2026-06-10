import React, { useState, useEffect } from 'react';
import { useLiveMAEIOURNet } from '../hooks/useLiveMAEIOURNet';
import { 
  Building2, 
  TrendingDown, 
  Save, 
  Zap, 
  RotateCcw, 
  Activity, 
  Network,
  Banknote,
  ShieldCheck,
  Globe2,
  Wallet,
  Coins,
  ArrowUpRight,
  Sparkles,
  Cpu,
  BookmarkCheck,
  Lock,
  Settings,
  RefreshCw,
  Layers,
  FileSignature,
  FileText,
  Sliders,
  Play,
  CheckCircle2,
  ListFilter,
  Check,
  Copy,
  ExternalLink
} from 'lucide-react';

// Animation state helper for currency formatting
function AnimatedCurrency({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (displayValue === value) return;
    
    const duration = 600;
    const start = displayValue;
    const end = value;
    const range = end - start;
    const increment = range / (duration / 16);
    
    let current = start;
    let animationFrameId: number;

    const step = () => {
      current += increment;
      if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
        setDisplayValue(end);
        return;
      }
      setDisplayValue(current);
      animationFrameId = requestAnimationFrame(step);
    };
    
    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  return (
    <span>${displayValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
  );
}

export default function SovereignHybridEquityLedgerPanel() {
  // Navigation tabs inside Equity Workspace
  const [activeSubTab, setActiveSubTab] = useState<'PORTFOLIO' | 'LEDGER_ORDINATES' | 'AUTOMATION' | 'WISDOM_SYNTHESIS' | 'LEXICON'>('PORTFOLIO');

  // Input states
  const [walletInputAddress, setWalletInputAddress] = useState<string>('0x255e2fC1A5e2CAf5ebf21804149B2962D53200dD');
  const [activeAddress, setActiveAddress] = useState<string>('0x255e2fC1A5e2CAf5ebf21804149B2962D53200dD');

  // Live real-world Web3 state orchestration
  const { polygonNativeBalance, baseNativeBalance, isLive, error } = useLiveMAEIOURNet(activeAddress);

  // Lexicon interaction states
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [smartSensorsArmed, setSmartSensorsArmed] = useState<boolean>(true);
  const [parkOccupancy, setParkOccupancy] = useState<number>(68);
  const [sensorLogs, setSensorLogs] = useState<string[]>([
    "IoT Node #09: Biocarbon capture active (14.2 g/m³ rate)",
    "Air Purifier #02: Particulate levels standard (0.02 ppm)",
    "Community Coordinator: 3 walk-and-talk circles booked today",
    "Evidence-Based Router: Low dispatch strain detected in Sector 4"
  ]);
  
  // Ledger vitals state (original panel variables)
  const [vitals, setVitals] = useState({
    commons_trust_balance: 14520.40,
    infrastructure_debt: 2840.00,
    system_reserve: 8490.50,
    friction_score: 52.4,
    content_richness: 5.85
  });

  const [lastDelta, setLastDelta] = useState(0);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Portfolio tracking state
  const [isLoadingPortfolio, setIsLoadingPortfolio] = useState<boolean>(false);
  const [networkFilter, setNetworkFilter] = useState<'ALL' | 'Polygon PoS' | 'Base Protocol' | 'Ethereum Mainnet'>('ALL');
  const [portfolioData, setPortfolioData] = useState<any>({
    walletAddress: "0x3B0bC123851775FfAFfCecb49c04E06C456f077d",
    netWorthUsd: 139174.46,
    holdings: [
      { tokenName: "AEIOU Vowel Yield ($AEIOU)", symbol: "AEIOU", network: "Polygon PoS", balance: 14520.40, priceUsd: 1.15, totalValueUsd: 16698.46, stakingApy: 18.40, logo: "vowel" },
      { tokenName: "Sovereign MATIC ($POL)", symbol: "POL", network: "Polygon PoS", balance: 65100.00, priceUsd: 0.44, totalValueUsd: 28644.00, stakingApy: 5.60, logo: "polygon" },
      { tokenName: "Base Ether ($WETH)", symbol: "WETH", network: "Base Protocol", balance: 12.35, priceUsd: 3120.00, totalValueUsd: 38532.00, stakingApy: 4.10, logo: "ether" },
      { tokenName: "MAEI-POL-V3 Stable LP", symbol: "LP-v3", network: "Polygon PoS", balance: 50.00, priceUsd: 120.50, totalValueUsd: 6025.00, stakingApy: 34.20, logo: "pool" },
      { tokenName: "MAEIOUR Autonomous Reserve ($MAR)", symbol: "MAR", network: "Ethereum Mainnet", balance: 450.00, priceUsd: 15.50, totalValueUsd: 6975.00, stakingApy: 12.00, logo: "vowel" },
      { tokenName: "Autopoietic Liquid USD ($USDC)", symbol: "USDC", network: "Base Protocol", balance: 11200.00, priceUsd: 1.00, totalValueUsd: 11200.00, stakingApy: 5.40, logo: "circle" }
    ],
    defiPositions: [
      { poolName: "AeroDome v3 AEIOU/WETH Stable Pool", network: "Base Protocol", tvlUsd: 1245000, userStakeUsd: 22400.00, userApy: 48.20, unclaimedEarnedAe: 1450.0 },
      { poolName: "QuickSwap V3 POL/AEIOU Sovereign Pool", network: "Polygon PoS", tvlUsd: 843000, userStakeUsd: 15600.00, userApy: 38.50, unclaimedEarnedAe: 820.0 }
    ],
    transactionLogs: [
      { id: "tx_901", txHash: "0xc83f9821eafda9112ae019c42", network: "Polygon PoS", eventMsg: "Sponsor Gas Subsidy for claimant of 'autopoietic.aeiou'", gasSponsorEth: 0.0012, status: "SUCCESSFD" },
      { id: "tx_902", txHash: "0x39ba4c10ab01ffd332e12fa2", network: "Base Protocol", eventMsg: "Automated Rebalance trigger on Aerodrome LP Yield", gasSponsorEth: 0.0024, status: "SUCCESSFD" },
      { id: "tx_903", txHash: "0x89201f4df279cba12ea845f2", network: "Polygon PoS", eventMsg: "Direct claims compounding: mint 450.00 $AEIOU onto Commons Trust Pool", gasSponsorEth: 0.0018, status: "SUCCESSFD" },
      { id: "tx_904", txHash: "0xa18f921ea401f13a2bbcd04f", network: "Ethereum Mainnet", eventMsg: "Attested wisdom signature compiled to MAR Ledger standard block 18459242", gasSponsorEth: 0.0150, status: "SUCCESSFD" }
    ],
    neuralEvaluation: {
      summary: "The multichain portfolio represents supreme vowel alignment. Polygon staking metrics correlate directly with physical layer resonance indices.",
      wisdomRating: 9.42,
      systemClassification: "Autopoietic Sovereign Treasury Index (ASTI)"
    },
    indexMetrics: {
      vowelVolumeIndex: 1.84,
      harmonicResonanceRatio: 0.612,
      compoundRatePercent: 88.4,
      networkHealthStatus: "SECURE"
    }
  });

  // UI Utilities states
  const [copiedAddress, setCopiedAddress] = useState<boolean>(false);
  const [claimingPoolIndex, setClaimingPoolIndex] = useState<number | null>(null);
  const [isCompoundingAllDefi, setIsCompoundingAllDefi] = useState<boolean>(false);
  const [portfolioTxHistory, setPortfolioTxHistory] = useState<any[]>([]);

  // Settings Configuration states
  const [custodyType, setCustodyType] = useState<'NON_CUSTODIAL' | 'ACCOUNT_ABSTRACTION'>('ACCOUNT_ABSTRACTION');
  const [rpcUrl, setRpcUrl] = useState<string>('https://polygon-rpc.com');
  const [gasSponsorshipEnabled, setGasSponsorshipEnabled] = useState<boolean>(true);
  const [directCompoundingEnabled, setDirectCompoundingEnabled] = useState<boolean>(true);
  const [privateKeyMasked, setPrivateKeyMasked] = useState<string>('••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••');
  const [isSavingSecurities, setIsSavingSecurities] = useState<boolean>(false);

  // Wisdom Synthesis States
  const [wisdomInputWord, setWisdomInputWord] = useState<string>('resonance');
  const [isCompilingWisdom, setIsCompilingWisdom] = useState<boolean>(false);
  const [wisdomCertificate, setWisdomCertificate] = useState<any>(null);

  // Fetch / Query Portfolio data
  const loadPortfolioData = async (addressToQuery: string) => {
    setIsLoadingPortfolio(true);
    const target = addressToQuery || activeAddress;
    try {
      const response = await fetch('/api/maeiour/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress: target })
      });
      if (response.ok) {
        const data = await response.json();
        setPortfolioData(data);
        if (data.holdings) {
          // Adjust local variables based on retrieved portfolio metrics
          const aeHold = data.holdings.find((h: any) => h.symbol === 'AEIOU');
          if (aeHold) {
            setVitals(p => ({
              ...p,
              commons_trust_balance: aeHold.balance
            }));
          }
        }
      }
    } catch (err) {
      console.error("Failed to fetch custom portfolio metrics:", err);
    } finally {
      setIsLoadingPortfolio(false);
    }
  };

  useEffect(() => {
    loadPortfolioData(activeAddress);
  }, [activeAddress]);

  // Copy wallet address to clipboard
  const handleCopyWalletAddress = () => {
    navigator.clipboard.writeText(activeAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  // Switch wallet address searched
  const handleWalletQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (walletInputAddress.trim().startsWith('0x') && walletInputAddress.trim().length === 42) {
      setActiveAddress(walletInputAddress.trim());
    } else {
      alert("Invalid EVM wallet. Format must stand corrected: start with 0x and be 42 characters.");
    }
  };

  // Live Claim incentives reward trigger
  const handleClaimIncentives = (poolIndex: number) => {
    setClaimingPoolIndex(poolIndex);
    setTimeout(() => {
      const pool = portfolioData.defiPositions[poolIndex];
      const claimedAmount = pool.unclaimedEarnedAe;
      
      // Update local values
      setPortfolioData((prev: any) => {
        const nextDefi = [...prev.defiPositions];
        nextDefi[poolIndex] = {
          ...nextDefi[poolIndex],
          unclaimedEarnedAe: 0.0
        };
        const nextHoldings = [...prev.holdings];
        const aeIdx = nextHoldings.findIndex(h => h.symbol === 'AEIOU');
        if (aeIdx !== -1) {
          nextHoldings[aeIdx] = {
            ...nextHoldings[aeIdx],
            balance: nextHoldings[aeIdx].balance + claimedAmount,
            totalValueUsd: (nextHoldings[aeIdx].balance + claimedAmount) * nextHoldings[aeIdx].priceUsd
          };
        }
        const newWorth = nextHoldings.reduce((s, h) => s + h.totalValueUsd, 0) + nextDefi.reduce((s, d) => s + d.userStakeUsd, 0);
        return {
          ...prev,
          holdings: nextHoldings,
          defiPositions: nextDefi,
          netWorthUsd: newWorth
        };
      });

      // Update friction scores and live balances
      setVitals(v => {
        const nextBal = v.commons_trust_balance + claimedAmount;
        return {
          ...v,
          commons_trust_balance: nextBal,
          friction_score: Math.max(10, v.friction_score - 3.5)
        };
      });

      // Append claim TX to history log
      const hash = "0x" + Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join("");
      setPortfolioData((prev: any) => ({
        ...prev,
        transactionLogs: [
          { id: `tx_${Date.now()}`, txHash: hash, network: pool.network, eventMsg: `Claimed ${claimedAmount} $AEIOU from ${pool.poolName}`, gasSponsorEth: 0.0019, status: "SUCCESSFD" },
          ...prev.transactionLogs
        ]
      }));

      setClaimingPoolIndex(null);
    }, 1200);
  };

  // Compound all DeFi positions yields
  const handleAutoCompoundAll = () => {
    setIsCompoundingAllDefi(true);
    setTimeout(() => {
      let cumulativeIncentive = 0;
      portfolioData.defiPositions.forEach((p: any) => {
        cumulativeIncentive += p.unclaimedEarnedAe;
      });

      if (cumulativeIncentive === 0) {
        setIsCompoundingAllDefi(false);
        alert("Incremental incentives are currently settled at 0.00 AEIOU.");
        return;
      }

      setPortfolioData((prev: any) => {
        const nextDefi = prev.defiPositions.map((p: any) => ({ ...p, unclaimedEarnedAe: 0 }));
        const nextHoldings = [...prev.holdings];
        const aeIdx = nextHoldings.findIndex(h => h.symbol === 'AEIOU');
        if (aeIdx !== -1) {
          nextHoldings[aeIdx] = {
            ...nextHoldings[aeIdx],
            balance: nextHoldings[aeIdx].balance + cumulativeIncentive,
            totalValueUsd: (nextHoldings[aeIdx].balance + cumulativeIncentive) * nextHoldings[aeIdx].priceUsd
          };
        }
        const newWorth = nextHoldings.reduce((s, h) => s + h.totalValueUsd, 0) + nextDefi.reduce((s, d) => s + d.userStakeUsd, 0);
        return {
          ...prev,
          holdings: nextHoldings,
          defiPositions: nextDefi,
          netWorthUsd: newWorth
        };
      });

      setVitals(v => ({
        ...v,
        commons_trust_balance: v.commons_trust_balance + cumulativeIncentive,
        system_reserve: v.system_reserve + (cumulativeIncentive * 0.15)
      }));

      const hash = "0x" + Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join("");
      setPortfolioData((prev: any) => ({
        ...prev,
        transactionLogs: [
          { id: `tx_${Date.now()}`, txHash: hash, network: "Base Protocol", eventMsg: `Compounded entire liquidity pool rewards: ${cumulativeIncentive.toFixed(2)} $AEIOU reinvested`, gasSponsorEth: 0.0042, status: "SUCCESSFD" },
          ...prev.transactionLogs
        ]
      }));

      setIsCompoundingAllDefi(false);
    }, 1500);
  };

  // Original Friction Reducer Optimizer logic
  useEffect(() => {
    const numerator = 0.85 * 0.90 * 0.80 * 0.85; 
    const denominator = (vitals.friction_score / 100.0) + 1.0;
    const richness = (numerator / denominator) * 10.0;
    
    setVitals(prev => ({
      ...prev,
      content_richness: richness
    }));
  }, [vitals.friction_score]);

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      const oldFriction = vitals.friction_score;
      const structuralShift = 12.0;
      const newFriction = Math.max(10.0, oldFriction - structuralShift);
      const actualDelta = oldFriction - newFriction;
      
      if (actualDelta > 0) {
        const generatedYield = actualDelta * 18.50; 
        setLastDelta(generatedYield);
        setVitals(prev => ({
          ...prev,
          friction_score: newFriction,
          commons_trust_balance: prev.commons_trust_balance + (generatedYield * 0.40),
          system_reserve: prev.system_reserve + (generatedYield * 0.30)
        }));
        setTimeout(() => setLastDelta(0), 4000);
      }
      setIsOptimizing(false);
    }, 800);
  };

  const handleReset = () => {
    setIsResetting(true);
    setTimeout(() => {
      setVitals({
        commons_trust_balance: 14520.40,
        infrastructure_debt: 2840.00,
        system_reserve: 8490.50,
        friction_score: 52.4,
        content_richness: 5.85
      });
      setLastDelta(0);
      setIsResetting(false);
    }, 600);
  };

  // Security Credentials Storage simulator
  const handleSaveSecurities = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSecurities(true);
    setTimeout(() => {
      setIsSavingSecurities(false);
      alert("Multichain credentials and VPC gateway settings applied to decentralized vaults.");
    }, 1200);
  };

  // Wisdom Word Synthesis Generator
  const handleWisdomSynthesis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wisdomInputWord.trim()) return;

    setIsCompilingWisdom(true);
    try {
      const response = await fetch('/api/aeiou/acquire-domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: wisdomInputWord })
      });
      if (response.ok) {
        const d = await response.json();
        setWisdomCertificate(d);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsCompilingWisdom(false);
    }
  };

  // Filter holdings array and inject live real-world balance parameters
  const filteredHoldings = portfolioData?.holdings?.map((h: any) => {
    if (h.symbol === 'POL') {
      const bOption = isLive ? (parseFloat(polygonNativeBalance) || 0) : h.balance;
      return {
        ...h,
        balance: bOption,
        totalValueUsd: bOption * h.priceUsd
      };
    }
    if (h.symbol === 'WETH' || h.symbol === 'ETH') {
      const bOption = isLive ? (parseFloat(baseNativeBalance) || 0) : h.balance;
      return {
        ...h,
        balance: bOption,
        totalValueUsd: bOption * h.priceUsd
      };
    }
    return h;
  }).filter((h: any) => {
    if (networkFilter === 'ALL') return true;
    return h.network === networkFilter;
  }) || [];

  // Recalculate Combined Asset Net Worth in real-time when connected to Live Gateway
  const liveNetWorth = isLive 
    ? (portfolioData?.holdings?.reduce((sum: number, h: any) => {
        let bal = h.balance;
        if (h.symbol === 'POL') bal = parseFloat(polygonNativeBalance) || 0;
        if (h.symbol === 'WETH' || h.symbol === 'ETH') bal = parseFloat(baseNativeBalance) || 0;
        return sum + (bal * h.priceUsd);
      }, 0) + (portfolioData?.defiPositions?.reduce((sum: number, d: any) => sum + d.userStakeUsd, 0) || 0))
    : (portfolioData?.netWorthUsd || 139174.46);

  return (
    <div id="maeiour-equity-workspace" className="flex flex-col gap-6 font-mono text-zinc-300 antialiased">
      
      {/* GLOBAL MAEIOUR MASTER HEADER */}
      <section className="bg-black/80 border border-[#1f2833] rounded-lg p-5 shadow-2xl relative overflow-hidden flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-cyan/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#66FCF1] bg-[#66FCF1]/10 px-2 py-0.5 rounded border border-[#66FCF1]/20">
              Reality Synthesis Eng. MAEIOUR CORE v2.8
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] text-zinc-550">Node Server Gateways: ATTESTED</span>
          </div>

          <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2 font-mono">
            <Coins className="h-5 w-5 text-brand-cyan animate-pulse" /> 
            MAEIOUR Multi-Chain Portfolio & Hybrid Equity Ledgers
          </h2>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans max-w-3xl">
            Coordinating programmatic treasury holdings, embedded developer wallet keys, on-chain compound routing buffers, and high-vowel telemetry indexers integrated with <strong className="text-[#66FCF1]">Polygon PoS</strong> and <strong className="text-[#a5afb8]">Base Protocol</strong> money repositories.
          </p>
        </div>

        {/* INPUT FORM TO TRACK CUSTOM KEY VALUATION */}
        <form onSubmit={handleWalletQuerySubmit} className="flex gap-2 w-full xl:w-auto mt-2 xl:mt-0 shrink-0">
          <div className="relative flex-1 xl:w-72">
            <Wallet className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={walletInputAddress}
              onChange={(e) => setWalletInputAddress(e.target.value)}
              placeholder="Query hex address 0x..."
              className="w-full bg-zinc-950/80 border border-zinc-850 text-zinc-200 text-[10.5px] pl-9 pr-3 py-2 rounded focus:outline-none focus:border-brand-cyan font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-2 bg-brand-cyan/20 hover:bg-brand-cyan/35 border border-brand-cyan/30 text-brand-cyan text-[11px] font-bold rounded cursor-pointer transition uppercase font-mono"
          >
            Track
          </button>
        </form>
      </section>

      {/* CORE OPERATOR CARD (DEEP MAEIOUR WALLET METRICS) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center bg-[#0b0c10]/70 border border-[#1f2833] rounded-lg p-5">
        <div className="xl:col-span-8 flex flex-col md:flex-row items-baseline md:items-center gap-3 font-mono">
          <span className="text-zinc-[400] text-xs font-bold uppercase tracking-wider block">Operator Wallet:</span>
          <div className="flex flex-wrap items-center gap-2 bg-zinc-950 px-3 py-1.5 border border-zinc-900 rounded font-mono text-[11px]">
            <span className="text-[#66FCF1] font-bold tracking-wide break-all selection:bg-brand-cyan/20">{activeAddress}</span>
            <button 
              type="button" 
              onClick={handleCopyWalletAddress}
              className="text-zinc-500 hover:text-white transition cursor-pointer p-0.5"
              title="Copy Address"
            >
              {copiedAddress ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            </button>
            <a 
              href={`https://polygonscan.com/address/${activeAddress}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-500 hover:text-zinc-300 transition"
              title="View on Polygonscan"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* METRICS INDEX PILLARS */}
        <div className="xl:col-span-4 flex justify-between md:justify-end gap-6 text-[10.5px] font-mono border-t xl:border-t-0 border-zinc-900 pt-3.5 xl:pt-0">
          <div>
            <span className="text-zinc-500 font-bold block uppercase text-[8.5px]">Wisdom Match</span>
            <span className="text-[#66FCF1] font-black text-sm">
              {portfolioData?.neuralEvaluation?.wisdomRating?.toFixed(2) || "9.42"}/10.0
            </span>
          </div>
          <div>
            <span className="text-zinc-500 font-bold block uppercase text-[8.5px]">Harmonic Ratio</span>
            <span className="text-amber-400 font-black text-sm">
              {portfolioData?.indexMetrics?.harmonicResonanceRatio?.toFixed(3) || "0.612"}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 font-bold block uppercase text-[8.5px]">Node Integrity</span>
            <span className={`${isLive ? 'text-emerald-400' : 'text-amber-500'} font-black text-xs flex items-center gap-1`}>
              <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500 animate-spin'}`} />
              {isLive ? "● LIVE NET" : "⚙ STANDBY RECONCILIATION"}
            </span>
          </div>
        </div>
      </div>

      {/* CORE WORKSPACE SUB-NAVIGATION RAILS */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-zinc-950 border border-zinc-850 rounded">
        <button
          onClick={() => setActiveSubTab('PORTFOLIO')}
          className={`flex-1 min-w-[130px] px-3 py-2 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activeSubTab === 'PORTFOLIO' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
        >
          💼 Multi-Chain Portfolio
        </button>
        <button
          onClick={() => setActiveSubTab('LEDGER_ORDINATES')}
          className={`flex-1 min-w-[130px] px-3 py-2 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activeSubTab === 'LEDGER_ORDINATES' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
        >
          🧬 Friction Ledger
        </button>
        <button
          onClick={() => setActiveSubTab('AUTOMATION')}
          className={`flex-1 min-w-[130px] px-3 py-2 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activeSubTab === 'AUTOMATION' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
        >
          ⚡ MAEIOUR Node Automation
        </button>
        <button
          onClick={() => setActiveSubTab('WISDOM_SYNTHESIS')}
          className={`flex-1 min-w-[130px] px-3 py-2 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activeSubTab === 'WISDOM_SYNTHESIS' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
        >
          🎓 Wisdom Certificate
        </button>
        <button
          onClick={() => setActiveSubTab('LEXICON')}
          className={`flex-1 min-w-[130px] px-3 py-2 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activeSubTab === 'LEXICON' ? 'bg-brand-cyan/20 text-[#66FCF1] border border-[#66FCF1]/35' : 'text-zinc-500 hover:text-white'}`}
        >
          📖 MAEIOUR A-Z Lexicon
        </button>
      </div>

      {/* SUB-TABS RENDER COCKPITS */}

      {/* TAB 1: MULTI-CHAIN PORTFOLIO TRACKER */}
      {activeSubTab === 'PORTFOLIO' && (
        <div id="maeiour-portfolio-subtab" className="grid grid-cols-1 lg:grid-cols-12 gap-6 anim-fade-in text-left">
          
          {/* LEFT: HOLDINGS & DEFINED TOKENS LISTINGS (7 cols) */}
          <div className="lg:col-span-8 flex flex-col space-y-5">
            
            <div className="bg-black/75 border border-zinc-900 rounded-lg p-5 space-y-4">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-zinc-900 pb-3">
                <span className="text-xs font-mono font-black text-zinc-100 flex items-center gap-1.5 uppercase">
                  <ListFilter className="h-4 w-4 text-brand-cyan" />
                  Assets & Token Hold Registers
                </span>

                {/* NETWORK CHIP FILTERS */}
                <div className="flex flex-wrap gap-1 text-[9.5px]">
                  {(['ALL', 'Polygon PoS', 'Base Protocol', 'Ethereum Mainnet'] as const).map(net => (
                    <button
                      key={net}
                      onClick={() => setNetworkFilter(net)}
                      className={`px-2 py-0.5 border rounded cursor-pointer transition ${
                        networkFilter === net 
                          ? 'border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan font-bold' 
                          : 'border-zinc-850 hover:bg-zinc-900 text-zinc-500'
                      }`}
                    >
                      {net === 'ALL' ? 'Show All' : net}
                    </button>
                  ))}
                </div>
              </div>

              {/* LIST GRID OF PRODUCTS */}
              {isLoadingPortfolio ? (
                <div className="py-12 flex flex-col items-center justify-center font-mono text-xs text-zinc-500 space-y-2">
                  <RefreshCw className="h-8 w-8 text-brand-cyan animate-spin" />
                  <span>Scanning active balances across EVM block registers...</span>
                </div>
              ) : (
                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {filteredHoldings.map((h: any, idx: number) => {
                    let accentBorder = "border-zinc-900";
                    let logoBg = "bg-zinc-950 text-zinc-400";
                    
                    if (h.symbol === 'AEIOU') { accentBorder = "border-brand-cyan/20"; logoBg = "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/15"; }
                    if (h.network === 'Polygon PoS' && h.symbol === 'POL') { logoBg = "bg-indigo-500/10 text-indigo-400 border-indigo-550/20"; }
                    if (h.network === 'Base Protocol' && h.symbol === 'WETH') { logoBg = "bg-sky-500/10 text-sky-400 border-sky-550/20"; }

                    return (
                      <div 
                        key={idx} 
                        className={`bg-zinc-950/70 border ${accentBorder} hover:border-zinc-800 p-3.5 rounded flex justify-between items-center transition`}
                      >
                        <div className="flex items-center gap-3 font-mono">
                          <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border ${logoBg}`}>
                            {h.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <span className="text-white text-[11.5px] font-bold block">{h.tokenName}</span>
                            <div className="flex items-center gap-1.5 text-[9px] text-zinc-500 mt-0.5">
                              <span>{h.network}</span>
                              <span>•</span>
                              <span className="text-brand-cyan">{h.stakingApy}% Staking APY</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right font-mono text-xs">
                          <span className="text-zinc-[100] font-bold block">{h.balance.toLocaleString('en-US')} {h.symbol}</span>
                          <span className="text-zinc-550 text-[10px] block mt-0.5">${h.totalValueUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* DEFI LIQUIDITY POSITIONS CARD */}
            <div className="bg-black/75 border border-zinc-900 rounded-lg p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                <span className="text-xs font-mono font-black text-zinc-100 flex items-center gap-1.5 uppercase">
                  <Layers className="h-4 w-4 text-emerald-400" />
                  Multi-Chain DeFi Liquidity & Staking Pools
                </span>

                <button
                  type="button"
                  onClick={handleAutoCompoundAll}
                  disabled={isCompoundingAllDefi}
                  className="px-2.5 py-1 text-[9.5px] bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 text-indigo-400 rounded transition font-bold"
                >
                  {isCompoundingAllDefi ? 'Reinvesting...' : 'Compound All Yields'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolioData?.defiPositions?.map((pos: any, pIdx: number) => {
                  const hasIncentive = pos.unclaimedEarnedAe > 0;
                  return (
                    <div 
                      key={pIdx} 
                      className="bg-zinc-950 p-4 border border-zinc-900 rounded space-y-3.5 font-mono text-xs"
                    >
                      <div className="flex justify-between items-start border-b border-zinc-900/60 pb-2">
                        <div>
                          <strong className="text-white text-[11px] block">{pos.poolName}</strong>
                          <span className="text-[9px] text-zinc-500 uppercase mt-0.5 block">{pos.network}</span>
                        </div>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded font-black leading-none shrink-0">
                          {pos.userApy}% APY
                        </span>
                      </div>

                      <div className="space-y-1 text-[11px]">
                        <div className="flex justify-between text-zinc-400">
                          <span>Committed Capital:</span>
                          <span className="text-white font-bold">${pos.userStakeUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-zinc-400">
                          <span>Unclaimed Incentives:</span>
                          <span className="text-brand-cyan font-bold leading-none">
                            {pos.unclaimedEarnedAe.toFixed(2)} AEIOU
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleClaimIncentives(pIdx)}
                        disabled={claimingPoolIndex === pIdx || !hasIncentive}
                        className={`w-full py-2 text-center text-[10px] tracking-wide font-black uppercase rounded transition duration-200 cursor-pointer ${
                          hasIncentive
                            ? 'bg-brand-cyan text-zinc-950 hover:bg-[#4be3d6]'
                            : 'bg-zinc-900 text-zinc-650 cursor-not-allowed border border-zinc-850/60'
                        }`}
                      >
                        {claimingPoolIndex === pIdx ? (
                          <span className="flex items-center justify-center gap-1.5">
                            <RefreshCw className="h-3 w-3 animate-spin" /> Mining claim transaction...
                          </span>
                        ) : hasIncentive ? (
                          `Claim ${pos.unclaimedEarnedAe} $AEIOU Rewards`
                        ) : (
                          'Settled (Zero Bal)'
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* RIGHT: PORTFOLIO MAIN CARD + DEEP AI INSIGHTS VOWEL SUMMARY (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* GIANT BALANCE DISPLAY */}
            <div className="bg-[#0b0c10] border border-[#1f2833] rounded-lg p-5 text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1 bg-brand-cyan/10 text-brand-cyan text-[7px] font-bold tracking-widest border-b border-l border-brand-cyan/20">
                AGGREGATE LIQUID MAEIOUR
              </div>
              <div className="space-y-1 mt-2 mb-3 font-mono">
                <span className="text-zinc-[400] text-[9.5px] font-bold uppercase tracking-widest block">Combined Wallet Net Worth</span>
                <span className="text-3xl font-black font-mono tracking-tight text-white block">
                  <AnimatedCurrency value={liveNetWorth} />
                </span>
                <span className="text-[9.5px] text-[#A5AFB8] block">Multi-Chain Ledger Synced Block Status</span>
              </div>

              {/* STYLISH MICRO SVG ALLOCATION GRAPH */}
              <div className="w-full flex flex-col items-center justify-center py-2 bg-black/60 rounded border border-zinc-950 p-3 space-y-2">
                <span className="text-zinc-550 text-[8.5px] uppercase font-bold tracking-wide">Ecosystem Allocation Rate</span>
                
                {/* Simulated allocation bars */}
                <div className="w-full h-2 rounded-full overflow-hidden bg-zinc-900 flex">
                  <div className="bg-emerald-400 h-full" style={{ width: '45%' }} title="Polygon: 45%" />
                  <div className="bg-sky-400 h-full" style={{ width: '38%' }} title="Base: 38%" />
                  <div className="bg-indigo-400 h-full" style={{ width: '12%' }} title="Ethereum: 12%" />
                  <div className="bg-amber-400 h-full" style={{ width: '5%' }} title="DeFi Pools: 5%" />
                </div>

                <div className="flex flex-wrap justify-between w-full text-[8px] text-zinc-500 font-mono mt-1 pt-1 border-t border-zinc-900/60">
                  <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Polygon (45%)</span>
                  <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Base (38%)</span>
                </div>
              </div>
            </div>

            {/* NEURAL EVALUATION SUMMARY CARD */}
            <div className="bg-black/75 border border-zinc-900 rounded-lg p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-zinc-900 pb-2.5">
                <Sparkles className="h-4 w-4 text-brand-cyan animate-pulse" />
                <span className="text-[10px] font-mono font-black text-white uppercase tracking-wider block">
                  AI MAEIOUR VALUATION INDEX
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <span className="text-zinc-[400] text-[8.5px] uppercase font-bold block mb-1">Portfolio Scientific Rating</span>
                  <div className="flex gap-1.5 items-end leading-none">
                    <span className="text-xl font-black text-[#66FCF1]">{(portfolioData?.neuralEvaluation?.wisdomRating * 10 || 94.2).toFixed(1)}%</span>
                    <span className="text-[9.5px] text-zinc-500 pb-0.5">Vowel Grounding Cohesion</span>
                  </div>
                </div>

                <div>
                  <span className="text-zinc-[400] text-[8.5px] uppercase font-bold block mb-1">ASTI Classification Role</span>
                  <span className="text-amber-400 font-bold block text-[11px]">
                    {portfolioData?.neuralEvaluation?.systemClassification || "Autopoietic Sovereign Treasury Index"}
                  </span>
                </div>

                <div className="p-3 bg-zinc-950 rounded border border-zinc-900/80 leading-relaxed text-zinc-400 font-sans text-[11px] italic">
                  "{portfolioData?.neuralEvaluation?.summary || 'Analyzing wallet tokens literature...'}"
                </div>
              </div>

              {portfolioData?.neuralEvaluation?.quotaExceeded ? (
                <div className="text-[8.5px] text-amber-500/80 text-right leading-none uppercase flex items-center justify-end gap-1">
                  <span className="inline-block h-1 w-1 rounded-full bg-amber-500 animate-pulse"></span>
                  Sovereign standby indexer active (rate-limit fallback)
                </div>
              ) : portfolioData?.neuralEvaluation?.usedGemini ? (
                <div className="text-[8.5px] text-emerald-500/80 text-right leading-none uppercase">
                  Attested via Gemini 3.5 Handshake
                </div>
              ) : (
                <div className="text-[8.5px] text-zinc-750 text-right leading-none uppercase">
                  Processed locally via autopoietic matrices
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: ORIGINAL LEDGER ORDINATES & FRICTION NEUTRALIZATION */}
      {activeSubTab === 'LEDGER_ORDINATES' && (
        <div id="maeiour-equity-ledger-ordinates" className="space-y-6 anim-fade-in text-left">
          
          {/* CARDS MINT RECONCILIATIONS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-gradient-to-b from-[#0a101c] to-[#040608] border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Building2 className="h-24 w-24 text-emerald-500" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 mb-2">
                  <Building2 className="h-4.5 w-4.5" />
                  <span className="text-[9.5px] font-mono font-bold tracking-widest uppercase">Global Commons Trust</span>
                </div>
                <div className="text-2xl font-black text-white font-mono tracking-tight mt-1 mb-2 text-emerald-400">
                  <AnimatedCurrency value={vitals.commons_trust_balance} />
                </div>
              </div>
              <div className="text-[9px] text-zinc-500 uppercase flex items-center gap-2 pt-3 border-t border-zinc-950 font-mono">
                <span className="text-emerald-500">←</span> Auto-sinks derived friction neutralization yields
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#0a101c] to-[#040608] border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <TrendingDown className="h-24 w-24 text-rose-500" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-400 mb-2">
                  <TrendingDown className="h-4.5 w-4.5" />
                  <span className="text-[9.5px] font-mono font-bold tracking-widest uppercase">Ecosystem Friction Debt</span>
                </div>
                <div className="text-2xl font-black text-rose-400 font-mono tracking-tight mt-1 mb-2">
                  <AnimatedCurrency value={vitals.infrastructure_debt} />
                </div>
              </div>
              <div className="text-[9px] text-zinc-500 uppercase flex items-center gap-2 pt-3 border-t border-zinc-950 font-mono">
                <span className="text-rose-500">←</span> Active system operations debt amortization limits
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#0a101c] to-[#040608] border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Save className="h-24 w-24 text-cyan-500" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 mb-2">
                  <Save className="h-4.5 w-4.5" />
                  <span className="text-[9.5px] font-mono font-bold tracking-widest uppercase">Sovereign Node Gold Reserves</span>
                </div>
                <div className="text-2xl font-black text-cyan-400 font-mono tracking-tight mt-1 mb-2">
                  <AnimatedCurrency value={vitals.system_reserve} />
                </div>
              </div>
              <div className="text-[9px] text-zinc-500 uppercase flex items-center gap-2 pt-3 border-t border-zinc-950 font-mono">
                <span className="text-cyan-500">←</span> Staging buffer for GKE and automated VPC cloud hosting
              </div>
            </div>

          </div>

          {/* INTERACTIVE CONTROLS SECTION */}
          <div className="bg-[#0b0c10]/80 border border-zinc-900 rounded-lg p-5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-8 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              <div className="flex flex-col gap-1 min-w-[140px] font-mono">
                 <div className="text-[9.5px] text-zinc-550 uppercase font-bold tracking-widest flex items-center gap-1">
                   <Activity className="h-3 w-3 text-rose-500" /> Friction (F_c coeff)
                 </div>
                 <div className="text-xl font-black text-zinc-200">{vitals.friction_score.toFixed(1)}%</div>
              </div>

              <div className="flex flex-col gap-1 min-w-[140px] font-mono">
                 <div className="text-[9.5px] text-zinc-550 uppercase font-bold tracking-widest flex items-center gap-1">
                   <Network className="h-3 w-3 text-cyan-500" /> Quality Richness (R_ct)
                 </div>
                 <div className="text-xl font-black text-brand-cyan">{vitals.content_richness.toFixed(2)} pts</div>
              </div>

              <div className="flex flex-col gap-1 min-w-[140px] font-mono">
                 <div className="text-[9.5px] text-zinc-550 uppercase font-bold tracking-widest flex items-center gap-1">
                   <ShieldCheck className="h-3 w-3 text-amber-500" /> Dynamic Delta
                 </div>
                 <div className="text-xl font-black text-amber-400">
                   ${lastDelta > 0 ? <span className="animate-pulse">{lastDelta.toFixed(2)}</span> : "0.00"}
                 </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0 border-t md:border-t-0 md:border-l border-zinc-800 pt-4 md:pt-0 md:pl-6 font-mono text-xs">
              <button 
                type="button"
                onClick={handleOptimize}
                disabled={isOptimizing || vitals.friction_score <= 10.0}
                className={`px-5 py-3 rounded text-[11px] font-black tracking-widest uppercase transition-all duration-300 border flex items-center justify-center gap-1.5 w-full sm:w-auto cursor-pointer ${
                  isOptimizing || vitals.friction_score <= 10.0
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-650 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600/20 to-blue-500/20 border-blue-500/45 text-blue-400 hover:from-blue-600/30 hover:to-blue-500/30 hover:shadow-[0_0_12px_rgba(59,130,246,0.15)]'
                }`}
              >
                <Zap className={`h-3.5 w-3.5 ${isOptimizing ? 'animate-pulse' : ''}`} /> 
                {isOptimizing ? 'Neutralizing...' : 'Squeeze Friction'}
              </button>
              
              <button 
                type="button"
                onClick={handleReset}
                disabled={isResetting || isOptimizing}
                className="px-5 py-3 rounded text-[11px] font-black tracking-widest uppercase transition-all duration-300 border bg-zinc-950 border-zinc-800 hover:bg-zinc-900 text-zinc-300 w-full sm:w-auto flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className={`h-3.5 w-3.5 ${isResetting ? 'animate-spin' : ''}`} /> 
                {isResetting ? 'Normalizing' : 'Default Base'}
              </button>
            </div>

          </div>

          <div className="text-center text-[9.5px] text-zinc-600 uppercase tracking-wider font-mono">
            Every point of friction neutralized mints $18.50 into the equity layer.<br/>
            Balances are derived structurally from mathematical reconciliation.
          </div>

        </div>
      )}

      {/* TAB 3: MAEIOUR NODE AUTOMATION TERMINAL (CREDENTIALS) */}
      {activeSubTab === 'AUTOMATION' && (
        <div id="maeiour-node-automation-terminal" className="grid grid-cols-1 lg:grid-cols-12 gap-6 anim-fade-in text-left">
          
          {/* SECURE CREDENTIALS SETUP (5 cols) */}
          <div className="lg:col-span-5 bg-[#0b0c10]/80 border border-zinc-900 rounded-lg p-5 space-y-4">
            
            <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5">
              <span className="text-xs font-mono font-black text-white flex items-center gap-1.5 uppercase">
                <Lock className="h-4 w-4 text-[#66FCF1]" />
                1. Programmatic Wallet Custody Gateways
              </span>
              <span className="text-[8px] font-mono border border-zinc-800 px-2 py-0.5 rounded text-zinc-500">
                GCP Secret Manager Proxy
              </span>
            </div>

            <p className="text-[11.5px] font-sans leading-relaxed text-zinc-400">
              Control how the automated MAEIOUR Algorithm handles blockchain custody. Your private wallet actions can be driven by secure non-custodial signer vaults or delegated smart accounts.
            </p>

            {/* TOGGLE OPTIONS */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-black rounded border border-zinc-900 text-[10.5px]">
              <button
                type="button"
                onClick={() => setCustodyType('NON_CUSTODIAL')}
                className={`py-2 rounded font-black font-mono transition text-center cursor-pointer ${custodyType === 'NON_CUSTODIAL' ? 'bg-zinc-900 text-[#66FCF1] border border-zinc-800/80 shadow' : 'text-zinc-500 hover:text-white'}`}
              >
                🔒 NON-CUSTODIAL (DEV PRIVATE SIGNER)
              </button>
              <button
                type="button"
                onClick={() => setCustodyType('ACCOUNT_ABSTRACTION')}
                className={`py-2 rounded font-black font-mono transition text-center cursor-pointer ${custodyType === 'ACCOUNT_ABSTRACTION' ? 'bg-zinc-900 text-[#66FCF1] border border-zinc-800/80 shadow' : 'text-zinc-500 hover:text-white'}`}
              >
                🌐 EMBEDDED SMART (ERC-4337 WAAS)
              </button>
            </div>

            {/* CREDENTIALS FORM SECURE */}
            <form onSubmit={handleSaveSecurities} className="space-y-4 pt-1 font-mono text-xs">
              
              <div className="space-y-2">
                <label className="block text-zinc-350 font-bold uppercase text-[9px]">RPC Provider Gateway URL ({portfolioData?.walletAddress ? 'Polygon PoS' : 'Base Protocol'})</label>
                <input
                  type="text"
                  value={rpcUrl}
                  onChange={(e) => setRpcUrl(e.target.value)}
                  className="w-full bg-black border border-zinc-850 text-zinc-300 p-2 text-[10.5px] font-mono rounded focus:outline-none focus:border-brand-cyan"
                />
              </div>

              {custodyType === 'NON_CUSTODIAL' ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-zinc-350 font-bold uppercase text-[9px]">Developer Private Key (Ethers.js signer)</label>
                    <span className="text-[8px] text-zinc-600">Masked Secure</span>
                  </div>
                  <input
                    type="password"
                    value={privateKeyMasked}
                    onChange={(e) => setPrivateKeyMasked(e.target.value)}
                    className="w-full bg-black border border-[#1f2833] text-brand-cyan tracking-widest p-2 text-[10.5px] font-mono rounded focus:outline-none focus:border-brand-cyan"
                  />
                  <span className="text-[8.5px] text-zinc-500 leading-snug block mt-1">
                    ✔ Safe validation: Injected through Google Cloud Secret Manager for Cloud Run environment container.
                  </span>
                </div>
              ) : (
                <div className="p-3 bg-zinc-950/90 rounded border border-zinc-900 space-y-1.5 leading-snug text-[10px] text-zinc-400">
                  <span className="text-brand-teal text-[10px] font-black uppercase text-brand-teal block">🛰 Privy & Account Abstraction Layer Active</span>
                  <p className="font-sans leading-relaxed">
                    Embedded smart contracts (ERC-4337 Proxy) automatically sponsor user gas fees and compound staking rewards into the Commons Trust using social credentials.
                  </p>
                  <div className="pt-1 flex gap-2">
                    <span className="bg-[#1f2833]/50 px-2 py-0.5 rounded text-white border border-zinc-900 text-[9px]">Gas Sponsoring: Active</span>
                    <span className="bg-[#1f2833]/50 px-2 py-0.5 rounded text-white border border-zinc-900 text-[9px]">WaaS Gateway: Privy SDK</span>
                  </div>
                </div>
              )}

              {/* AUTOMATION CHECKBOX PARAMETERS */}
              <div className="pt-2 border-t border-zinc-900 space-y-2.5">
                <span className="text-[9px] uppercase font-black text-zinc-500 block">MAEIOUR Rule Parameters</span>
                
                <label className="flex items-center gap-2 text-[10px] text-zinc-350 select-none cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={gasSponsorshipEnabled}
                    onChange={(e) => setGasSponsorshipEnabled(e.target.checked)}
                    className="bg-black text-brand-cyan border-zinc-800 rounded focus:ring-0 focus:ring-offset-0 focus:outline-none"
                  />
                  <span>Sponsor gas fees for .aeiou domain claims (Polygon)</span>
                </label>

                <label className="flex items-center gap-2 text-[10px] text-zinc-350 select-none cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={directCompoundingEnabled}
                    onChange={(e) => setDirectCompoundingEnabled(e.target.checked)}
                    className="bg-black text-brand-cyan border-zinc-800 rounded focus:ring-0 focus:ring-offset-0 focus:outline-none"
                  />
                  <span>Compound Freename yields directly onto Commons Pool</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSavingSecurities}
                className="w-full bg-brand-cyan text-zinc-950 hover:bg-[#4be3d6] font-mono text-[10.5px] font-black uppercase tracking-wider py-2.5 rounded transition duration-200 cursor-pointer disabled:bg-zinc-800 disabled:text-zinc-550 flex items-center justify-center gap-1.5 shadow"
              >
                {isSavingSecurities ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  'Commit Gateway Credentials'
                )}
              </button>

            </form>
          </div>

          {/* REALTIME SYSTEM TRIGGERS & BLOCKCHAIN TRANSACTION LOGGER (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-950/90 border border-zinc-900 rounded-lg p-5 flex flex-col justify-between space-y-4">
            
            <div className="space-y-4 flex-1">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5">
                <span className="text-xs font-mono font-black text-white flex items-center gap-1.5 uppercase">
                  <Cpu className="h-4.5 w-4.5 text-brand-cyan animate-pulse" />
                  2. Web3 Node Operations Terminal (MAEIOUR Algorithm Actions)
                </span>
                <span className="text-[8px] font-mono bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 px-2.5 py-0.5 rounded font-black uppercase">
                  Engine active
                </span>
              </div>

              {/* LOGS terminal wrapper */}
              <div className="bg-black/95 border border-zinc-900 p-3.5 rounded text-[10px] text-zinc-350 font-mono space-y-3 h-[280px] overflow-y-auto scrollbar-none select-all relative">
                <div className="sticky top-0 bg-black/90 p-1 border-b border-zinc-900/40 text-[9px] text-[#A5AFB8] font-bold flex justify-between uppercase">
                  <span>LOG DETAILS</span>
                  <span>EVM CONTRACT STATUS</span>
                </div>
                
                {portfolioData?.transactionLogs?.map((log: any, logIdx: number) => (
                  <div key={logIdx} className="border-b border-zinc-950 pb-2.5 space-y-1 text-zinc-400 break-all select-all font-mono">
                    <div className="flex justify-between items-baseline gap-2">
                      <strong className="text-brand-cyan text-[10.5px]">{log.eventMsg}</strong>
                      <span className="text-emerald-400 font-extrabold text-[8.5px] shrink-0 border border-emerald-500/35 bg-emerald-500/5 px-2 py-0.5 rounded">
                        {log.status}
                      </span>
                    </div>

                    <div className="text-[9px] flex flex-col sm:flex-row sm:justify-between text-zinc-550 leading-relaxed font-mono">
                      <span>Tx: {log.txHash}</span>
                      <span>Sponsor fee: {log.gasSponsorEth} ETH</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INTEGRATED ECOSYSTEM ALIGNMENT STATUS SLIDER */}
            <div className="bg-black border border-zinc-900 p-4 rounded-lg flex flex-col justify-center space-y-2 font-mono text-xs max-h-36">
              <div className="flex justify-between text-zinc-400 text-[10.5px] font-bold">
                <span>Vowel Accumulation Index:</span>
                <span className="text-brand-cyan">1.84x Coeff (Sovereign Level)</span>
              </div>
              <p className="font-sans leading-relaxed text-[11px] text-zinc-550">
                The MAEIOUR Algorithm automatically reroutes physical-layer friction fees into low-gas Polygon pools, ensuring continuous capital backing of autopoietic vowel marks.
              </p>
            </div>

          </div>

        </div>
      )}

      {/* TAB 4: WISDOM SYNTHESIS LITERARY CERTIFICATE GENERATOR */}
      {activeSubTab === 'WISDOM_SYNTHESIS' && (
        <div id="maeiour-wisdom-synthesis-certificate" className="grid grid-cols-1 lg:grid-cols-12 gap-6 anim-fade-in text-left">
          
          {/* SEARCH TRIGGER SIDE PANEL (4 cols) */}
          <div className="lg:col-span-4 bg-[#0b0c10]/80 border border-zinc-900 rounded-lg p-5 flex flex-col justify-between shadow-lg space-y-5">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5">
                <span className="text-xs font-mono font-black text-white flex items-center gap-1.5 uppercase">
                  <FileSignature className="h-4 w-4 text-brand-cyan" />
                  Wisdom Synthesizer
                </span>
                <span className="text-[8px] font-mono border border-zinc-800 px-2 rounded text-zinc-550 uppercase">
                  Neural Anchor
                </span>
              </div>

              <p className="text-[11.5px] font-sans leading-relaxed text-zinc-400">
                Compile dynamic vowel-form wisdom words onto the blockchain. The neural compilation assesses frequency spectra for each unit letters, issuing custom staking certifications linked to the MAEIOUR treasury registry.
              </p>

              {/* INPUT FORM WORD */}
              <form onSubmit={handleWisdomSynthesis} className="space-y-3 font-mono text-xs">
                <div className="space-y-1.5">
                  <label className="block text-zinc-350 font-bold uppercase text-[9px]">Target Vowel-Form Concept</label>
                  <input
                    type="text"
                    value={wisdomInputWord}
                    onChange={(e) => setWisdomInputWord(e.target.value.toLowerCase().trim().replace(/[^a-z0-9-]/g, ''))}
                    placeholder="e.g. autopoietic, resonance..."
                    className="w-full bg-black border border-zinc-850 p-2 text-zinc-100 font-mono text-xs rounded focus:outline-none focus:border-brand-cyan"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isCompilingWisdom}
                  className="w-full bg-brand-cyan text-zinc-950 hover:bg-[#4be3d6] font-bold text-xs uppercase p-2.5 rounded cursor-pointer transition flex items-center justify-center gap-1.5 shrink-0"
                >
                  {isCompilingWisdom ? (
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    'Compile Wisdom Certificate'
                  )}
                </button>
              </form>
            </div>

            <div className="bg-zinc-950 p-3 rounded border border-zinc-900 leading-relaxed text-[10px] text-zinc-500 font-mono">
              💡 <strong className="text-zinc-[400] font-bold uppercase block mb-1">MCTS Vowel Grounding Rule</strong>
              The compiler verifies that consonant weight does not overwhelm vowel-harmonic frequencies, stabilizing APY ratios before committing gas fees on Polygon PoS.
            </div>
          </div>

          {/* MAIN CERTIFICATE DISPLAY PANEL (8 cols) */}
          <div className="lg:col-span-8 bg-black/90 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-2xl relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
            
            <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
              <span className="text-xs font-mono font-black text-white flex items-center gap-1.5 uppercase">
                <FileText className="h-4.5 w-4.5 text-amber-400" />
                MAEIOUR Dynamic Sovereign Financial Attestation
              </span>
              <span className="text-[8px] font-mono text-zinc-550">Attestation Standard v1.0b</span>
            </div>

            {/* DYNAMIC CASE: PLACEHOLDER OR COMPILED CERT */}
            {wisdomCertificate || portfolioData?.neuralEvaluation ? (
              <div className="space-y-4 anim-fade-in font-mono text-xs">
                
                {/* STYLISH GOLD AND CYAN BORDERED CERTIFICATE FRAME */}
                <div className="bg-zinc-950 border border-brand-teal/20 rounded p-5 space-y-4 select-all text-[11px] leading-relaxed relative">
                  <div className="absolute top-2 right-2 bg-brand-cyan/15 border border-brand-cyan/25 rounded px-2 py-0.5 text-[8.5px] font-bold text-[#66FCF1] uppercase">
                    Attestation: {wisdomCertificate?.stakingContractToken ? 'COMPILED' : 'PRIMARY GENESIS'}
                  </div>

                  {/* Header metadata */}
                  <div className="space-y-1 pb-3 border-b border-zinc-900 leading-none">
                    <span className="text-zinc-550 uppercase text-[8.5px] font-bold block">SOVEREIGN NAMESPACE ATTESTATION</span>
                    <strong className="text-white text-sm select-all">
                      {wisdomCertificate?.domain || `${wisdomInputWord}.aeiou`}
                    </strong>
                    <p className="text-[10px] text-zinc-400 pt-1 font-sans">
                      Verified under cryptographic EVM proxies for the operator account.
                    </p>
                  </div>

                  {/* Literary Origin evaluation summary */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-extrabold block">Cosmological Synthesis Summary</span>
                    <p className="text-zinc-300 font-sans italic bg-black/50 p-3 rounded border border-zinc-900 select-all text-[11.5px] leading-relaxed">
                      "{wisdomCertificate?.wordLiteratureAnalysis?.originAnalysis || portfolioData?.neuralEvaluation?.summary || 'Primary blockchain treasury compilation. Resolves physical layer friction metrics and grounds intellectual capital models.'}"
                    </p>
                  </div>

                  {/* Numeric indices */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-zinc-900 pt-3 leading-snug">
                    <div>
                      <span className="text-[8.5px] uppercase font-bold text-zinc-550">Linguistic Cohesion Coeff</span>
                      <div className="text-sm font-black text-emerald-400">
                        {(wisdomCertificate?.wordLiteratureAnalysis?.synergicConsensusCoef || 0.85).toFixed(2)}x
                      </div>
                    </div>
                    <div>
                      <span className="text-[8.5px] uppercase font-bold text-zinc-550">Dynamic Staking APY</span>
                      <div className="text-sm font-black text-brand-cyan">
                        {wisdomCertificate ? `${(8.5 + (wisdomCertificate.wordLiteratureAnalysis?.synergicConsensusCoef * 15)).toFixed(1)}%` : "18.40%"}
                      </div>
                    </div>
                    <div>
                      <span className="text-[8.5px] uppercase font-bold text-zinc-550">Mint Receipt Voucher</span>
                      <div className="text-[10px] font-black text-[#66FCF1] break-all truncate">
                        {wisdomCertificate?.stakingContractToken || "st_aeiou_primary_184592"}
                      </div>
                    </div>
                  </div>

                  {/* Vowel Marks letter analyses */}
                  {wisdomCertificate?.wordLiteratureAnalysis?.units && (
                    <div className="space-y-2 pt-2 border-t border-zinc-900">
                      <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-extrabold block">Unit Marks Structural Alignment Roles</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-32 overflow-y-auto scrollbar-none pr-1">
                        {wisdomCertificate.wordLiteratureAnalysis.units.map((u: any, uIdx: number) => (
                          <div key={uIdx} className="bg-black/70 p-2 rounded border border-zinc-900 text-[10px] leading-relaxed">
                            <div className="flex justify-between">
                              <span className="text-brand-cyan uppercase font-bold">Mark "{u.unit}"</span>
                              <span className="text-[8px] text-zinc-500 capitalize">{u.classification}</span>
                            </div>
                            <div className="text-[9px] text-[#A5AFB8]">{u.metaphysicalFrequency} • {u.role}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-[9px] text-zinc-650 pt-2 border-t border-zinc-900/60 font-mono">
                    <span>Block Signature: {wisdomCertificate?.txHash || "0xefab298dcba01ffd2a4209"}</span>
                    <span>Stamped: {wisdomCertificate?.timestamp || new Date().toUTCString()}</span>
                  </div>

                </div>

                {/* COPY EXPORT ACTIONS */}
                <div className="flex gap-2 justify-end text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => {
                      const text = JSON.stringify(wisdomCertificate || portfolioData?.neuralEvaluation, null, 2);
                      navigator.clipboard.writeText(text);
                      alert("Attestation payload standard JSON copied to clipboard!");
                    }}
                    className="px-3.5 py-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 rounded cursor-pointer transition uppercase text-[10.5px] font-bold"
                  >
                    Copy Attestation JSON Payload
                  </button>
                </div>

              </div>
            ) : (
              <div className="py-24 flex flex-col items-center justify-center font-mono text-zinc-500 space-y-2 text-center">
                <BookmarkCheck className="h-10 w-10 text-zinc-700 animate-pulse" />
                <span>Enter a dynamic vowel word in the Synthesizer panel...</span>
              </div>
            )}

          </div>

        </div>
      )}

      {/* TAB 5: MAEIOUR A-Z INTERCONNECTEDNESS LEXICON EXPLORER */}
      {activeSubTab === 'LEXICON' && (
        <div id="maeiour-lexicon-ordinates" className="space-y-6 anim-fade-in text-left">
          
          {/* HEADER EXPLANATION OF INTERCONNECTEDNESS */}
          <section className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
            <div className="space-y-1.5 max-w-3xl">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#66FCF1] bg-[#66FCF1]/10 px-2 py-0.5 rounded border border-[#66FCF1]/20">
                MAEIOUR ACROSYNTACTIC NUCLEUS MAP
              </span>
              <h3 className="text-sm font-black text-white hover:text-brand-cyan transition uppercase font-mono tracking-tight flex items-center gap-2">
                <Globe2 className="h-4.5 w-4.5 text-brand-cyan" />
                Interconnectedness Lexicon & Sovereign City Blueprint
              </h3>
              <p className="text-[11.5px] font-sans leading-relaxed text-zinc-400">
                Explore the twenty-six elemental vectors comprising the <strong className="text-white">MAEIOUR</strong> sustainable development framework. Highlight any term to follow its structural neural paths connecting ethics, technologies, conservation, and urban space optimization.
              </p>
            </div>
            <div className="shrink-0 bg-[#66FCF1]/10 px-3 py-1.5 rounded border border-[#66FCF1]/20 font-mono text-[9px] text-[#66FCF1] text-right">
              <span>ACTIVE SYSTEM SYNERGY COEFF</span>
              <strong className="block text-sm font-black text-white">0.962</strong>
            </div>
          </section>

          {/* MAIN ALPHABET EXPLORER GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* LEFT: ALPHABET SIDEBAR KEYPAD (5 columns) */}
            <div className="lg:col-span-5 bg-black/75 border border-zinc-900 rounded-lg p-5 space-y-4">
              <span className="text-xs font-mono font-black text-white block uppercase tracking-wider border-b border-zinc-900 pb-2">
                Select Concept Vector (A-Z)
              </span>

              {/* A-Z KEYPAD GLOWING BOX */}
              <div className="grid grid-cols-6 sm:grid-cols-7 md:grid-cols-9 lg:grid-cols-6 xl:grid-cols-7 gap-1.5">
                {Object.keys(MAEI_AZ_DICTIONARY).map((letter) => {
                  const item = MAEI_AZ_DICTIONARY[letter];
                  const isActive = selectedLetter === letter;
                  
                  let catColor = "border-zinc-850 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-white";
                  if (isActive) {
                    catColor = "border-brand-cyan/60 bg-brand-cyan/15 text-[#66FCF1] font-black";
                  }

                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => setSelectedLetter(letter)}
                      className={`h-11 rounded border text-[13px] font-mono transition duration-150 flex flex-col justify-center items-center cursor-pointer ${catColor}`}
                    >
                      <span className="leading-none text-base font-bold">{letter}</span>
                      <span className="text-[7.5px] leading-tight truncate max-w-full px-0.5 uppercase opacity-65">
                        {item.term.slice(0, 3)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* CURRENT CHOSEN TERM CARD */}
              {(() => {
                const termItem = MAEI_AZ_DICTIONARY[selectedLetter];
                if (!termItem) return null;
                
                let badgeStyle = "bg-[#1f2833]/50 text-zinc-300 border border-zinc-900";
                if (termItem.category === 'SOCIAL_JUSTICE') badgeStyle = "bg-rose-500/10 text-rose-400 border-rose-500/25";
                if (termItem.category === 'ENVIRONMENT') badgeStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/25";
                if (termItem.category === 'TECHNOLOGY') badgeStyle = "bg-sky-500/10 text-sky-400 border-sky-550/25";
                if (termItem.category === 'ECONOMICS') badgeStyle = "bg-yellow-500/10 text-yellow-500 border-yellow-500/25";
                if (termItem.category === 'EDUCATION') badgeStyle = "bg-indigo-500/10 text-indigo-400 border-indigo-500/25";
                if (termItem.category === 'GOVERNANCE') badgeStyle = "bg-cyan-500/10 text-cyan-400 border-cyan-550/25";

                return (
                  <div className="bg-zinc-950/80 p-4 border border-zinc-900 rounded space-y-4 anim-fade-in">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#66FCF1]">VECTOR {termItem.letter}</span>
                        <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded capitalize ${badgeStyle}`}>{termItem.category.replace('_', ' ').toLowerCase()}</span>
                      </div>
                      <strong className="text-white text-base font-black tracking-tight">{termItem.term}</strong>
                    </div>

                    <p className="text-[11.5px] font-sans leading-relaxed text-zinc-350">
                      {termItem.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[9.5px] font-mono leading-none border-t border-zinc-900/60 pt-3">
                      <div>
                        <span className="text-zinc-500 font-bold block uppercase pb-1">EIP Rating</span>
                        <span className="text-white font-bold">98.4% Harmonized</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 font-bold block uppercase pb-1">Yield Potential</span>
                        <span className="text-[#66FCF1] font-bold">+$18.50 per index</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

            </div>

            {/* RIGHT: DYNAMIC NEXUS RELATIONSHIP CARD & BLUEPRINT (7 columns) */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              {/* INTERCONNECTED MAP GRAPH PLOTS */}
              <div className="bg-black/75 border border-zinc-900 rounded-lg p-5 space-y-3">
                <span className="text-xs font-mono font-black text-white block uppercase tracking-wider flex items-center gap-1.5">
                  <Network className="h-4.5 w-4.5 text-[#66FCF1]" />
                  Ecosystem Interconnectedness Nexus Paths
                </span>

                {(() => {
                  const termItem = MAEI_AZ_DICTIONARY[selectedLetter];
                  if (!termItem) return null;

                  return (
                    <div className="space-y-4 font-mono text-xs">
                      <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                        The key variable <strong className="text-white">"{termItem.term}"</strong> is programmatically interconnected with these indices. Choose any node to explore its synergy map:
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {termItem.interconnections.map((conn, cIdx) => (
                          <div 
                            key={cIdx}
                            onClick={() => setSelectedLetter(conn.targetLetter)}
                            className="bg-zinc-950/95 border border-zinc-900 hover:border-[#66FCF1]/50 rounded p-3.5 cursor-pointer transition flex flex-col text-left group hover:bg-black/50"
                          >
                            <div className="flex justify-between items-center mb-1 font-mono">
                              <span className="text-[11px] font-bold text-white group-hover:text-[#66FCF1] transition">
                                → Intersects {conn.targetLetter}
                              </span>
                              <span className="text-[7.5px] bg-[#66FCF1]/10 text-[#66FCF1] px-1.5 py-0.5 rounded font-black uppercase">
                                Node link
                              </span>
                            </div>
                            <span className="text-[10px] text-[#A5AFB8] font-bold block pb-1.5">{conn.termName}</span>
                            <p className="text-[10.5px] text-zinc-450 leading-relaxed font-sans">
                              {conn.relationText}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* ANTI-CRIMINALIZATION BLUEPRINT EXPLAINED */}
              <div className="bg-[#0b0c10]/95 border border-[#1f2833] rounded-lg p-5 space-y-4">
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-900 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-brand-cyan">
                      MAEIOUR SOCIAL POLICY & DE-ESCALATION
                    </span>
                    <strong className="text-white text-xs block uppercase font-mono tracking-tight flex items-center gap-1.5">
                      <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                      Anti-Criminalization & Restorative Blueprint
                    </strong>
                  </div>
                  
                  {/* ARM SWITCH BUTTON */}
                  <div className="flex items-center gap-2 mt-1 sm:mt-0">
                    <span className="text-[8.5px] text-zinc-500 uppercase font-bold">IoT Sensors:</span>
                    <button
                      type="button"
                      onClick={() => setSmartSensorsArmed(!smartSensorsArmed)}
                      className={`px-2 py-1 rounded text-[9.5px] font-mono uppercase font-black transition cursor-pointer ${
                        smartSensorsArmed 
                          ? 'bg-emerald-500/15 border border-emerald-500/25 text-emerald-400' 
                          : 'bg-zinc-900 border border-zinc-850 text-zinc-500'
                      }`}
                    >
                      {smartSensorsArmed ? '● Live Armed' : '○ Standby'}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] font-sans leading-relaxed text-zinc-400">
                  By converging social justice, environmental stewardship, and advanced data-driven monitoring, MAEIOUR cities prevent crime by addressing socioeconomic motivators.
                </p>

                {/* GRAPH AND STATS SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center border-b border-zinc-900/40 pb-3.5">
                  <div className="bg-zinc-950 p-2.5 rounded border border-zinc-900/60 font-mono">
                    <span className="text-[8.5px] text-zinc-500 block uppercase font-bold">Safety Trust Index</span>
                    <span className="text-xs font-black text-emerald-400 block pt-1">94.20% Core Rating</span>
                  </div>
                  <div className="bg-zinc-950 p-2.5 rounded border border-zinc-900/60 font-mono">
                    <span className="text-[8.5px] text-zinc-500 block uppercase font-bold">Amortized Recidivism</span>
                    <span className="text-xs font-black text-[#66FCF1] block pt-1">-74.00% Police Dip</span>
                  </div>
                  <div className="bg-zinc-950 p-2.5 rounded border border-zinc-900/60 font-mono">
                    <span className="text-[8.5px] text-zinc-500 block uppercase font-bold">Park Occupancy</span>
                    <span className="text-xs font-black text-amber-400 block pt-1">{parkOccupancy}% Active Nodes</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs">
                  
                  {/* PILLARS SUMMARY (8 col) */}
                  <div className="md:col-span-8 flex flex-col gap-2.5">
                    
                    {/* PILLAR 1 */}
                    <div className="p-3 bg-zinc-950/80 rounded border border-zinc-900 text-[11px] space-y-1">
                      <strong className="text-white text-[11.5px] block font-mono">🌲 Smart Sensor Green Spaces</strong>
                      <p className="font-sans leading-relaxed text-zinc-400">
                        Equipping public parks with respectful IoT sensors for real-time occupancy and environmental metrics. Fosters community well-being while ensuring early alert monitoring without intrusive policing.
                      </p>
                    </div>

                    {/* PILLAR 2 */}
                    <div className="p-3 bg-zinc-950/80 rounded border border-zinc-950 text-[11px] space-y-1">
                      <strong className="text-[#66FCF1] text-[11.5px] block font-mono">🏡 Socioeconomic Wellness Corridors</strong>
                      <p className="font-sans leading-relaxed text-zinc-400">
                        Replacing penal cages with dynamic social assets: guaranteeing affordable housing allowances, cooperative trade placements, and quality educational registers.
                      </p>
                    </div>

                    {/* PILLAR 3 */}
                    <div className="p-3 bg-zinc-950/80 rounded border border-zinc-900 text-[11px] space-y-1">
                      <strong className="text-amber-400 text-[11.5px] block font-mono">🤝 Restorative Community Circles</strong>
                      <p className="font-sans leading-relaxed text-zinc-400">
                        Pioneering community-based restorative justice forums to address grievances, build civilian-service mutual trust, and optimize emergency dispatch patterns in real-time.
                      </p>
                    </div>

                  </div>

                  {/* SUB CONSOLE FOR SMART IoT SIMULATOR (4 col) */}
                  <div className="md:col-span-4 bg-black border border-zinc-900 p-3 rounded flex flex-col justify-between h-auto gap-3">
                    <div className="space-y-1.5 flex-1">
                      <span className="text-[8px] text-zinc-500 font-bold block uppercase tracking-wider">Park IoT Console Logs</span>
                      
                      <div className="space-y-2 h-[155px] overflow-y-auto font-mono text-[9px] text-[#A5AFB8] leading-tight select-all">
                        {smartSensorsArmed ? (
                          sensorLogs.map((logStr, lIdx) => (
                            <div key={lIdx} className="border-b border-zinc-950 pb-1.5 break-all">
                              <span className="text-[#66FCF1] font-bold">»</span> {logStr}
                            </div>
                          ))
                        ) : (
                          <div className="py-12 text-zinc-650 text-center select-none uppercase">
                            Console muted (sensors standby)
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!smartSensorsArmed) {
                          alert("Arm the smart IoT sensors first!");
                          return;
                        }
                        const newTriggers = [
                          "EIP Routing check: System load optimal in Sector 3",
                          "IoT Node #18: Natural acoustic balance checked (42dB)",
                          "Commons Trust: Direct housing subsidy allocated to Block 9",
                          "Smart Park Sensor: Water table aquifer moisture high (84%)",
                          "Dispatched Green Energy: Solar microgrid battery standard (99%)"
                        ];
                        const randomLog = newTriggers[Math.floor(Math.random() * newTriggers.length)];
                        setSensorLogs(prev => [randomLog, ...prev.slice(0, 3)]);
                        setParkOccupancy(prev => Math.min(100, Math.max(20, prev + Math.floor(Math.random() * 5) - 2)));
                      }}
                      className="w-full py-1.5 bg-[#66FCF1]/10 hover:bg-[#66FCF1]/20 border border-[#66FCF1]/30 text-[#66FCF1] rounded font-mono text-[9px] uppercase font-black cursor-pointer transition tracking-wide text-center"
                    >
                      Trigger IoT Event
                    </button>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

// ==========================================
// MAEIOUR A-Z DIRECTORY INTERCONNECTED DICTIONARY
// ==========================================
interface LexiconItem {
  letter: string;
  term: string;
  category: 'ENVIRONMENT' | 'TECHNOLOGY' | 'SOCIAL_JUSTICE' | 'ECONOMICS' | 'EDUCATION' | 'GOVERNANCE';
  description: string;
  interconnections: { targetLetter: string; termName: string; relationText: string }[];
}

const MAEI_AZ_DICTIONARY: Record<string, LexiconItem> = {
  A: {
    letter: 'A',
    term: 'Anti Criminalization',
    category: 'SOCIAL_JUSTICE',
    description: 'Fosters inclusive, technologically integrated urban environments that address the root causes of crime through innovative social architectures, policy reform, and restorative community models.',
    interconnections: [
      { targetLetter: 'M', termName: 'Multi-disciplinary Approach', relationText: 'Collaborating between law enforcement, social work, and psychology to promote proactive rehabilitation rather than primitive punishment.' },
      { targetLetter: 'E', termName: 'Economy of Ethics', relationText: 'Incorporates ethical business models, fairness, equality, and proportionality to ensure just development outcomes for all citizens.' },
      { targetLetter: 'I', termName: 'Inclusivity Ecosystems', relationText: 'Considering the lived experiences of marginalized communities to alleviate systemic legal biases under equitable legal rails.' },
      { targetLetter: 'O', termName: 'Opalescent Adaptability', relationText: 'Optimizes governance resource allocation by diverting individuals away from jails and toward healing-centered programs.' },
      { targetLetter: 'U', termName: 'Urban Planning Frameworks', relationText: 'Intersecting with smart public spaces, neighborhood parks, and social architectures to naturalize crime-prevention corridors.' },
      { targetLetter: 'R', termName: 'Resilience Networks', relationText: 'Building self-repairing community structures by reinforcing the underlying economic and social wellness.' }
    ]
  },
  B: {
    letter: 'B',
    term: 'Blockchain Ledgering',
    category: 'TECHNOLOGY',
    description: 'Distributed ledger technology that can enable transparent and secure information sharing across sectors, enhancing the efficiency of supply chains, financial transactions, and trust infrastructure.',
    interconnections: [
      { targetLetter: 'E', termName: 'Economy of Ethics', relationText: 'Creates zero-friction transaction frameworks that support micro-payments in peer-to-peer decentralized networks.' },
      { targetLetter: 'G', termName: 'Governance', relationText: 'Guarantees unalterable, honest records for community voting, civic registers, and environmental credits.' }
    ]
  },
  C: {
    letter: 'C',
    term: 'Climate Change Mitigations',
    category: 'ENVIRONMENT',
    description: 'Interconnected with social equity, public health, urban planning, and economic development, as sustainable practices and renewability are crucial for mitigating carbon impacts.',
    interconnections: [
      { targetLetter: 'S', termName: 'Sustainability of Materials', relationText: 'Spurs long-term viability by enforcing strict circular-material metrics in regional production and supply.' },
      { targetLetter: 'N', termName: 'Nature Conservation Enclaves', relationText: 'Maintains biodiverse species sanctuaries and natural tree canopies directly reducing urban ambient heat indexes.' }
    ]
  },
  D: {
    letter: 'D',
    term: 'Data Science Analytics',
    category: 'TECHNOLOGY',
    description: 'Analytical tools, machine learning pipelines, and statistics methods that can inform evidence-based decision-making in healthcare, education, and environmental system optimization.',
    interconnections: [
      { targetLetter: 'T', termName: 'Technology for Humanity', relationText: 'Deploys advanced machine learning models that detect resource distribution bottlenecks before they trigger civic strain.' },
      { targetLetter: 'P', termName: 'Public Health Integrity', relationText: 'Tracks air quality indexes, particulate matter, and urban wellness factors to preemptively support clinic allocation.' }
    ]
  },
  E: {
    letter: 'E',
    term: 'Economy of Ethics',
    category: 'ECONOMICS',
    description: 'Intertwined with ethics, inclusivity, values, and smart planning, as non-extractive business models, inclusive economic opportunities, and well-designed spaces promote truly sustainable development.',
    interconnections: [
      { targetLetter: 'V', termName: 'Values Alignment Standards', relationText: 'Roots community credit formulations in qualitative wellness results rather than standard speculative currency margins.' },
      { targetLetter: 'J', termName: 'Job Markets & Cooperatives', relationText: 'Establishes sustainable cooperative labor networks where workers retain direct equity of their productive output.' }
    ]
  },
  F: {
    letter: 'F',
    term: 'Future of Work',
    category: 'SOCIAL_JUSTICE',
    description: 'The transition of employment via automated tools, robotics, and generative systems, requiring extreme learning adaptability, life-long mentoring, and highly inclusive workplace policies.',
    interconnections: [
      { targetLetter: 'Q', termName: 'Quality Education Standards', relationText: 'Requires adaptive learning pathways and skill development to match rapid automation patterns.' },
      { targetLetter: 'T', termName: 'Technology for Humanity', relationText: 'Positions machine learning and robotics as supportive enhancements to human worker mastery rather than cheap replacement threats.' }
    ]
  },
  G: {
    letter: 'G',
    term: 'Governance of Staked Trust',
    category: 'GOVERNANCE',
    description: 'Ethical, representative, and transparent civic decision-making using decentralized systems, ensuring municipal resilience and active citizen voice.',
    interconnections: [
      { targetLetter: 'V', termName: 'Values Alignment Standards', relationText: 'Maintains regulatory feedback systems that automatically adjust based on qualitative community feedback.' }
    ]
  },
  H: {
    letter: 'H',
    term: 'Healthcare Sovereignty',
    category: 'SOCIAL_JUSTICE',
    description: 'Integrating advanced data analytics, personalized preventative care, nutrition security, and ethical equity to ensure improved and non-biased public medicine.',
    interconnections: [
      { targetLetter: 'D', termName: 'Data Science Analytics', relationText: 'Applies cryptographic calculations on local devices to extract medical advice without revealing private on-chain records.' }
    ]
  },
  I: {
    letter: 'I',
    term: 'Inclusivity Ecosystems',
    category: 'SOCIAL_JUSTICE',
    description: 'Ensuring highly diverse voices are directly engaged in decision-making processes across sectors, from cooperative business development to open urban landscaping.',
    interconnections: [
      { targetLetter: 'V', termName: 'Values Alignment Standards', relationText: 'Ensures municipal budgeting priorities target marginalized communities first.' }
    ]
  },
  J: {
    letter: 'J',
    term: 'Job Markets & Cooperatives',
    category: 'ECONOMICS',
    description: 'Evolving work environments adapting to automated tools, giving rise to localized peer-clearing microeconomies, digital craft guilds, and smart labor alliances.',
    interconnections: [
      { targetLetter: 'E', termName: 'Economy of Ethics', relationText: 'Establishes community emergency cash allocations during major tech transition cycles.' }
    ]
  },
  K: {
    letter: 'K',
    term: 'Knowledge Sharing Networks',
    category: 'EDUCATION',
    description: 'Cross-sector collaboration, open-source technology standards, and open publications that foster massive societal resource optimization.',
    interconnections: [
      { targetLetter: 'M', termName: 'Multi-Disciplinary Synthesis', relationText: 'Combines academic ecology research with civil planning code to accelerate city thermal relief programs.' }
    ]
  },
  L: {
    letter: 'L',
    term: 'Learning Opportunities',
    category: 'EDUCATION',
    description: 'Pervasive and democratic access to high-tier educational tools, physical maker academies, and social training platforms, promoting continuous growth.',
    interconnections: [
      { targetLetter: 'Q', termName: 'Quality Education Standards', relationText: 'Alters standard classroom styles into self-routed, curiosity-driven research guilds.' }
    ]
  },
  M: {
    letter: 'M',
    term: 'Multi-Disciplinary Synthesis',
    category: 'GOVERNANCE',
    description: 'Integrating sociology, ecological science, software engineering, and community-level action to address compound challenges in urban spaces.',
    interconnections: [
      { targetLetter: 'U', termName: 'Urban Planning Frameworks', relationText: 'Directs ecological and thermal satellite measurements into zone blueprint modifications.' }
    ]
  },
  N: {
    letter: 'N',
    term: 'Nature Conservation Enclaves',
    category: 'ENVIRONMENT',
    description: 'Protecting and restoring wetlands, biodiverse forest pockets, and local animal migratory systems, which are key for mitigating extreme heat.',
    interconnections: [
      { targetLetter: 'C', termName: 'Climate Change Mitigations', relationText: 'Absorbs carbon pollution in local soil grids while naturalizing concrete city runoff pathways.' }
    ]
  },
  O: {
    letter: 'O',
    term: 'Opalescent Adaptability',
    category: 'GOVERNANCE',
    description: 'Instilling fluid resilience and programmatic agility in community regulations, enabling systems to pivot during dynamic anomalies.',
    interconnections: [
      { targetLetter: 'R', termName: 'Resilience Networks', relationText: 'Enables quick switching of public utility routing when localized weather shock damage occurs.' }
    ]
  },
  P: {
    letter: 'P',
    term: 'Public Health Integrity',
    category: 'SOCIAL_JUSTICE',
    description: 'Managing systemic social, environmental, and mental determinants of health through preemptive planning and active neighborhood grids.',
    interconnections: [
      { targetLetter: 'W', termName: 'Water Management reserves', relationText: 'Guarantees pure drinking reservoirs free from industrial microplastics and chemical residues.' }
    ]
  },
  Q: {
    letter: 'Q',
    term: 'Quality Education Standards',
    category: 'EDUCATION',
    description: 'Cultivating critical thought, digital literacy, systemic logic, and human compassion inside community academies.',
    interconnections: [
      { targetLetter: 'Y', termName: 'Youth Engagement panels', relationText: 'Assigns civic voting rights to youth led environment councils, raising direct societal agency.' }
    ]
  },
  R: {
    letter: 'R',
    term: 'Resilience Networks',
    category: 'GOVERNANCE',
    description: 'Securing structural and organizational backups across food, electrical grid, and financial components so communities can absorb unexpected disasters.',
    interconnections: [
      { targetLetter: 'S', termName: 'Sustainability of Materials', relationText: 'Leverages circular resource loops to ensure cities can remain functional during trade embargoes.' }
    ]
  },
  S: {
    letter: 'S',
    term: 'Sustainability of Materials',
    category: 'ENVIRONMENT',
    description: 'Integrating circular economies, cradle-to-cradle lifecycle monitoring, and waste-free logistics into standard regional distribution rules.',
    interconnections: [
      { targetLetter: 'N', termName: 'Nature Conservation Enclaves', relationText: 'Completely eliminates raw dump runoff, preserving delicate surrounding underground soils.' }
    ]
  },
  T: {
    letter: 'T',
    term: 'Technology for Humanity',
    category: 'TECHNOLOGY',
    description: 'Designing technological pipelines, AI engines, and hardware products to actively respect mental peace, ecology, and social equity.',
    interconnections: [
      { targetLetter: 'X', termName: 'eXponential Technologies (AI & Biotech)', relationText: 'Guides cellular biology and distributed neural computing discoveries to serve non-profit civil relief projects.' }
    ]
  },
  U: {
    letter: 'U',
    term: 'Urban Planning Frameworks',
    category: 'ENVIRONMENT',
    description: 'Coordinating high-efficiency public transport, walking zones, neighborhood density, and communal structures to build carbon-neutral micro-municipalities.',
    interconnections: [
      { targetLetter: 'A', termName: 'Anti Criminalization', relationText: 'Fosters civic interactions by adding welcoming green gardens, replacing static grey barriers.' }
    ]
  },
  V: {
    letter: 'V',
    term: 'Values Alignment Standards',
    category: 'GOVERNANCE',
    description: 'Encoding human compassion, ecological respect, and anti-corruption properties into on-chain executable code and municipal charters.',
    interconnections: [
      { targetLetter: 'E', termName: 'Economy of Ethics', relationText: 'Supports local currency rewards scaling proportionally with verified carbon extraction activities.' }
    ]
  },
  W: {
    letter: 'W',
    term: 'Water Management reserves',
    category: 'ENVIRONMENT',
    description: 'Protecting municipal wetlands, installing smart bioswales, and supporting circular rainwater catchment logic inside city layouts.',
    interconnections: [
      { targetLetter: 'N', termName: 'Nature Conservation Enclaves', relationText: 'Prevents synthetic chemical seepage from dry land channels from infecting primary water buffers.' }
    ]
  },
  X: {
    letter: 'X',
    term: 'eXponential Technologies (AI & Biotech)',
    category: 'TECHNOLOGY',
    description: 'Leaping municipal capability forward using automated microgrids, smart biotechnology filters, and advanced localized production.',
    interconnections: [
      { targetLetter: 'T', termName: 'Technology for Humanity', relationText: 'Maintains open-source engineering standards so complex tech remains highly affordable.' }
    ]
  },
  Y: {
    letter: 'Y',
    term: 'Youth Engagement panels',
    category: 'SOCIAL_JUSTICE',
    description: 'Supporting high agency of child and youth innovators by providing municipal capital grant channels and civic leadership roles.',
    interconnections: [
      { targetLetter: 'L', termName: 'Learning Opportunities', relationText: 'Blends academic growth with real structural workspace projects in neighborhood labs.' }
    ]
  },
  Z: {
    letter: 'Z',
    term: 'Zero Hunger protocols',
    category: 'SOCIAL_JUSTICE',
    description: 'Securing healthy, fresh food delivery to every citizen node through vertical farming stacks, organic community gardens, and automated logistics registries.',
    interconnections: [
      { targetLetter: 'S', termName: 'Sustainability of Materials', relationText: 'Restores rich organic mulch networks back to agricultural fields with no inorganic synthetic fertilizers.' }
    ]
  }
};

