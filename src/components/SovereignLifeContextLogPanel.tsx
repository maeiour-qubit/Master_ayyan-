import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Activity, Globe, Users, TrendingUp, Compass, ShieldAlert, Info, Sparkles, 
  RotateCcw, Cpu, Zap, Heart, Shield, Terminal, Search, Trash2, Code, Share2, 
  Plus, Play, Pause, Sliders, ChevronRight, FileText, Check, Copy, Hammer, CornerDownRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface HappeningLog {
  id: string;
  timestamp: string;
  origin: 'IN-VIVO' | 'EX-VIVO' | 'SPATIAL' | 'AFTERMATH';
  status: 'info' | 'success' | 'warning' | 'critical';
  title: string;
  description: string;
  metrics: {
    healthDelta: number;
    harmonyDelta: number;
    excitationDelta: number;
    populationImpact: number;
    resourceLoad: number;
  };
  details: {
    autonomicVoltage?: string;
    sepsisRatio?: string;
    spatialCoordinates?: string;
    entropyCoeff?: number;
    regionalResources?: string;
    lifeDetrimentIndex?: number;
  };
}

export default function SovereignLifeContextLogPanel() {
  // Real-time ticking state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(1); // 1x, 2x, 5x
  const [activeTab, setActiveTab] = useState<'STREAM' | 'METADATA_EXPLORER' | 'DIAGNOSTICS'>('STREAM');

  // Core reactive parameters (influenced by sliders & happenings)
  const [health, setHealth] = useState<number>(88.4);
  const [harmony, setHarmony] = useState<number>(0.72);
  const [excitation, setExcitation] = useState<number>(14.2); // Hz
  const [populationDensity, setPopulationDensity] = useState<number>(7839210000); // Earth spatial citizens
  const [resourceAvailability, setResourceAvailability] = useState<number>(81.5); // % global resources left

  // Sliders for control matrix
  const [decayResistance, setDecayResistance] = useState<number>(65); // 0-100%
  const [biosphereSync, setBiosphereSync] = useState<number>(78); // 0-100%
  const [resourceThroughput, setResourceThroughput] = useState<number>(42); // 0-100%
  const [sovereignPriority, setSovereignPriority] = useState<number>(85); // 0-100%

  // Filter conditions
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [originFilter, setOriginFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Selected Log Item for inspection
  const [selectedLogId, setSelectedLogId] = useState<string | null>("BOOT-INIT");

  // Terminal telemetry logs
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "INITIALIZING SOVEREIGN LIFE CONTEXT LOG PROTOCOL v3.9...",
    "COGNITIVE INTERACTION SPAN MOUNTED AT OKTO-COHERENCY.",
    "SYNCING BIOSPHERIC FEED WITH LOCAL BODY METERS..."
  ]);

  // Chart data history state
  const [chartHistory, setChartHistory] = useState<Array<{
    time: string;
    sovereignty: number;
    health: number;
    harmony: number;
    resource: number;
  }>>([
    { time: '12:00', sovereignty: 82.5, health: 85, harmony: 0.70 * 100, resource: 85.0 },
    { time: '13:00', sovereignty: 83.1, health: 86, harmony: 0.71 * 100, resource: 84.2 },
    { time: '14:00', sovereignty: 81.8, health: 84, harmony: 0.69 * 100, resource: 83.5 },
    { time: '15:00', sovereignty: 84.4, health: 87, harmony: 0.73 * 100, resource: 82.8 },
    { time: '16:00', sovereignty: 86.0, health: 88, harmony: 0.75 * 100, resource: 82.1 },
    { time: '17:00', sovereignty: 87.2, health: 88.4, harmony: 0.72 * 100, resource: 81.5 },
  ]);

  // Feed logs list state
  const [logs, setLogs] = useState<HappeningLog[]>([
    {
      id: "BOOT-INIT",
      timestamp: "18:24:12 UTC",
      origin: "AFTERMATH",
      status: "success",
      title: "Sovereign Coherence Sync Formulated",
      description: "Established clean interlock coefficient across 7.8B world population units. Base sovereignty calculation engaged.",
      metrics: {
        healthDelta: 1.2,
        harmonyDelta: 0.05,
        excitationDelta: 0.2,
        populationImpact: 142000,
        resourceLoad: -0.1
      },
      details: {
        autonomicVoltage: "78.4 mV",
        sepsisRatio: "0.01%",
        spatialCoordinates: "51.5074° N, 0.1278° W (GRID-ALPHA)",
        entropyCoeff: 0.024,
        regionalResources: "Abundant [94% Coherence]",
        lifeDetrimentIndex: 2.1
      }
    },
    {
      id: "HAP-EX-002",
      timestamp: "18:22:05 UTC",
      origin: "EX-VIVO",
      status: "info",
      title: "Atmospheric Temperature Gradient Stable",
      description: "Sensor networks detect positive heat dispersal near boundary surface layer, balancing molecular expansion velocity.",
      metrics: {
        healthDelta: 0.1,
        harmonyDelta: 0.02,
        excitationDelta: -0.1,
        populationImpact: 0,
        resourceLoad: 0.05
      },
      details: {
        autonomicVoltage: "74.1 mV",
        sepsisRatio: "0.02%",
        spatialCoordinates: "40.7128° N, 74.0060° W",
        entropyCoeff: 0.081,
        regionalResources: "Moderate Thermal Flux [71.2%]",
        lifeDetrimentIndex: 4.8
      }
    },
    {
      id: "HAP-SP-003",
      timestamp: "18:20:11 UTC",
      origin: "SPATIAL",
      status: "warning",
      title: "Regional Population Density Congestion Detected",
      description: "High density accumulation in Zone-8 triggers cellular friction. Sovereign energy flow redirected to shield neural hubs.",
      metrics: {
        healthDelta: -1.4,
        harmonyDelta: -0.06,
        excitationDelta: 1.1,
        populationImpact: -45000,
        resourceLoad: -1.2
      },
      details: {
        autonomicVoltage: "61.3 mV",
        sepsisRatio: "1.45%",
        spatialCoordinates: "35.6762° N, 139.6503° E (Tokyo Sector)",
        entropyCoeff: 0.384,
        regionalResources: "Under Heavy Stress [42.1%]",
        lifeDetrimentIndex: 12.4
      }
    },
    {
      id: "HAP-IV-004",
      timestamp: "18:18:30 UTC",
      origin: "IN-VIVO",
      status: "success",
      title: "Myocardial Micro-Fibrillation Stabilized",
      description: "Autonomic feedback loop successfully damped unexpected pacemaking spike, securing persistent hemodynamic rhythm.",
      metrics: {
        healthDelta: 3.5,
        harmonyDelta: 0.08,
        excitationDelta: -2.3,
        populationImpact: 0,
        resourceLoad: 0.1
      },
      details: {
        autonomicVoltage: "82.9 mV",
        sepsisRatio: "0.00%",
        spatialCoordinates: "CORONARY SENSOR HUB 04",
        entropyCoeff: 0.005,
        regionalResources: "N/A [Internal Matrix]",
        lifeDetrimentIndex: 0.12
      }
    },
    {
      id: "HAP-AF-005",
      timestamp: "18:16:44 UTC",
      origin: "AFTERMATH",
      status: "critical",
      title: "Local Bio-Entropy Surge: Tissue Ribcage Decelerated",
      description: "Pathological sequence 14B reflecting slight calcium leakage without protection. Overriding with sovereign temporal repair.",
      metrics: {
        healthDelta: -4.8,
        harmonyDelta: -0.12,
        excitationDelta: 3.4,
        populationImpact: -1800,
        resourceLoad: -2.4
      },
      details: {
        autonomicVoltage: "44.2 mV",
        sepsisRatio: "18.34%",
        spatialCoordinates: "RIBCAGE OSTEOLYTIC HUB 12",
        entropyCoeff: 0.724,
        regionalResources: "Depleted Substructure [19.4%]",
        lifeDetrimentIndex: 44.8
      }
    }
  ]);

  // Formulating aftermath calculated state variables
  // Sovereignty of Life Index calculation based on body metrics, global state & slider weights
  const sovereignLifeIndex = useMemo(() => {
    const baseVal = (health * 0.45) + (harmony * 100 * 0.35) + ((100 - excitation) * 0.20);
    const sliderModifier = (decayResistance * 0.25) + (biosphereSync * 0.25) + (sovereignPriority * 0.50);
    const calculated = (baseVal * 0.65) + (sliderModifier * 0.35);
    return Math.min(100, Math.max(0, calculated));
  }, [health, harmony, excitation, decayResistance, biosphereSync, sovereignPriority]);

  const rawEntropyImpact = useMemo(() => {
    return Math.max(0, (100 - sovereignLifeIndex) * 0.6 + (100 - resourceAvailability) * 0.4);
  }, [sovereignLifeIndex, resourceAvailability]);

  const protectedLifePercent = useMemo(() => {
    return Math.min(100, Math.max(3.5, (sovereignLifeIndex * 0.8) + (biosphereSync * 0.2)));
  }, [sovereignLifeIndex, biosphereSync]);

  // Filter logs list based on user choices
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchSearch = searchQuery === '' || 
        log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.origin.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchOrigin = originFilter === 'ALL' || log.origin === originFilter;
      const matchStatus = statusFilter === 'ALL' || log.status === statusFilter;
      
      return matchSearch && matchOrigin && matchStatus;
    });
  }, [logs, searchQuery, originFilter, statusFilter]);

  // Get active log item
  const selectedLogItem = useMemo(() => {
    return logs.find(log => log.id === selectedLogId) || logs[0] || null;
  }, [logs, selectedLogId]);

  // Simulation tick logic
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 3000 / simulationSpeed;
    const interval = setInterval(() => {
      // 1. Slightly drift metrics
      setHealth(prev => {
        // Boosted by decayResistance
        const targetDecay = (decayResistance - 50) * 0.05;
        const drift = (Math.random() - 0.52) * 1.5 + targetDecay;
        return Math.min(100, Math.max(10, parseFloat((prev + drift).toFixed(2))));
      });

      setHarmony(prev => {
        const drift = (Math.random() - 0.49) * 0.02 + (biosphereSync - 70) * 0.0003;
        return Math.min(1.0, Math.max(0.1, parseFloat((prev + drift).toFixed(3))));
      });

      setExcitation(prev => {
        const drift = (Math.random() - 0.5) * 0.8;
        return Math.min(45.0, Math.max(1.5, parseFloat((prev + drift).toFixed(1))));
      });

      setResourceAvailability(prev => {
        // Decays naturally, resourceThroughput slows/speeds consumption
        const drain = (resourceThroughput / 100) * 0.2 + 0.05;
        const drift = -drain + (Math.random() * 0.1);
        return Math.min(100, Math.max(1, parseFloat((prev + drift).toFixed(2))));
      });

      setPopulationDensity(prev => {
        const growth = Math.floor((Math.random() - 0.45) * 12800 * simulationSpeed);
        return prev + growth;
      });

      // 2. Generate a dynamic event
      const origins: Array<'IN-VIVO' | 'EX-VIVO' | 'SPATIAL' | 'AFTERMATH'> = ['IN-VIVO', 'EX-VIVO', 'SPATIAL', 'AFTERMATH'];
      const currentOrigin = origins[Math.floor(Math.random() * origins.length)];
      
      const pad = (n: number) => n.toString().padStart(2, '0');
      const now = new Date();
      const timestampStr = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} UTC`;
      const idStr = `HAP-${currentOrigin[0]}${currentOrigin[1]}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

      // Preset pool options based on the randomized origin
      let eventTitle = '';
      let eventDesc = '';
      let eventStatus: 'info' | 'success' | 'warning' | 'critical' = 'info';
      let healthChg = 0;
      let harmChg = 0;
      let excitChg = 0;
      let popChg = 0;
      let resChg = 0;
      let lat = ((Math.random() * 180) - 90).toFixed(4);
      let lng = ((Math.random() * 360) - 180).toFixed(4);
      let coord = `${lat}° N, ${lng}° W`;
      let detailsText = '';

      if (currentOrigin === 'IN-VIVO') {
        const bodilyEvents = [
          {
            title: "Cellular Mitotic Division Realignment",
            desc: "Pristine genetic template overlay resolved anomalies in cellular replication phase.",
            status: "success" as const, hDelta: 1.8, haDelta: 0.02, exDelta: -0.4, pop: 0, res: 0.02,
            details: "Cell mitosis rate corrected to -0.012% drift frequency"
          },
          {
            title: "Coronary Arterial Silt Dispersion",
            desc: "Nanoscale vessel scrubbing operations registered mild friction. Lipid density cleared.",
            status: "success" as const, hDelta: 2.1, haDelta: 0.04, exDelta: -0.8, pop: 0, res: 0.05,
            details: "Endovascular velocity: 52 cm/s [nominal]"
          },
          {
            title: "Autonomic Voltage Excitation Overload",
            desc: "Neurological signaling spike recorded near cervical ganglia. Sympathetic surge observed.",
            status: "warning" as const, hDelta: -1.5, haDelta: -0.05, exDelta: 4.8, pop: 0, res: -0.15,
            details: "Voltage peak at 112 mV. Parasympathetic intervention pending."
          },
          {
            title: "pH Level Academic Drift",
            desc: "Minor acidosis detected in blood matrix, cellular potassium pump operating near limit.",
            status: "warning" as const, hDelta: -0.9, haDelta: -0.03, exDelta: 0.8, pop: 0, res: -0.05,
            details: "Computed arterial pH: 7.31 [nominal baseline: 7.42]"
          },
          {
            title: "Cytokine Inflammatory Trigger Cascade",
            desc: "Slight defense protocol activated in respiratory bronchial tract. Immune pathways heightened.",
            status: "critical" as const, hDelta: -3.6, haDelta: -0.08, exDelta: 3.1, pop: 0, res: -0.4,
            details: "IL-6 transcription rate surged to 14.5x target density"
          }
        ];
        const choice = bodilyEvents[Math.floor(Math.random() * bodilyEvents.length)];
        eventTitle = choice.title;
        eventDesc = choice.desc;
        eventStatus = choice.status;
        healthChg = choice.hDelta;
        harmChg = choice.haDelta;
        excitChg = choice.exDelta;
        popChg = choice.pop;
        resChg = choice.res;
        coord = "BIO-SCAN LAYER 1-A";
        detailsText = choice.details;
      } else if (currentOrigin === 'EX-VIVO') {
        const ambientEvents = [
          {
            title: "Sovereignty Atmospheric Shield Intact",
            desc: "External electromagnetic flux within normal boundaries. Background microwave residue consistent.",
            status: "success" as const, hDelta: 0.4, haDelta: 0.01, exDelta: -0.2, pop: 0, res: 0.0,
            details: "Coherence margin: 99.85%"
          },
          {
            title: "External Toxic Aerosol Containment",
            desc: "Particulate cluster mapped in immediate 5m spatial radius. Local ventilation filter isolated vectors.",
            status: "info" as const, hDelta: 0.8, haDelta: 0.01, exDelta: 0.0, pop: 120, res: -0.02,
            details: "AQI filtered from 144 to 12 in real-time"
          },
          {
            title: "Local Humidity Imbalance",
            desc: "Dehydration indices rising in active sensor periphery. Transpiration strain registers.",
            status: "warning" as const, hDelta: -0.5, haDelta: -0.01, exDelta: 0.5, pop: 0, res: -0.05,
            details: "Atmosphere moisture content: 28% [target range: 45-60%]"
          }
        ];
        const choice = ambientEvents[Math.floor(Math.random() * ambientEvents.length)];
        eventTitle = choice.title;
        eventDesc = choice.desc;
        eventStatus = choice.status;
        healthChg = choice.hDelta;
        harmChg = choice.haDelta;
        excitChg = choice.exDelta;
        popChg = choice.pop;
        resChg = choice.res;
        detailsText = choice.details;
      } else if (currentOrigin === 'SPATIAL') {
        const popEvents = [
          {
            title: "Population Hivemind Resonance Achieved",
            desc: "Mass coordination coefficient matches biophilic baseline. Harmonious integration peaks.",
            status: "success" as const, hDelta: 1.2, haDelta: 0.09, exDelta: -0.5, pop: 1450000, res: 0.1,
            details: "Unified target sync index: 0.82"
          },
          {
            title: "Urban Resource Squeeze Alert",
            desc: "Intense spatial density in eastern quadrant matches higher thermodynamic load. Fuel availability declines.",
            status: "warning" as const, hDelta: -0.8, haDelta: -0.04, exDelta: 0.9, pop: -8500, res: -1.8,
            details: "Per-capita allocation margin lowered. Energy grid friction rising."
          },
          {
            title: "Epidemiological Sepsis Transmission Contained",
            desc: "Smart vector firewall locked surrounding population borders. Survival rate restored.",
            status: "success" as const, hDelta: 1.5, haDelta: 0.05, exDelta: -0.2, pop: 68000, res: -0.3,
            details: "Transmission R-value reduced to 0.44 globally"
          },
          {
            title: "Severe Regional Power Grid Deceleration",
            desc: "Infrastructure entropy breach limits support systems across 4 mapped megacities.",
            status: "critical" as const, hDelta: -2.3, haDelta: -0.07, exDelta: 2.1, pop: -145000, res: -3.5,
            details: "Cascading outage load: 45 GW offset requested."
          }
        ];
        const choice = popEvents[Math.floor(Math.random() * popEvents.length)];
        eventTitle = choice.title;
        eventDesc = choice.desc;
        eventStatus = choice.status;
        healthChg = choice.hDelta;
        harmChg = choice.haDelta;
        excitChg = choice.exDelta;
        popChg = choice.pop;
        resChg = choice.res;
        detailsText = choice.details;
      } else {
        const mathEvents = [
          {
            title: "Sovereignty of Life Formula Balance Recalibrated",
            desc: "Positive aftermath correction. Mathematical models match real-world biophilic projection perfectly.",
            status: "success" as const, hDelta: 2.5, haDelta: 0.06, exDelta: -1.0, pop: 45000, res: 0.5,
            details: "Delta-S (State Variance) reduced to 0.0014 ppm"
          },
          {
            title: "Entropy Deterioration Warning Level 2",
            desc: "Continuous elapsed time steps with zero alignment locks trigger potential longevity penalties.",
            status: "warning" as const, hDelta: -2.0, haDelta: -0.04, exDelta: 1.5, pop: -20000, res: -0.8,
            details: "State decay probability rising: 14.8%"
          },
          {
            title: "Full Zero-Entropy Matrix Alignment Sync",
            desc: "Sovereign protocol forced alignment on all monitored anatomical nodes globally.",
            status: "success" as const, hDelta: 4.5, haDelta: 0.12, exDelta: -3.2, pop: 850000, res: 1.2,
            details: "Autogenous correction: 100% stable."
          }
        ];
        const choice = mathEvents[Math.floor(Math.random() * mathEvents.length)];
        eventTitle = choice.title;
        eventDesc = choice.desc;
        eventStatus = choice.status;
        healthChg = choice.hDelta;
        harmChg = choice.haDelta;
        excitChg = choice.exDelta;
        popChg = choice.pop;
        resChg = choice.res;
        detailsText = choice.details;
      }

      // 3. Assemble and prepend the new HappeningLog
      const newLogItem: HappeningLog = {
        id: idStr,
        timestamp: timestampStr,
        origin: currentOrigin,
        status: eventStatus,
        title: eventTitle,
        description: eventDesc,
        metrics: {
          healthDelta: parseFloat(healthChg.toFixed(2)),
          harmonyDelta: parseFloat(harmChg.toFixed(3)),
          excitationDelta: parseFloat(excitChg.toFixed(1)),
          populationImpact: popChg,
          resourceLoad: parseFloat(resChg.toFixed(2))
        },
        details: {
          autonomicVoltage: `${(70 + (healthChg * 2) + (Math.random() * 5)).toFixed(1)} mV`,
          sepsisRatio: `${Math.max(0.00, (0.15 - (harmChg * 0.5) + (Math.random() * 0.1))).toFixed(2)}%`,
          spatialCoordinates: coord,
          entropyCoeff: parseFloat(Math.max(0.001, 0.15 - (healthChg * 0.015) + (Math.random() * 0.01)).toFixed(4)),
          regionalResources: detailsText || "NOMINAL STATE LEVEL 4",
          lifeDetrimentIndex: parseFloat(Math.max(0.1, 15 - (healthChg * 2) - (harmChg * 10)).toFixed(2))
        }
      };

      setLogs(prev => [newLogItem, ...prev.slice(0, 49)]); // keep max 50 logs in rolling buffer
      
      // Update terminal log and append to stream
      setTerminalLogs(prev => [
        `[${timestampStr}] LOGGED: ${eventTitle} (Impact: H:${healthChg > 0 ? '+' : ''}${healthChg} / HA:${harmChg > 0 ? '+' : ''}${harmChg})`,
        ...prev.slice(0, 19)
      ]);

      // 4. Update the chart history list
      setChartHistory(prev => {
        const timeLabel = timestampStr.substring(0, 5);
        // compute dynamic local sovereign value
        const localSovereignty = sovereignLifeIndex;
        const updated = [...prev, {
          time: timeLabel,
          sovereignty: parseFloat(localSovereignty.toFixed(1)),
          health: health,
          harmony: parseFloat((harmony * 100).toFixed(1)),
          resource: resourceAvailability
        }];
        return updated.slice(-15); // keep last 15 points
      });

    }, intervalTime);

    return () => clearInterval(interval);
  }, [isPlaying, simulationSpeed, health, harmony, excitation, resourceAvailability, decayResistance, biosphereSync, resourceThroughput, sovereignPriority, sovereignLifeIndex, logs]);

  // Handle manual incident trigger
  const [manualTitle, setManualTitle] = useState<string>('');
  const [manualOrigin, setManualOrigin] = useState<'IN-VIVO' | 'EX-VIVO' | 'SPATIAL' | 'AFTERMATH'>('IN-VIVO');
  const [manualStatus, setManualStatus] = useState<'info' | 'success' | 'warning' | 'critical'>('warning');
  const [manualDesc, setManualDesc] = useState<string>('');

  const injectManualIncident = () => {
    if (!manualTitle.trim()) return;

    const pad = (n: number) => n.toString().padStart(2, '0');
    const now = new Date();
    const timestampStr = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} UTC`;
    const idStr = `MAN-${manualOrigin[0]}${manualOrigin[1]}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    // Establish dynamic aftermath changes based on selected class
    let healthChg = manualStatus === 'critical' ? -8.5 : manualStatus === 'warning' ? -3.0 : manualStatus === 'success' ? 5.0 : 0.5;
    let harmChg = manualStatus === 'critical' ? -0.15 : manualStatus === 'warning' ? -0.05 : manualStatus === 'success' ? 0.12 : 0.02;
    let excitChg = manualStatus === 'critical' ? 7.5 : manualStatus === 'warning' ? 3.0 : manualStatus === 'success' ? -4.0 : 1.2;
    let popImpact = manualOrigin === 'SPATIAL' && manualStatus === 'critical' ? -250000 : manualOrigin === 'SPATIAL' && manualStatus === 'success' ? 450000 : 0;
    let resLoad = manualStatus === 'critical' ? -6.0 : manualStatus === 'success' ? 3.5 : -1.5;

    const manualItem: HappeningLog = {
      id: idStr,
      timestamp: timestampStr,
      origin: manualOrigin,
      status: manualStatus,
      title: `[MANUAL PROTOCOL] ${manualTitle}`,
      description: manualDesc || "Self-directed sovereignty alteration injected by active administrator context.",
      metrics: {
        healthDelta: healthChg,
        harmonyDelta: harmChg,
        excitationDelta: excitChg,
        populationImpact: popImpact,
        resourceLoad: resLoad
      },
      details: {
        autonomicVoltage: `${(65 + (healthChg * 1.5)).toFixed(1)} mV`,
        sepsisRatio: `${manualStatus === 'critical' ? '12.45%' : '0.12%'}`,
        spatialCoordinates: manualOrigin === 'SPATIAL' ? "ADMIN FORCE SHIELD 01" : "USER FOCUS CAVITY",
        entropyCoeff: manualStatus === 'critical' ? 0.852 : 0.015,
        regionalResources: "Direct Intervention Matrix Override",
        lifeDetrimentIndex: manualStatus === 'critical' ? 88.5 : 2.4
      }
    };

    // Prepend logs
    setLogs(prev => [manualItem, ...prev]);
    setSelectedLogId(idStr);

    // Update real-time state offsets
    setHealth(prev => Math.min(100, Math.max(10, parseFloat((prev + healthChg).toFixed(2)))));
    setHarmony(prev => Math.min(1.0, Math.max(0.1, parseFloat((prev + harmChg).toFixed(3)))));
    setExcitation(prev => Math.min(45.0, Math.max(1.5, parseFloat((prev + excitChg).toFixed(1)))));
    setResourceAvailability(prev => Math.min(100, Math.max(1, parseFloat((prev + resLoad).toFixed(2)))));

    setTerminalLogs(prev => [
      `[${timestampStr}] ADMIN OVERRIDE INJECTED: "${manualTitle}" (Impact: H:${healthChg} / HA:${harmChg})`,
      ...prev.slice(0, 19)
    ]);

    // Reset fields
    setManualTitle('');
    setManualDesc('');
  };

  // Export telemetries
  const [copyFeedback, setCopyFeedback] = useState<boolean>(false);
  const handleExportTelemetry = () => {
    const rawTelemetry = {
      exportedAt: new Date().toISOString(),
      governedEmail: "maeiour.world@gmail.com",
      sovereigntyIndex: sovereignLifeIndex.toFixed(2),
      averageHealth: health,
      averageHarmony: harmony,
      averageExcitationHz: excitation,
      worldEntitiesMonitored: populationDensity,
      resourceStagedLeft: resourceAvailability,
      entropyStressLevel: rawEntropyImpact.toFixed(2),
      activeCellShieldsPercent: protectedLifePercent.toFixed(1),
      happeningsLogCount: logs.length,
      currentControlMatrix: {
        decayResistancePercent: decayResistance,
        biosphereSynchronyPercent: biosphereSync,
        throughputRatePercent: resourceThroughput,
        priorityLevelPercent: sovereignPriority
      },
      latestHappeningStream: logs.slice(0, 10)
    };

    navigator.clipboard.writeText(JSON.stringify(rawTelemetry, null, 2));
    setCopyFeedback(true);
    setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] Telemetry metrics packet exported to administrator clipboard.`, ...prev]);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div id="SovereignLifeContextLogPanel" className="bg-[#040508] text-zinc-100 flex flex-col gap-6 w-full max-w-7xl mx-auto rounded-3xl border border-zinc-900 overflow-hidden shadow-[0_35px_60px_-15px_rgba(3,7,18,0.9)]">
      
      {/* HEADER ROW */}
      <div className="bg-[#090b11] p-6 border-b border-zinc-900 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Glow backdrop decorative */}
        <div className="absolute right-0 top-0 w-80 h-32 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-64 h-20 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

        <div className="flex items-center gap-4">
          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-2xl relative">
            <Globe className="w-8 h-8 text-indigo-400 animate-spin" style={{ animationDuration: '16s' }} />
            <span className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-[#090b11] animate-pulse"></span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-black font-mono uppercase tracking-widest text-zinc-100">
                SOVEREIGN LIFE CONTEXT LOG (SLCL)
              </h1>
              <span className="px-2 py-0.5 text-[8.5px] font-mono font-bold bg-indigo-950/40 text-indigo-300 border border-indigo-900/40 rounded-full uppercase tracking-wider">
                V3.9-Stable
              </span>
            </div>
            <p className="text-[10.5px] text-zinc-550 font-mono mt-0.5 uppercase tracking-wide leading-none">
              // Real-Time In-Vivo Anatomy Log paired with Ex-Vivo Global Biophysical telemetry
            </p>
          </div>
        </div>

        {/* SIMULATION TIMER CONTROLS */}
        <div className="flex flex-wrap items-center gap-3 bg-zinc-950/60 p-2.5 rounded-2xl border border-zinc-900/60 font-mono text-[10px]">
          <div className="flex items-center gap-2 border-r border-zinc-850 pr-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-zinc-400 font-bold uppercase tracking-wider">SIMULATION DRIVER:</span>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                isPlaying ? 'bg-amber-950/40 text-amber-400 border border-amber-900/30' : 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="font-extrabold uppercase">{isPlaying ? 'PAUSE' : 'RESUME'}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-zinc-500 font-bold">SPEED:</span>
            {[1, 2, 5].map(speed => (
              <button
                key={speed}
                onClick={() => setSimulationSpeed(speed)}
                className={`px-2 py-1 rounded cursor-pointer transition-all ${
                  simulationSpeed === speed
                    ? 'bg-zinc-900 text-indigo-400 font-black border border-zinc-800'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CORE SCORECARD GRID (Sovereignty and Aftermath Calculations) */}
      <div className="px-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Metric 1: Sovereign Life Index (SLI) */}
        <div className="p-4 bg-zinc-950/50 border border-zinc-900 hover:border-zinc-800 rounded-2xl relative overflow-hidden transition-all flex flex-col justify-between">
          <div className="absolute right-3 top-3">
            <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">SOVEREIGNTY OF LIFE (SLI)</span>
            <span className="text-2xl font-black font-mono tracking-tight mt-1.5 block text-white">
              {sovereignLifeIndex.toFixed(2)}%
            </span>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-900/60">
            <div className="flex justify-between items-center text-[9px] font-mono mb-1.5">
              <span className="text-zinc-500 uppercase">BIOPHILIC CONFORMITY:</span>
              <span className={`font-bold uppercase ${sovereignLifeIndex > 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {sovereignLifeIndex > 80 ? 'SUPREME' : sovereignLifeIndex > 60 ? 'OPTIMAL' : 'STRUGGLING'}
              </span>
            </div>
            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${sovereignLifeIndex}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 2: Global Spatial Population */}
        <div className="p-4 bg-zinc-950/50 border border-zinc-900 hover:border-zinc-800 rounded-2xl relative overflow-hidden transition-all flex flex-col justify-between">
          <div className="absolute right-3 top-3">
            <Users className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">SPATIAL HUMAN ENTITIES</span>
            <span className="text-lg font-black font-mono tracking-tight mt-1.5 block text-zinc-200">
              {populationDensity.toLocaleString()}
            </span>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-900/60">
            <div className="flex justify-between items-center text-[9px] font-mono">
              <span className="text-zinc-500 uppercase">SHIELD COVERAGE:</span>
              <span className="text-emerald-400 font-bold">{protectedLifePercent.toFixed(1)}%</span>
            </div>
            <p className="text-[8px] font-mono text-zinc-600 mt-1 leading-normal uppercase">
              // {Math.floor(populationDensity * (protectedLifePercent / 100)).toLocaleString()} SECURED UNDER LOCAL BIO-SHIELD
            </p>
          </div>
        </div>

        {/* Metric 3: Resource Availability & Consumption */}
        <div className="p-4 bg-zinc-950/50 border border-zinc-900 hover:border-zinc-800 rounded-2xl relative overflow-hidden transition-all flex flex-col justify-between">
          <div className="absolute right-3 top-3">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">GLOBAL RESOURCE ASSETS</span>
            <span className="text-2xl font-black font-mono tracking-tight mt-1.5 block text-emerald-400">
              {resourceAvailability.toFixed(2)}%
            </span>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-900/60">
            <div className="flex justify-between items-center text-[9px] font-mono mb-1.5">
              <span className="text-zinc-500 uppercase">DEPLETION TIMELINE:</span>
              <span className="text-sky-400 font-bold uppercase">STABLE</span>
            </div>
            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${resourceAvailability}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 4: Entropy Penalty Index */}
        <div className="p-4 bg-zinc-950/50 border border-zinc-900 hover:border-zinc-800 rounded-2xl relative overflow-hidden transition-all flex flex-col justify-between">
          <div className="absolute right-3 top-3">
            <ShieldAlert className="w-5 h-5 text-rose-500" />
          </div>
          <div>
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">ENTROPY DETRIMENT LOAD</span>
            <span className="text-2xl font-black font-mono tracking-tight mt-1.5 block text-rose-500">
              {rawEntropyImpact.toFixed(2)}%
            </span>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-900/60">
            <div className="flex justify-between items-center text-[9px] font-mono">
              <span className="text-zinc-500 uppercase">DECAY STATE INDEX:</span>
              <span className="text-rose-400 font-bold uppercase">MITIGATED</span>
            </div>
            <p className="text-[8px] font-mono text-zinc-650 mt-1 leading-normal uppercase">
              // COUNTERMEASURES REDUCING SENESCENCE METRIC BY {decayResistance}%
            </p>
          </div>
        </div>
      </div>

      {/* CORE SECTORS GRID */}
      <div className="px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6">
        
        {/* LEFT COLUMN: EVENTS TIMELINE FEED & CHARTS (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* CHARTS CONTAINER */}
          <div className="bg-[#090b11] border border-zinc-900 rounded-2xl p-4 md:p-5 shadow-inner">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900 pb-3 mb-4 gap-2">
              <div>
                <h3 className="text-xs font-mono font-black text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-indigo-400" />
                  Sovereignty & Harmony Real-Time Projections
                </h3>
                <p className="text-[9.5px] text-zinc-500 font-mono mt-0.5 uppercase">// Rolling 15-iteration biophysical response matrix</p>
              </div>
              
              <div className="flex items-center gap-4 text-[9px] font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-1 bg-indigo-500 block rounded" />
                  <span className="text-zinc-400">SOVEREIGNTY (SLI %)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-1 bg-emerald-400 block rounded" />
                  <span className="text-zinc-400">HARMONY x100</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-1 bg-rose-500 block rounded" />
                  <span className="text-zinc-400">HEALTH %</span>
                </div>
              </div>
            </div>

            {/* Recharts container wrapper */}
            <div className="h-[180px] w-full text-[10px] font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartHistory}>
                  <defs>
                    <linearGradient id="colorSovereignty" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorHarmony" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0f1118" />
                  <XAxis dataKey="time" stroke="#52525b" tickLine={false} />
                  <YAxis stroke="#52525b" domain={[0, 100]} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#090b11", borderColor: "#1e293b", color: "#f4f4f5", borderRadius: "8px", fontSize: "10px" }}
                    labelStyle={{ fontWeight: "bold" }}
                  />
                  <Area type="monotone" dataKey="sovereignty" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorSovereignty)" />
                  <Area type="monotone" dataKey="harmony" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorHarmony)" />
                  <Line type="monotone" dataKey="health" stroke="#ef4444" strokeWidth={1.5} dot={false} strokeDasharray="4 4" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* LIVING LOGGER STREAM VIEW */}
          <div className="bg-[#090b11] border border-zinc-900 rounded-2xl p-5 shadow-inner flex-grow flex flex-col min-h-[460px]">
            
            {/* SEARCH AND FILTERS ROW */}
            <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 border-b border-zinc-900 pb-4 mb-4">
              
              {/* Left group context search */}
              <div className="relative flex-grow max-w-md">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH THROUGH LOGGED HAPPENINGS..." 
                  className="w-full bg-black/40 border border-zinc-850 rounded-xl py-2 pl-10 pr-4 font-mono text-[10px] focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-all placeholder:text-zinc-600 placeholder:normal-case"
                />
              </div>

              {/* Filters selector */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-[9px]">
                {/* Origin Filtering chips */}
                <span className="text-zinc-550 uppercase font-black text-[8px] mr-1">ORIGIN:</span>
                {['ALL', 'IN-VIVO', 'EX-VIVO', 'SPATIAL', 'AFTERMATH'].map(origin => (
                  <button
                    key={origin}
                    onClick={() => setOriginFilter(origin)}
                    className={`px-2 py-1 rounded cursor-pointer border transition-all ${
                      originFilter === origin 
                        ? 'bg-indigo-950/40 text-indigo-300 border-indigo-500/50 font-black' 
                        : 'bg-black/30 text-zinc-500 border-zinc-900 hover:text-zinc-300'
                    }`}
                  >
                    {origin}
                  </button>
                ))}
              </div>
            </div>

            {/* Level selector chip strip */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] mb-4 pb-3 border-b border-zinc-900/60">
              <span className="text-zinc-550 uppercase font-black text-[8px] mr-1">SEVERITY:</span>
              {['ALL', 'info', 'success', 'warning', 'critical'].map(level => (
                <button
                  key={level}
                  onClick={() => setStatusFilter(level)}
                  className={`px-2 py-0.5 rounded cursor-pointer border uppercase tracking-wider transition-all text-[8px] ${
                    statusFilter === level 
                      ? 'bg-zinc-850 text-white border-zinc-700 font-extrabold' 
                      : 'bg-[#06080d] text-zinc-650 border-zinc-950 hover:text-zinc-450'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            {/* EVENT LIST WINDOW */}
            <div className="flex-1 overflow-y-auto max-h-[380px] space-y-2.5 pr-2 custom-scroller">
              {filteredLogs.length === 0 ? (
                <div className="py-12 text-center text-zinc-600 font-mono text-[10px] uppercase">
                  // No happening items matched the current filtration criteria.
                </div>
              ) : (
                filteredLogs.map(log => (
                  <div 
                    key={log.id} 
                    onClick={() => setSelectedLogId(log.id)}
                    className={`p-3.5 rounded-2xl border transition-all hover:bg-[#0c0e14] cursor-pointer relative overflow-hidden group ${
                      selectedLogId === log.id 
                        ? 'bg-[#0f1118]/80 border-indigo-500/70 shadow-md shadow-indigo-950/20' 
                        : 'bg-[#05060a]/40 border-zinc-900/60'
                    }`}
                  >
                    {/* Status side indicator block */}
                    <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                      log.status === 'success' ? 'bg-emerald-500' :
                      log.status === 'warning' ? 'bg-amber-500' :
                      log.status === 'critical' ? 'bg-rose-500' : 'bg-blue-400'
                    }`} />

                    <div className="flex justify-between items-start mb-1.5 ml-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] px-1.5 py-0.2 rounded font-mono font-bold uppercase ${
                          log.origin === 'IN-VIVO' ? 'bg-purple-950/40 text-purple-400 border border-purple-900/30' :
                          log.origin === 'EX-VIVO' ? 'bg-sky-950/40 text-sky-400 border border-sky-900/40' :
                          log.origin === 'SPATIAL' ? 'bg-amber-950/40 text-amber-400 border border-amber-900/40' :
                          'bg-indigo-950/40 text-indigo-400 border border-indigo-900/40'
                        }`}>
                          {log.origin}
                        </span>
                        
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          log.status === 'success' ? 'bg-emerald-400 animate-pulse' :
                          log.status === 'warning' ? 'bg-amber-400' :
                          log.status === 'critical' ? 'bg-rose-500 animate-bounce' : 'bg-blue-400'
                        }`} />

                        <span className="text-[11.5px] font-black group-hover:text-indigo-400 transition-colors">
                          {log.title}
                        </span>
                      </div>
                      
                      <div className="text-[8.5px] font-mono text-zinc-550 flex items-center gap-1.5">
                        <span>{log.timestamp}</span>
                        <span className="bg-zinc-900 px-1 py-0.2 rounded border border-zinc-850/60 text-[7px] font-extrabold">{log.id}</span>
                      </div>
                    </div>

                    <p className="text-zinc-400 leading-normal font-sans ml-2 text-[10.5px]">
                      {log.description}
                    </p>

                    {/* Quick Metric readout badges bottom */}
                    <div className="mt-2.5 pt-2 border-t border-zinc-900/50 flex flex-wrap gap-x-4 gap-y-1 ml-2 text-[8.5px] font-mono text-zinc-550">
                      <div>
                        <span>HEALTH FORCE: </span>
                        <span className={`font-bold ${log.metrics.healthDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {log.metrics.healthDelta >= 0 ? '+' : ''}{log.metrics.healthDelta}%
                        </span>
                      </div>
                      <div>
                        <span>HARMONY: </span>
                        <span className={`font-bold ${log.metrics.harmonyDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {log.metrics.harmonyDelta >= 0 ? '+' : ''}{log.metrics.harmonyDelta}
                        </span>
                      </div>
                      {log.metrics.populationImpact !== 0 && (
                        <div>
                          <span>BIOSPHERIC POPULATION ADJUSTMENT: </span>
                          <span className={`font-bold ${log.metrics.populationImpact >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {log.metrics.populationImpact >= 0 ? '+' : ''}{log.metrics.populationImpact.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* ACTION FOOTER BAR */}
            <div className="border-t border-zinc-900 pt-4 mt-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <span className="text-[9px] font-mono text-zinc-500 uppercase">
                // Monitor buffering is active. Showing latest rolling logs.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setLogs([
                      {
                        id: "CLEAR-RESET",
                        timestamp: new Date().toUTCString().slice(17, 25) + " UTC",
                        origin: "AFTERMATH",
                        status: "info",
                        title: "Log Feed Cleared By Client Request",
                        description: "Flushed sliding buffer files, starting pristine log trace cycle.",
                        metrics: { healthDelta: 0, harmonyDelta: 0, excitationDelta: 0, populationImpact: 0, resourceLoad: 0 },
                        details: {
                          autonomicVoltage: "72.0 mV",
                          sepsisRatio: "0.00%",
                          spatialCoordinates: "UTILITY SHIELD 0",
                          entropyCoeff: 0.012,
                          regionalResources: "Direct Clean Stream Buffer Initiate"
                        }
                      }
                    ]);
                    setSelectedLogId("CLEAR-RESET");
                    setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] Events log cleared.`, ...prev]);
                  }}
                  className="py-1.5 px-3 bg-zinc-950 hover:bg-zinc-900 text-zinc-500 hover:text-zinc-300 border border-zinc-850/60 rounded-xl transition-all font-mono text-[9.5px] uppercase font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Close and Flush buffers
                </button>
                <button
                  onClick={handleExportTelemetry}
                  className="py-1.5 px-3 bg-indigo-950/20 hover:bg-indigo-950/40 text-indigo-400 border border-indigo-900/60 rounded-xl font-mono text-[9.5px] uppercase font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copyFeedback ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                  {copyFeedback ? 'COPIED!' : 'EXPORT JSON PACKET'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIVE INSPECTOR & MANUAL INJECT CONTROL MATRICES (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* MULTI-TAB CONTROLLERS PANEL */}
          <div className="bg-[#090b11] border border-zinc-900 rounded-2xl p-4 md:p-5 flex flex-col shadow-inner">
            <div className="flex border-b border-zinc-900 pb-2 mb-4 gap-4 text-[10px] font-mono font-bold">
              <button 
                onClick={() => setActiveTab('STREAM')}
                className={`flex-1 py-1 px-1 text-center transition-all cursor-pointer ${activeTab === 'STREAM' ? 'text-indigo-400 border-b-2 border-indigo-500 font-black' : 'text-zinc-550'}`}
              >
                CONTEXT INSPECTOR
              </button>
              <button 
                onClick={() => setActiveTab('METADATA_EXPLORER')}
                className={`flex-1 py-1 px-1 text-center transition-all cursor-pointer ${activeTab === 'METADATA_EXPLORER' ? 'text-indigo-400 border-b-2 border-indigo-500 font-black' : 'text-zinc-550'}`}
              >
                ADJUST VALUES
              </button>
            </div>

            {/* TAB CONTAINER 1: SELECTED EVENT MATRIX INSPECTOR */}
            {activeTab === 'STREAM' && (
              <div className="space-y-4">
                {selectedLogItem ? (
                  <div className="space-y-4">
                    {/* Item title card */}
                    <div className="p-3.5 bg-black/40 border border-zinc-850 rounded-2xl relative overflow-hidden">
                      <div className="flex justify-between items-center mb-1">
                        <span className={`px-1.5 py-0.2 rounded text-[7.5px] font-mono font-bold uppercase tracking-wider ${
                          selectedLogItem.origin === 'IN-VIVO' ? 'bg-purple-500/15 text-purple-400 border border-purple-500/20' :
                          selectedLogItem.origin === 'EX-VIVO' ? 'bg-sky-500/15 text-sky-400 border border-sky-500/20' :
                          selectedLogItem.origin === 'SPATIAL' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' :
                          'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20'
                        }`}>
                          {selectedLogItem.origin}
                        </span>
                        <span className="text-[8px] font-mono text-zinc-550">{selectedLogItem.timestamp}</span>
                      </div>
                      <h4 className="text-[12px] font-extrabold text-white font-mono leading-snug mt-1.5">{selectedLogItem.title}</h4>
                      <p className="text-[10px] text-zinc-400 font-sans mt-1 leading-snug">{selectedLogItem.description}</p>
                    </div>

                    {/* Metadata table readout */}
                    <div className="space-y-2">
                      <span className="text-[8.5px] font-mono font-bold tracking-widest text-zinc-500 uppercase block mb-1">
                        Autopsy & Aftermath Telemetry Coordinates
                      </span>
                      
                      <div className="bg-black/30 p-3 rounded-2xl border border-zinc-900 space-y-2 text-[9.5px] font-mono">
                        <div className="flex justify-between py-1 border-b border-zinc-950">
                          <span className="text-zinc-550">SPECIMEN ID:</span>
                          <span className="text-zinc-200 font-bold font-mono">{selectedLogItem.id}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-zinc-950">
                          <span className="text-zinc-550">SPATIAL LOC:</span>
                          <span className="text-zinc-200 truncate max-w-[160px]">{selectedLogItem.details?.spatialCoordinates || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-zinc-950">
                          <span className="text-zinc-550">CELLULAR VOLTAGE:</span>
                          <span className="text-zinc-200">{selectedLogItem.details?.autonomicVoltage || '72.0 mV'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-zinc-950">
                          <span className="text-zinc-550">MICRO-SEPSIS RATIO:</span>
                          <span className="text-rose-400 font-bold">{selectedLogItem.details?.sepsisRatio || '0.00%'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-zinc-950">
                          <span className="text-zinc-550">LOCAL REGION RESOURCES:</span>
                          <span className="text-zinc-300 font-bold text-[9px] truncate max-w-[150px]" title={selectedLogItem.details?.regionalResources}>
                            {selectedLogItem.details?.regionalResources || 'NOMINAL'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-zinc-950">
                          <span className="text-zinc-550">ENTROPY COEFFICIENT:</span>
                          <span className="text-amber-400 font-bold">{selectedLogItem.details?.entropyCoeff || '0.0000'}</span>
                        </div>
                        <div className="flex justify-between py-0.5">
                          <span className="text-zinc-550">LIFE DETRIMENT SCORE:</span>
                          <span className="text-rose-500 font-extrabold">{selectedLogItem.details?.lifeDetrimentIndex || '2.0'} pts</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick JSON print option for developer inspection */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[8.5px] font-mono font-bold tracking-widest text-zinc-550 uppercase">RAW METADATA TREE</span>
                        <span className="text-[7.5px] text-zinc-650 font-bold">// INTERACTABLE CONTEXT</span>
                      </div>
                      <pre className="p-3 bg-[#030407] rounded-xl border border-zinc-900 font-mono text-[8.2px] text-zinc-500 overflow-x-auto max-h-[140px] custom-scroller leading-normal">
                        {JSON.stringify({
                          metrics: selectedLogItem.metrics,
                          metadata: selectedLogItem.details
                        }, null, 2)}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center font-mono text-zinc-600 text-[10px] uppercase">
                    // Map or pick an element from the left event feed to evaluate live.
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTAINER 2: SLIDERS & PARAM CONTROL */}
            {activeTab === 'METADATA_EXPLORER' && (
              <div className="space-y-4">
                <span className="text-[8.5px] font-mono font-bold tracking-widest text-zinc-550 uppercase block mb-1">
                  Adjust Reality Synthesis Decays & Multipliers
                </span>

                <div className="space-y-3.5 bg-black/40 p-4 rounded-2xl border border-zinc-850/60">
                  {/* Slider 1: Decay Resistance */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono font-bold">
                      <span className="text-zinc-400 uppercase">Anatomical Shield Lock</span>
                      <span className="text-emerald-400">{decayResistance}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={decayResistance}
                      onChange={(e) => setDecayResistance(parseInt(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-zinc-900 rounded-lg appearance-none"
                    />
                    <span className="text-[8px] font-mono text-zinc-600 block leading-tight uppercase">// OFFSETS STOCHASTIC DECAY AND CELL DAMAGE RATES</span>
                  </div>

                  {/* Slider 2: Biosphere Sync */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono font-bold">
                      <span className="text-zinc-400 uppercase">Biosphere Synchrony</span>
                      <span className="text-sky-450">{biosphereSync}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={biosphereSync}
                      onChange={(e) => setBiosphereSync(parseInt(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-zinc-900 rounded-lg appearance-none"
                    />
                    <span className="text-[8px] font-mono text-zinc-600 block leading-tight uppercase">// MULTIPLIES HARMONY AND MASS HIVE PROTECTION CAPACITIES</span>
                  </div>

                  {/* Slider 3: Resource extraction velocity */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono font-bold">
                      <span className="text-zinc-400 uppercase">Extraction Scale Load</span>
                      <span className="text-amber-400">{resourceThroughput}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={resourceThroughput}
                      onChange={(e) => setResourceThroughput(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-900 rounded-lg appearance-none"
                    />
                    <span className="text-[8px] font-mono text-zinc-600 block leading-tight uppercase">// SPEEDS METABOLISM OUTPUT BUT DEPLETES WORLD RAW ASSETS ACCELERATED</span>
                  </div>

                  {/* Slider 4: Priority Coefficient */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono font-bold">
                      <span className="text-zinc-400 uppercase">Sovereignty Focus Bias</span>
                      <span className="text-indigo-400">{sovereignPriority}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={sovereignPriority}
                      onChange={(e) => setSovereignPriority(parseInt(e.target.value))}
                      className="w-full accent-fuchsia-500 cursor-pointer h-1.5 bg-zinc-900 rounded-lg appearance-none"
                    />
                    <span className="text-[8px] font-mono text-zinc-600 block leading-tight uppercase">// SHIFTS SLI PRIORITY CALCULUS DIRECTLY TOWARDS INTERNAL ENTITY LIBERTY</span>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 text-[8.5px] font-mono text-zinc-550 leading-normal uppercase">
                  <span className="text-zinc-450 font-bold block mb-1">💡 COUPLING EQUATIONS</span>
                  These sliding nodes alter the dynamic frequency response models. Lower decay resistance increases detrimental biological markers (high sepsis, lactic buildup) across the log channels.
                </div>
              </div>
            )}
          </div>

          {/* ADMIN INCIDENT INJECT MATRIX */}
          <div className="bg-[#090b11] border border-zinc-900 rounded-2xl p-4 md:p-5 flex flex-col shadow-inner">
            <h3 className="text-xs font-mono font-black text-zinc-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-900 pb-2 mb-3">
              <Plus className="w-4 h-4 text-emerald-400 animate-pulse" />
              Inject Manual Pathological Incident
            </h3>

            <div className="space-y-3 font-mono text-[9.5px]">
              {/* Incident title Input */}
              <div className="space-y-1">
                <span className="text-zinc-500 uppercase block font-bold text-[8.5px]">Incident Call:</span>
                <input 
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="e.g. Acidosis Crisis, Core Plaque Disruption, Hive Wave..."
                  className="w-full bg-black/40 border border-zinc-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-indigo-500 text-[10px] uppercase placeholder:normal-case placeholder:text-zinc-600 text-zinc-200"
                />
              </div>

              {/* Grid selectors origin and level */}
              <div className="grid grid-cols-2 gap-3.5">
                {/* Selector 1: Origin */}
                <div className="space-y-1">
                  <span className="text-zinc-500 uppercase block font-bold text-[8.5px]">Origin Segment:</span>
                  <select 
                    value={manualOrigin}
                    onChange={(e) => setManualOrigin(e.target.value as any)}
                    className="w-full bg-[#05060a] border border-zinc-850 text-zinc-200 rounded-lg py-1.5 px-2 focus:outline-none cursor-pointer uppercase text-[9.5px]"
                  >
                    <option value="IN-VIVO">IN-VIVO (Anatomy)</option>
                    <option value="EX-VIVO">EX-VIVO (Senses)</option>
                    <option value="SPATIAL">SPATIAL (World)</option>
                    <option value="AFTERMATH">AFTERMATH (Math)</option>
                  </select>
                </div>

                {/* Selector 2: Level */}
                <div className="space-y-1">
                  <span className="text-zinc-500 uppercase block font-bold text-[8.5px]">Severity Threat:</span>
                  <select 
                    value={manualStatus}
                    onChange={(e) => setManualStatus(e.target.value as any)}
                    className="w-full bg-[#05060a] border border-zinc-850 text-zinc-200 rounded-lg py-1.5 px-2 focus:outline-none cursor-pointer uppercase text-[9.5px]"
                  >
                    <option value="info">INFO (NOMINAL)</option>
                    <option value="success">SUCCESS (CURED)</option>
                    <option value="warning">WARNING (MILD)</option>
                    <option value="critical">CRITICAL (SEVERE)</option>
                  </select>
                </div>
              </div>

              {/* Incident description */}
              <div className="space-y-1">
                <span className="text-zinc-500 uppercase block font-bold text-[8.5px]">Detriment Narrative:</span>
                <textarea 
                  value={manualDesc}
                  onChange={(e) => setManualDesc(e.target.value)}
                  placeholder="Describe the precise topological shift..."
                  rows={2}
                  className="w-full bg-black/40 border border-zinc-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-indigo-500 text-[10px] uppercase placeholder:normal-case placeholder:text-zinc-600 text-zinc-200 resize-none"
                />
              </div>

              {/* Submit trigger button */}
              <button
                onClick={injectManualIncident}
                disabled={!manualTitle.trim()}
                className={`w-full py-2 rounded-xl font-bold uppercase transition-all duration-300 flex items-center justify-center gap-1.5 text-[10px] tracking-wide border cursor-pointer ${
                  manualTitle.trim()
                    ? 'bg-emerald-950/20 hover:bg-emerald-900/30 text-emerald-400 border-emerald-500/40 shadow-md shadow-emerald-950/30'
                    : 'bg-zinc-950 text-zinc-650 border-zinc-900 cursor-not-allowed'
                }`}
              >
                <Plus className="w-4 h-4" /> COMPUTE AND INJECT INCIDENT
              </button>
            </div>
          </div>

          {/* TELEMETRY CONSOLE FEED OUTPUT (Micro terminal) */}
          <div className="bg-[#090b11] border border-zinc-900 rounded-2xl p-4 md:p-5 flex flex-col shadow-inner">
            <h3 className="text-xs font-mono font-black text-zinc-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-900 pb-2 mb-3">
              <Terminal className="w-4 h-4 text-indigo-400" />
              Sovereign Console Live Feed Trace
            </h3>

            <div className="bg-black/80 rounded-xl p-3 border border-zinc-850 font-mono text-[8.5px] leading-relaxed text-zinc-500 h-[130px] overflow-y-auto custom-scroller space-y-1">
              {terminalLogs.map((logLine, index) => (
                <div key={index} className="flex gap-1 items-start">
                  <CornerDownRight className="w-2.5 h-2.5 text-zinc-600 shrink-0 mt-0.5" />
                  <p className="break-all">{logLine}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Styled scroller custom tags */}
      <style>{`
        .custom-scroller::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .custom-scroller::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scroller::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 9999px;
        }
        .custom-scroller::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
      `}</style>
    </div>
  );
}
