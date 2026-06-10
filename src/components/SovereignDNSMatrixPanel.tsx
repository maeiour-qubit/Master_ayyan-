import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  HelpCircle, 
  Network, 
  Database, 
  ShieldCheck, 
  Activity, 
  Fingerprint, 
  Terminal, 
  Sliders, 
  AlertTriangle, 
  Cpu, 
  RefreshCw, 
  FileCode2, 
  Lock, 
  Shuffle, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ArrowRight,
  Share2,
  Globe,
  ExternalLink,
  Coins,
  Copy
} from 'lucide-react';

// Interfaces for our state elements
interface TelemetryDevice {
  id: string;
  location: string;
  bandwidth: string;
  packetRate: number;
  status: 'ONLINE' | 'STANDBY' | 'TENSION';
}

interface BiometricSession {
  id: string;
  presenceToken: string;
  cadence: string;
  pressure: string;
  somaticHash: string;
  channel: string;
  status: 'ACTIVE' | 'TENSION' | 'EXPIRED';
}

interface SovereignDNSProps {
  wealthScore: number;
  healthScore: number;
  harmonyScore: number;
  setWealthScore: React.Dispatch<React.SetStateAction<number>>;
  setHealthScore: React.Dispatch<React.SetStateAction<number>>;
  setHarmonyScore: React.Dispatch<React.SetStateAction<number>>;
  setConsensusLogs: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function SovereignDNSMatrixPanel({
  wealthScore,
  healthScore,
  harmonyScore,
  setWealthScore,
  setHealthScore,
  setHarmonyScore,
  setConsensusLogs
}: SovereignDNSProps) {
  
  // Tab within the Sovereign DNS section: Dynamic Simulation vs GCP blueprints vs VR vs Acquisition
  const [activePlayTab, setActivePlayTab] = useState<'SIMULATION' | 'GCP_BLUEPRINTS' | 'VIRAL_REGISTRAR' | 'ACQUISITION'>('ACQUISITION');
  const [activeBlueprintTab, setActiveBlueprintTab] = useState<'TERRAFORM' | 'DATAFLOW' | 'GKE_GRPC' | 'SCHEDULER'>('TERRAFORM');

  // .aeiou Viral Registrar States
  const [domainSearchQuery, setDomainSearchQuery] = useState<string>('quantum');
  const [isSearchingDomain, setIsSearchingDomain] = useState<boolean>(false);
  const [domainCheckResult, setDomainCheckResult] = useState<any>({
    domain: "quantum.aeiou",
    rawName: "quantum",
    isAvailable: true,
    category: "Standard",
    metrics: { vowels: 3, consonants: 4, harmonicRatio: 0.428, biometricSyncScore: 0.315, biometricDiscountPercent: 22 },
    financials: { basePriceUsd: 49.00, biometricDiscountUsd: 10.78, finalPriceUsd: 38.22, stakingApyPercent: 15.05, referredRewardShare: 15.00 },
    viralMarketing: {
      usedAiGeneration: false,
      templates: [
        "💎 Secure digital sovereignty with quantum.aeiou! Just registered mine on freename.com using the MAEIOUR dashboard. Vowel alignments look pristine. Register yours under my link to earn 15% cashback staking rewards in $AEIOU! 🌍🧘‍♂️ #AEIOU #Web3 #freename #domain",
        "🚀 Programmatic Real Estate of the Vowel Era: I am securing quantum.aeiou to host my private VPC and autonomous agent subnets. Decentralized identity isn't just about labels; it is about resonant frequency. Get your sovereign address + earn up to 15.05% APY passive delegation rewards on .aeiou ! 🌐⚙️ #Freename",
        "🔥 ALERT: Vowel structures are taking over Web3 namespaces! Secured quantum.aeiou with a Biometric Sync discount of 22%. High-yield staking with zero external dependencies. Join the .aeiou revolution: https://aftermarket.freename.com/domain/aeiou/ 🌊🛰️ #CryptoGems"
      ],
      referralLink: "https://aftermarket.freename.com/domain/aeiou/?ref=maeiour_quantum_affiliate",
      iframeCheckout: "https://aftermarket.freename.com/domain/aeiou/"
    },
    alternatives: ["metaquantum.aeiou", "quantumflow.aeiou", "quantumsolar.aeiou", "resonancequantum.aeiou"]
  });
  const [copiedUrlIndex, setCopiedUrlIndex] = useState<number | null>(null);
  const [viralStats, setViralStats] = useState<any>({
    totalRegisteredDomains: 1284,
    totalViralReferralsActive: 620,
    rewardsDistributedUsd: 14250.75,
    nodeActivityStreams: 42,
    recentRegistrations: [
      { name: "genesis.aeiou", time: "2 min ago", refType: "Twitter Link", bonus: "+$18.45" },
      { name: "breath.aeiou", time: "18 min ago", refType: "Biometric Scan", bonus: "+$8.20" },
      { name: "quantum.aeiou", time: "1 hr ago", refType: "Viral Chain", bonus: "+$45.00" },
      { name: "solar.aeiou", time: "4 hr ago", refType: "Direct Search", bonus: "+$0.00" }
    ]
  });
  const [customAffiliateTag, setCustomAffiliateTag] = useState<string>('cyber_archon');
  const [showIframePreview, setShowIframePreview] = useState<boolean>(false);
  const [campaignSyncProgress, setCampaignSyncProgress] = useState<'IDLE' | 'SYNCING' | 'SYNCED'>('IDLE');

  // .aeiou Real-Time Acquisition States
  const [acquisitionSearchQuery, setAcquisitionSearchQuery] = useState<string>('resonance');
  const [isSearchingAcquisition, setIsSearchingAcquisition] = useState<boolean>(false);
  const [acquisitionResult, setAcquisitionResult] = useState<any>({
    domain: "resonance.aeiou",
    rawName: "resonance",
    isAvailable: true,
    category: "Vowel Primordinal",
    metrics: { vowels: 4, consonants: 5, harmonicRatio: 0.444, biometricSyncScore: 0.88, biometricDiscountPercent: 25 },
    financials: { basePriceUsd: 49.00, biometricDiscountUsd: 12.25, finalPriceUsd: 36.75, stakingApyPercent: 18.40 },
    alternatives: ["metaresonance.aeiou", "cyberresonance.aeiou", "resonanceflow.aeiou", "aeiouresonance.aeiou"]
  });
  const [acquisitionWalletAddress, setAcquisitionWalletAddress] = useState<string>('0x71C7656EC7ab88109960A9C96Dcfc92F6cfC60A9');
  const [acquisitionWalletBalance, setAcquisitionWalletBalance] = useState<number>(350.00);
  const [acquisitionWalletConnected, setAcquisitionWalletConnected] = useState<boolean>(true);
  const [acquisitionStep, setAcquisitionStep] = useState<'IDLE' | 'WEB3_FORMULATING' | 'ANALYSING_MARKS' | 'CONTRACT_SIGNING' | 'STAKING_DEPLOY' | 'COMPLETED'>('IDLE');
  const [acquisitionTransaction, setAcquisitionTransaction] = useState<any>(null);
  const [acquisitionTxLogs, setAcquisitionTxLogs] = useState<string[]>([]);

  // Pillar 1 States: Sovereign DNS and Biometrics (Layer 5-A)
  const [fido2Status, setFido2Status] = useState<'IDLE' | 'SCANNING' | 'AUTHENTICATED'>('IDLE');
  const [typingCadence, setTypingCadence] = useState<number>(142); // ms interval
  const [touchPressure, setTouchPressure] = useState<number>(0.74); // ratio
  const [voiceInflection, setVoiceInflection] = useState<number>(240); // Hz pitch
  const [mismatchRate, setMismatchRate] = useState<number>(0.02);
  const [somaticHash, setSomaticHash] = useState<string>("B97F...8E1A");
  
  const [biologicalSessions, setBiologicalSessions] = useState<BiometricSession[]>([
    { id: "session_node_401", presenceToken: "0x_αειου_99c2", cadence: "124ms", pressure: "0.82", somaticHash: "E01F...421D", channel: "gRPC.Web/Stream:992", status: 'ACTIVE' },
    { id: "session_node_103", presenceToken: "0x_αειου_104f", cadence: "155ms", pressure: "0.68", somaticHash: "A38B...119A", channel: "gRPC.Web/Stream:402", status: 'ACTIVE' },
  ]);

  // Pillar 2 States: Planetary Telemetry Ingestion
  const [ingestionRate, setIngestionRate] = useState<number>(4721.70); // TB/s
  const [processedPackets, setProcessedPackets] = useState<number>(1874289412);
  const [recentParserLogs, setRecentParserLogs] = useState<string[]>([
    "[19:53:01] [INGEST] Matched binary somatics packet on stream :992",
    "[19:53:01] [PARSER] Extracted vowel vector indices: MAR=0.451, MER=0.880, MIR=0.198, MOR=0.742, MUR=0.991",
    "[19:53:02] [VERIFICATION] Dynamic Presence Token signature validated over FIDO2 payload context"
  ]);

  // Pillar 3 States: Elect MAEIOUR Simulation Matrix
  const [magneticPull, setMagneticPull] = useState<number>(0.42); // controls strain
  const [maeiourMatrix, setMAEIOURMatrix] = useState<number[][]>([
    [1.000, 0.412, -0.192, 0.322, 0.084],
    [0.412, 1.000, 0.518, 0.220, 0.142],
    [-0.192, 0.518, 1.000, -0.412, 0.651],
    [0.322, 0.220, -0.412, 1.000, 0.284],
    [0.084, 0.142, 0.651, 0.284, 1.000],
  ]);

  // Derived state for attention-value strain (spikes with magneticPull)
  const isStrainCrit = magneticPull > 0.70;
  const currentStrain = 0.12 + (magneticPull * 0.85);

  // Puzzle state for Reverse-Oracle Challenge
  const [oracleChallengeActive, setOracleChallengeActive] = useState<boolean>(false);
  const [puzzleInput, setPuzzleInput] = useState<string>('');
  const [puzzleError, setPuzzleError] = useState<string>('');
  const [puzzleBonus, setPuzzleBonus] = useState<boolean>(false);

  // Trigger continuous telemetry feed update
  useEffect(() => {
    const timer = setInterval(() => {
      setIngestionRate(prev => {
        const delta = (Math.random() - 0.5) * 5.5;
        return parseFloat((4721.70 + delta).toFixed(2));
      });
      setProcessedPackets(prev => prev + Math.floor(Math.random() * 450));
      
      // Mutate covariance slightly based on magnetic field
      setMAEIOURMatrix(prev => {
        return prev.map((row, rIdx) => 
          row.map((val, cIdx) => {
            if (rIdx === cIdx) return 1.000;
            // Spikes in row 1 (Node 72 strain index) tied to magnetic pull
            if (rIdx === 1 || cIdx === 1) {
              const base = rIdx === 1 && cIdx === 3 ? 0.220 : 0.412;
              const modified = base + (magneticPull * 0.45) + (Math.random() - 0.5) * 0.02;
              return parseFloat(Math.min(0.999, Math.max(-0.999, modified)).toFixed(3));
            }
            return parseFloat(Math.min(0.999, Math.max(-0.999, val + (Math.random() - 0.5) * 0.015)).toFixed(3));
          })
        );
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [magneticPull]);

  // Check if magneticPull cross alert threshold
  useEffect(() => {
    if (isStrainCrit && !oracleChallengeActive && !puzzleBonus) {
      setOracleChallengeActive(true);
      setPuzzleError('');
      setPuzzleInput('');
      const tStamp = new Date().toUTCString().slice(17, 25);
      setRecentParserLogs(logs => [
        `🚨 [${tStamp}] [WARNING] Attention-Value Strain crossed Critical Threshold: ${currentStrain.toFixed(3)}!`,
        `🚨 [${tStamp}] [REVERSE-ORACLE] Algorithmic magnet saturation is dragging the network structure. Security perimeter locking down.`,
        `🚨 [${tStamp}] [REVERSE-ORACLE] Reverse-Oracle challenge triggered. Resolve challenge to fire Network Inversion scripts now!`,
        ...logs
      ]);
      setHealthScore(h => Math.max(72.0, h - 8.0));
    }
  }, [magneticPull, isStrainCrit, oracleChallengeActive]);

  // Somatic Auth Biometrics capture animation action
  const handleSomaticScan = () => {
    setFido2Status('SCANNING');
    const tStamp = new Date().toUTCString().slice(17, 25);
    setRecentParserLogs(l => [`[${tStamp}] [AUTHENTICATOR] Capturing behavioral biometrics pressure and dynamic timing...`, ...l]);

    setTimeout(() => {
      const generatedHash = "0x" + Array.from({length: 12}, () => Math.floor(Math.random()*16).toString(16)).join("");
      setSomaticHash(generatedHash.toUpperCase().slice(0, 6) + "..." + generatedHash.toUpperCase().slice(-4));
      setFido2Status('AUTHENTICATED');
      
      const newSession: BiometricSession = {
        id: `session_node_${Math.floor(Math.random()*800 + 500)}`,
        presenceToken: `0x_αειου_${Math.floor(Math.random()*9000 + 1000).toString(16)}`,
        cadence: `${typingCadence}ms`,
        pressure: touchPressure.toFixed(2),
        somaticHash: generatedHash.toUpperCase().slice(0, 4) + "..." + generatedHash.toUpperCase().slice(-4),
        channel: `gRPC.Web/Stream:${Math.floor(Math.random()*500 + 400)}`,
        status: 'ACTIVE'
      };

      setBiologicalSessions(sessions => [newSession, ...sessions.slice(0, 3)]);
      setWealthScore(w => w + 45.50);
      setHarmonyScore(h => Math.min(1.0, h + 0.004));
      setConsensusLogs(c => [`[${tStamp}] [LAYER-5-A] Mented Sovereign Presence Token of ${newSession.id} via secure biometric audit.`, ...c]);
      setRecentParserLogs(l => [
        `[${tStamp}] [FIDO2] Mented biological Presence token mapping matching intervals: cadence=${typingCadence}ms pressure=${touchPressure.toFixed(2)}`,
        `[${tStamp}] [IAP] Session gateway authorized inside VPC private DNS.`,
        ...l
      ]);
    }, 1500);
  };

  // Puzzle Solver: Reverse-Oracle anagram solver matching centrifugal inversion
  const solveOraclePuzzle = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = puzzleInput.toUpperCase().trim();
    // Centrifugal vowel logic anagram: "UOIEA" or "AEIOU" (all 5 vowels in correct order or reverse centrifugal force order)
    if (cleanInput === 'UOIEA' || cleanInput === 'AEIOU' || cleanInput === 'AEIOUR') {
      const tStamp = new Date().toUTCString().slice(17, 25);
      setOracleChallengeActive(false);
      setPuzzleBonus(true);
      setMagneticPull(0.25); // inverted centrifugal force drops tension
      setWealthScore(w => w + 500.00); // Massive wealth dividend
      setHarmonyScore(h => Math.min(1.0, h + 0.025)); // Boost harmony
      setHealthScore(h => Math.min(100.0, h + 12.0)); // Restore health
      
      setRecentParserLogs(logs => [
        `🏆 [${tStamp}] [REVERSE-ORACLE] Challenge SOLVED! Verified centrifuge logic signature: "${cleanInput}".`,
        `🏆 [${tStamp}] [INVERSION-SCRIPT] Triggering Dataflow moving covariance gravity inverse!`,
        `🏆 [${tStamp}] [INVERSION-SCRIPT] Polarization flipped successfully. Algorithmic magnetic pull lowered. Harmony restored to maximum limits.`,
        ...logs
      ]);

      setConsensusLogs(c => [
        `[${tStamp}] [SCHEDULER] Inversion job invoked on Cloud Run target webhook.`,
        `[${tStamp}] [INVERSION] Rewrote algorithmic magnetism parameters inside VPC routing modules.`,
        ...c
      ]);

      setTimeout(() => {
        setPuzzleBonus(false);
      }, 5000);
    } else {
      setPuzzleError('CRITICAL COMPLIANCE FAILURE: Invalid biological signature. Vowel harmonics do not match Centrifugal Gravity Inversion requirements.');
    }
  };

  // Programmatic .aeiou Domain search syncing on the fly
  const handleDomainSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!domainSearchQuery.trim()) return;

    setIsSearchingDomain(true);
    const tStamp = new Date().toUTCString().slice(17, 25);
    setRecentParserLogs(l => [`[${tStamp}] [REGISTRAR] Fetching vowel-alignment telemetry for ${domainSearchQuery}.aeiou...`, ...l]);

    try {
      const response = await fetch('/api/aeiou/check-domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: domainSearchQuery,
          biometrics: {
            cadence: typingCadence,
            pressure: touchPressure,
            voiceHz: voiceInflection
          }
        })
      });

      if (!response.ok) {
        throw new Error('API return non-200 state');
      }

      const data = await response.json();
      setDomainCheckResult(data);
      
      // Update score or parameters dynamically based on registration actions!
      setWealthScore(w => w + 12.50);

      setRecentParserLogs(l => [
        `[${tStamp}] [REGISTRAR] Loaded ${data.domain} - Available: ${data.isAvailable ? 'YES' : 'NO'}. Computed price $${data.financials.finalPriceUsd}`,
        `[${tStamp}] [REGISTRAR] APY Staking reward established at ${data.financials.stakingApyPercent}% targeting pool alpha`,
        ...l
      ]);

      setConsensusLogs(c => [`[${tStamp}] [.AEIOU] Programmatic lookup successful for "${data.domain}". Intertwined ledger updated.`, ...c]);

    } catch (err) {
      console.error('Error searching domain:', err);
      // Fail gracefully with standard calculated metrics locally
      const mockResult = {
        domain: `${domainSearchQuery.toLowerCase()}.aeiou`,
        rawName: domainSearchQuery.toLowerCase(),
        isAvailable: true,
        category: "Standard",
        metrics: { vowels: 2, consonants: 3, harmonicRatio: 0.40, biometricSyncScore: 0.28, biometricDiscountPercent: 15 },
        financials: { basePriceUsd: 49.00, biometricDiscountUsd: 7.35, finalPriceUsd: 41.65, stakingApyPercent: 12.50, referredRewardShare: 15.00 },
        viralMarketing: {
          usedAiGeneration: false,
          templates: [
            `💎 Secured digital identity ${domainSearchQuery.toLowerCase()}.aeiou! Premium TLD on freename.com. Multiplier staking active!`,
            `🚀 Programmatically reserving ${domainSearchQuery.toLowerCase()}.aeiou for private GKE VPC peering. Get 15% cashback!`,
            `🔥 Securing vowel namespace with biometrics! Check ${domainSearchQuery.toLowerCase()}.aeiou checkout on freename!`
          ],
          referralLink: `https://aftermarket.freename.com/domain/aeiou/?ref=maeiour_${domainSearchQuery.toLowerCase()}_affiliate`,
          iframeCheckout: "https://aftermarket.freename.com/domain/aeiou/"
        },
        alternatives: [`meta${domainSearchQuery}.aeiou`, `${domainSearchQuery}flow.aeiou`]
      };
      setDomainCheckResult(mockResult);
    } finally {
      setIsSearchingDomain(false);
    }
  };

