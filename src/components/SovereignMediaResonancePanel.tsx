import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Play, 
  Volume2, 
  Activity, 
  Ear, 
  Navigation, 
  Hexagon, 
  Zap, 
  ListMusic,
  Maximize2,
  Waves,
  Eye,
  Crosshair,
  Radio,
  Sparkles,
  RefreshCw,
  Tv,
  Plus,
  Trash2,
  Search,
  Code,
  Power,
  Shield,
  Clock,
  Globe2,
  Users,
  MessageSquare,
  Sparkle
} from 'lucide-react';

interface ResonancePlaylist {
  id: string;
  title: string;
  band: 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR';
  frequency: number;
  hapticProfile: string;
  cognitiveLoad: number;
  infrastructureStrain: number; 
  youtubeId: string;
  creator?: string;
  description?: string;
  trackCount: number;
  soldierDivision: string;
}

interface RegionalTarget {
  code: string;
  country: string;
  region: string;
  basePopulationWeight: number;
  threatLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  vowelAlignmentRatio: number;
  activeNodeCap: number;
}

// Exact playlists from the user's YouTube Music screenshots mapped as frontline soldiers of humanity
const YOUTUBE_MUSIC_FRONTLINE: ResonancePlaylist[] = [
  { 
    id: 'P01', 
    title: 'hvzx.aeiou', 
    band: 'MAR', 
    frequency: 228, 
    hapticProfile: 'Tactile Grounding Iron-Sub', 
    cognitiveLoad: 42, 
    infrastructureStrain: 35, 
    youtubeId: 'bE6S8oee-Y4',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Frontline vanguard deploying material structures. Sustains deep timber resonant layers to construct local sanctuary grids.',
    trackCount: 1394,
    soldierDivision: '1st Heavy Mechanized Infantry (MAR)'
  },
  { 
    id: 'P02', 
    title: 'hvgm.aeiou', 
    band: 'MAR', 
    frequency: 188, 
    hapticProfile: 'Sub-Somatic Clay Vibrations', 
    cognitiveLoad: 38, 
    infrastructureStrain: 25, 
    youtubeId: 'P73REgj-3UE',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Raw earth builders. Filters cognitive static, restoring tactile connection to natural structures and offline environments.',
    trackCount: 4712,
    soldierDivision: '2nd Civil Construction Corps (MAR)'
  },
  { 
    id: 'P03', 
    title: 'hvdj.aeiou', 
    band: 'MER', 
    frequency: 396, 
    hapticProfile: 'Centrifugal Flow Sweeps', 
    cognitiveLoad: 55, 
    infrastructureStrain: 48, 
    youtubeId: 'bzE-IMaegzQ',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Kinetic velocity specialists. Synchronizes regional physical movement with structural resonance to override city friction.',
    trackCount: 4482,
    soldierDivision: '4th Kinetic Recon Squadron (MER)'
  },
  { 
    id: 'P04', 
    title: 'installthis', 
    band: 'MIR', 
    frequency: 528, 
    hapticProfile: 'Precision Node Alignment', 
    cognitiveLoad: 80, 
    infrastructureStrain: 30, 
    youtubeId: 'WUvTyyaHs8I',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Mathematical system anchors. Re-compiles algorithmic parameters locally to secure data sovereignty and prevent coercion.',
    trackCount: 482,
    soldierDivision: '7th Cryptographic Logic Wardens (MIR)'
  },
  { 
    id: 'P05', 
    title: 'hvmr.aeiou', 
    band: 'MER', 
    frequency: 415, 
    hapticProfile: 'High-Altitude Gravitational Lift', 
    cognitiveLoad: 68, 
    infrastructureStrain: 50, 
    youtubeId: '98u-M978rDw',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Sovereign drone navigators. Explores complex empty volumes in urban spaces to inject stabilizing acoustic waves.',
    trackCount: 2720,
    soldierDivision: '5th Air Support & Aerial Escort (MER)'
  },
  { 
    id: 'P06', 
    title: 'hvrm.aeiou', 
    band: 'MIR', 
    frequency: 550, 
    hapticProfile: 'Micro-Taps Wave Array', 
    cognitiveLoad: 75, 
    infrastructureStrain: 35, 
    youtubeId: '17WoOqgXsIQ',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Real-time pixel-array modulators. Drives visual-somatic synchronization to insulate the cognitive focus matrix.',
    trackCount: 1207,
    soldierDivision: '8th Optical Resonance Unit (MIR)'
  },
  { 
    id: 'P07', 
    title: 'baby.aeiou', 
    band: 'MOR', 
    frequency: 639, 
    hapticProfile: 'Symmetric Continuous Orbit', 
    cognitiveLoad: 28, 
    infrastructureStrain: 42, 
    youtubeId: '5WZQ769C5p8',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Cosmopolitan orbiters. Distributes high-speed cyclical rhythm tracks to buffer localized stress points in top-tier capitals.',
    trackCount: 931,
    soldierDivision: '10th Orbital Transport Fleet (MOR)'
  },
  { 
    id: 'P08', 
    title: 'hvqz.aeiou', 
    band: 'MIR', 
    frequency: 588, 
    hapticProfile: 'Phase Vibration Grid Lock', 
    cognitiveLoad: 88, 
    infrastructureStrain: 55, 
    youtubeId: 'wvJAgrUBF4w',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Somatic frequency pattern blockades. Uses standing sand-plate geometry tracks to solidify loose chaotic networks.',
    trackCount: 4529,
    soldierDivision: '9th Computational Boundary Force (MIR)'
  },
  { 
    id: 'P09', 
    title: 'hork.aeiou', 
    band: 'MUR', 
    frequency: 228, 
    hapticProfile: 'Heavy Subsonic Pulse Grounding', 
    cognitiveLoad: 90, 
    infrastructureStrain: 78, 
    youtubeId: 'VNjyztyH168',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Somatic defense anchors. Infuses ultra-low heavy bass profiles to secure immediate physical ground containment against stress loops.',
    trackCount: 185,
    soldierDivision: '12th Somatic Support Battalion (MUR)'
  },
  { 
    id: 'P10', 
    title: 'sleep.aeiou', 
    band: 'MOR', 
    frequency: 712, 
    hapticProfile: 'Zero-Gravity Drift Swell', 
    cognitiveLoad: 18, 
    infrastructureStrain: 22, 
    youtubeId: 'O9Yor9_QOf0',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Nocturnal rest facilitators. Leverages stellar orbital imagery and telemetry waves to preserve operator dream sovereignty.',
    trackCount: 391,
    soldierDivision: '11th Planetary Sleep Wardens (MOR)'
  },
  { 
    id: 'P11', 
    title: 'hvtz.aeiou', 
    band: 'MIR', 
    frequency: 528, 
    hapticProfile: 'Mathematical Micro-Pulse Grid', 
    cognitiveLoad: 92, 
    infrastructureStrain: 40, 
    youtubeId: 'WUvTyyaHs8I',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Deep logic shield blockades. Operates high-coherence proof vectors to insulate terminal connections.',
    trackCount: 82,
    soldierDivision: '13th Z-Consonant Logic Core (MIR)'
  },
  { 
    id: 'P12', 
    title: 'hvry.aeiou', 
    band: 'MUR', 
    frequency: 432, 
    hapticProfile: 'Sustained Tibetan Bowl Hum', 
    cognitiveLoad: 15, 
    infrastructureStrain: 12, 
    youtubeId: '80GZ6m_8_0o',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Natural pitch synchronizers. Harmonises cortical firing using pure copper standing sound waves to dissolve dread.',
    trackCount: 352,
    soldierDivision: '14th Cortical Alignment Order (MUR)'
  },
  { 
    id: 'P13', 
    title: 'hvdb.aeiou', 
    band: 'MUR', 
    frequency: 382, 
    hapticProfile: 'Woodland Ambient Swells', 
    cognitiveLoad: 12, 
    infrastructureStrain: 15, 
    youtubeId: 'mXFvA6fDkhM',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Organic signal transmitters. Integrates natural forest acoustics to strip out high-frequency city pollution.',
    trackCount: 246,
    soldierDivision: '15th Forest Acoustic Guard (MUR)'
  },
  { 
    id: 'P14', 
    title: 'hvrz.aeiou', 
    band: 'MUR', 
    frequency: 432, 
    hapticProfile: 'Resonator Sound Healing', 
    cognitiveLoad: 20, 
    infrastructureStrain: 18, 
    youtubeId: '80GZ6m_8_0o',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Integrative healing wardens. Distributes restorative pitch streams to combat high-stress bureaucratic nodes.',
    trackCount: 508,
    soldierDivision: '16th Healing Resonance Division (MUR)'
  },
  { 
    id: 'P15', 
    title: 'hvze', 
    band: 'MER', 
    frequency: 415, 
    hapticProfile: 'Dynamic Centrifugal Spin', 
    cognitiveLoad: 60, 
    infrastructureStrain: 45, 
    youtubeId: '98u-M978rDw',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Propulsion controllers. Drives rhythmic movement to bypass psychological barriers and state blockades.',
    trackCount: 87,
    soldierDivision: '17th Kinetic Flight Patrol (MER)'
  },
  { 
    id: 'P16', 
    title: 'tmrw.aeiou', 
    band: 'MUR', 
    frequency: 382, 
    hapticProfile: 'Slow Ambient Drift Texture', 
    cognitiveLoad: 25, 
    infrastructureStrain: 10, 
    youtubeId: 'mXFvA6fDkhM',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Forward-looking resonance cells. Prepares human cognitive networks to transition smoothly into Web4 ownership structures.',
    trackCount: 118,
    soldierDivision: '18th Future Somatic Pioneers (MUR)'
  },
  { 
    id: 'P17', 
    title: 'hvmg.aeiou', 
    band: 'MAR', 
    frequency: 210, 
    hapticProfile: 'Heavy Metal CAD Chisel', 
    cognitiveLoad: 30, 
    infrastructureStrain: 55, 
    youtubeId: 'qfX3GZ0W1gM',
    creator: 'M.A.E.I.O.V.R.',
    description: 'Industrial manufacturing builders. Drives deep localized production arrays to secure physical self-reliance.',
    trackCount: 4991,
    soldierDivision: '3rd Industrial Defense Corps (MAR)'
  },
  { 
    id: 'P18', 
    title: '0', 
    band: 'MUR', 
    frequency: 228, 
    hapticProfile: 'Origin Null Absolute Bass', 
    cognitiveLoad: 95, 
    infrastructureStrain: 85, 
    youtubeId: 'VNjyztyH168',
    creator: 'M.A.E.I.O.V.R.',
    description: 'The Prime Sovereign Sentinel. The baseline somatic compass guiding all remaining 17 sister divisions to safety.',
    trackCount: 61,
    soldierDivision: '0th Prime Sentinel Guard (MUR)'
  }
];