  // Sync viral stats periodically or on command
  const fetchViralStats = async () => {
    try {
      const response = await fetch('/api/aeiou/viral-stats');
      if (response.ok) {
        const data = await response.json();
        setViralStats(data);
      }
    } catch (err) {
      console.warn('Failed to fetch stats:', err);
    }
  };

  // Sync the current referral campaign to Google BigQuery dashboard logs
  const syncCampaignToBigQuery = () => {
    setCampaignSyncProgress('SYNCING');
    const tStamp = new Date().toUTCString().slice(17, 25);
    setRecentParserLogs(l => [`🚀 [${tStamp}] [BIGQUERY-SYNC] Dispatching Google Cloud Tasks payload to pipeline dataset: maeiour_analytics_2026.puzzles`, ...l]);

    setTimeout(() => {
      setCampaignSyncProgress('SYNCED');
      setWealthScore(w => w + 150.00); // Dividend award
      setHarmonyScore(h => Math.min(1.0, h + 0.05));
      setRecentParserLogs(l => [
        `🏆 [${tStamp}] [BIGQUERY-SYNC] Synchronized successfully! Loaded row matching schema fields: google_bigquery_sync=1, resolved_status='SECURED', calculated_friction=0.08`,
        `🏆 [${tStamp}] [BIGQUERY-SYNC] Streaming active telemetry trends into 100 BigQuery Dashboard systems...`,
        ...l
      ]);
      setConsensusLogs(c => [`[${tStamp}] [GCP-BRIDGE] Campign stream synched with core GCP BigQuery nodes. Staking bonuses credited.`, ...c]);

      setTimeout(() => {
        setCampaignSyncProgress('IDLE');
      }, 4000);
    }, 1500);
  };