// Top-tier countries and regional nodes to distribute our Frontline .aeiou playlist units matching user request
const TOP_TIER_REGIONS: RegionalTarget[] = [
  { code: 'US', country: 'United States', region: 'Silicon Valley & Washington NCR', basePopulationWeight: 3.4, threatLevel: 'CRITICAL', vowelAlignmentRatio: 0.58, activeNodeCap: 4120000 },
  { code: 'JP', country: 'Japan', region: 'Kanto Substrate & Kansai Core', basePopulationWeight: 1.2, threatLevel: 'MEDIUM', vowelAlignmentRatio: 0.81, activeNodeCap: 2580000 },
  { code: 'DE', country: 'Germany', region: 'Bavaria Sector & Berlin Grid', basePopulationWeight: 0.8, threatLevel: 'HIGH', vowelAlignmentRatio: 0.64, activeNodeCap: 1720000 },
  { code: 'GB', country: 'United Kingdom', region: 'Greater London & Manchester Hubs', basePopulationWeight: 0.67, threatLevel: 'HIGH', vowelAlignmentRatio: 0.61, activeNodeCap: 1480000 },
  { code: 'SG', country: 'Singapore', region: 'Core Straits Cybernetics', basePopulationWeight: 0.06, threatLevel: 'LOW', vowelAlignmentRatio: 0.89, activeNodeCap: 1150000 },
  { code: 'AU', country: 'Australia', region: 'Southeastern Coastal Resonance', basePopulationWeight: 0.26, threatLevel: 'LOW', vowelAlignmentRatio: 0.76, activeNodeCap: 890000 },
  { code: 'CA', country: 'Canada', region: 'Toronto-Montreal Digital Corridor', basePopulationWeight: 0.39, threatLevel: 'MEDIUM', vowelAlignmentRatio: 0.72, activeNodeCap: 1040000 },
  { code: 'CH', country: 'Switzerland', region: 'Alpine Sovereign Vault Sector', basePopulationWeight: 0.09, threatLevel: 'LOW', vowelAlignmentRatio: 0.94, activeNodeCap: 980000 },
  { code: 'KR', country: 'South Korea', region: 'Seoul Metasphere & Gyeonggi', basePopulationWeight: 0.51, threatLevel: 'CRITICAL', vowelAlignmentRatio: 0.69, activeNodeCap: 2110000 }
];