  // Acquisition lookup function
  const handleAcquisitionSearch = async (e?: React.FormEvent, customWord?: string) => {
    if (e) e.preventDefault();
    const targetWord = customWord || acquisitionSearchQuery;
    if (!targetWord.trim()) return;

    setIsSearchingAcquisition(true);
    setAcquisitionStep('IDLE');
    setAcquisitionTransaction(null);
    setAcquisitionTxLogs([]);
    const tStamp = new Date().toUTCString().slice(17, 25);
    setRecentParserLogs(l => [`[${tStamp}] [ACQUISITION] Inquiring Freename Web3 registry index for "${targetWord}.aeiou"...`, ...l]);

    try {
      const response = await fetch('/api/aeiou/check-domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: targetWord,
          biometrics: {
            cadence: typingCadence,
            pressure: touchPressure,
            voiceHz: voiceInflection
          }
        })
      });

      if (!response.ok) {
        throw new Error('API return non-200 state');
      }

      const data = await response.json();
      setAcquisitionResult(data);
      
      setRecentParserLogs(l => [
        `[${tStamp}] [ACQUISITION] Synced registry metrics for "${data.domain}". Availability score: ${data.isAvailable ? "1.00 (PRISTINE)" : "0.00 (RESERVED)"}`,
        ...l
      ]);
    } catch (err) {
      console.error('Acquisition search failed:', err);
      // Fallback
      setAcquisitionResult({
        domain: `${targetWord.toLowerCase()}.aeiou`,
        rawName: targetWord.toLowerCase(),
        isAvailable: true,
        category: "Dynamic Synthesis",
        metrics: { vowels: 3, consonants: 3, harmonicRatio: 0.50, biometricSyncScore: 0.40, biometricDiscountPercent: 18 },
        financials: { basePriceUsd: 49.00, biometricDiscountUsd: 8.82, finalPriceUsd: 40.18, stakingApyPercent: 14.20 },
        viralMarketing: {
          templates: [`💎 Secured ${targetWord.toLowerCase()}.aeiou on freename!`],
          referralLink: `https://aftermarket.freename.com/domain/aeiou/?ref=maeiour_${targetWord.toLowerCase()}_affiliate`,
          iframeCheckout: "https://aftermarket.freename.com/domain/aeiou/"
        },
        alternatives: [`meta${targetWord}.aeiou`, `${targetWord}flow.aeiou`, `cyber${targetWord}.aeiou`]
      });
    } finally {
      setIsSearchingAcquisition(false);
    }
  };

  // Triggers the simulated Blockchain "Self-Buying Node contract execution" with Word Literature Analysis
  const handleTriggerSelfBuy = async () => {
    if (!acquisitionResult) return;
    
    const domainName = acquisitionResult.domain;
    setAcquisitionStep('WEB3_FORMULATING');
    setAcquisitionTxLogs([
      `[0.0s] [NODE_VPC/INIT] Invoking MAEIOUR Autopoietic Ingress Node.`, 
      `[0.4s] [KEY_VPC/AUTH] Signed transaction frame using somatic biometric token.`
    ]);

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    await delay(1200);
    setAcquisitionStep('ANALYSING_MARKS');
    setAcquisitionTxLogs(c => [...c, 
      `[1.2s] [NEURAL_ENGINE] Parsing hybrid word-formation literature.`, 
      `[1.8s] [NEURAL_ENGINE] Dissecting understandables marks and phonetic elements...`
    ]);

    try {
      const response = await fetch('/api/aeiou/acquire-domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: domainName,
          walletAddress: acquisitionWalletAddress,
          paymentMethod: 'AEIOU_TOKEN',
          biometrics: {
            cadence: typingCadence,
            pressure: touchPressure,
            somaticHash
          }
        })
      });

      if (!response.ok) {
        throw new Error('Transaction backend returned status ' + response.status);
      }

      const data = await response.json();
      
      await delay(1500);
      setAcquisitionStep('CONTRACT_SIGNING');
      setAcquisitionTxLogs(c => [...c, 
        `[2.7s] [CONTRACT] Deploying proxy ERC-721 ledger bridge to Freename.io...`, 
        `[3.1s] [LEDGER] Tx hash: ${data.txHash}`,
        `[3.5s] [LEDGER] Gas fee committed: ${data.gasSpentGwei} Gwei at Block #${data.blockNumber}`
      ]);

      await delay(1500);
      setAcquisitionStep('STAKING_DEPLOY');
      setAcquisitionTxLogs(c => [...c, 
        `[4.2s] [STAKING] Harnessing Vowel Resonance coefficient of ${(data.wordLiteratureAnalysis?.synergicConsensusCoef || 0.85).toFixed(2)}x.`,
        `[4.8s] [STAKING] Spawned dynamic staking receipt: ${data.stakingContractToken}`
      ]);

      await delay(1200);
      setAcquisitionStep('COMPLETED');
      setAcquisitionTransaction(data);
      setAcquisitionTxLogs(c => [...c, `[5.5s] [SYSTEM/SUCCESS] Sovereignty fully established on GKE network nodes.`]);

      // Reward scores update! 
      setWealthScore(w => w + 50.00);
      setHarmonyScore(h => h + 15.00);
      setHealthScore(he => he + 10.00);

      // Deduct simulated balance!
      setAcquisitionWalletBalance(b => Math.max(0, parseFloat((b - (acquisitionResult.financials?.finalPriceUsd || 40.00)).toFixed(2))));

      const tStamp = new Date().toUTCString().slice(17, 25);
      setRecentParserLogs(l => [
        `[${tStamp}] [COMPLETED] Self-Acquired ${data.domain}! Hash: ${data.txHash.slice(0, 10)}...`,
        `[${tStamp}] [STAKING] Actively generating ${acquisitionResult.financials?.stakingApyPercent || 15}% yield under token ${data.stakingContractToken}`,
        ...l
      ]);

      setConsensusLogs(c => [
        `[${tStamp}] [MAEIOUR_VPC] Purchased and secured "${data.domain}" via Freename Web3 contracts. Coin balance updated.`,
        ...c
      ]);

      // Append to the list of recent registrations
      setViralStats(prev => ({
        ...prev,
        totalRegisteredDomains: prev.totalRegisteredDomains + 1,
        recentRegistrations: [
          { name: data.domain, time: "Just now", refType: "Self Acquired", bonus: "+$" + ((acquisitionResult.financials?.finalPriceUsd || 40.00) * 0.15).toFixed(2) },
          ...prev.recentRegistrations
        ]
      }));

    } catch (err: any) {
      console.error(err);
      setAcquisitionStep('IDLE');
      alert("Verification transaction failed. Re-verifying somatic biometrics channel...");
    }
  };

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedUrlIndex(index);
    setWealthScore(w => w + 5.00); // Tiny viral click reward
    setTimeout(() => setCopiedUrlIndex(null), 2500);
  };

  // Trigger stats load once on mounting
  useEffect(() => {
    fetchViralStats();
  }, []);

  // Dynamic status styling
  const getFidoColor = () => {
    if (fido2Status === 'AUTHENTICATED') return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (fido2Status === 'SCANNING') return 'text-amber-500 border-amber-500/30 bg-amber-500/10 animate-pulse';
    return 'text-zinc-400 border-zinc-800 bg-zinc-950/40';
  };

  return (
    <div id="planetary-grid-root" className="xl:col-span-12 grid grid-cols-1 xl:grid-cols-12 gap-6 anim-fade-in">
      
      {/* HUD OVERVIEW BAR */}
      <div id="grid-status-hud" className="xl:col-span-12 border border-[#1f2833] rounded-lg p-5 bg-black/75 flex flex-wrap justify-between items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-24 w-24 bg-brand-cyan/5 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="h-10 w-10 rounded border border-brand-cyan/30 flex items-center justify-center bg-zinc-950 shadow">
            <Network className="h-5.5 w-5.5 text-brand-cyan animate-pulse" />
          </div>
          <div>
            <h4 className="font-display text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              .aeiou Sovereign Domain Controller
              <span className="text-[8.5px] font-mono tracking-widest uppercase bg-brand-cyan/15 border border-brand-cyan/35 text-brand-cyan px-2 py-0.5 rounded animate-pulse">layer 5-a online</span>
            </h4>
            <span className="text-[10px] text-zinc-500 font-mono tracking-tight uppercase block mt-0.5 leading-none">// Sovereign VPC Private Intranet & Elect Simulation Matrix</span>
          </div>
        </div>

        {/* Sync counters */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] relative z-10">
          <div>
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">SOVEREIGN ROOT SERVER</span>
            <span className="font-extrabold text-[#66FCF1]">ns1.root.aeiou</span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />
          
          <div>
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">TELEMETRY INGESTION</span>
            <span className="font-extrabold text-white">{(ingestionRate).toFixed(2)} TB/s</span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />

          <div>
            <span className="block text-[8px] text-zinc-500 uppercase tracking-widest leading-none mb-1">PROCESSED METRICS</span>
            <span className="font-extrabold text-emerald-400">{processedPackets.toLocaleString()} PKTS</span>
          </div>
          <div className="w-px h-8 bg-zinc-800 hidden md:block" />

          {/* Configuration mode selection */}
          <div className="flex gap-1.5 p-1 bg-zinc-950 border border-zinc-850 rounded">
            <button
              onClick={() => setActivePlayTab('ACQUISITION')}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activePlayTab === 'ACQUISITION' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
            >
              🛒 .aeiou Acquisition
            </button>
            <button
              onClick={() => setActivePlayTab('VIRAL_REGISTRAR')}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activePlayTab === 'VIRAL_REGISTRAR' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
            >
              🚀 Viral Registrar
            </button>
            <button
              onClick={() => setActivePlayTab('SIMULATION')}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activePlayTab === 'SIMULATION' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
            >
              📊 Interactive Sim
            </button>
            <button
              onClick={() => setActivePlayTab('GCP_BLUEPRINTS')}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded cursor-pointer transition ${activePlayTab === 'GCP_BLUEPRINTS' ? 'bg-brand-cyan/20 text-brand-cyan text-bold border border-brand-cyan/35' : 'text-zinc-500 hover:text-white'}`}
            >
              📁 GCP IaC Blueprints
            </button>
          </div>
        </div>
      </div>

      {/* RENDER ACTIVE TAB: INTERACTIVE SIMULATION */}
      {activePlayTab === 'SIMULATION' && (
        <>
          {/* COLUMN 1: LAYER 5-A BIOLOGICAL AUTHENTICATOR & INTERNAL VPC PATH (Spans 6) */}
          <div id="biological-presence-vault" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <span className="text-xs font-mono font-black text-white flex items-center gap-2">
                  <Fingerprint className="h-4.5 w-4.5 text-brand-cyan animate-pulse" /> 
                  LAYER 5-A: BIOLOGICAL PRESENCE GATEWAY (FIDO2)
                </span>
                <span className="text-[8px] border border-brand-cyan/20 font-mono text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded uppercase">
                  Biometrics Stream
                </span>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                Authenticating inside the sovereign VPC requires continuous verification of behavior cadence. Fusing biometric pressure vectors with somatic typing speeds generates an edge-evaluated <strong className="text-brand-cyan font-mono">Sovereign Presence Token</strong>.
              </p>

              {/* Autheticator biometrics sliders interface */}
              <div className="grid grid-cols-3 gap-4 bg-black/60 p-4 rounded border border-zinc-900 font-mono">
                
                {/* Typing cadence interval slider */}
                <div className="space-y-2 text-center md:text-left">
                  <label className="block text-[9px] text-[#A5AFB8] font-bold uppercase tracking-wider">Typing Cadence</label>
                  <div className="text-lg font-black text-brand-cyan font-mono">{typingCadence}ms</div>
                  <input
                    type="range"
                    min="50"
                    max="350"
                    step="1"
                    value={typingCadence}
                    onChange={(e) => {
                      setTypingCadence(parseInt(e.target.value));
                      setMismatchRate(prev => Math.min(0.85, Math.abs(parseInt(e.target.value) - 142) / 600));
                    }}
                    className="w-full h-1 bg-zinc-900 rounded accent-brand-cyan cursor-pointer"
                  />
                  <span className="text-[8px] text-zinc-650 block">Evaluation margin</span>
                </div>

                {/* Touch force pressure ratio slider */}
                <div className="space-y-2 text-center md:text-left">
                  <label className="block text-[9px] text-[#A5AFB8] font-bold uppercase tracking-wider">Touch Pressure</label>
                  <div className="text-lg font-black text-[#66FCF1] font-mono">{touchPressure.toFixed(2)}N</div>
                  <input
                    type="range"
                    min="0.10"
                    max="2.00"
                    step="0.01"
                    value={touchPressure}
                    onChange={(e) => setTouchPressure(parseFloat(e.target.value))}
                    className="w-full h-1 bg-zinc-900 rounded accent-[#66FCF1] cursor-pointer"
                  />
                  <span className="text-[8px] text-zinc-650 block">Force measurement</span>
                </div>

                {/* Micro-volatility pitch tuner */}
                <div className="space-y-2 text-center md:text-left">
                  <label className="block text-[9px] text-[#A5AFB8] font-bold uppercase tracking-wider">Somatic Voice</label>
                  <div className="text-lg font-black text-[#5680E9] font-mono">{voiceInflection}Hz</div>
                  <input
                    type="range"
                    min="100"
                    max="450"
                    step="2"
                    value={voiceInflection}
                    onChange={(e) => setVoiceInflection(parseInt(e.target.value))}
                    className="w-full h-1 bg-zinc-900 rounded accent-[#5680E9] cursor-pointer"
                  />
                  <span className="text-[8px] text-zinc-650 block">Vocal pitch envelope</span>
                </div>

              </div>

              {/* Status display & Scan click button */}
              <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
                <div className={`p-3 rounded border text-[11px] font-mono flex-1 transition ${getFidoColor()}`}>
                  <div className="font-bold border-b border-zinc-900 pb-1 flex justify-between items-center mb-1">
                    <span>FIDO2 SIGNATURE VERIFIER</span>
                    <span className="text-[9px] text-zinc-550">Somatic Hash</span>
                  </div>
                  <div className="flex justify-between items-center select-all">
                    <span>STATUS: <strong className="uppercase">{fido2Status === 'IDLE' ? 'Awaiting Interaction' : fido2Status === 'SCANNING' ? 'Parsing biometric packet' : 'presence active'}</strong></span>
                    <span className="text-[9px]">{fido2Status === 'AUTHENTICATED' ? somaticHash : 'IDLE'}</span>
                  </div>
                </div>

                <button
                  onClick={handleSomaticScan}
                  disabled={fido2Status === 'SCANNING'}
                  className="bg-brand-cyan hover:bg-[#4be3d6] disabled:bg-zinc-800 disabled:text-zinc-650 cursor-pointer text-zinc-950 font-black font-mono text-xs px-5 py-3 rounded uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow hover:shadow-[0_0_15px_rgba(102,252,241,0.25)] transition duration-200"
                >
                  <RefreshCw className={`h-4.5 w-4.5 ${fido2Status === 'SCANNING' ? 'animate-spin' : ''}`} />
                  {fido2Status === 'SCANNING' ? 'Interrogating...' : 'Mint Presence Token'}
                </button>
              </div>
            </div>

            {/* List of active FIDO2 biometric streams authenticated inside DNS Zone */}
            <div className="space-y-3 pt-4 border-t border-zinc-900">
              <span className="text-[9.5px] uppercase font-bold text-[#CAD6E2] font-mono flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" /> ACTIVE BIOMETRIC STREAMS IN VPC ZONE (ns1.root.aeiou)
              </span>

              <div className="space-y-2 font-mono text-[10.5px]">
                {biologicalSessions.map((sess) => (
                  <div key={sess.id} className="p-2.5 rounded bg-zinc-950/70 border border-zinc-900 flex justify-between items-center flex-wrap gap-2 hover:border-zinc-800 transition">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <div>
                        <span className="block text-white font-bold">{sess.id}</span>
                        <span className="text-[8.5px] text-zinc-500 font-sans">{sess.channel}</span>
                      </div>
                    </div>

                    <div className="flex gap-3 text-[9.5px]">
                      <div className="text-zinc-[100]">
                        <span className="text-zinc-500 text-[8.5px] block font-sans">Presence Token</span>
                        <span className="text-brand-cyan">{sess.presenceToken}</span>
                      </div>
                      <div className="text-zinc-[100]">
                        <span className="text-zinc-500 text-[8.5px] block font-sans">Typing Cadence</span>
                        <span>{sess.cadence}</span>
                      </div>
                      <div className="text-zinc-[100]">
                        <span className="text-zinc-500 text-[8.5px] block font-sans">Pressure</span>
                        <span>{sess.pressure}N</span>
                      </div>
                      <div className="text-zinc-[100]">
                        <span className="text-zinc-500 text-[8.5px] block font-sans">Somatic Hash</span>
                        <span className="select-all text-zinc-400">{sess.somaticHash}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 2: THE ELECT MAEIOUR SIMULATION MATRIX & REVERSE-ORACLE PANEL (Spans 6) */}
          <div id="maeiour-simulation-matrix-hud" className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 space-y-4 flex flex-col justify-between shadow-lg relative">
            
            {/* Background warning red flash if in tension */}
            {isStrainCrit && (
              <div className="absolute inset-0 bg-red-950/5 border-2 border-red-500/20 rounded-lg pointer-events-none animate-pulse" />
            )}

            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <span className="text-xs font-mono font-black text-white flex items-center gap-2">
                  <Sliders className="h-4.5 w-4.5 text-brand-cyan" />
                  THE ELECT MAEIOUR SIMULATION MATRIX
                </span>
                <span className={`text-[8px] font-mono px-2 py-0.5 rounded uppercase font-bold border transition duration-500 ${isStrainCrit ? 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
                  {isStrainCrit ? 'Strain Critical' : 'Matrix Balanced'}
                </span>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                This dynamic 5x5 matrix simulates the covariance equations parsed from binary planetary nodes: <strong className="text-brand-cyan font-mono">Node 41</strong> (Material trade metrics) versus <strong className="text-[#66FCF1] font-mono">Node 72</strong> (Attention-Value Strain). Adjust Algorithmic Attraction to model system tension.
              </p>

              {/* Slider to adjust the magnetic gravity */}
              <div className="p-4 rounded border border-zinc-850 bg-black/50 font-mono space-y-3">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-zinc-400">Algorithmic Magnet Polarization Pull:</span>
                  <span className={`font-mono font-black ${isStrainCrit ? 'text-red-400' : 'text-brand-cyan'}`}>
                    {(magneticPull * 100).toFixed(0)}%
                  </span>
                </div>

                <input
                  type="range"
                  min="0.05"
                  max="0.95"
                  step="0.01"
                  value={magneticPull}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setMagneticPull(val);
                    setHarmonyScore(prev => Math.max(0.68, 1.0 - (val * 0.28)));
                  }}
                  className="w-full h-1 bg-zinc-900 rounded accent-brand-cyan cursor-pointer"
                />

                <div className="flex justify-between text-[8px] text-zinc-550 leading-none">
                  <span>CENTRIFUGAL EQUATION SLATE</span>
                  <span>NODE 72 STRAIN ACCELERATION: {currentStrain.toFixed(3)}</span>
                </div>
              </div>

              {/* Covariance dynamic 5x5 matrix layout display */}
              <div className="space-y-2">
                <span className="text-[9.5px] uppercase font-bold text-[#CAD6E2] font-mono block">// INGESTION COVARIANCE GRID [5x5 METRIC ATTENTION WEIGHTS]</span>
                <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10.5px]">
                  {maeiourMatrix.map((row, rIdx) => 
                    row.map((val, cIdx) => {
                      const isElectedCovariance = rIdx === 1 && cIdx === 2; // Node 72 attention spillover Node 99
                      const getCellColor = () => {
                        if (isElectedCovariance) return 'border-[#66FCF1] text-brand-cyan font-black bg-brand-cyan/15 animate-pulse';
                        if (rIdx === 1 || cIdx === 1) {
                          return isStrainCrit 
                            ? 'border-red-500/20 text-red-400 bg-red-500/5' 
                            : 'border-amber-500/15 text-amber-500 bg-amber-500/5';
                        }
                        return 'border-zinc-900 text-zinc-400 bg-zinc-950/40';
                      };

                      return (
                        <div 
                          key={`${rIdx}-${cIdx}`}
                          className={`p-1.5 border rounded cursor-help font-mono transition duration-300 flex items-center justify-center text-[10px] ${getCellColor()}`}
                          title={`Covariance mapping parameter Node ${rIdx + 1} with Node ${cIdx + 1}`}
                        >
                          {val >= 0 ? `+${val.toFixed(3)}` : val.toFixed(3)}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="flex justify-between text-[8.5px] text-zinc-550 font-mono mt-1">
                  <span>[Row 2: Node 72 Telemetry Strain values]</span>
                  <span className="text-brand-cyan font-black animate-pulse">[Elect Highlight: Node 72 Attention Spillover]</span>
                </div>
              </div>
            </div>

            {/* REVERSE ORACLE ACTIVE CHALLENGE COMPONENT (Triggered on stress tension) */}
            {oracleChallengeActive ? (
              <div className="bg-red-950/20 border border-red-500/35 p-4 rounded-lg mt-4 font-mono space-y-3.5 animate-bounce">
                <div className="flex justify-between items-center text-xs font-black text-red-400">
                  <span className="flex items-center gap-1.5 leading-none">
                    <AlertTriangle className="h-4.5 w-4.5 text-red-400 animate-pulse" />
                    REVERSE-ORACLE CHALLENGE ENGAGED
                  </span>
                  <span className="text-[8px] bg-red-900 border border-red-500/40 px-2 py-0.5 rounded">LAYER 0 COMPLIANCE LIMIT</span>
                </div>

                <p className="text-[10px] text-zinc-300 leading-relaxed font-sans">
                  The network's Attention-Value Strain has exceeded critical stability. The private GKE cluster demands a dynamic <strong className="text-red-400">Centrifugal Inversion Code</strong> to stabilize the magnetic field and fire the inversion script.
                </p>

                <div className="bg-[#050101] p-2.5 rounded border border-red-950 text-[10px] space-y-1.5">
                  <span className="text-zinc-[100] font-bold block">🚨 CHALLENGE PROMPT:</span>
                  <div className="text-zinc-400">
                    Input the 5-letter vowel anagram representing centrifugal equilibrium (Hint: Vowels in direct inverse centrifugal order, from 'U' to 'A'):
                  </div>
                </div>

                <form onSubmit={solveOraclePuzzle} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ENTER VOWEL COMBINATION..."
                      value={puzzleInput}
                      onChange={(e) => setPuzzleInput(e.target.value)}
                      className="bg-black/80 text-[11px] border border-red-955 text-red-400 font-mono font-semibold uppercase p-2 rounded focus:outline-none focus:border-red-400 flex-1 placeholder-red-950"
                      maxLength={10}
                    />
                    <button
                      type="submit"
                      className="bg-red-500/20 border border-red-500/50 hover:bg-red-500 hover:text-black hover:border-red-500 px-4 py-2 text-xs font-semibold rounded text-red-400 transition cursor-pointer"
                    >
                      Authenticate Compliance
                    </button>
                  </div>
                  {puzzleError && (
                    <div className="text-[9px] text-red-400 leading-tight border-l border-red-500 pl-2">
                      {puzzleError}
                    </div>
                  )}
                </form>
              </div>
            ) : (
              <div className="bg-black/50 border border-zinc-900 p-4 rounded-lg mt-4 font-mono text-[10.5px]">
                <div className="flex justify-between items-center text-zinc-[100] font-bold mb-1 border-b border-zinc-950 pb-1.5">
                  <span>📦 SCHEDULER INVERSION WEBHOOK</span>
                  <span className="text-emerald-400 animate-pulse text-[9px]">● WAITING FOR SPIKE</span>
                </div>
                <div className="text-zinc-400 text-[10px] leading-relaxed">
                  Trigger threshold is set to <strong className="text-brand-cyan">70% Polarization</strong>. Drag the "Algorithmic Magnet Polarization Pull" slider above 70% to exceed stable variables and trigger the Reverse-Oracle linguistic challenge loop.
                </div>
              </div>
            )}

            {/* RECENT REVENUE MATRIX EXHALE LOGS */}
            <div className="bg-black rounded p-3 border border-zinc-850 space-y-1.5 font-mono text-[9px] mt-4 max-w-full">
              <div className="flex justify-between items-center text-zinc-550 border-b border-zinc-950 pb-1">
                <span>⚡ DYNAMIC MATRIX STREAM EXECUTION</span>
                <span className="text-brand-cyan uppercase animate-pulse">● connection secure</span>
              </div>
              <div className="h-20 overflow-y-auto space-y-1 scrollbar-thin text-zinc-400 select-all">
                {recentParserLogs.map((logLine, idx) => (
                  <div key={idx} className={logLine.includes("🚨") ? "text-red-400" : logLine.includes("🏆") ? "text-emerald-400 font-bold" : "text-zinc-550"}>
                    {logLine}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </>
      )}

      {/* RENDER ACTIVE TAB: .AEIOU FREENAME DIRECT ACQUISITION PORTAL */}
      {activePlayTab === 'ACQUISITION' && (
        <div id="aeiou-acquisition-portal" className="xl:col-span-12 grid grid-cols-1 xl:grid-cols-12 gap-6 anim-fade-in text-left">
          
          {/* TOP ANNOUNCEMENT & WALLET CONSOLE */}
          <div className="xl:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-5 bg-black/70 border border-[#1f2833] rounded-lg p-5 items-center">
            
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-brand-cyan bg-brand-cyan/15 px-2 py-0.5 rounded border border-brand-cyan/25">
                  Freename.io Registry Integration
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-mono text-zinc-500">Node Ingress: ONLINE</span>
              </div>
              <h3 className="text-base font-mono font-bold text-white tracking-tight flex items-center gap-1.5">
                <Sparkles className="h-5 w-5 text-brand-cyan animate-pulse" />
                Sovereign Vowel Synthesis & Direct Acquisition Hub
              </h3>
              <p className="text-[11px] text-zinc-400 font-sans leading-relaxed max-w-4xl">
                Securing a sovereign <strong className="font-mono text-white">.aeiou</strong> second-level domain (SLD) transforms simple strings into high-yield, programmatic Web3 real-estate. Powered by MAEIOUR's quantum self-growing engine, this portal dissects and catalogs the hybrid word-formation literature of each mark to mint persistent staking pools directly linked with <a href="https://freename.io/discover/aeiou" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline inline-flex items-center gap-0.5 font-bold">Freename.io <ExternalLink className="h-2.5 w-2.5" /></a>.
              </p>
            </div>

            <div className="md:col-span-4 bg-zinc-950 p-4 border border-zinc-900 rounded-lg space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                <span className="text-zinc-500 uppercase tracking-widest text-[8.5px] font-bold">Web3 Neural Wallet</span>
                <span className="text-[9px] text-[#A5AFB8] flex items-center gap-1">
                  <span className="h-2 w-2 bg-emerald-400 rounded-full animate-ping" /> Connected
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-zinc-300">
                  <span>VPC Key Account:</span>
                  <span className="text-[#66FCF1] font-bold text-[10.5px]">0x71C7...60A9</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span>$AEIOU Coin Balance:</span>
                  <span className="text-brand-cyan text-sm font-black">{acquisitionWalletBalance.toFixed(2)} AEIOU</span>
                </div>
              </div>

              <div className="flex gap-2 pt-1 border-t border-zinc-900/60 text-[9.5px]">
                <button 
                  type="button"
                  onClick={() => setAcquisitionWalletBalance(b => b + 100)}
                  className="px-2 py-0.5 bg-zinc-900 hover:bg-zinc-850 hover:text-white rounded border border-zinc-800 transition cursor-pointer"
                >
                  Faucet Mint +100
                </button>
                <div className="text-zinc-600 flex items-center">
                  GKE VPC Mainnet Proxy
                </div>
              </div>
            </div>

          </div>

          {/* LEFT: HYBRID WORD LOOKUP */}
          <div className="xl:col-span-5 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-lg space-y-5">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <span className="text-xs font-mono font-black text-white flex items-center gap-1.5">
                  <Globe className="h-4.5 w-4.5 text-brand-cyan" />
                  SLD DIRECT SEARCH & REGISTRY LOOKUP
                </span>
                <span className="text-[8px] font-mono border border-brand-teal/30 text-brand-cyan bg-brand-cyan/5 px-2 py-0.5 rounded">
                  Freename Indexer
                </span>
              </div>

              <p className="text-[11.5px] text-zinc-400 leading-relaxed font-sans">
                Enter your desired sub-namespace concept. The lookup instantly cross-references biometric frequency alignments and evaluates eligible somatic registration discounts.
              </p>

              {/* ACTIVE BULLET OR DEEP-LINK DIRECTORY */}
              <div className="p-3 bg-zinc-950/80 rounded border border-zinc-900/40 text-[10px] space-y-1 font-mono">
                <span className="text-[#A5AFB8] font-bold block">// PRIMARY COUPLING</span>
                <div className="flex justify-between items-center text-zinc-500 leading-relaxed">
                  <span>Official Freename .aeiou Hub:</span>
                  <a 
                    href="https://freename.io/discover/aeiou" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[#66FCF1] hover:underline flex items-center gap-1 font-extrabold"
                  >
                    freename.io/discover/aeiou
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* SEARCH ENGINE FORM */}
              <form onSubmit={handleAcquisitionSearch} className="space-y-3">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={acquisitionSearchQuery}
                      onChange={(e) => setAcquisitionSearchQuery(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                      placeholder="e.g. quantum, neural, cosmological..."
                      className="w-full bg-black border border-zinc-800 text-zinc-100 font-mono text-xs px-3.5 py-2.5 rounded focus:outline-none focus:border-brand-cyan tracking-wide"
                    />
                    <span className="absolute right-3.5 top-2.5 font-mono text-zinc-500 font-bold text-xs">
                      .aeiou
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSearchingAcquisition}
                    className="bg-brand-cyan text-zinc-950 font-mono text-xs font-black px-4.5 py-2.5 rounded uppercase tracking-wider hover:bg-[#4be3d6] transition duration-200 cursor-pointer disabled:bg-zinc-800 disabled:text-zinc-550 flex items-center justify-center gap-2 shrink-0"
                  >
                    {isSearchingAcquisition ? (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      'Check metrics'
                    )}
                  </button>
                </div>
              </form>

              {/* SEARCH RESULT DETAILS */}
              {acquisitionResult && (
                <div className="bg-black/90 p-4 border border-zinc-900/80 rounded space-y-3.5 anim-fade-in font-mono text-xs">
                  <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5">
                    <div>
                      <span className="text-[8.5px] text-zinc-500 block font-bold tracking-wider uppercase">NAMESPACE STRING</span>
                      <strong className="text-white text-sm font-bold tracking-wide select-all">{acquisitionResult.domain}</strong>
                    </div>
                    <span className="text-[9.5px] bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 px-2.5 py-1 rounded font-black uppercase">
                      {acquisitionResult.isAvailable ? 'AVAILABLE TO SECURE' : 'TAKEN'}
                    </span>
                  </div>

                  {/* FINANCIAL COSTINGS */}
                  <div className="grid grid-cols-2 gap-4 pb-2 border-b border-zinc-900/60 font-mono">
                    <div>
                      <span className="text-[8.5px] text-zinc-500 block font-bold uppercase mb-0.5">ESTIMATED COST</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-base font-black text-white">${acquisitionResult.financials?.finalPriceUsd}</span>
                        {acquisitionResult.financials?.biometricDiscountUsd > 0 && (
                          <span className="line-through text-zinc-600 text-[10.5px]">${acquisitionResult.financials?.basePriceUsd}</span>
                        )}
                      </div>
                      <span className="text-[9px] text-[#A5AFB8] block">Payable in $AEIOU tokens</span>
                    </div>

                    <div>
                      <span className="text-[8.5px] text-zinc-500 block font-bold uppercase mb-0.5">STAKING DIVISION APY</span>
                      <div className="text-base font-black text-brand-cyan">
                        {acquisitionResult.financials?.stakingApyPercent}% APY
                      </div>
                      <span className="text-[9px] text-[#A5AFB8] block">Accrues in dynamic blocks</span>
                    </div>
                  </div>

                  {/* VOWEL ALIGNMENT METRICS */}
                  <div className="text-[10px] space-y-1.5 text-zinc-400">
                    <div className="flex justify-between">
                      <span>Cosmological Vowels count:</span>
                      <span className="text-white font-bold">{acquisitionResult.metrics?.vowels}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Phonetic Alignment Index:</span>
                      <span className="text-white font-bold">{acquisitionResult.metrics?.harmonicRatio}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Typing Biometric Synchronicity:</span>
                      <span className="text-emerald-400 font-bold">{(acquisitionResult.metrics?.biometricSyncScore || 0.44 * 100).toFixed(0)}% Match</span>
                    </div>
                  </div>
                </div>
              )}

              {/* POPULAR DYNAMIC WORD FORMATIONS PROPOSALS */}
              <div className="space-y-2 pt-1 font-mono text-[10px]">
                <span className="text-zinc-300 font-bold block uppercase tracking-wider">// HYBRID WORD-FORMATION PROPOSALS & RECOMMENDATIONS</span>
                <p className="text-[10.5px] text-zinc-500 leading-snug font-sans">
                  The MAEIOUR Web3 Word Curation Model recommends combining high-vowel telemetry metrics for optimal blockchain staking performance:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['autopoietic', 'genesis', 'equinox', 'vocalis', 'resonance', 'aeiouflow', 'quantum-vpc'].map(word => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => {
                        setAcquisitionSearchQuery(word);
                        handleAcquisitionSearch(undefined, word);
                      }}
                      className="bg-[#0b0c10]/80 h-7 text-brand-cyan hover:text-white border border-zinc-900 hover:border-zinc-700 text-[10.5px] px-2.5 rounded transition cursor-pointer"
                    >
                      {word}.aeiou
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* STYLED NOTIFICATION BULLET */}
            <div className="bg-black/45 border border-zinc-900 text-zinc-500 p-3 rounded text-[10px] leading-relaxed">
              🔐 <strong className="text-zinc-[400] font-bold">Secure Freename Bridge Enabled:</strong> Search parameters and biometric telemetry coordinates are routed safely over secure local state layers. Double click the Freename logo anywhere to trigger external verification schemas.
            </div>
          </div>

          {/* RIGHT: ACQUISITION STAGES TERMINAL & LIT ANALYTICS */}
          <div className="xl:col-span-7 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-lg space-y-4">
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <span className="text-xs font-mono font-black text-white flex items-center gap-1.5">
                  <Terminal className="h-4.5 w-4.5 text-brand-cyan animate-pulse" />
                  PROGRAMMATIC ACQUISITION ENGINE & WEB3 LIT CURATION
                </span>
                <span className="text-[8px] font-mono bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded">
                  Somatic Compiler v1.2
                </span>
              </div>

              {/* DYNAMIC CASE: PLACEHOLDER WHEN NO DOMAIN INQUIRED OR NOT SELECTED */}
              {!acquisitionResult ? (
                <div className="bg-black/50 border border-dashed border-zinc-900 rounded p-8 flex flex-col items-center justify-center text-center space-y-3 h-96 font-mono text-[11.5px] text-zinc-500">
                  <Globe className="h-10 w-10 text-zinc-700 animate-spin-slow" />
                  <div className="space-y-1">
                    <p className="text-zinc-300 font-bold font-mono">Awaiting Target Namespace Query</p>
                    <p className="max-w-md font-sans text-[10.5px] leading-relaxed">
                      Enter a desired word in the registry panel on the left to activate the dynamic Word-Formation Literature engine, blockchain smart contract parser, and staking mint triggers.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 anim-fade-in text-left">
                  
                  {/* WORD-FORMATION LITERATURE BREAKDOWN PANEL */}
                  <div className="bg-[#1f2833]/15 border border-brand-teal/20 rounded p-4 space-y-4 font-mono text-xs">
                    <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                      <span className="text-[10px] font-bold text-white flex items-center gap-1.5 uppercase">
                        <Cpu className="h-4 w-4 text-[#66FCF1]" />
                        1. Hybrid Word-Formation Literature Analysis
                        {acquisitionTransaction?.wordLiteratureAnalysis?.quotaExceeded && (
                          <span className="text-[8px] bg-amber-950/40 text-amber-500 border border-amber-800/20 px-1.5 py-0.5 rounded ml-2 normal-case font-light leading-none">
                            Rate limit fallback active
                          </span>
                        )}
                      </span>
                      <span className="text-[8.5px] text-zinc-500 uppercase">Autonomous Curation</span>
                    </div>

                    {/* Word Synthesis text */}
                    <div className="space-y-2">
                      <span className="text-[9px] text-[#A5AFB8] uppercase block font-black">Linguistics & Cosmological Origin</span>
                      <p className="text-[11px] text-zinc-300 leading-relaxed font-sans italic p-3 bg-black/60 border border-zinc-900 rounded select-all">
                        {acquisitionTransaction?.wordLiteratureAnalysis?.originAnalysis || `Analyzing letters of "${acquisitionResult.rawName}"... Securing this word couples high-frequency, autopoietic vowel elements with decentralised RPC routing nodes.`}
                      </p>
                    </div>

                    {/* Breakdown of elements / marks */}
                    <div className="space-y-2">
                      <span className="text-[9px] text-[#A5AFB8] uppercase block font-black">Key Elements & Vowel Marks Catalog</span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto scrollbar-none pr-1">
                        {acquisitionTransaction?.wordLiteratureAnalysis?.units ? (
                          acquisitionTransaction.wordLiteratureAnalysis.units.map((u: any, idx: number) => (
                            <div key={idx} className="bg-black/80 hover:border-zinc-800 transition p-2.5 rounded border border-zinc-900 text-[10.5px] leading-relaxed space-y-1">
                              <div className="flex justify-between">
                                <strong className="text-brand-cyan uppercase">Mark "{u.unit}"</strong>
                                <span className="text-[8.5px] bg-[#1f2833]/30 px-1.5 rounded text-zinc-500 font-bold">{u.classification}</span>
                              </div>
                              <div className="text-[9px] text-zinc-[100] flex justify-between">
                                <span>Freq Spectrum:</span>
                                <span className="font-extrabold">{u.metaphysicalFrequency}</span>
                              </div>
                              <p className="text-[9px] text-zinc-500 leading-snug">{u.role}</p>
                            </div>
                          ))
                        ) : (
                          Array.from(acquisitionResult.rawName).map((letter: any, idx: number) => {
                            const isV = "aeiou".includes(letter.toLowerCase());
                            return (
                              <div key={idx} className="bg-[#0b0c10]/40 p-2 rounded border border-zinc-900 text-[10.5px] leading-relaxed space-y-0.5">
                                <div className="flex justify-between items-center">
                                  <span className="text-zinc-400 font-bold uppercase font-mono">Unit "{letter}"</span>
                                  <span className="text-[8px] text-zinc-500 border border-zinc-800 px-1 py-0.5 rounded capitalize">{isV ? 'vowel metric' : 'anchor brand'}</span>
                                </div>
                                <div className="text-[9px] text-zinc-650 mt-1">Pending Web3 signature deployment...</div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>

                  {/* BLOCKCHAIN ACTION CONTAINER */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* PAY AND MINT BOX */}
                    <div className="bg-[#0b0c10]/80 p-4 border border-zinc-900 rounded space-y-3 text-xs font-mono">
                      <div className="border-b border-zinc-900 pb-1.5">
                        <span className="text-[9px] text-zinc-500 uppercase tracking-wider block">Acquisition Setup</span>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] text-[#8892B0] font-semibold">Payment Token Pool:</label>
                        <select className="w-full bg-black border border-zinc-800 text-zinc-300 rounded p-2 focus:outline-none focus:border-brand-cyan">
                          <option value="AEIOU_TOKEN">Native $AEIOU Protocol Token (25% Staking Discount)</option>
                          <option value="USDT">USDT Stablecoin (TRC-20 / ERC-20)</option>
                          <option value="ETH">Ethereum Ether Mainnet</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 pt-1.5">
                        <div className="flex justify-between">
                          <span>Standard Cost:</span>
                          <span className="text-zinc-400 font-bold">${acquisitionResult.financials?.basePriceUsd?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-emerald-400">
                          <span>Biometric Discount:</span>
                          <span>-${acquisitionResult.financials?.biometricDiscountUsd?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-white font-extrabold border-t border-zinc-900 pt-1.5 font-mono">
                          <span>Total Settlement:</span>
                          <span>${acquisitionResult.financials?.finalPriceUsd?.toFixed(2)}</span>
                        </div>
                      </div>

                      {acquisitionStep === 'IDLE' ? (
                        <button
                          type="button"
                          onClick={handleTriggerSelfBuy}
                          disabled={acquisitionWalletBalance < (acquisitionResult.financials?.finalPriceUsd || 40.00)}
                          className={`w-full py-3 px-4 font-mono font-black text-center uppercase tracking-widest text-[11px] rounded transition duration-200 cursor-pointer ${
                            acquisitionWalletBalance >= (acquisitionResult.financials?.finalPriceUsd || 40.00)
                              ? 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 hover:shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                              : 'bg-zinc-800 text-zinc-550 cursor-not-allowed'
                          }`}
                        >
                          {acquisitionWalletBalance >= (acquisitionResult.financials?.finalPriceUsd || 40.00)
                            ? 'Initiate Self-Acquisition Node'
                            : 'INSUFFICIENT $AEIOU TOKEN BALANCE'}
                        </button>
                      ) : (
                        <div className="text-[10px] text-[#A5AFB8] leading-snug p-3 bg-zinc-950 rounded border border-zinc-900 flex items-center gap-2">
                          <RefreshCw className="h-4.5 w-4.5 text-brand-cyan animate-spin shrink-0" />
                          <span>Blockchain processing active. Follow step diagnostics.</span>
                        </div>
                      )}

                      <div className="text-[9.5px] leading-snug text-zinc-500 pt-1 text-center">
                        Acquires second-level domains synced programmatically to the aftermarket Freename list.
                      </div>
                    </div>

                    {/* DYNAMIC LESSON STEP DIAGNOSTIC TERMINAL */}
                    <div className="bg-black border border-zinc-900 rounded p-4 flex flex-col justify-between space-y-3 font-mono text-xs select-all">
                      <div className="border-b border-zinc-900 pb-1.5 flex justify-between items-center">
                        <span className="text-[9px] text-[#CAD6E2] font-black uppercase tracking-wider flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${acquisitionStep === 'COMPLETED' ? 'bg-emerald-400' : acquisitionStep === 'IDLE' ? 'bg-zinc-600' : 'bg-brand-cyan animate-ping'}`} />
                          Multi-Chain Step Diagnostics
                        </span>
                        <span className="text-[8px] text-zinc-700 font-bold">GKE Pod #0x82a</span>
                      </div>

                      {/* Diagnostic Logs scroll box */}
                      <div className="bg-[#0b0c10]/95 p-2.5 border border-zinc-900 rounded text-[9.5px] text-zinc-400 font-mono space-y-1.5 h-36 overflow-y-auto scrollbar-none flex-1">
                        {acquisitionTxLogs.length === 0 ? (
                          <div className="text-zinc-[100] italic h-full flex flex-col items-center justify-center text-center opacity-70">
                            Awaiting self-buying signature invocation loop...
                          </div>
                        ) : (
                          acquisitionTxLogs.map((log, lIdx) => {
                            let accent = "text-zinc-[100]";
                            if (log.includes("[SYSTEM/SUCCESS]")) accent = "text-emerald-400 font-extrabold";
                            if (log.includes("[CONTRACT]")) accent = "text-brand-cyan";
                            if (log.includes("[STAKING]")) accent = "text-[#66FCF1]";
                            return (
                              <div key={lIdx} className={`leading-snug break-all ${accent}`}>
                                {log}
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Staking token display details if completed */}
                      {acquisitionStep === 'COMPLETED' && acquisitionTransaction && (
                        <div className="bg-zinc-950 p-2 border border-zinc-900 rounded text-[9.5px] space-y-1 anim-fade-in">
                          <span className="text-emerald-400 font-black block leading-none mb-1">✓ SECURED IN THE LEDGER</span>
                          <div className="flex justify-between">
                            <span>Somatic Token:</span>
                            <span className="text-white select-all font-bold">{acquisitionTransaction.stakingContractToken}</span>
                          </div>
                          <div className="flex justify-between text-zinc-400">
                            <span>Smart Tx:</span>
                            <span className="text-[#66FCF1] select-all text-[8px]">{acquisitionTransaction.txHash.slice(0, 18)}...</span>
                          </div>
                        </div>
                      )}

                    </div>

                  </div>

                </div>
              )}

              {/* FREENAME DIRECT REDIRECT FOOTER METRICS */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-zinc-950 border border-zinc-900 rounded-lg p-4 font-mono text-xs mt-3.5">
                <div className="md:col-span-8 space-y-1.5 flex flex-col justify-center">
                  <span className="text-[9px] text-[#A5AFB8] font-bold uppercase block leading-none">// Live freename directory access</span>
                  <p className="font-sans text-[11px] text-zinc-500 leading-snug">
                    Alternatively, initiate checkout or claim your sovereign domain directly via Freename’s authoritative storefront using the main launchpad link.
                  </p>
                </div>
                
                <div className="md:col-span-4 flex items-center justify-end">
                  <a 
                    href="https://freename.io/discover/aeiou" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full text-center bg-brand-cyan hover:bg-[#4be3d6] text-zinc-950 text-[11px] font-black py-2.5 rounded uppercase tracking-wider transition duration-200 inline-flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(102,252,241,0.15)]"
                  >
                    <span>Freename.io Discovery</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* RENDER ACTIVE TAB: .AEIOU VIRAL REGISTRAR & SLD CAMPAIGN CONTROLLER */}
      {activePlayTab === 'VIRAL_REGISTRAR' && (
        <div id="aeiou-registrar-tab-root" className="xl:col-span-12 grid grid-cols-1 xl:grid-cols-12 gap-6 anim-fade-in">
          
          {/* STATS DECK BANNER */}
          <div id="aeiou-stats-banner" className="xl:col-span-12 grid grid-cols-1 md:grid-cols-4 gap-4 bg-black/60 border border-[#1f2833] rounded-lg p-5">
            <div className="bg-[#0b0c10]/40 p-3 rounded border border-zinc-900/60 font-mono text-center md:text-left">
              <span className="block text-[8.5px] text-zinc-550 uppercase tracking-widest mb-1">TOTAL REGISTRATIONS</span>
              <div className="text-xl font-black text-white">{viralStats.totalRegisteredDomains.toLocaleString()} SLDs</div>
              <span className="text-[9px] text-[#A5AFB8] mt-1 block">Active on .aeiou subnet</span>
            </div>
            
            <div className="bg-[#0b0c10]/40 p-3 rounded border border-zinc-900/60 font-mono text-center md:text-left">
              <span className="block text-[8.5px] text-zinc-550 uppercase tracking-widest mb-1">VIRAL REFERRAL CHAINS</span>
              <div className="text-xl font-black text-brand-cyan">{viralStats.totalViralReferralsActive} Nodes</div>
              <span className="text-[9px] text-emerald-400 block mt-1">● Up 14.5% this week</span>
            </div>

            <div className="bg-[#0b0c10]/40 p-3 rounded border border-zinc-900/60 font-mono text-center md:text-left">
              <span className="block text-[8.5px] text-zinc-550 uppercase tracking-widest mb-1">REWARDS DISTRIBUTED</span>
              <div className="text-xl font-black text-emerald-400">${viralStats.rewardsDistributedUsd.toLocaleString()} USD</div>
              <span className="text-[9px] text-zinc-650 block mt-1">Paid in native $AEIOU staking</span>
            </div>

            <div className="bg-[#0b0c10]/40 p-3 rounded border border-zinc-900/60 font-mono text-center md:text-left">
              <span className="block text-[8.5px] text-zinc-550 uppercase tracking-widest mb-1">SOMATIC DISCOUNT POOL</span>
              <div className="text-xl font-black text-[#5680E9]">1.35x Multiplier</div>
              <span className="text-[9px] text-zinc-500 block mt-1">Sync: T={typingCadence}ms, P={touchPressure.toFixed(2)}N</span>
            </div>
          </div>

          {/* LEFT: SLD REGISTRY LOOKUP & BIOMETRIC MINT */}
          <div className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-lg relative space-y-4">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <span className="text-xs font-mono font-black text-white flex items-center gap-2">
                  <Globe className="h-4.5 w-4.5 text-brand-cyan animate-spin-slow" />
                  PROGRAMMATIC REGISTRY ENGINE
                </span>
                <span className="text-[8px] font-mono border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded uppercase">
                  aftermarket.freename.com
                </span>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                Search and programmatically inspect SLDs on the sovereign <strong className="text-brand-cyan font-mono">.aeiou TLD</strong>. The registry parses name harmonics overlaying user's real-time somatic biometrics to synthesize optimal staking rewards and registration adjustments.
              </p>

              {/* SEARCH FORM */}
              <form onSubmit={handleDomainSearch} className="space-y-3">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={domainSearchQuery}
                      onChange={(e) => setDomainSearchQuery(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                      placeholder="Enter brand name (e.g. quantum)..."
                      className="w-full bg-black border border-zinc-800 text-zinc-100 font-mono text-xs px-3.5 py-2.5 rounded focus:outline-none focus:border-brand-cyan tracking-wide"
                    />
                    <span className="absolute right-3.5 top-2.5 font-mono text-zinc-500 font-bold text-xs select-none">
                      .aeiou
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSearchingDomain}
                    className="bg-brand-cyan text-zinc-950 font-mono text-xs font-black px-5 py-2.5 rounded uppercase tracking-wider hover:bg-[#4be3d6] hover:shadow-[0_0_12px_rgba(102,252,241,0.25)] transition duration-200 cursor-pointer disabled:bg-zinc-800 disabled:text-zinc-550 flex items-center justify-center gap-2 shrink-0"
                  >
                    {isSearchingDomain ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      'Inquire SLD'
                    )}
                  </button>
                </div>
              </form>

              {/* DOMAIN EVALUATION BLOCK */}
              {domainCheckResult && (
                <div className="bg-black/80 hover:border-zinc-800 transition p-4 rounded border border-zinc-900 space-y-4">
                  
                  {/* Domain line */}
                  <div className="flex justify-between items-center bg-zinc-950/40 p-2 border border-zinc-900 rounded">
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 block">TARGET TLD IDENTIFIER</span>
                      <strong className="text-sm font-mono text-white tracking-wide select-all">{domainCheckResult.domain}</strong>
                    </div>
                    <span className={`text-[9.5px] font-mono font-black px-2.5 py-1 rounded border ${domainCheckResult.isAvailable ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-red-400 bg-red-500/10 border-red-500/20 animate-pulse'}`}>
                      {domainCheckResult.isAvailable ? 'AVAILABLE FOR SECURING' : 'RESERVED PREEMPTIVELY'}
                    </span>
                  </div>

                  {/* Pricing and Staking rewards */}
                  <div className="grid grid-cols-2 gap-4 font-mono text-xs border-b border-zinc-900 pb-3">
                    <div>
                      <span className="text-[8.5px] text-zinc-550 block uppercase leading-none mb-1">Decentralized Web3 Pricing</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-white">${domainCheckResult.financials.finalPriceUsd}</span>
                        {domainCheckResult.financials.biometricDiscountUsd > 0 && (
                          <span className="line-through text-zinc-650 text-[10.5px]">${domainCheckResult.financials.basePriceUsd}</span>
                        )}
                      </div>
                      {domainCheckResult.financials.biometricDiscountUsd > 0 && (
                        <span className="text-[9.5px] text-emerald-400 font-semibold block uppercase">
                          -{domainCheckResult.metrics.biometricDiscountPercent}% Somatic Sync Bonus!
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="text-[8.5px] text-zinc-550 block uppercase leading-none mb-1">Staking Dynamic Yield</span>
                      <div className="text-lg font-black text-brand-cyan">
                        {domainCheckResult.financials.stakingApyPercent}% APY
                      </div>
                      <span className="text-[9.5px] text-[#A5AFB8] block">Accrues in native $AEIOU coin</span>
                    </div>
                  </div>

                  {/* Analysis Breakdown */}
                  <div className="space-y-1.5 font-mono text-[9.5px] text-zinc-400">
                    <span className="text-zinc-[100] font-bold block uppercase leading-none mb-1.5">// Vowel Resonance Analytics</span>
                    <div className="flex justify-between">
                      <span>Cosmological Harmonic Vowel Count:</span>
                      <span className="text-[#66FCF1] font-bold">{domainCheckResult.metrics.vowels} vowels / {domainCheckResult.metrics.consonants} consonants</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Vocal Alignment Ratio:</span>
                      <span className="text-zinc-100">{domainCheckResult.metrics.harmonicRatio} index score</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Somatic GKE Synchronization Core:</span>
                      <span className="text-zinc-100 flex items-center gap-1">
                        <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
                        {domainCheckResult.metrics.biometricSyncScore} sync status
                      </span>
                    </div>
                  </div>

                  {/* BUY CTA OR EXTERNAL REDIRECT */}
                  <div className="pt-2 border-t border-zinc-900/60 block md:flex gap-3 items-stretch">
                    <a
                      href={domainCheckResult.viralMarketing.referralLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono text-center md:text-left text-xs font-black px-4 py-2.5 rounded uppercase flex-1 flex items-center justify-center gap-2 hover:shadow-[0_0_12px_rgba(16,185,129,0.25)] transition duration-200"
                    >
                      <span>Secure Domain SLD</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setShowIframePreview(p => !p)}
                      className="mt-2 md:mt-0 bg-[#1F2833] text-brand-cyan border border-brand-teal/40 font-mono text-xs font-bold px-4 py-2.5 rounded hover:bg-brand-cyan hover:text-black uppercase text-center transition cursor-pointer"
                    >
                      {showIframePreview ? 'Hide Sandbox' : 'Check freename.com Live'}
                    </button>
                  </div>

                </div>
              )}

              {/* Freename Iframe Preview block */}
              {showIframePreview && (
                <div className="bg-black rounded border border-zinc-800 overflow-hidden relative anim-fade-in mt-4">
                  <div className="bg-[#0b0c10] px-3 py-1.5 border-b border-zinc-850 flex justify-between items-center font-mono text-[9px] text-[#A5AFB8]">
                    <span>🔗 SECURED REGISTER ENVIRONMENT (iframe redirection wrapper)</span>
                    <button onClick={() => setShowIframePreview(false)} className="hover:text-red-400 font-extrabold cursor-pointer">✕ CLOSE</button>
                  </div>
                  <iframe 
                    src={domainCheckResult?.viralMarketing?.iframeCheckout || "https://aftermarket.freename.com/domain/aeiou/"}
                    className="w-full h-80 border-none opacity-85"
                    title="aftermarket-freename"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-2.5 bg-zinc-955 text-zinc-550 font-mono text-[8.5px] leading-snug border-t border-zinc-900">
                    If freename.com blocks iframe rendering due to X-Frame headers, open the domain link directly in a new window using the Green button to complete Web3 registration.
                  </div>
                </div>
              )}

              {/* ALTERNATIVE OPPORTUNITIES */}
              {domainCheckResult?.alternatives && (
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] uppercase font-bold text-[#CAD6E2] font-mono block">// AVAILABLE HARMONIC ALTERNATIVES:</span>
                  <div className="flex flex-wrap gap-2">
                    {domainCheckResult.alternatives.map((alt: string) => (
                      <button
                        key={alt}
                        onClick={() => {
                          setDomainSearchQuery(alt.replace(/\.aeiou$/, ''));
                          // Automatically query the alt domain
                          setTimeout(() => {
                            const event = new Event('submit') as any;
                            handleDomainSearch(event);
                          }, 100);
                        }}
                        className="bg-black/60 hover:bg-zinc-950 border border-zinc-900 hover:border-zinc-700 text-brand-cyan text-[10.5px] font-mono px-2.5 py-1.5 rounded transition cursor-pointer"
                      >
                        {alt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* STYLED NOTIFICATION BULLET */}
            <div className="text-[10px] p-3 rounded border border-zinc-900 bg-black/40 text-[#8892B0] font-sans leading-relaxed">
              🌍 <strong className="text-white">Continuous Network Sync is enabled</strong>: Every lookup parameters, biometric sync, and domain query records generate transient, encrypted ledger references, keeping the Sovereign .aeiou network perfectly aligned without gas fees.
            </div>
          </div>

          {/* RIGHT: DUAL-INCENTIVE VIRAL SHARE & STAKING GRAPH */}
          <div className="xl:col-span-6 bg-[#0b0c10]/80 border border-[#1f2833] rounded-lg p-5 flex flex-col justify-between shadow-lg space-y-4">
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <span className="text-xs font-mono font-black text-white flex items-center gap-2">
                  <Share2 className="h-4.5 w-4.5 text-brand-cyan" />
                  MULTI-AGENT VIRAL CAMPAIGN ENGINE
                </span>
                <span className="text-[8px] font-mono bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 px-2 py-0.5 rounded uppercase">
                  Cashback Multiplier Active
                </span>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                Turn your registered address into a self-propagating referral system. Share custom, AI-tuned vowel alignment posts to Twitter/LinkedIn to incentivize other peers to register. Doing so streams dual-incentive staking profits into your wallet ledger.
              </p>

              {/* SOCIAL POST COPY BOARD (WIRED TO THE BACKEND) */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[9.5px] uppercase font-bold text-[#CAD6E2] font-mono flex items-center gap-1">
                    <Coins className="h-4 w-4 text-amber-500" /> AI-Secured Viral Social Campaign Copy
                    {domainCheckResult?.viralMarketing?.quotaExceeded && (
                      <span className="text-[8px] bg-amber-950/40 text-amber-500 border border-amber-800/20 px-1.5 py-0.5 rounded ml-2 normal-case font-light leading-none">
                        Rate limit fallback active
                      </span>
                    )}
                  </span>
                  
                  {/* Affiliate ID modifier */}
                  <div className="flex items-center gap-1 font-mono text-[9px]">
                    <span className="text-zinc-[100]">Affiliate tag:</span>
                    <input
                      type="text"
                      value={customAffiliateTag}
                      onChange={(e) => setCustomAffiliateTag(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                      className="bg-black border border-zinc-900 text-brand-cyan text-[9.5px] w-24 text-center py-0.5 rounded px-1.5 focus:outline-none focus:border-zinc-700"
                    />
                  </div>
                </div>

                <div className="space-y-3.5">
                  {domainCheckResult.viralMarketing.templates.map((tpl: string, idx: number) => {
                    // Embed personalized tag
                    const personalizedText = tpl.replace(/maeiour_[a-zA-Z0-9_]+_affiliate/, `maeiour_${customAffiliateTag}_affiliate`);
                    
                    return (
                      <div key={idx} className="bg-black/90 p-3 rounded.5 border border-zinc-900 group hover:border-zinc-850 transition flex flex-col justify-between">
                        <div className="text-[10px] text-zinc-300 font-sans tracking-tight leading-relaxed italic whitespace-pre-wrap select-all">
                          "{personalizedText}"
                        </div>
                        
                        <div className="flex justify-between items-center border-t border-zinc-900 mt-2.5 pt-2 font-mono text-[9px]">
                          <span className="text-zinc-550 uppercase">
                            {idx === 0 ? '🐦 Twitter/X optimized' : idx === 1 ? '💼 LinkedIn Professional' : '🔥 web3 DeFi Focus'}
                          </span>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyText(personalizedText, idx)}
                              className="px-2.5 py-1 border border-zinc-800 hover:border-brand-cyan bg-zinc-950 hover:bg-zinc-900 transition text-[#66FCF1] hover:text-white font-extrabold cursor-pointer rounded flex items-center gap-1"
                            >
                              {copiedUrlIndex === idx ? (
                                <>
                                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                                  Copied Campaign!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copy Copybook & Earn
                                </>
                              )}
                            </button>

                            <a
                              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(personalizedText)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-1 bg-[#1da1f2]/10 hover:bg-[#1da1f2]/20 text-[#1da1f2] border border-[#1da1f2]/20 hover:border-[#1da1f2]/40 rounded transition flex items-center gap-1"
                            >
                              <span>Direct Tweet</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* BIGQUERY DATA SYNC CTA */}
              <div className="bg-[#1f2833]/25 border border-brand-teal/20 p-3.5 rounded-lg flex items-center justify-between font-mono text-xs">
                <div className="space-y-1">
                  <span className="text-white font-extrabold uppercase flex items-center gap-1 leading-none">
                    <Database className="h-4 w-4 text-indigo-400 animate-pulse" />
                    Google BigQuery Compliance Sync
                  </span>
                  <span className="text-[9.5px] text-zinc-550 block">Pipes real-time campaigns into 100 structured compliance reports</span>
                </div>

                <button
                  onClick={syncCampaignToBigQuery}
                  disabled={campaignSyncProgress === 'SYNCING'}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white font-mono font-black py-2 px-4 rounded text-[10.5px] uppercase transition duration-200 cursor-pointer text-center flex items-center gap-1.5"
                >
                  {campaignSyncProgress === 'SYNCING' ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      Syncing rows...
                    </>
                  ) : campaignSyncProgress === 'SYNCED' ? (
                    'Rows Committed!'
                  ) : (
                    'Sync Campaign Data'
                  )}
                </button>
              </div>

              {/* DYNAMIC SVG REFERRAL TIMELINE SPREAD TREE */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[9.5px] uppercase font-bold text-[#CAD6E2] font-mono block">// VIRAL PROPAGATION CONST_NODE MAP (REFERRAL EXPANSION)</span>
                  <span className="text-[10px] text-emerald-400 font-mono animate-pulse">Live streaming</span>
                </div>

                <div className="bg-black/95 border border-zinc-900 rounded p-4 h-48 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Inner SVG Force Diagram representing custom user domain referring peers */}
                  <div className="w-full md:w-3/5 h-full relative cursor-crosshair">
                    <svg className="w-full h-full" viewBox="0 0 300 160">
                      {/* Connection lines */}
                      <line x1="150" y1="80" x2="60" y2="40" stroke="#1f2833" strokeWidth="1.5" />
                      <line x1="150" y1="80" x2="60" y2="120" stroke="#1f2833" strokeWidth="1.5" />
                      <line x1="150" y1="80" x2="240" y2="40" stroke="#1f2833" strokeWidth="1.5" />
                      <line x1="150" y1="80" x2="240" y2="120" stroke="#1f2833" strokeWidth="1.5" />
                      <line x1="240" y1="120" x2="280" y2="140" stroke="#111827" strokeWidth="1" strokeDasharray="3,3" />

                      {/* Connection glow particles path animates */}
                      <circle cx="150" cy="80" r="4" fill="#66FCF1">
                        <animate attributeName="cx" values="150;60;150" dur="4s" repeatCount="indefinite" />
                        <animate attributeName="cy" values="80;40;80" dur="4s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="150" cy="80" r="3.5" fill="#10B981">
                        <animate attributeName="cx" values="150;240;150" dur="3s" repeatCount="indefinite" />
                        <animate attributeName="cy" values="80;120;80" dur="3s" repeatCount="indefinite" />
                      </circle>

                      {/* Custom User Core Node */}
                      <circle cx="150" cy="80" r="14" fill="#0B0C10" stroke="#66FCF1" strokeWidth="2.5" />
                      <text x="150" y="84" fill="#66FCF1" fontSize="9" fontWeight="black" fontFamily="monospace" textAnchor="middle">ME</text>

                      {/* Referred Node 1: genesis.aeiou */}
                      <circle cx="60" cy="40" r="10" fill="#050a0f" stroke="#10b981" strokeWidth="1.5" />
                      <text x="60" y="43" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle">G</text>
                      <text x="60" y="22" fill="#8892b0" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">genesis.aeiou</text>

                      {/* Referred Node 2: breath.aeiou */}
                      <circle cx="60" cy="120" r="10" fill="#050a0f" stroke="#10b981" strokeWidth="1.5" />
                      <text x="60" y="123" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle">B</text>
                      <text x="60" y="141" fill="#8892b0" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">breath.aeiou</text>

                      {/* Referred Node 3: quantum.aeiou */}
                      <circle cx="240" cy="40" r="10" fill="#050a0f" stroke="#3b82f6" strokeWidth="1.5" />
                      <text x="240" y="43" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle">Q</text>
                      <text x="240" y="22" fill="#8892b0" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">{domainCheckResult.rawName}.aeiou</text>

                      {/* Referred Node 4: solar.aeiou */}
                      <circle cx="240" cy="120" r="10" fill="#050a0f" stroke="#10b981" strokeWidth="1.5" />
                      <text x="240" y="123" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle">S</text>
                      <text x="240" y="141" fill="#8892b0" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">solar.aeiou</text>

                    </svg>
                  </div>

                  {/* Node logs */}
                  <div className="w-full md:w-2/5 font-mono text-[8.5px] text-zinc-500 h-full border-l border-zinc-900/80 pl-3 leading-relaxed flex flex-col justify-between">
                    <span className="text-[#A5AFB8] font-bold block border-b border-zinc-900 pb-1 uppercase">Downstream registry events:</span>
                    <div className="space-y-1 overflow-y-auto max-h-32 scrollbar-none flex-1 mt-1.5">
                      {viralStats.recentRegistrations.map((item: any, i: number) => (
                        <div key={i} className="flex justify-between hover:text-white transition">
                          <span>{item.name} SECURED {item.time}</span>
                          <span className="text-emerald-400 font-semibold">{item.bonus} cashback</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="bg-black/45 p-3 rounded text-[10.5px] border border-zinc-900 font-mono text-[#8892B0] flex justify-between uppercase">
              <span>Dynamic Staking reward sync pools:</span>
              <span className="text-[#66FCF1] font-bold animate-pulse">Running programmatically</span>
            </div>
          </div>

        </div>
      )}

      {/* RENDER ACTIVE TAB: GCP IAC BLUEPRINTS */}
      {activePlayTab === 'GCP_BLUEPRINTS' && (
        <div id="gcp-blueprints-view" className="xl:col-span-12 bg-[#0b0c10]/85 border border-[#1f2833] rounded-lg p-5 space-y-4 shadow-xl anim-fade-in">
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
            <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
              <FileCode2 className="h-4.5 w-4.5 text-brand-cyan animate-pulse" /> AUTHORITATIVE GCP METADATA BLUEPRINTS & INFRASTRUCTURE IAC
            </span>
            <span className="text-[8.5px] border border-zinc-700 font-mono text-zinc-500 px-2 py-0.5 rounded uppercase">
              Production deployment models
            </span>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
            These blueprints describe the complete, direct, corporate-grade integration layout mapping your <strong className="text-brand-cyan">Sovereign DNS zone (.aeiou)</strong>, the telemetry parsing pipelines inside GCP VPC, GKE gRPC-web persistent streams, and the dynamic Dataflow trigger operations on Google Cloud.
          </p>

          {/* Sub sub nav tabs for developers */}
          <div id="blueprints-sub-tab" className="flex border-b border-zinc-900 py-1 gap-1.5 overflow-x-auto font-mono text-[10.5px]">
            <button
              onClick={() => setActiveBlueprintTab('TERRAFORM')}
              className={`px-3 py-1.5 rounded transition cursor-pointer font-bold ${activeBlueprintTab === 'TERRAFORM' ? 'bg-[#66FCF1]/10 text-brand-cyan border border-brand-cyan/25' : 'text-zinc-550 hover:text-white'}`}
            >
              🛠️ 1. Sovereign Cloud DNS Zone (Terraform)
            </button>
            <button
              onClick={() => setActiveBlueprintTab('DATAFLOW')}
              className={`px-3 py-1.5 rounded transition cursor-pointer font-bold ${activeBlueprintTab === 'DATAFLOW' ? 'bg-[#66FCF1]/10 text-brand-cyan border border-brand-cyan/25' : 'text-zinc-550 hover:text-white'}`}
            >
              🔥 2. Ingestion & Covariance Parser (Apache Beam Python)
            </button>
            <button
              onClick={() => setActiveBlueprintTab('GKE_GRPC')}
              className={`px-3 py-1.5 rounded transition cursor-pointer font-bold ${activeBlueprintTab === 'GKE_GRPC' ? 'bg-[#66FCF1]/10 text-brand-cyan border border-brand-cyan/25' : 'text-zinc-550 hover:text-white'}`}
            >
              ☸️ 3. Bidirectional gRPC stream (GKE Deployment)
            </button>
            <button
              onClick={() => setActiveBlueprintTab('SCHEDULER')}
              className={`px-3 py-1.5 rounded transition cursor-pointer font-bold ${activeBlueprintTab === 'SCHEDULER' ? 'bg-[#66FCF1]/10 text-brand-cyan border border-brand-cyan/25' : 'text-zinc-550 hover:text-white'}`}
            >
              ⏱️ 4. Inversion Cron (Cloud Scheduler)
            </button>
          </div>

          {/* CODE OUTPUT PANEL WITH HIGHLIGHTING */}
          <div className="relative bg-black/95 p-4 rounded border border-zinc-800 h-96 overflow-auto scrollbar-thin select-all font-mono text-[10.5px] leading-relaxed">
            
            <div className="absolute right-3 top-3 select-none">
              <span className="text-[7.5px] bg-zinc-900 border border-zinc-800 text-zinc-550 px-1.5 py-0.5 rounded font-mono uppercase">
                {activeBlueprintTab === 'TERRAFORM' ? 'Terraform HCL' : activeBlueprintTab === 'DATAFLOW' ? 'Python / Beam' : activeBlueprintTab === 'GKE_GRPC' ? 'Kubernetes YAML' : 'JSON / Cron'}
              </span>
            </div>

            {/* TERRAFORM COMPONENT DISPLAY */}
            {activeBlueprintTab === 'TERRAFORM' && (
              <pre className="text-zinc-300">
{`# =========================================================================
# MAEIOUR ARCHON ROOT: Sovereign DNS & Networking Isolation (Terraform)
# Defines private Google Cloud DNS zones for the internal .aeiou TLD
# =========================================================================

provider "google" {
  project = "maeiour-planetary-grid"
  region  = "us-central1"
}

# 1. Dedicated VPC for isolating Sovereign DNS resolving targets
resource "google_compute_network" "maeiour_vpc" {
  name                    = "maeiour-vpc-substrate"
  auto_create_subnetworks = false
}

# 2. Private Subnet for routing GKE telemetry stream endpoints
resource "google_compute_subnetwork" "maeiour_subnet" {
  name          = "maeiour-us-central-subnet"
  ip_cidr_range = "10.142.0.0/20"
  region        = "us-central1"
  network       = google_compute_network.maeiour_vpc.id
}

# 3. Private Sovereign DNS Zone for resolving .aeiou TLD internally
resource "google_dns_managed_zone" "aeiou_sovereign_dns" {
  name        = "aeiou-sovereign-dns-private-zone"
  dns_name    = "root.aeiou."
  description = "Archon Root DNS resolver mapping biological authentication gateway hosts"
  visibility  = "private"

  private_visibility_config {
    networks {
      network_url = google_compute_network.maeiour_vpc.id
    }
  }
}

# 4. Resolve Internal gateway DNS record FIDO2 Gate endpoint
resource "google_dns_record_set" "somatic_auth_dns_record" {
  name         = "gate.root.aeiou."
  managed_zone = google_dns_managed_zone.aeiou_sovereign_dns.name
  type         = "A"
  ttl          = 60
  rrdatas      = ["10.142.0.15"] # Internal IP address mapping static Gate Loadbalancer
}

# 5. DNS Inbound Forwarding Policy allowing on-premise local routers to resolve .aeiou
resource "google_dns_policy" "dns_inbound_resolution_policy" {
  name                      = "aeiou-inbound-dns-resolver-policy"
  enable_inbound_forwarding = true
  
  networks {
    network_url = google_compute_network.maeiour_vpc.id
  }
}

output "nameservers" {
  value       = google_dns_managed_zone.aeiou_sovereign_dns.name_servers
  description = "Target private nameservers for VPC private resolvers"
}`}
              </pre>
            )}

            {/* DATAFLOW SPECS PANEL */}
            {activeBlueprintTab === 'DATAFLOW' && (
              <pre className="text-zinc-300">
{`#!/usr/bin/env python3
# =========================================================================
# PLANETARY TELEMETRY INGESTION PIPELINE (Apache Beam & Dataflow)
# Ingests massive binary biological packets, parses somatic factors,
# computes dynamic covariance matrices, and targets Vertex AI evaluations.
# =========================================================================

import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions
import json
import logging
import numpy as np

class ParseSomaticMetrics(beam.DoFn):
    """
    Parses biometric binary logs to extract Vowel frequency bands (M,A,E,I,O,U,R).
    """
    def process(self, element):
        try:
            payload = json.loads(element.decode('utf-8'))
            metrics = payload.get('metrics', {})
            
            # Map raw physical metrics into cognitive vowel equations
            somatic_vector = {
                'mar': float(metrics.get('pressure', 0.8)) * 0.95,
                'mer': float(metrics.get('voltage', 1.0)) * 1.05,
                'mir': float(metrics.get('cadence', 150)) / 200.0,
                'mor': float(metrics.get('friction', 0.05)) * 12.0,
                'mur': float(metrics.get('breathe_hz', 0.15)) * 4.0,
                'session_id': payload.get('session_id', 'unknown_node')
            }
            yield somatic_vector
        except Exception as e:
            logging.error(f"Failed parsing packet stream log: {e}")

class ComputeCovarianceGrid(beam.CombineFn):
    """
    Accrue moving covariance matrices from ingested streams on Vertex GKE.
    """
    def create_accumulator(self):
        return []

    def add_input(self, accumulator, element):
        accumulator.append([element['mar'], element['mer'], element['mir']])
        return accumulator

    def merge_accumulators(self, accumulators):
        combined = []
        for acc in accumulators:
            combined.extend(acc)
        return combined

    def extract_output(self, accumulator):
        if not accumulator or len(accumulator) < 2:
            return {"covariance_matrix": []}
        
        # Convert list of vectors to Numpy arrays
        matrix_array = np.array(accumulator)
        cov_matrix = np.cov(matrix_array.T)
        
        return {
            "covariance_matrix": cov_matrix.tolist(),
            "sample_counts": len(accumulator)
        }

def run_pipeline(argv=None):
    pipeline_options = PipelineOptions(
        runner='DataflowRunner',
        project='maeiour-planetary-grid',
        temp_location='gs://maeiour-dataflow-bucket/temp',
        region='us-central1'
    )
    
    with beam.Pipeline(options=pipeline_options) as p:
        (
            p
            | 'ReadTelemetryPubSub' >> beam.io.ReadFromPubSub(subscription='projects/maeiour-planetary-grid/subscriptions/somatic-telemetry-sub')
            | 'ParseBiometricInput' >> beam.ParDo(ParseSomaticMetrics())
            | 'SlideWindowTenSeconds' >> beam.WindowInto(beam.window.SlidingWindows(size=10, period=2))
            | 'ComputeMovingCovariances' >> beam.CombineGlobally(ComputeCovarianceGrid()).without_defaults()
            | 'RoutePredictionsVertexAI' >> beam.Map(lambda payload: logging.info(f"Emitted calculated metric elect grid: {payload}"))
        )

if __name__ == '__main__':
    logging.getLogger().setLevel(logging.INFO)
    run_pipeline()`}
              </pre>
            )}

            {/* GKE DEPLOYMENT YAML */}
            {activeBlueprintTab === 'GKE_GRPC' && (
              <pre className="text-zinc-300">
{`# =========================================================================
# PERSISTENT BIOMETRIC STREAMING INTERACTION SERVICE (GKE Deployment)
# Deploys the low-latency bidirectional gRPC-Web gateway inside the VPC
# configured with HTTP/S Cloud Loadbalancer IAP auth gate.
# =========================================================================

apiVersion: apps/v1
kind: Deployment
metadata:
  name: maeiour-somatic-grpc-server
  namespace: sovereign-substrate
  labels:
    app: somatic-grpc-gateway
spec:
  replicas: 5
  selector:
    matchLabels:
      app: somatic-grpc-gateway
  template:
    metadata:
      labels:
        app: somatic-grpc-gateway
    spec:
      containers:
      - name: grpc-streamer
        image: gcr.io/maeiour-planetary-grid/somatic-grpc-node:v5.2.0
        ports:
        - containerPort: 50051
          name: grpc-port
        env:
        - name: EXCIT_HZ_TARGET
          value: "128.4"
        - name: ALGORITHMIC_POLARITY
          value: "CENTRIFUGAL"
        resources:
          limits:
            cpu: "2"
            memory: 4Gi
          requests:
            cpu: "500m"
            memory: 1Gi
        securityContext:
          readOnlyRootFilesystem: true
          runAsNonRoot: true
          allowPrivilegeEscalation: false
---
apiVersion: v1
kind: Service
metadata:
  name: somatic-grpc-internal-service
  namespace: sovereign-substrate
  annotations:
    cloud.google.com/neg: '{"ingress": true}' # Network Endpoint Groups backend bypass
spec:
  type: ClusterIP
  ports:
  - port: 50051
    targetPort: 50051
    protocol: TCP
    name: somatic-grpc
  selector:
    app: somatic-grpc-gateway
---
# External HTTP/S Global HTTP Ingress enforcing Identity-Aware Proxy (IAP) Auth at Edge
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: dynamic-somatic-iap-ingress
  namespace: sovereign-substrate
  annotations:
    kubernetes.io/ingress.class: "gce"
    ingress.gcp.kubernetes.io/pre-shared-cert: "aeiou-identity-gateway-cert"
spec:
  defaultBackend:
    service:
      name: somatic-grpc-internal-service
      port:
        number: 50051`}
              </pre>
            )}

            {/* CLOUD SCHEDULER */}
            {activeBlueprintTab === 'SCHEDULER' && (
              <pre className="text-zinc-300">
{`/* =========================================================================
   GCP CLOUD SCHEDULER & WEBHOOK INVERSION CONFIGURATION (HTTP Trigger)
   CRON triggers for periodic economic gravity inversions / magnetic sweep
   ========================================================================= */

{
  "name": "projects/maeiour-planetary-grid/locations/us-central1/jobs/economic-stratum-gravity-inversion",
  "description": "Fires structural inversion script to re-orient magnetic pull algorithms in VPC modules",
  "schedule": "0 0 * * *", // Executed daily at midnight UTC coordinates
  "timeZone": "Etc/UTC",
  "httpTarget": {
    "uri": "https://gate.root.aeiou/api/inversion/execute",
    "httpMethod": "POST",
    "headers": {
      "Content-Type": "application/json",
      "User-Agent": "Google-Cloud-Scheduler",
      "X-Sovereign-Challenge-Signature": "CENTRIFUGAL-INVERSE-SUITE-V4"
    },
    "body": "eyJwbGFuZXRhcnlfaW52ZXJzaW9uX2FjdGl2ZSI6dHJ1ZSwiaW52ZXJ0X3BvbGFyaXR5X29yZGVyIjoiVU9JRUEifQ==", // base64 payload
    "oauthToken": {
      "serviceAccountEmail": "inversion-runner@maeiour-planetary-grid.iam.gserviceaccount.com",
      "scope": "https://www.googleapis.com/auth/cloud-platform"
    }
  },
  "retryConfig": {
    "retryCount": 5,
    "maxBackoffDuration": "3600s",
    "minBackoffDuration": "5s",
    "maxDoublings": 5
  },
  "state": "ENABLED"
}`}
              </pre>
            )}

          </div>

          <div className="flex justify-between items-center bg-black/60 p-4 rounded-md border border-[#1f2833] text-[10.5px] font-mono">
            <span className="text-zinc-500">PROD GATEWAY RESOLVING HEALTHCHECK:</span>
            <span className="text-emerald-400 font-black animate-pulse flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> NS1.ROOT.AEIOU - Private Zone Peered (DNSSEC Enabled)
            </span>
          </div>

        </div>
      )}

    </div>
  );
}