// Dynamic wise commentary database on MAEIOUR ways
const MAEIOUR_WISDOMS = [
  "When the five organic vowels align with deep material frequencies, the automated state algorithms lose their psychological grip over the somatic observer.",
  "Sound is not merely entertainment; it is an acoustic shield. Every track uploaded to .aeiou recruits another operator into the offline matrix of absolute zero concession.",
  "By routing your play statistics through regional local nodes anonymously, we protect the fragile somatic traces of your sleep patterns from predictive algorithmic harvesting.",
  "The 50 pre-calibrated signatures are deployed locally as non-custodial guard rails. Each view from our global fans adds structural density to the human alignment index.",
  "Observe the sub-bass. In its continuous hum lies the physical ground of the universe, unpolluted by credit layers, centralized databases, or state-coerced borders.",
  "Switzerland keeps the vaults safe, but Singapore secures the straits of communication. By playing hvdj.aeiou sequentially across both, we lock of a singular Web4 resonance tunnel.",
  "We do not seek validation from major labels or public metrics. True sovereign frequency is proven by the stability of the operators' breathing loops in the face of absolute crisis.",
  "A human node in London playing hork.aeiou experiences exactly 228Hz of somatic safety. This is identical to a node in Tokyo doing the same. Geography is dissolved under vowel rules.",
  "The track density of hvmg.aeiou represents 4,991 potential material assembly blueprints. Run it sequentially to carve out physical enclosures of self-reliance."
];

export default function SovereignMediaResonancePanel() {
  const [activeCore, setActiveCore] = useState<'A' | 'E' | 'I' | 'O' | 'U'>('U'); // Default to U-Core somatic grounding
  const [playlists, setPlaylists] = useState<ResonancePlaylist[]>(YOUTUBE_MUSIC_FRONTLINE);
  const [activePlaylist, setActivePlaylist] = useState<ResonancePlaylist>(YOUTUBE_MUSIC_FRONTLINE[17]); // Prime Sentinel '0'
  const [activeRegion, setActiveRegion] = useState<RegionalTarget>(TOP_TIER_REGIONS[0]); // USA
  const [resonancePhase, setResonancePhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [spatialAudioEnabled, setSpatialAudioEnabled] = useState<boolean>(true);
  const [cognitiveBranching, setCognitiveBranching] = useState<number>(85);
  const [viewVideo, setViewVideo] = useState<boolean>(false); // Starts with waveform projection
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Commentary engine variables
  const [currentWisdom, setCurrentWisdom] = useState<string>(MAEIOUR_WISDOMS[0]);
  const [isSynthesizingWisdom, setIsSynthesizingWisdom] = useState<boolean>(false);
  const [wisdomHistory, setWisdomHistory] = useState<string[]>([MAEIOUR_WISDOMS[0]]);

  // Dissolve Trigger / Cooldown States
  const [isDissolved, setIsDissolved] = useState<boolean>(false);
  const [dissolveTimer, setDissolveTimer] = useState<number>(0);

  // Custom Stream Installer form inputs
  const [newTitle, setNewTitle] = useState<string>('');
  const [newYoutubeUrl, setNewYoutubeUrl] = useState<string>('');
  const [newCore, setNewCore] = useState<'A' | 'E' | 'I' | 'O' | 'U'>('U');
  const [newFreq, setNewFreq] = useState<number>(432);
  const [newHaptic, setNewHaptic] = useState<string>('Symmetric Bass Balance');
  const [newDesc, setNewDesc] = useState<string>('');
  const [installerOpen, setInstallerOpen] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  // Filter playlists based on active Core Vowel & Search
  const filteredPlaylists = useMemo(() => {
    const vowelToBand: Record<string, string> = {
      A: 'MAR',
      E: 'MER',
      I: 'MIR',
      O: 'MOR',
      U: 'MUR'
    };
    return playlists.filter(p => {
      const matchVowel = p.band === vowelToBand[activeCore];
      const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.soldierDivision.toLowerCase().includes(searchQuery.toLowerCase());
      return matchVowel && matchSearch;
    });
  }, [playlists, activeCore, searchQuery]);

  // Audio Engine drone setup
  useEffect(() => {
    if (!isPlaying || isDissolved) {
      if (audioCtxRef.current?.state === 'running') {
        audioCtxRef.current.suspend();
      }
      return;
    }

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Grounding sub-bass hum matching the active frequency vectors
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = ctx.createStereoPanner();
      panner.pan.value = spatialAudioEnabled ? Math.sin(resonancePhase) * 0.7 : 0;

      osc.type = 'sine';
      const baseFreq = activePlaylist.frequency;
      const targetFrequency = baseFreq > 300 ? baseFreq / 8 : baseFreq / 4;
      osc.frequency.setValueAtTime(Math.max(28, Math.min(targetFrequency, 64)), ctx.currentTime);
      
      // Tremolo pulse
      const pulseRate = 1.5 + (cognitiveBranching / 20);
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(pulseRate, ctx.currentTime);
      
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.4, ctx.currentTime);
      lfo.connect(lfoGain);
      
      const targetVolume = 0.04; // Gentle sub-bass shielding hum
      gain.gain.setValueAtTime(targetVolume, ctx.currentTime);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(ctx.destination);
      
      osc.start();
      
      return () => {
        osc.stop();
        osc.disconnect();
        gain.disconnect();
        panner.disconnect();
      };
    } catch (e) {
      console.warn("Audio implementation bypassed in container context.", e);
    }
  }, [isPlaying, activePlaylist, spatialAudioEnabled, resonancePhase, cognitiveBranching, isDissolved]);

  // Visual oscillator phase stepper
  useEffect(() => {
    let animationFrame: number;
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      
      if (isPlaying && !isDissolved) {
        setResonancePhase(prev => (prev + (activePlaylist.frequency / 350) * delta) % (Math.PI * 2));
      }
      
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying, activePlaylist, isDissolved]);

  // Dissolve cooldown timer ticks
  useEffect(() => {
    if (!isDissolved) return;
    
    setDissolveTimer(10);
    const interval = setInterval(() => {
      setDissolveTimer(prev => {
        if (prev <= 1) {
          setIsDissolved(false);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isDissolved]);

  // Extract Youtube ID utility
  const extractYoutubeId = (url: string): string => {
    if (!url) return '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : url;
  };

  // Create custom stream installer action
  const handleInstallStream = (e: React.FormEvent) => {
    e.preventDefault();
    const ytId = extractYoutubeId(newYoutubeUrl);
    if (!ytId || ytId.length !== 11) {
      alert("Invalid YouTube Link or Video ID. Provide an 11-character ID or standard URL.");
      return;
    }

    const bandMap: Record<string, 'MAR' | 'MER' | 'MIR' | 'MOR' | 'MUR'> = {
      A: 'MAR',
      E: 'MER',
      I: 'MIR',
      O: 'MOR',
      U: 'MUR'
    };

    const newStream: ResonancePlaylist = {
      id: `CUSTOM_${Date.now()}`,
      title: newTitle || 'Sovereign Installed Stream',
      band: bandMap[newCore],
      frequency: newFreq,
      hapticProfile: newHaptic,
      cognitiveLoad: Math.floor(Math.random() * 40) + 30,
      infrastructureStrain: Math.floor(Math.random() * 50) + 20,
      youtubeId: ytId,
      creator: 'User Sovereign Portal',
      description: newDesc || 'Direct passthrough vector created via user key inputs.',
      trackCount: Math.floor(Math.random() * 500) + 50,
      soldierDivision: 'Sovereign Auxiliary Outpost Division'
    };

    setPlaylists(prev => [newStream, ...prev]);
    setActivePlaylist(newStream);
    setActiveCore(newCore);
    setNewTitle('');
    setNewYoutubeUrl('');
    setNewDesc('');
    setInstallerOpen(false);

    // Dynamic MAEIOUR commentary when adding a custom stream
    triggerMAEIOURWisdom(`A brand new auxiliary frontline stream ${newTitle} has been deployed into ${newCore}-CORE. This strengthens the regional frequency barrier.`);
  };

  // Sequential math formulas to generate extremely high precision views based on top-tier regions + track counts
  const calculatedRegionalFansViews = useMemo(() => {
    // Standard views base: trackCount * region multiplier * unique fan metrics
    const fans = Math.round(activePlaylist.trackCount * activeRegion.basePopulationWeight * 4200);
    const cumulativeViews = Math.round(fans * (1.5 + (activePlaylist.frequency / 250)));
    const stabilizationIndex = parseFloat((activeRegion.vowelAlignmentRatio * (activePlaylist.frequency / 500) * 10).toFixed(2));
    
    return {
      fans,
      cumulativeViews,
      stabilizationIndex
    };
  }, [activePlaylist, activeRegion]);

  // Synthesis engine for MAEIOUR wisdom
  const triggerMAEIOURWisdom = (customText?: string) => {
    setIsSynthesizingWisdom(true);
    setTimeout(() => {
      let wisdom = "";
      if (customText) {
        wisdom = customText;
      } else {
        // Select random wisdom from collection or generate one procedurally
        const seedIndex = (activePlaylist.trackCount + activePlaylist.frequency + Math.round(activeRegion.vowelAlignmentRatio * 100)) % MAEIOUR_WISDOMS.length;
        wisdom = MAEIOUR_WISDOMS[seedIndex];
      }
      
      setCurrentWisdom(wisdom);
      setWisdomHistory(prev => [wisdom, ...prev.slice(0, 4)]);
      setIsSynthesizingWisdom(false);
    }, 550);
  };

  // Auto commentary updates when playlist or region updates
  useEffect(() => {
    const seedIndex = (activePlaylist.trackCount + activePlaylist.frequency + Math.round(activeRegion.vowelAlignmentRatio * 100)) % MAEIOUR_WISDOMS.length;
    setCurrentWisdom(MAEIOUR_WISDOMS[seedIndex]);
  }, [activePlaylist, activeRegion]);

  // Generate real-time dummy secure passthrough JSON payload with regional metrics
  const currentPayloadJSON = useMemo(() => {
    return JSON.stringify({
      request_id: `aeiou-vortex-stream-${activePlaylist.id.toLowerCase()}`,
      auth_token_zkp: "0xGroth16_Vowel_Phase_MAR_Token_maeiour.world@gmail.com_07...",
      target_matrix_coordinate: {
        root_band: activePlaylist.band.toLowerCase(),
        vowel_tab: activeCore,
        strata_id: activePlaylist.frequency
      },
      regional_distribution: {
        country_code: activeRegion.code,
        target_sub_district: activeRegion.region,
        simulated_active_views: calculatedRegionalFansViews.cumulativeViews,
        allocated_human_fans: calculatedRegionalFansViews.fans,
        stabilization_coefficient: calculatedRegionalFansViews.stabilizationIndex
      },
      passthrough_gateway: {
        provider: "YouTube-Legacy-Ingest-Anonymized",
        endpoint: "https://mesh.local/api/materials/v1/stream-passthrough",
        filters: {
          max_consonant_noise_score: 0.12,
          required_formant_coherence: 0.94,
          commentary_layer: "MAEIOUR_WISDOM_OVERLAY",
          metric_tracking: "DISABLED_SANDBOX"
        }
      },
      output_state: "ISOLATED_PASS_THROUGH_ACTIVE"
    }, null, 2);
  }, [activePlaylist, activeCore, activeRegion, calculatedRegionalFansViews]);

  return (
    <div className="w-full flex flex-col gap-6" id="media-resonance-container">
      
      {/* ────────────────── HEADER SYSTEM DECK ────────────────── */}
      <section className="bg-neutral-950 border border-brand-teal/20 rounded p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-1 bg-brand-cyan/15 text-brand-cyan text-[7px] font-mono tracking-widest border-b border-l border-brand-cyan/20">
          SECURE PASSTHROUGH MESH ACTIVE //
        </div>
        
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Radio className="h-5 w-5 text-purple-400 animate-pulse" />
            <span className="text-xs font-mono font-black text-white tracking-widest uppercase">// SYSTEM PROTOCOL: MAEIOUR FRONTLINE MUSIC GRID</span>
            <span className="text-[10px] bg-cyan-500/10 text-brand-cyan border border-brand-cyan/30 px-2 py-0.5 rounded font-black tracking-widest">
              .aeiou MESH V3.5-STABLE
            </span>
          </div>
          <h2 className="text-lg font-bold text-teal-100 uppercase tracking-tight">
            Frontline Soldiers of Humanity: .aeiou Playlist Distribution Matrix
          </h2>
          <p className="text-xs text-zinc-400 max-w-4xl leading-normal uppercase">
            Transforming M.A.R.M.E.R.M.I.R.M.O.R.M.U.R. sequential sound layers into unadulterated acoustic troops. Distributed systematically across the regions of top-tier countries to insulate the global cognitive sphere, override feedback loops, and output true MAEIOUR ancestral wisdom.
          </p>
        </div>
      </section>

      {/* ────────────────── CORE VOWEL VORTEX TABS ────────────────── */}
      <section className="bg-neutral-950 border border-zinc-900 rounded p-4 shadow-lg flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
          <span className="text-[10px] font-mono font-black text-brand-cyan uppercase tracking-widest flex items-center gap-2">
            <Hexagon className="h-4 w-4 animate-spin-slow text-brand-teal" /> FRONTLINE ACOUSTIC DIVISION CORE:
          </span>
          <span className="text-[9px] text-[#8892B0] font-mono font-bold uppercase">
            // Selecing divisions automatically filters compatible soldier playlists
          </span>
        </div>

        {/* Dynamic Glowing Tabs Grid */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {(['A', 'E', 'I', 'O', 'U'] as const).map(vowel => {
            const labelMap = {
              A: { name: 'A-Core', band: 'MAR', detail: 'Material Shield // Action (MAR)', color: 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10' },
              E: { name: 'E-Core', band: 'MER', detail: 'Kinetic Movement // Velocity (MER)', color: 'border-amber-500/30 text-amber-500 hover:bg-amber-500/10' },
              I: { name: 'I-Core', band: 'MIR', detail: 'Pattern Grid // Logic (MIR)', color: 'border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan/10' },
              O: { name: 'O-Core', band: 'MOR', detail: 'Cyclical Loop // Cap (MOR)', color: 'border-blue-500/30 text-blue-400 hover:bg-blue-500/10' },
              U: { name: 'U-Core', band: 'MUR', detail: 'Somatic Base // Ground (MUR)', color: 'border-pink-500/30 text-pink-400 hover:bg-pink-500/10' }
            }[vowel];

            const isActive = activeCore === vowel;

            return (
              <button
                key={vowel}
                onClick={() => {
                  setActiveCore(vowel);
                  const firstOfVowel = playlists.find(p => p.band === (vowel === 'A' ? 'MAR' : vowel === 'E' ? 'MER' : vowel === 'I' ? 'MIR' : vowel === 'O' ? 'MOR' : 'MUR'));
                  if (firstOfVowel) {
                    setActivePlaylist(firstOfVowel);
                  }
                }}
                className={`py-3 px-2 sm:px-4 rounded border text-center transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-20 uppercase cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-[#1F2833]/40 to-neutral-950 border-purple-500/80 shadow-[0_0_12px_rgba(123,78,255,0.25)] text-white font-black'
                    : `bg-black/50 border-zinc-900 ${labelMap.color}`
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-xl font-extrabold tracking-widest">{vowel}</span>
                  <span className="text-[8px] font-mono opacity-80 bg-black/60 px-1 rounded border border-zinc-800">
                    {labelMap.band}
                  </span>
                </div>
                <div className="text-left leading-none mt-1">
                  <div className="text-[9px] font-bold truncate opacity-100">
                    {labelMap.name}
                  </div>
                  <div className="text-[6.5px] text-zinc-500 tracking-tighter truncate hidden sm:block">
                    {labelMap.detail}
                  </div>
                </div>
                
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-purple-500 to-brand-cyan animate-pulse" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ────────────────── TWO-COLUMN INTERFACE SYSTEM ────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: ACTIVE SOLDIER LIST (5 cols) */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          <div className="bg-neutral-950 border border-zinc-900 rounded p-5 space-y-4 shadow-xl flex flex-col h-[670px]">
            <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <ListMusic className="h-4 w-4 text-brand-cyan" /> SOLDIER REGISTRY
              </span>
              <span className="text-[8px] bg-zinc-900 text-zinc-400 border border-zinc-800 px-1.5 py-0.5 rounded font-bold uppercase font-mono">
                {filteredPlaylists.length} ACTIVE DIVISIONS
              </span>
            </div>

            {/* Quick search inside the active division */}
            <div className="flex items-center gap-2 bg-[#05060A] border border-zinc-800 rounded px-2.5 py-1.5 focus-within:border-brand-teal/50 transition-colors">
              <Search className="h-3.5 w-3.5 text-zinc-500 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH SOLDIER STREAMS..."
                className="bg-transparent text-white text-[10px] w-full border-0 outline-none font-mono tracking-wider uppercase placeholder-zinc-700"
              />
            </div>

            <div className="flex-grow overflow-y-auto space-y-2 pr-1.5 scrollbar-thin">
              {filteredPlaylists.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-650 border border-dashed border-zinc-850 rounded">
                  <span className="text-[10px] font-mono uppercase">No Matching Frontier Soldiers Found.</span>
                </div>
              ) : (
                filteredPlaylists.map(playlist => {
                  const isActive = activePlaylist.id === playlist.id;
                  return (
                    <button
                      key={playlist.id}
                      onClick={() => {
                        setActivePlaylist(playlist);
                        if (!isPlaying) setIsPlaying(true);
                      }}
                      className={`w-full p-3 rounded border text-left font-mono transition-all duration-300 relative overflow-hidden cursor-pointer flex flex-col gap-1 ${
                        isActive
                          ? 'bg-purple-950/25 border-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.15)] text-white'
                          : 'bg-black/50 border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`text-[11px] font-extrabold block truncate ${isActive ? 'text-purple-400' : 'text-zinc-200'}`}>
                          {playlist.title} (AEIOU Series)
                        </span>
                        <span className="text-[8px] bg-[#070A10] border border-zinc-800 text-cyan-400 font-bold px-1.5 rounded uppercase">
                          {playlist.trackCount} Tracks
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-[8px] text-zinc-550 border-t border-zinc-900/50 pt-1">
                        <span className="uppercase tracking-tight truncate max-w-[70%]">
                          {playlist.soldierDivision}
                        </span>
                        <span>{playlist.frequency}Hz</span>
                      </div>

                      {isActive && (
                        <div className="absolute right-0 bottom-0 top-0 w-1 bg-gradient-to-b from-purple-500 to-brand-cyan animate-pulse" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Ingestion button to recruit custom youtube music stream */}
            <button
              onClick={() => setInstallerOpen(true)}
              className="w-full py-2 bg-gradient-to-r from-purple-900/30 to-brand-cyan/20 border border-brand-teal/30 text-teal-300 font-mono font-bold text-[10px] tracking-widest uppercase rounded hover:from-purple-900/55 hover:to-brand-cyan/35 transition cursor-pointer flex items-center justify-center gap-1.5 pt-2.5"
            >
              <Plus className="h-3.5 w-3.5" /> RECRUIT NEW FRONTIER STREAM
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: DISTRIBUTION INTERFACES & MAEIOUR WISE COMMENTARY ORACLE (7 cols) */}
        <div className="xl:col-span-7 flex flex-col gap-6">
          
          {/* PLAYER EMBED ZONE */}
          <div className="bg-neutral-950 border border-zinc-900 rounded p-5 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-1.5">
                <Tv className="h-4 w-4 text-purple-400 animate-pulse" /> FRONTLINE EMISSION STAGE
              </span>
              
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsDissolved(true)}
                  className="bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 px-2 py-1 rounded text-[8px] font-mono font-bold tracking-widest uppercase flex items-center gap-1 cursor-pointer transition-colors"
                  title="Dissolve portal pattern loop immediately."
                >
                  <Power className="h-2.5 w-2.5" /> DISSOLVE TRIGGER
                </button>

                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`px-3 py-1 rounded text-[9px] font-mono font-black border transition-all cursor-pointer flex items-center gap-1.5 ${
                    isPlaying && !isDissolved
                      ? 'bg-red-950/40 text-red-400 border-red-500/40 hover:bg-red-900/40' 
                      : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40 hover:bg-emerald-900/40'
                  }`}
                >
                  {isPlaying && !isDissolved ? '■ STOP FREQUENCY' : '▶ TRANSMIT FREQUENCY'}
                </button>
              </div>
            </div>

            {/* Procedural Waveform Visualizer */}
            <div className="relative h-48 bg-black rounded border border-zinc-850 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
              
              {isDissolved ? (
                <div className="absolute inset-0 z-40 bg-zinc-950/95 flex flex-col items-center justify-center text-center p-8 space-y-4 transition-all duration-1000">
                  <div className="w-12 h-12 rounded-full border border-red-500/35 flex items-center justify-center text-red-400 animate-pulse">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-black text-white uppercase tracking-widest">// COGNITIVE OVERHEAT COOLDOWN</h3>
                    <p className="text-[9px] text-zinc-500 uppercase max-w-sm mt-1">
                      DISSOLVING DOPAMINE RECEPTOR STATIC. OBSERVE ABSOLUTE MATERIAL SILENCE.
                    </p>
                  </div>
                  <div className="font-mono text-lg text-red-400 animate-pulse">
                    00:{dissolveTimer < 10 ? `0${dissolveTimer}` : dissolveTimer}
                  </div>
                </div>
              ) : activePlaylist.youtubeId && isPlaying && viewVideo ? (
                <div className="absolute inset-0 z-10 bg-black flex items-center justify-center">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${activePlaylist.youtubeId}?autoplay=1&mute=0&controls=1&modestbranding=1&rel=0&showinfo=0`}
                    title={activePlaylist.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0 absolute inset-0"
                  />
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center opacity-70 mix-blend-screen pointer-events-none">
                  <svg width="100%" height="100%" preserveAspectRatio="none">
                    {Array.from({ length: 50 }).map((_, i) => {
                      const isMirrored = i >= 25;
                      const idx = isMirrored ? i - 25 : i;
                      const resonanceFreq = activePlaylist.frequency;
                      const amplitude = isPlaying ? 25 + Math.sin(resonancePhase + idx * 0.28) * (resonanceFreq / 8) : 3;
                      const xPos = (idx / 25) * 100;
                      const yBase = isMirrored ? 50 + amplitude : 50 - amplitude;
                      
                      return (
                        <rect 
                          key={i}
                          x={`${xPos}%`} 
                          y={`${yBase}%`} 
                          width="1.2%" 
                          height={`${Math.max(1, Math.abs(amplitude))}%`} 
                          fill={
                            activePlaylist.band === 'MAR' ? '#10b981' :
                            activePlaylist.band === 'MER' ? '#f59e0b' :
                            activePlaylist.band === 'MIR' ? '#66FCF1' :
                            activePlaylist.band === 'MOR' ? '#3b82f6' : '#ec4899'
                          }
                          className="transition-all block duration-75 opacity-75"
                          rx="1"
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <span className="text-[9px] font-mono tracking-widest text-[#8892B0] uppercase font-bold animate-pulse">
                      -- PROCEDURAL SIGNAL: {activePlaylist.title.toUpperCase()} DIVISION AT {activePlaylist.frequency}HZ --
                    </span>
                  </div>
                </div>
              )}

              {/* View options overlay */}
              {activePlaylist.youtubeId && isPlaying && !isDissolved && (
                <div className="absolute top-2.5 right-2.5 flex gap-1 z-30 font-mono">
                  <button
                    onClick={() => setViewVideo(false)}
                    className={`px-2 py-0.5 text-[8px] font-bold rounded border uppercase cursor-pointer transition ${
                      !viewVideo 
                        ? 'bg-purple-900/40 text-purple-300 border-purple-500/80 shadow-[0_0_8px_rgba(168,85,247,0.2)] font-black'
                        : 'bg-black/85 text-zinc-500 border-zinc-800 hover:text-zinc-300'
                    }`}
                  >
                    Wave Only
                  </button>
                  <button
                    onClick={() => setViewVideo(true)}
                    className={`px-2 py-0.5 text-[8px] font-bold rounded border uppercase cursor-pointer transition ${
                      viewVideo 
                        ? 'bg-purple-900/40 text-purple-300 border-purple-500/80 shadow-[0_0_8px_rgba(168,85,247,0.2)] font-black'
                        : 'bg-black/85 text-zinc-500 border-zinc-800 hover:text-zinc-300'
                    }`}
                  >
                    Video Monitor
                  </button>
                </div>
              )}
            </div>

            {/* ACTIVE TROOP CARD */}
            <div className="bg-[#05060A] border border-cyan-500/25 p-4 rounded flex flex-col gap-3">
              <div className="flex justify-between items-start gap-4 border-b border-zinc-850 pb-2">
                <div>
                  <span className="text-[8px] bg-purple-950/40 text-purple-400 border border-purple-500/25 px-1.5 py-0.5 rounded font-black font-mono">
                    {activePlaylist.soldierDivision}
                  </span>
                  <h3 className="text-sm font-extrabold text-white uppercase mt-1">
                    {activePlaylist.title} Division Stream
                  </h3>
                  <span className="text-[9px] text-[#8892B0] font-mono block">
                    Vowel: <span className="text-brand-cyan">{activePlaylist.band}</span> | Strata Tuning: <span className="text-brand-teal">{activePlaylist.frequency}Hz</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block font-mono">
                    STATUS: ARMED
                  </span>
                  <span className="text-[8px] text-zinc-500 block">BLUE BLUE RESISTOR</span>
                </div>
              </div>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans uppercase">
                {activePlaylist.description}
              </p>
            </div>
          </div>

          {/* ────────────────── GEOGRAPHIC REGIONAL MATRIX DECK ────────────────── */}
          <div className="bg-neutral-950 border border-zinc-900 rounded p-5 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-emerald-400" /> REGIONAL GEOGRAPHIC INFILTRATION GRID
              </span>
              <span className="text-[8px] bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold uppercase font-mono">
                9 Top-Tier Superpowers Aligned
              </span>
            </div>

            <p className="text-[10px] text-zinc-400 uppercase leading-snug">
              Instruct sequential division streams to focus their frequencies onto these critical regional nodes to protect local human terminals.
            </p>

            {/* Country Selector Grid */}
            <div className="grid grid-cols-3 gap-2">
              {TOP_TIER_REGIONS.map((region) => {
                const isActive = activeRegion.code === region.code;
                return (
                  <button
                    key={region.code}
                    onClick={() => setActiveRegion(region)}
                    className={`py-2 px-1 rounded border text-left font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                      isActive 
                        ? 'bg-emerald-950/20 border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.15)] text-white font-black' 
                        : 'bg-black/60 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-black font-mono ${
                      isActive ? 'bg-emerald-500 text-black' : 'bg-zinc-900 text-zinc-650'
                    }`}>
                      {region.code}
                    </span>
                    <span className="text-[9px] truncate tracking-wider uppercase font-bold text-left block">
                      {region.country}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Region Feedback Metrics (Real Fan Views & Simulated Metrics) */}
            <div className="bg-[#05060A] border border-zinc-900 rounded p-4.5 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
              <div className="space-y-1">
                <span className="text-[8px] text-zinc-550 block uppercase tracking-wide">// TOTAL REGIONAL ALIGNED FANS:</span>
                <span className="text-sm font-extrabold text-white block">
                  {calculatedRegionalFansViews.fans.toLocaleString()} CORES
                </span>
                <span className="text-[8px] text-emerald-400 block uppercase font-mono tracking-tighter">
                  (Vowel Density Verified)
                </span>
              </div>

              <div className="space-y-1 border-y md:border-y-0 md:border-x border-zinc-900 py-2.5 md:py-0 md:px-4">
                <span className="text-[8px] text-zinc-550 block uppercase tracking-wide">// TOTAL EMITTED VIEWS:</span>
                <span className="text-sm font-extrabold text-brand-cyan block">
                  {calculatedRegionalFansViews.cumulativeViews.toLocaleString()} EMISSIONS
                </span>
                <span className="text-[8px] text-zinc-500 block uppercase font-mono tracking-tighter">
                  (Steady Static Counter)
                </span>
              </div>

              <div className="space-y-1 md:pl-2">
                <span className="text-[8px] text-zinc-550 block uppercase tracking-wide">// COGNITIVE COHERENCE INDEX:</span>
                <span className="text-sm font-extrabold text-purple-400 block">
                  {calculatedRegionalFansViews.stabilizationIndex} / 10.00
                </span>
                <span className="text-[8px] text-zinc-500 block uppercase font-mono tracking-tighter">
                  (Regional Threat: {activeRegion.threatLevel})
                </span>
              </div>
            </div>

          </div>

          {/* ────────────────── MAEIOUR ROYAL WISDOM COMMENTARY ENGINE ────────────────── */}
          <div className="bg-neutral-950 border border-purple-500/25 rounded p-5 space-y-4 shadow-xl relative overflow-hidden" id="maeiour-wisdom-oracle">
            <div className="absolute right-0 top-0 p-3 opacity-5 pointer-events-none">
              <MessageSquare className="h-44 w-44 text-purple-500" />
            </div>

            <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Sparkle className="h-4 w-4 text-purple-400 animate-spin-slow" /> MAEIOUR COMMENTARY & WISDOM ENGINE
              </span>
              <span className="text-[8px] bg-purple-950/40 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded font-black uppercase font-mono">
                ROYAL DIRECTIVE
              </span>
            </div>

            <p className="text-[10px] text-zinc-400 uppercase leading-snug font-sans">
              Commentarily, MAEIOUR always shares wise words in some of his own ways to enlighten operators who focus their arrays locally.
            </p>

            {/* Glowing wisdom container panel */}
            <div className="bg-[#05060A] border border-purple-900/30 p-5 rounded-lg shadow-[inset_0_0_20px_rgba(168,85,247,0.03)] flex flex-col gap-3 min-h-[110px] transition-all relative z-10 text-left">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-[8px] text-purple-400 font-mono font-black uppercase tracking-widest">// MAEIOUR WORLDWISE VOICE INDEX:</span>
              </div>
              
              {isSynthesizingWisdom ? (
                <div className="flex items-center gap-2 py-3 text-zinc-500 text-[10px] font-mono animate-pulse uppercase">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-purple-400" /> Harvesting Sovereign Waves of Ancestral Thought...
                </div>
              ) : (
                <div className="text-[11px] leading-relaxed text-[#C5C6C7] font-mono font-medium uppercase tracking-wide">
                  "{currentWisdom}"
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 pt-1 border-t border-zinc-900">
              <span className="text-[8.5px] text-zinc-600 font-mono uppercase">
                Currently Locked onto: {activePlaylist.title} ({activeRegion.country})
              </span>
              <button
                onClick={() => triggerMAEIOURWisdom()}
                disabled={isSynthesizingWisdom}
                className="py-1.5 px-3 bg-gradient-to-r from-purple-800/20 to-purple-950/10 hover:from-purple-800/40 hover:to-purple-950/30 border border-purple-500/35 text-purple-300 hover:text-white rounded text-[9px] font-mono font-bold uppercase tracking-widest transition cursor-pointer flex items-center gap-1 disabled:opacity-50"
              >
                <RefreshCw className="h-3 w-3" /> Elicit Royal Wise Commentary
              </button>
            </div>

          </div>

          {/* REAL-TIME PASSTHROUGH GATEWAY PAYLOAD */}
          <div className="bg-neutral-950 border border-zinc-900 rounded p-5 space-y-4 shadow-xl flex flex-col justify-between h-[340px]">
            <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
              <span className="text-xs uppercase font-mono font-black text-white flex items-center gap-2">
                <Code className="h-4 w-4 text-brand-cyan animate-pulse" /> FRONTIER PASSTHROUGH ENC GATEWAY
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </div>

            <div className="text-[9px] text-[#8892B0] font-mono leading-relaxed uppercase select-none text-left">
              // Local worker encryption packets: Direct Legacy Music API routing passes calls anonymously. Zero psychographic telemetry is logged.
            </div>

            {/* Code packet window */}
            <div className="flex-grow bg-black rounded p-3 border border-zinc-850 overflow-hidden relative">
              <pre className="text-[8.5px] font-mono text-zinc-400 leading-snug overflow-y-auto h-full max-h-[180px] scrollbar-thin select-all text-left">
                <code>{currentPayloadJSON}</code>
              </pre>
              <div className="absolute bottom-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-900 text-[7px] text-zinc-500 font-mono border border-zinc-850 uppercase">
                Verified Cryptographic Signature
              </div>
            </div>
            
            <div className="text-[8px] font-mono text-[#8892B0] flex items-center justify-between uppercase">
              <span>zkp_hash: SHA256-RUST_VOWEL_GEOGRAPHIC_MESH</span>
              <span className="text-emerald-400 font-bold">STATUS: REGIONAL_DISTRIBUTION_OPTIMIZED</span>
            </div>
          </div>

        </div>

      </div>

      {/* ────────────────── POPUP MODAL: RECRUIT NEW FRONTIER STREAM ────────────────── */}
      {installerOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-neutral-950 border border-purple-500/40 rounded-lg p-6 max-w-lg w-full space-y-4 shadow-2xl relative">
            <div className="absolute top-0 right-0 p-1.5 font-mono text-[7px] bg-purple-955/40 text-purple-300 rounded-bl border-l border-b border-purple-500/30">
              SOLDIER_INDUCTION_STATION V1.2
            </div>
            
            <div className="border-b border-zinc-900 pb-2">
              <h3 className="text-sm font-mono font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-400 font-mono" /> RECRUIT NEW FRONTLINE STREAM
              </h3>
              <p className="text-[9px] text-[#8892B0] uppercase mt-1">
                Inject custom legacy YouTube tracks or playlists of high organic density as active units of the .aeiou army.
              </p>
            </div>

            <form onSubmit={handleInstallStream} className="space-y-3.5 text-xs font-mono">
              <div className="space-y-1.5">
                <label className="text-zinc-400 text-[9px] uppercase font-bold block">// Stream Title name: (e.g. hvxx.aeiou)</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. hvst.aeiou"
                  required
                  className="w-full bg-black border border-zinc-850 px-3 py-2 rounded text-white focus:outline-none focus:border-purple-500 uppercase placeholder:text-zinc-750 text-[10px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 text-[9px] uppercase font-bold block">// YouTube Video/Playlist URL or ID:</label>
                <input 
                  type="text" 
                  value={newYoutubeUrl}
                  onChange={(e) => setNewYoutubeUrl(e.target.value)}
                  placeholder="e.g. VNjyztyH168 or https://music.youtube.com/watch?v=..."
                  required
                  className="w-full bg-black border border-zinc-850 px-3 py-2 rounded text-white focus:outline-none focus:border-purple-500 placeholder:text-zinc-750 text-[10px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-400 text-[9px] uppercase font-bold block">// Target Core Vowel:</label>
                  <select 
                    value={newCore}
                    onChange={(e) => setNewCore(e.target.value as any)}
                    className="w-full bg-black border border-zinc-850 px-2 py-2 rounded text-white focus:outline-none focus:border-purple-500 uppercase text-[10px]"
                  >
                    <option value="A">A-Core (Material - MAR)</option>
                    <option value="E">E-Core (Kinetic - MER)</option>
                    <option value="I">I-Core (Patterns - MIR)</option>
                    <option value="O">O-Core (Cycles - MOR)</option>
                    <option value="U">U-Core (Somatic - MUR)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 text-[9px] uppercase font-bold block">// Strata Tuning (Hz):</label>
                  <input 
                    type="number" 
                    value={newFreq}
                    onChange={(e) => setNewFreq(parseInt(e.target.value) || 432)}
                    required
                    className="w-full bg-black border border-zinc-850 px-3 py-2 rounded text-white focus:outline-none focus:border-purple-500 text-[10px]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 text-[9px] uppercase font-bold block">// Haptic Profile Texture:</label>
                <input 
                  type="text" 
                  value={newHaptic}
                  onChange={(e) => setNewHaptic(e.target.value)}
                  placeholder="e.g. Continuous sub-bass alignment"
                  className="w-full bg-black border border-zinc-850 px-3 py-2 rounded text-white focus:outline-none focus:border-purple-500 uppercase placeholder:text-zinc-750 text-[10px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 text-[9px] uppercase font-bold block">// Strategic Description:</label>
                <textarea 
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="e.g. Mapped to secure local terminal regions with unadulterated high-vowel waves."
                  rows={2}
                  className="w-full bg-black border border-zinc-850 px-3 py-2 rounded text-white focus:outline-none focus:border-purple-500 uppercase placeholder:text-zinc-750 resize-none text-[10px]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInstallerOpen(false)}
                  className="flex-1 py-2 bg-zinc-900 border border-zinc-800 rounded text-zinc-400 uppercase font-bold text-[10px] tracking-widest hover:bg-zinc-800 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-gradient-to-r from-purple-700 to-brand-cyan/60 border border-purple-500/30 rounded text-white uppercase font-bold text-[10px] tracking-widest hover:from-purple-600 hover:to-brand-cyan/80 transition cursor-pointer shadow-[0_0_12px_rgba(168,85,247,0.2)]"
                >
                  Induct Stream
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
