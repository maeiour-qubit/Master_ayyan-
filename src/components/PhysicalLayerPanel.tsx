import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Zap, 
  Settings, 
  Activity, 
  Cpu, 
  ShieldCheck, 
  Gauge, 
  Thermometer, 
  ShoppingBag, 
  CheckCircle,
  AlertOctagon,
  RefreshCw,
  Compass,
  Clock,
  Battery,
  Flame,
  Fingerprint,
  TrendingDown,
  Info
} from 'lucide-react';

interface MissionProfile {
  name: string;
  desc: string;
  duration: string;
  powerMech: string;
  powerNum: number;
  regen: string;
  regenNum: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
}

const MISSION_PROFILES: MissionProfile[] = [
  { name: 'Standby', desc: 'Idle, low‑power sensing', duration: 'Indefinite', powerMech: '<5 W', powerNum: 4, regen: 'none', regenNum: 0, priority: 'CRITICAL' },
  { name: 'Walk', desc: 'Level ground, 1.2 m/s', duration: '60 min', powerMech: '150–250 W', powerNum: 200, regen: '10–20%', regenNum: 15, priority: 'HIGH' },
  { name: 'Run', desc: 'Level ground, 2.5 m/s', duration: '10 min', powerMech: '500–700 W', powerNum: 600, regen: '5–15%', regenNum: 10, priority: 'MEDIUM' },
  { name: 'Lift', desc: 'Squat / deadlift 30 kg', duration: '5 s peaks', powerMech: '800–1200 W', powerNum: 1000, regen: 'negligible', regenNum: 1, priority: 'HIGH' },
  { name: 'Sprint', desc: '5 m/s, short burst', duration: '3 s', powerMech: '1500 W peak', powerNum: 1500, regen: 'low', regenNum: 2, priority: 'LOW' },
  { name: 'Emergency Brace', desc: 'Fall arrest / stumble', duration: '<1 s', powerMech: '2000 W peak', powerNum: 2000, regen: 'none', regenNum: 0, priority: 'CRITICAL' }
];

interface NumericTarget {
  parameter: string;
  target: string;
  tolerance: string;
  method: string;
  status: 'NOMINAL' | 'TUNING' | 'WARN';
  currentVal: number;
  targetVal: number;
  unit: string;
}

const INITIAL_TARGETS: NumericTarget[] = [
  { parameter: 'Hip torque (continuous)', target: '80 Nm', tolerance: '±10 Nm', method: 'dynamometer', status: 'NOMINAL', currentVal: 81.2, targetVal: 80, unit: 'Nm' },
  { parameter: 'Hip torque (peak 2s)', target: '120 Nm', tolerance: '±15 Nm', method: 'torque sensor', status: 'NOMINAL', currentVal: 121.5, targetVal: 120, unit: 'Nm' },
  { parameter: 'Knee torque (cont.)', target: '120 Nm', tolerance: '±10 Nm', method: 'dynamometer', status: 'NOMINAL', currentVal: 119.8, targetVal: 120, unit: 'Nm' },
  { parameter: 'Knee torque (peak)', target: '180 Nm', tolerance: '±20 Nm', method: 'torque sensor', status: 'NOMINAL', currentVal: 178.5, targetVal: 180, unit: 'Nm' },
  { parameter: 'Ankle torque (cont.)', target: '100 Nm', tolerance: '±10 Nm', method: 'dynamometer', status: 'NOMINAL', currentVal: 102.1, targetVal: 100, unit: 'Nm' },
  { parameter: 'Ankle torque (peak)', target: '150 Nm', tolerance: '±15 Nm', method: 'torque sensor', status: 'NOMINAL', currentVal: 147.3, targetVal: 150, unit: 'Nm' },
  { parameter: 'Joint speed (max)', target: '10 rad/s', tolerance: '±2 rad/s', method: 'encoder', status: 'NOMINAL', currentVal: 9.8, targetVal: 10, unit: 'rad/s' },
  { parameter: 'Control loop latency', target: '<1 ms', tolerance: '+0.5 ms', method: 'oscilloscope', status: 'NOMINAL', currentVal: 0.82, targetVal: 1.0, unit: 'ms' },
  { parameter: 'Thermal rise (10 min walk)', target: '<40°C', tolerance: '±5°C', method: 'thermocouple', status: 'NOMINAL', currentVal: 34.2, targetVal: 40, unit: '°C' }
];

export default function PhysicalLayerPanel() {
  // Navigation within specs
  const [activeSubTab, setActiveSubTab] = useState<'BUDGET' | 'DYNAMICS' | 'TESTS' | 'PROCUREMENT'>('BUDGET');

  // Dynamic Walk-Cycle states
  const [selectedProfile, setSelectedProfile] = useState<string>('Walk');
  const [gaitStep, setGaitStep] = useState<'STANCE' | 'SWING'>('STANCE');
  const [gaitProgress, setGaitProgress] = useState(0);
  const [joulesHarvested, setJoulesHarvested] = useState(148.5);
  
  // Power & Actuator States
  const [actuatorType, setActuatorType] = useState<'QDD' | 'SEA'>('QDD');
  const [gearRatio, setGearRatio] = useState<number>(9); // 9:1
  const [backdriveTorque, setBackdriveTorque] = useState<number>(0.45); // Nm
  const [batteryChemistry, setBatteryChemistry] = useState<'NMC' | 'LiFePO4'>('NMC');
  const [isSupercapDischarging, setIsSupercapDischarging] = useState(false);
  const [supercapCharge, setSupercapCharge] = useState(100); // %
  const [powerDrawSpike, setPowerDrawSpike] = useState(0); // W
  
  // High-Torque Mode authorization (Biometric ACK)
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [biometricAcknowledge, setBiometricAcknowledge] = useState(false);
  const [biometricProgress, setBiometricProgress] = useState(0);
  const [highTorqueUnlocked, setHighTorqueUnlocked] = useState(false);
  const [activeHighTorqueMode, setActiveHighTorqueMode] = useState<boolean>(false);

  // Bench Test states
  const [benchTestActive, setBenchTestActive] = useState(false);
  const [benchTestProgress, setBenchTestProgress] = useState(0);
  const [benchTestLogs, setBenchTestLogs] = useState<string[]>([]);
  const [benchTorqueValue, setBenchTorqueValue] = useState(10);
  const [benchErrorPercent, setBenchErrorPercent] = useState(1.2);
  const [benchTempDegree, setBenchTempDegree] = useState(25); // Celsius
  const [benchBandwidth, setBenchBandwidth] = useState(55); // Hz
  const [testResultPassed, setTestResultPassed] = useState<boolean | null>(null);

  // Latency & Oscillation Wave Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [latencyDuty, setLatencyDuty] = useState<number>(0.82); // ms
  const [pwmTuned, setPwmTuned] = useState(false);

  // Low battery/overheat warnings simulator
  const [batteryLowOverride, setBatteryLowOverride] = useState(false);
  const [overheatOverride, setOverheatOverride] = useState(false);

  // Procurement States
  const [procuredItems, setProcuredItems] = useState<Record<string, boolean>>({
    'BNO085 (IMU)': true,
    'Samsung 21700 Cells': true,
    'STM32H7 MCU': false,
    'Maxwell Supercap': true,
    'T-Motor AK80-64': false,
    'Wittenstein Gearbox': false,
    'FUTEK Strain Gauge': false,
  });

  // Validation report state
  const [checkingCompliance, setCheckingCompliance] = useState(false);
  const [checkedComplianceCode, setCheckedComplianceCode] = useState(0);
  const [complianceSummary, setComplianceSummary] = useState<boolean>(false);

  // Calculated properties based on overrides
  const torqueCapMultiplier = (batteryLowOverride || overheatOverride) ? 0.5 : 1.0;

  // 1. Gait Walk cycle timer
  useEffect(() => {
    const activeProfileData = MISSION_PROFILES.find(p => p.name === selectedProfile);
    if (!activeProfileData) return;
    
    // Low idle profile doesn't tick
    if (selectedProfile === 'Standby') {
      setGaitProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setGaitProgress(prev => {
        const stepSize = selectedProfile === 'Run' ? 12 : (selectedProfile === 'Walk' ? 8 : 4);
        const nextVal = prev + stepSize;
        if (nextVal >= 100) {
          // Switch gait phase
          setGaitStep(curr => {
            const nextPhase = curr === 'STANCE' ? 'SWING' : 'STANCE';
            if (curr === 'SWING' && selectedProfile === 'Walk') {
              // Add average 15 J recovered/harvested
              setJoulesHarvested(j => parseFloat((j + 10 + Math.random() * 10).toFixed(1)));
            }
            return nextPhase;
          });
          return 0;
        }
        return nextVal;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [selectedProfile]);

  // 2. Control Loop animation Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      canvas.width = canvas.parentElement?.clientWidth || 400;
      canvas.height = 130;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background grid lines back
      ctx.strokeStyle = 'rgba(57, 255, 20, 0.08)';
      ctx.lineWidth = 1;
      const grid = 20;
      for (let x = 0; x < canvas.width; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw standard 1ms trigger threshold
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 4]);
      const thresholdY = canvas.height - (1.0 * 80);
      ctx.beginPath();
      ctx.moveTo(0, thresholdY);
      ctx.lineTo(canvas.width, thresholdY);
      ctx.stroke();
      ctx.setLineDash([]);
      
      ctx.font = '9px monospace';
      ctx.fillStyle = '#ef4444';
      ctx.fillText('1.0 ms SAFETY LIMIT', 10, thresholdY - 4);

      // Plot Control Loop Timeline Cadence
      ctx.strokeStyle = pwmTuned ? '#39FF14' : '#66FCF1';
      ctx.lineWidth = 2;
      ctx.shadowColor = pwmTuned ? 'rgba(57, 255, 20, 0.5)' : 'rgba(102, 252, 241, 0.3)';
      ctx.shadowBlur = pwmTuned ? 10 : 5;

      ctx.beginPath();
      const currentLatency = pwmTuned ? 0.48 : latencyDuty;
      const points: { x: number, y: number }[] = [];
      const stepsCount = canvas.width;

      for (let x = 0; x < stepsCount; x++) {
        // Compose periodic step sequences representing Read -> Est -> Comm -> Act
        const sequenceOffset = Math.sin((x / stepsCount) * Math.PI * 4 + phase);
        const noiseFactor = Math.sin(x * 0.1) * 0.04;
        
        // Base delay amplitude plus minor dynamic oscillations
        const measuredY = currentLatency + sequenceOffset * 0.08 + noiseFactor;
        
        // Map millisecond value to canvas coordinate
        const canvasY = canvas.height - (measuredY * 80);
        
        points.push({ x, y: canvasY });
      }

      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Draw active timing labels
      ctx.fillStyle = '#C5C6C7';
      ctx.fillText(`Measured Latency: ${currentLatency.toFixed(3)} ms (${pwmTuned ? '50 kHz PWM Mode Enabled' : 'Standard 20 kHz Loop'})`, 15, 20);

      phase += 0.04;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [latencyDuty, pwmTuned]);

  // 3. Discharge Supercapacitor function
  const fireEmergencyBracePreCheck = () => {
    if (isSupercapDischarging) return;
    setIsSupercapDischarging(true);
    setSupercapCharge(100);
    setPowerDrawSpike(2000);

    const interval = setInterval(() => {
      setSupercapCharge(c => {
        const next = c - 15;
        if (next <= 5) {
          clearInterval(interval);
          setIsSupercapDischarging(false);
          setPowerDrawSpike(0);
          return 5;
        }
        return next;
      });
      setPowerDrawSpike(prev => Math.max(0, prev - 300));
    }, 200);
  };

  // 4. Biometric ACK Hold fingerprint scanner handler
  useEffect(() => {
    if (!biometricScanning) return;
    const interval = setInterval(() => {
      setBiometricProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setBiometricScanning(false);
          setHighTorqueUnlocked(true);
          setBiometricAcknowledge(true);
          return 100;
        }
        return p + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [biometricScanning]);

  const handleFingerprintTouchStart = () => {
    if (highTorqueUnlocked) return;
    setBiometricScanning(true);
    setBiometricProgress(0);
  };

  const handleFingerprintTouchCancel = () => {
    if (highTorqueUnlocked) return;
    setBiometricScanning(false);
    setBiometricProgress(0);
  };

  const handleManualBiometricClickTap = () => {
    // Assist users if touch hold triggers restrictions in some device browser simulators
    setBiometricScanning(true);
  };

  const toggleHighTorqueModeEnable = () => {
    if (!highTorqueUnlocked) return;
    setActiveHighTorqueMode(!activeHighTorqueMode);
  };

  // 5. Single Joint Cyclical Bench Test simulator
  const runBenchDiagnostics = () => {
    if (benchTestActive) return;
    setBenchTestActive(true);
    setBenchTestProgress(0);
    setTestResultPassed(null);
    setBenchTempDegree(25);
    setBenchTorqueValue(10);
    setBenchErrorPercent(5.2);

    const logsList: string[] = [
      '-- Bench Test Single Joint setup initiated.',
      '-- Calibration: Motor load dynamometer coupled safely over 9:1 planetary gearbox.',
      '-- Setting frequency test sweep from 1 Hz to 100 Hz...'
    ];
    setBenchTestLogs(logsList);

    const stepInterval = setInterval(() => {
      setBenchTestProgress(p => {
        const nextProgress = p + 5;
        
        // Torque step increases up to 120 Nm peak
        const targetTorque = Math.floor(10 + (nextProgress / 100) * 110);
        setBenchTorqueValue(targetTorque);
        
        // Multiplier based on power/limits
        const actualError = parseFloat((1.0 + Math.random() * 2.8 - (nextProgress / 50) * 1.5).toFixed(2));
        setBenchErrorPercent(Math.abs(actualError));

        // Temperature rises
        setBenchTempDegree(t => Math.min(68, t + 2 + Math.floor(Math.random() * 2)));

        // Live logs dispatching
        if (nextProgress === 20) {
          setBenchTestLogs(prev => ['[SYSTEM] Phase sweep at 5 Hz completed. Reflecting low structural inertia.', ...prev]);
        } else if (nextProgress === 50) {
          setBenchTestLogs(prev => ['[SYSTEM] Phase sweep at 50 Hz completed (-3dB roll attenuation margin checked)', ...prev]);
        } else if (nextProgress === 80) {
          setBenchTestLogs(prev => ['[SYSTEM] Torque loading increased to 100 Nm peak. Structural frame solid.', ...prev]);
        }

        if (nextProgress >= 100) {
          clearInterval(stepInterval);
          setBenchTestActive(false);
          const finalPassVal = Math.abs(actualError) < 5.0 && benchTempDegree < 70;
          setTestResultPassed(finalPassVal);
          setBenchTestLogs(prev => [
            `-- TEST RESULT: ${finalPassVal ? 'SUCCESSFUL PASS (Torque error <5%, temp <70°C)' : 'FAILED EXCEEDANCE ALERT'}`,
            ...prev
          ]);
          return 100;
        }
        return nextProgress;
      });
    }, 150);
  };

  // 6. Procurement item toggler
  const toggleProcuredState = (itemName: string) => {
    setProcuredItems(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  };

  // Calculate total lead time based on unprocured hardware components
  const currentLeadTimeRemaining = useMemo(() => {
    let maxWeeks = 0;
    if (!procuredItems['Wittenstein Gearbox']) maxWeeks = Math.max(maxWeeks, 6);
    if (!procuredItems['T-Motor AK80-64']) maxWeeks = Math.max(maxWeeks, 4);
    if (!procuredItems['FUTEK Strain Gauge']) maxWeeks = Math.max(maxWeeks, 4);
    if (!procuredItems['STM32H7 MCU']) maxWeeks = Math.max(maxWeeks, 2);
    if (!procuredItems['Maxwell Supercap']) maxWeeks = Math.max(maxWeeks, 2);
    if (!procuredItems['Samsung 21700 Cells']) maxWeeks = Math.max(maxWeeks, 2);
    if (!procuredItems['BNO085 (IMU)']) maxWeeks = Math.max(maxWeeks, 1);
    return maxWeeks;
  }, [procuredItems]);

  // 7. Generate Compliance Audit Report
  const generateComplianceAudit = () => {
    setCheckingCompliance(true);
    setCheckedComplianceCode(0);
    setComplianceSummary(false);

    const stepInterval = setInterval(() => {
      setCheckedComplianceCode(c => {
        if (c >= 100) {
          clearInterval(stepInterval);
          setCheckingCompliance(false);
          setComplianceSummary(true);
          return 100;
        }
        return c + 20;
      });
    }, 120);
  };

  return (
    <div className="space-y-6 animate-fade-in p-1">
      
      {/* AUTHORITATIVE BAR TITLE - STICKY SPEC SPECIFIC CONTEXT */}
      <div className="bg-[#1F2833]/30 border border-brand-teal/25 rounded-lg p-5 flex flex-col lg:flex-row gap-5 items-start justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="p-1 px-1.5 bg-[#45A298]/10 text-brand-teal rounded text-xs border border-brand-teal/20 font-black uppercase">
              Physical Layer // MAEIOUR-MER
            </span>
            <span className="text-[10px] bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/25 rounded px-2 py-0.5 font-bold uppercase">
              Doc Version 1.0 (WEEK 1–2)
            </span>
          </div>
          <h2 className="text-xl font-display font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Settings className="h-5.5 w-5.5 text-brand-cyan animate-spin-slow" /> MAR-MER Physical Interface Panel
          </h2>
          <p className="text-xs text-[#8892B0] font-mono uppercase leading-relaxed max-w-4xl">
            // This interface defines the mission profiles, structural dynamics, actuator parameters, and week 2 bench diagnostics. Authored as the contract between motor/joint controllers (MER/Energy & Flow) and structural kinematics (MARology).
          </p>
        </div>

        {/* Lead Procurement Status Track */}
        <div className="bg-[#0B0C10] p-4 rounded border border-brand-teal/25 space-y-2 w-full lg:w-auto min-w-[240px]">
          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-mono text-brand-teal uppercase font-black">Active Procurement Window</span>
            <span className={currentLeadTimeRemaining === 0 ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              {currentLeadTimeRemaining === 0 ? "COMPLETE" : `${currentLeadTimeRemaining} WEEKS LEAD`}
            </span>
          </div>
          <div className="w-full bg-[#1F2833] h-1.5 rounded overflow-hidden">
            <div 
              className="bg-brand-cyan h-full transition-all duration-500"
              style={{ width: `${Math.max(10, ((7 - currentLeadTimeRemaining) / 7) * 100)}%` }}
            />
          </div>
          <p className="text-[8px] font-mono text-[#8892B0] uppercase block">
            // Wittenstein Gearbox & T-Motor controllers constitute bottleneck path
          </p>
        </div>
      </div>

      {/* ────────────────── SUB SECTOR SELECT NAVIGATION ────────────────── */}
      <div className="flex border-b border-brand-teal/20 pb-1.5 gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('BUDGET')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubTab === 'BUDGET'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          1. Mission Profiles & Power Budget
        </button>
        <button
          onClick={() => setActiveSubTab('DYNAMICS')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubTab === 'DYNAMICS'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          2. Joint Torque & Latency Tuning
        </button>
        <button
          onClick={() => setActiveSubTab('TESTS')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubTab === 'TESTS'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          3. Bench Diagnostics & Biometric ACK
        </button>
        <button
          onClick={() => setActiveSubTab('PROCUREMENT')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeSubTab === 'PROCUREMENT'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)]'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          4. Week 2 Procurement & Validation
        </button>
      </div>

      {/* ────────────────── SECTION 1: MISSION PROFILES & POWER BUDGET ────────────────── */}
      {activeSubTab === 'BUDGET' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          <div className="xl:col-span-8 space-y-6">
            
            {/* Mission Profiles Interactive Selector */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-brand-teal/15 pb-3">
                <span className="text-xs uppercase font-mono font-extrabold text-[#C5C6C7] flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-brand-cyan" /> Interactive Duty Cycles Matrix
                </span>
                <span className="text-[9px] text-[#8892B0] font-mono">Pilot Target: 75 kg human model</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
                {MISSION_PROFILES.map((profile) => (
                  <button
                    key={profile.name}
                    onClick={() => {
                      setSelectedProfile(profile.name);
                      // Reset biometric locks if switching to basic modes
                      if (profile.name !== 'Lift' && profile.name !== 'Sprint') {
                        setActiveHighTorqueMode(false);
                      }
                    }}
                    className={`p-3 rounded border text-left cursor-pointer transition-all ${
                      selectedProfile === profile.name
                        ? 'bg-[#1F2833]/50 border-brand-cyan shadow-[0_0_8px_rgba(102,252,241,0.1)]'
                        : 'bg-[#0B0C10] border-[#1F2833] hover:border-brand-teal/30 hover:bg-[#1F2833]/10'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-white block">{profile.name}</span>
                      <span className={`text-[8px] px-1 rounded uppercase font-black ${
                        profile.priority === 'CRITICAL' ? 'bg-red-950 text-red-400 border border-red-800/30' :
                        profile.priority === 'HIGH' ? 'bg-amber-950 text-amber-400 border border-amber-800/30' :
                        profile.priority === 'MEDIUM' ? 'bg-indigo-950 text-indigo-400' : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {profile.priority}
                      </span>
                    </div>
                    <span className="text-[9px] text-[#8892B0] font-mono mt-2 block">{profile.duration}</span>
                  </button>
                ))}
              </div>

              {/* Selected Profile Detailed Specs Box */}
              {(() => {
                const pInfo = MISSION_PROFILES.find(p => p.name === selectedProfile)!;
                const isHighTorque = selectedProfile === 'Lift' || selectedProfile === 'Sprint';
                const HTBlocked = isHighTorque && !activeHighTorqueMode;

                return (
                  <div className="p-4 bg-[#1F2833]/20 border border-brand-teal/20 rounded-md grid grid-cols-1 md:grid-cols-12 gap-5 items-center relative overflow-hidden">
                    {/* Visual Warning for Locked and Blocked high force modes */}
                    {HTBlocked && (
                      <div className="absolute inset-0 bg-[#0B0C10]/90 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center z-10 border border-red-500/30 rounded-md">
                        <AlertOctagon className="h-6 w-6 text-red-500 animate-pulse mb-2" />
                        <h4 className="text-xs font-black text-red-400 uppercase font-mono">Biometric Authorization Trigger Blocked</h4>
                        <p className="text-[10px] text-[#8892B0] max-w-lg mt-1 font-mono uppercase">
                          // Safety Governance Hook: User must provide capacitive biometric touch acknowledgement before entering high-torque joint modes ({selectedProfile}).
                        </p>
                        <button
                          onClick={() => setActiveSubTab('TESTS')}
                          className="mt-3 px-4 py-1.5 bg-red-950 text-red-400 hover:bg-red-900 border border-red-800 font-mono text-[10px] uppercase font-bold rounded cursor-pointer"
                        >
                          Go to Biometric Access Deck
                        </button>
                      </div>
                    )}

                    <div className="md:col-span-4 space-y-1">
                      <span className="text-[9px] text-brand-teal uppercase font-mono block">Profile Scope</span>
                      <h4 className="text-base font-bold text-white">{pInfo.name} Mode</h4>
                      <p className="text-xs text-[#8892B0] leading-snug">{pInfo.desc}</p>
                    </div>

                    <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-black/40 p-3 rounded border border-neutral-900/50">
                      <div>
                        <span className="text-[8px] text-[#8892B0] uppercase font-mono block">Max Duration:</span>
                        <span className="text-xs text-white font-bold font-mono">{pInfo.duration}</span>
                      </div>
                      <div>
                        <span className="text-[8px] text-[#8892B0] uppercase font-mono block">Power Demand:</span>
                        <span className="text-xs text-brand-cyan font-bold font-mono">{pInfo.powerMech}</span>
                      </div>
                      <div>
                        <span className="text-[8px] text-[#8892B0] uppercase font-mono block">Regeneration Factor:</span>
                        <span className="text-xs text-emerald-400 font-bold font-mono">{pInfo.regen}</span>
                      </div>
                      <div>
                        <span className="text-[8px] text-[#8892B0] uppercase font-mono block">Priority Tier:</span>
                        <span className="text-xs text-amber-500 font-bold font-mono">{pInfo.priority}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Stance vs Swing Walk Cycle Phase Animation */}
              {selectedProfile === 'Walk' && (
                <div className="p-4 border border-brand-teal/20 bg-black/30 rounded-lg space-y-3 text-left">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-bold text-white uppercase font-mono flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-brand-cyan animate-ping" />
                      Walk Cycle Timeline Tracker (60% Stance / 40% Swing)
                    </h4>
                    <span className="text-[9px] text-[#8892B0] font-mono uppercase">
                      Current: {gaitStep} phase ({gaitProgress}%)
                    </span>
                  </div>

                  <div className="relative">
                    {/* Visual phase dividers */}
                    <div className="h-6 w-full bg-neutral-950 rounded border border-[#1F2833] overflow-hidden flex font-mono text-[9px] font-black uppercase text-center relative items-center">
                      
                      {/* Stance segment */}
                      <div 
                        className={`h-full flex items-center justify-center transition-colors duration-200 ${
                          gaitStep === 'STANCE' ? 'bg-[#1F2833]/80 text-brand-cyan font-black border-r border-[#10b981]' : 'text-neutral-600 border-r border-neutral-900'
                        }`}
                        style={{ width: '60%' }}
                      >
                        STANCE PHASE (60%) // TORQUE POSITIVE
                      </div>

                      {/* Swing segment */}
                      <div 
                        className={`h-full flex items-center justify-center transition-colors duration-200 ${
                          gaitStep === 'SWING' ? 'bg-[#1F2833]/80 text-emerald-400 font-black' : 'text-neutral-600'
                        }`}
                        style={{ width: '40%' }}
                      >
                        SWING PHASE (40%) // REGENERATIVE
                      </div>

                      {/* Running timeline pointer */}
                      <div 
                        className="absolute h-full w-[2px] bg-brand-cyan shadow-[0_0_8px_#66FCF1] transition-all duration-150 top-0"
                        style={{ 
                          left: gaitStep === 'STANCE' 
                            ? `${gaitProgress * 0.6}%` 
                            : `${60 + (gaitProgress * 0.4)}%` 
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between text-[10px] font-mono text-[#8892B0] gap-2 pt-1">
                    <div>
                      <span>Stance Torque:</span> <span className="text-brand-cyan font-bold">Positive thrust driving load force</span>
                    </div>
                    <div>
                      <span>Swing Recovery:</span> <span className="text-emerald-400 font-bold">10–20 J per step regenerative braking</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actuator Mechanics Comparison Tab */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-brand-teal/15 pb-3">
                <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                  <Cpu className="h-4.5 w-4.5 text-brand-cyan" /> Actuator Topology Configuration
                </span>
                <span className="text-[9px] text-[#8892B0] font-mono">QDD vs SEA Trade‑Offs</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* QDD preferred Card */}
                <div 
                  onClick={() => {
                    setActuatorType('QDD');
                    setBackdriveTorque(0.45);
                  }}
                  className={`p-4 rounded border text-left cursor-pointer transition-all ${
                    actuatorType === 'QDD'
                      ? 'bg-[#1F2833]/40 border-brand-cyan shadow-md'
                      : 'bg-black/20 border-[#1F2833] hover:border-brand-teal/20'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-bold text-white font-mono">Quasi-Direct Drive (QDD)</h4>
                    <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-800/50 px-1 py-0.2 rounded font-black">PREFERRED</span>
                  </div>
                  <p className="text-[11px] text-[#8892B0] mt-2 leading-relaxed uppercase">
                    // High torque density, ultra‑low reflected inertia, enabling robust force transparency ({"<"}1.5 Nm backdrive torque tolerance). Great dynamic capabilities.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-brand-teal/10 grid grid-cols-2 text-[10px] font-mono text-zinc-300">
                    <div>Reflected inertia: <span className="text-emerald-400 font-bold">LOW</span></div>
                    <div>Backdrive: <span className="text-emerald-400 font-bold">&lt;0.5 Nm</span></div>
                  </div>
                </div>

                {/* Series Elastic Actuator */}
                <div 
                  onClick={() => {
                    setActuatorType('SEA');
                    setBackdriveTorque(1.85); // Fails backdrive threshold
                  }}
                  className={`p-4 rounded border text-left cursor-pointer transition-all ${
                    actuatorType === 'SEA'
                      ? 'bg-[#1F2833]/40 border-brand-cyan shadow-md'
                      : 'bg-black/20 border-[#1F2833] hover:border-brand-teal/20'
                  }`}
                >
                  <h4 className="text-sm font-bold text-white font-mono">Series Elastic Actuator (SEA)</h4>
                  <p className="text-[11px] text-[#8892B0] mt-2 leading-relaxed uppercase">
                    // Couples spring elasticity in series with drivetrain. Provides physical load safety, but increases mechanical complexity and reflected backdrive stiffness.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-brand-teal/10 grid grid-cols-2 text-[10px] font-mono text-zinc-300">
                    <div>Elastic storage: <span className="text-amber-400 font-bold">EXCELLENT</span></div>
                    <div>Backdrive: <span className="text-red-400 font-bold">&gt;1.5 Nm (HIGH)</span></div>
                  </div>
                </div>
              </div>

              {/* Actuator specifications slider controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-black/40 p-4 rounded border border-neutral-900">
                <div className="space-y-1 text-left">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Planetary Gear Ratio</label>
                    <span className="text-brand-cyan font-bold font-mono text-xs">{gearRatio} : 1</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="15"
                    step="1"
                    value={gearRatio}
                    onChange={(e) => setGearRatio(parseInt(e.target.value))}
                    className="w-full h-1 bg-[#0B0C10] rounded accent-brand-cyan cursor-pointer focus:outline-none"
                  />
                  <span className="text-[9px] text-[#8892B0] font-mono uppercase block">// Preferred operational spec range: 6:1 to 15:1 planetary reductors</span>
                </div>

                <div className="space-y-1 text-left">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[10px] text-brand-teal uppercase font-extrabold font-mono block">Estimated Backdrive Stiffness</label>
                    <span className={backdriveTorque < 1.0 ? 'text-emerald-400 font-bold font-mono text-xs' : 'text-red-400 font-bold font-mono text-xs'}>
                      {backdriveTorque} Nm
                    </span>
                  </div>
                  <div className="h-1 bg-[#1F2833] rounded w-full relative mt-2.5">
                    <div 
                      className={`h-full rounded ${backdriveTorque < 1.0 ? 'bg-emerald-400' : 'bg-red-400'}`} 
                      style={{ width: `${(backdriveTorque / 2.5) * 100}%` }} 
                    />
                  </div>
                  <span className="text-[9px] text-[#8892B0] font-mono uppercase block">
                    {backdriveTorque < 1.0 ? '// PASS: transparent backdrive <= 1.0 Nm target.' : '// TEMP WARNING: stiff joint backdrive exceeds optimal transparent factor.'}
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE: ENERGY & BATTERY BUDGET REGULATION DECK */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Battery spec and voltage parameters */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5 space-y-4 text-left">
              <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                <Battery className="h-4.5 w-4.5 text-brand-cyan" /> Battery Chemistry Configuration
              </span>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setBatteryChemistry('NMC')}
                  className={`py-2 px-1 rounded text-xs font-mono uppercase font-bold text-center cursor-pointer transition-all ${
                    batteryChemistry === 'NMC' 
                      ? 'bg-brand-cyan text-brand-dark shadow-[0_0_8px_rgba(102,252,241,0.2)] font-black'
                      : 'bg-[#1F2833]/40 text-[#8892B0] border border-brand-teal/25 hover:text-white'
                  }`}
                >
                  NMC 811 Cells
                </button>
                <button
                  onClick={() => setBatteryChemistry('LiFePO4')}
                  className={`py-2 px-1 rounded text-xs font-mono uppercase font-bold text-center cursor-pointer transition-all ${
                    batteryChemistry === 'LiFePO4' 
                      ? 'bg-brand-cyan text-brand-dark shadow-[0_0_8px_rgba(102,252,241,0.2)] font-black'
                      : 'bg-[#1F2833]/40 text-[#8892B0] border border-brand-teal/25 hover:text-white'
                  }`}
                >
                  LiFePO4 Cells
                </button>
              </div>

              <div className="p-3.5 bg-black/40 rounded border border-neutral-900 font-mono text-[10px] space-y-2">
                <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                  <span className="text-[#8892B0]">Cell Density Priority:</span>
                  <span className="text-white font-bold">{batteryChemistry === 'NMC' ? '>250 Wh/kg (High Density NMC)' : '~160 Wh/kg (Safe LiFePO4)'}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                  <span className="text-[#8892B0]">Nominal Pack Voltage:</span>
                  <span className="text-brand-cyan font-bold">48 Volts (Operational Contact Limit)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8892B0]">Expected Safety Rating:</span>
                  <span className={batteryChemistry === 'NMC' ? 'text-indigo-400 font-bold' : 'text-emerald-400 font-bold'}>
                    {batteryChemistry === 'NMC' ? 'HIGH CAPACITY' : 'CRITICAL SAFETY CERTIFIED'}
                  </span>
                </div>
              </div>

              {/* Power Limits gauges bar representation */}
              <div className="space-y-3.5 border-t border-brand-teal/15 pt-3">
                <div className="flex justify-between items-baseline text-[10px] font-mono">
                  <span className="text-[#8892B0] uppercase">Continuous Power Limit (400 W target):</span>
                  <span className="text-white font-extrabold">380 W Draw</span>
                </div>
                <div className="w-full bg-[#1F2833] h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-cyan h-full rounded-full" style={{ width: '95%' }} />
                </div>

                <div className="flex justify-between items-baseline text-[10px] font-mono">
                  <span className="text-[#8892B0] uppercase">Peak Power Buffer (2s 1200 W limit):</span>
                  <span className="text-[#8892B0] font-bold">1150 W Peak Capable</span>
                </div>
                <div className="w-full bg-[#1F2833] h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-teal h-full rounded-full animate-pulse" style={{ width: '82%' }} />
                </div>
              </div>
            </div>

            {/* Microgrid Supercapacitor E-Brace Discharge Module */}
            <div className="bg-[#1F2833]/10 border border-brand-teal/20 p-5 rounded-lg text-left space-y-4">
              <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                <Flame className="h-4.5 w-4.5 text-brand-cyan" /> Supercapacitor Energy Discharger
              </span>
              <p className="text-[10px] text-[#8892B0] font-mono uppercase leading-relaxed">
                // Maxwell 50 F, 60 V supercapacitor bank absorbs short fall‑arrest / emergency brace structural peak loads (up to 2000 W and ~1s burst peaks) safely to offset batteries wear.
              </p>

              <div className="flex items-center gap-4 bg-[#0B0C10] p-3 rounded border border-brand-teal/20 text-center">
                <div className="flex-1 space-y-1">
                  <span className="text-[9px] font-mono text-zinc-400 block uppercase">Supercap Charge Capacity</span>
                  <div className="text-xl font-display font-black text-brand-cyan animate-pulse">{supercapCharge}%</div>
                </div>
                <div className="h-8 w-[1px] bg-brand-teal/25" />
                <div className="flex-1 space-y-1">
                  <span className="text-[9px] font-mono text-zinc-400 block uppercase">Instant Load Output</span>
                  <div className="text-xl font-display font-black text-amber-500">{powerDrawSpike} Watts</div>
                </div>
              </div>

              <button
                onClick={fireEmergencyBracePreCheck}
                disabled={isSupercapDischarging}
                className="w-full py-2 bg-red-950/40 hover:bg-red-900 hover:text-white border border-red-800/40 hover:border-red-500 font-mono font-black text-xs uppercase rounded transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
              >
                <Zap className="h-4.5 w-4.5 text-red-500 animate-pulse" />
                {isSupercapDischarging ? 'Discharging 2 kW Transient Pulse...' : 'Discharge Capacitor (Simulate Fall Arrest)'}
              </button>

              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-[#8892B0] uppercase">Regeneration harvesting:</span>
                <span className="text-emerald-400 font-bold">{joulesHarvested} Joules Recovered</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ────────────────── SECTION 2: PHYSICAL LIMITS & JOINT TORQUE DETAILED TARGETS ────────────────── */}
      {activeSubTab === 'DYNAMICS' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          {/* Main targets grid panel (Cols 8) */}
          <div className="xl:col-span-8 space-y-6 text-left">
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5">
              <div className="flex justify-between items-center border-b border-brand-teal/15 pb-3 mb-4">
                <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-brand-cyan" /> Core Targets Calibrator
                </span>
                <span className="text-[9px] text-[#8892B0] font-mono uppercase">// Spec Targets compared side-by-side</span>
              </div>

              <div className="space-y-2.5">
                {INITIAL_TARGETS.map((target) => {
                  const limitCap = target.parameter.includes('torque') ? torqueCapMultiplier : 1.0;
                  const displayValue = target.currentVal * limitCap;
                  const marginPercent = target.parameter.includes('torque') ? (displayValue / target.targetVal) * 100 : 96;
                  
                  return (
                    <div key={target.parameter} className="p-3 rounded bg-black/40 border border-[#1F2833] hover:border-brand-teal/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="space-y-1 md:max-w-xs">
                        <h4 className="text-xs font-bold text-white font-mono leading-none">{target.parameter}</h4>
                        <span className="text-[9px] text-brand-teal uppercase font-mono tracking-wider block">Measurement method: {target.method}</span>
                      </div>

                      <div className="flex items-baseline gap-4">
                        <div className="text-right">
                          <span className="text-[9px] text-[#8892B0] font-mono block uppercase">Calibrated Spec Target</span>
                          <span className="text-xs text-brand-cyan font-bold font-mono">{target.target} <span className="text-[8px] text-[#8892B0]">{target.tolerance}</span></span>
                        </div>

                        <div className="text-right">
                          <span className="text-[9px] text-brand-teal font-mono block uppercase">Measured Actual</span>
                          <span className={`text-sm font-bold font-mono ${limitCap < 1.0 ? 'text-amber-500' : 'text-emerald-400'}`}>
                            {displayValue.toFixed(1)} {target.unit}
                          </span>
                        </div>
                      </div>

                      {/* Performance Bar */}
                      <div className="w-full md:w-32 space-y-1">
                        <div className="flex justify-between text-[8px] font-mono text-[#8892B0]">
                          <span>CALIBRATION</span>
                          <span>{marginPercent.toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-[#1F2833] h-1.5 rounded overflow-hidden">
                          <div 
                            className={`h-full rounded transition-all duration-300 ${limitCap < 1.0 ? 'bg-amber-500' : 'bg-[#66FCF1]'}`}
                            style={{ width: `${Math.min(100, marginPercent)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SENSING AND TIMING CONTROL CADENCE (Cols 4) */}
          <div className="xl:col-span-4 space-y-6 text-left">
            
            {/* Control Loop Oscilating Timeline */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-center border-b border-brand-teal/15 pb-2">
                <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-brand-cyan" /> Control Loop Cadence Oscilloscope
                </span>
                <span className="text-[9px] text-emerald-400 font-bold font-mono">LIVE WAVE</span>
              </div>

              <div className="bg-black/90 rounded border border-[#1F2833] overflow-hidden p-1.5 h-36">
                <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
              </div>

              <p className="text-[10px] text-[#8892B0] leading-relaxed uppercase font-mono">
                // Target latency sequence &lt;1.0 ms must map four critical milestones sequentially to ensure no dynamic overshoot oscillations.
              </p>

              {/* Loop Tuner control button */}
              <button
                onClick={() => {
                  setPwmTuned(!pwmTuned);
                  setLatencyDuty(pwmTuned ? 0.82 : 0.48);
                }}
                className={`w-full py-2 border font-mono font-black text-xs uppercase rounded cursor-pointer transition-all ${
                  pwmTuned
                    ? 'bg-brand-cyan text-brand-dark border-brand-cyan shadow-md'
                    : 'bg-[#1F2833]/30 border-brand-teal/30 text-brand-teal hover:text-white'
                }`}
              >
                {pwmTuned ? '✔ Tuned to 50 kHz PWM (Low Latency)' : '✖ Standard 20 kHz Loop (Tune to 50 kHz)'}
              </button>

              {/* Breakdown of sequence intervals */}
              <div className="space-y-1.5 bg-black/40 p-3 rounded border border-neutral-900 border-t-2 border-t-brand-cyan text-[10px] font-mono leading-none">
                <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                  <span className="text-[#8892B0]">1. Read sensors:</span>
                  <span className="text-white font-bold">0.2 ms</span>
                </div>
                <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                  <span className="text-[#8892B0]">2. State & Safety checks:</span>
                  <span className="text-white font-bold">0.3 ms</span>
                </div>
                <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                  <span className="text-[#8892B0]">3. Command calculation:</span>
                  <span className="text-white font-bold">0.2 ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8892B0]">4. Actuator discharge:</span>
                  <span className="text-white font-bold">0.3 ms</span>
                </div>
              </div>
            </div>

            {/* Overload safety warnings simulator triggers */}
            <div className="bg-[#1F2833]/10 border border-brand-teal/20 p-4 rounded-lg space-y-3">
              <h4 className="text-xs font-bold text-white uppercase font-mono">Safety Degradation Hooks</h4>
              <p className="text-[9px] text-[#8892B0] font-mono uppercase leading-relaxed">
                // Trigger dynamic warning events which automatically trigger the Graceful Degradation protocol, limiting continuous and peak force outputs to 50% safety caps.
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setBatteryLowOverride(!batteryLowOverride)}
                  className={`py-1.5 rounded text-[10px] font-mono uppercase font-black cursor-pointer text-center border transition-colors ${
                    batteryLowOverride 
                      ? 'bg-red-950 border-red-500 text-red-400' 
                      : 'bg-[#0B0C10] border-[#1F2833] text-zinc-500 hover:text-white'
                  }`}
                >
                  {batteryLowOverride ? '⚠️ BATTERY LOW ACT' : 'SIMULATE LOW BATT'}
                </button>

                <button
                  onClick={() => setOverheatOverride(!overheatOverride)}
                  className={`py-1.5 rounded text-[10px] font-mono uppercase font-black cursor-pointer text-center border transition-colors ${
                    overheatOverride 
                      ? 'bg-red-950 border-red-500 text-red-400' 
                      : 'bg-[#0B0C10] border-[#1F2833] text-zinc-500 hover:text-white'
                  }`}
                >
                  {overheatOverride ? '⚠️ TEMP ALERT ON' : 'SIMULATE HOT OVERHEAT'}
                </button>
              </div>
              
              {(batteryLowOverride || overheatOverride) && (
                <div className="p-2.5 bg-red-950/20 border border-red-800/40 rounded text-[9px] font-mono text-red-400 leading-normal uppercase">
                  // DEGRADATION PROTOCOL ENGAGED: Joint continuous/peak torques limited immediately by 50% nominal index limits.
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* ────────────────── SECTION 3: BENCH TEST DIAGNOSTICS & BIOMETRIC CAP ACKS ────────────────── */}
      {activeSubTab === 'TESTS' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          {/* Bench test suite controller (Cols 7) */}
          <div className="xl:col-span-7 space-y-4 text-left">
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-brand-teal/15 pb-3">
                <span className="text-xs uppercase font-mono font-extrabold text-[#C5C6C7] flex items-center gap-1.5">
                  <Activity className="h-4.5 w-4.5 text-brand-cyan" /> Single Joint Week 2 Bench Diagnostics
                </span>
                <span className="text-[10px] text-brand-teal font-mono uppercase">Dynamometer Sweep Lab</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#1F2833]/10 p-3 rounded border border-brand-teal/15 text-left">
                  <span className="text-[9px] font-mono text-brand-teal uppercase font-bold">Swept Load Target</span>
                  <div className="text-lg font-display font-black text-white">{benchTorqueValue} Nm</div>
                  <span className="text-[8px] text-[#8892B0] font-mono uppercase block">Target Load range</span>
                </div>

                <div className="bg-[#1F2833]/10 p-3 rounded border border-brand-teal/15 text-left">
                  <span className="text-[9px] font-mono text-brand-teal uppercase font-bold">Measured Torque Error</span>
                  <div className="text-lg font-display font-black text-brand-cyan">{benchErrorPercent.toFixed(2)}%</div>
                  <span className="text-[8px] text-[#8892B0] font-mono uppercase block">Limit requirement &lt;5%</span>
                </div>

                <div className="bg-[#1F2833]/10 p-3 rounded border border-brand-teal/15 text-left">
                  <span className="text-[9px] font-mono text-brand-teal uppercase font-bold">Calibrated Temp</span>
                  <div className="text-lg font-display font-black text-white">{benchTempDegree}°C</div>
                  <span className="text-[8px] text-[#8892B0] font-mono uppercase block">Max safety bound 70°C</span>
                </div>

                <div className="bg-[#1F2833]/10 p-3 rounded border border-brand-teal/15 text-left">
                  <span className="text-[9px] font-mono text-brand-teal uppercase font-bold">Measured Bandwidth (-3dB)</span>
                  <div className="text-lg font-display font-black text-brand-cyan">{benchBandwidth} Hz</div>
                  <span className="text-[8px] text-[#8892B0] font-mono uppercase block">Target standard &gt;50 Hz</span>
                </div>
              </div>

              {/* Progress gauge bar */}
              {benchTestActive && (
                <div className="space-y-1 font-mono">
                  <div className="flex justify-between text-[10px] text-brand-cyan font-bold uppercase">
                    <span>Cycling motor dynamometer sweep load test...</span>
                    <span>{benchTestProgress}% Completed</span>
                  </div>
                  <div className="w-full bg-[#1F2833] h-2 rounded overflow-hidden">
                    <div 
                      className="bg-brand-cyan h-full transition-all duration-100"
                      style={{ width: `${benchTestProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Action trigger button */}
              <div className="flex gap-2">
                <button
                  onClick={runBenchDiagnostics}
                  disabled={benchTestActive}
                  className="bg-[#1F2833] text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark border border-brand-teal/30 hover:border-brand-cyan px-4 py-2 text-xs uppercase font-bold rounded transition cursor-any pointer flex items-center justify-center gap-2"
                >
                  <RefreshCw className={`h-4 w-4 ${benchTestActive ? 'animate-spin' : ''}`} />
                  {benchTestActive ? 'Sweeping Dynamometer Cycles...' : 'Run Single Joint Bench Test Sweep'}
                </button>
                
                {testResultPassed !== null && (
                  <div className={`px-4 py-2 border rounded font-mono text-xs uppercase leading-normal font-black flex items-center gap-1.5 ${
                    testResultPassed ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400' : 'bg-red-950/20 border-red-500 text-red-400'
                  }`}>
                    {testResultPassed ? <CheckCircle className="h-4 w-4" /> : <AlertOctagon className="h-4 w-4" />}
                    {testResultPassed ? 'BENCH SEQUENCE PASS (W1-2)' : 'ALERT EXCEEDANCE DETECTED'}
                  </div>
                )}
              </div>
            </div>

            {/* Bench log output */}
            {benchTestLogs.length > 0 && (
              <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-4">
                <span className="text-[9px] font-mono text-brand-teal uppercase font-extrabold block border-b border-brand-teal/15 pb-1 mb-2">BENCH REPORT LOG STREAM</span>
                <div className="h-32 rounded bg-black p-2.5 font-mono text-[9px] leading-relaxed text-[#8892B0] overflow-y-auto">
                  {benchTestLogs.map((log, index) => (
                    <div key={index} className="flex gap-1.5 border-b border-neutral-900 border-none pb-0.5">
                      <span className="text-brand-cyan">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* SAFETY CAP TOUCH BIOMETRIC REGULATION DECK (Cols 5) */}
          <div className="xl:col-span-5 space-y-4 text-left">
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5 space-y-4">
              <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                <Fingerprint className="h-4.5 w-4.5 text-brand-cyan animate-pulse" /> Biometric ACK Touch Terminal
              </span>
              <p className="text-[10px] text-[#8892B0] font-mono uppercase leading-relaxed">
                // Safety Governance: High torque modes (Lift & Sprint) cannot discharge joint controllers unless the continuous tactile feedback scan is verified with physical acknowledgment signature hook.
              </p>

              {/* Fingerprint capacitive press device mock */}
              <div className="bg-[#1F2833]/10 border border-brand-teal/25 p-5 rounded flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden">
                
                {/* Fingerprint Scanner Indicator Circle */}
                <div 
                  onMouseDown={handleFingerprintTouchStart}
                  onMouseUp={handleFingerprintTouchCancel}
                  onMouseLeave={handleFingerprintTouchCancel}
                  onTouchStart={handleFingerprintTouchStart}
                  onTouchEnd={handleFingerprintTouchCancel}
                  onClick={handleManualBiometricClickTap}
                  className={`h-20 w-20 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300 relative select-none ${
                    highTorqueUnlocked 
                      ? 'border-emerald-400 bg-emerald-900/10 text-emerald-400' 
                      : (biometricScanning ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan shadow-lg scale-95' : 'border-[#1F2833] bg-[#0B0C10]/60 text-brand-teal hover:border-brand-teal/40')
                  }`}
                >
                  <Fingerprint className={`h-11 w-11 ${biometricScanning ? 'scale-110 duration-200' : ''}`} />
                  {biometricScanning && (
                    <svg className="absolute inset-0 h-full w-full -rotate-90">
                      <circle 
                        cx="40" 
                        cy="40" 
                        r="38" 
                        stroke="#66FCF1" 
                        strokeWidth="3" 
                        fill="transparent" 
                        strokeDasharray={`${2 * Math.PI * 38}`}
                        strokeDashoffset={`${(1 - biometricProgress / 100) * (2 * Math.PI * 38)}`}
                        style={{ transform: 'translate(10px, 10px)' }}
                      />
                    </svg>
                  )}
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase font-mono">
                    {highTorqueUnlocked ? '✔ BIOMETRIC SCAN CONFIRMED' : (biometricScanning ? 'SCANNING SECURE GRIP PRESSURE...' : 'PRESS AND HOLD OR CLICK SCANNER')}
                  </h4>
                  <p className="text-[9px] text-[#8892B0] uppercase font-mono max-w-sm">
                    {highTorqueUnlocked 
                      ? 'Safe high torque mode authorized completely for joint discharge' 
                      : 'Accumulate physical touch for 2 seconds to unlock continuous lifting/sprint caps'}
                  </p>
                </div>

                {/* Unlock status */}
                {highTorqueUnlocked && (
                  <div className="w-full border-t border-emerald-800/30 pt-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase leading-none">High force state is:</span>
                    <button
                      onClick={toggleHighTorqueModeEnable}
                      className={`px-4 py-1.5 font-mono text-[10px] uppercase font-black rounded-sm cursor-pointer transition-colors ${
                        activeHighTorqueMode 
                          ? 'bg-emerald-500 text-[#0B0C10] font-black' 
                          : 'bg-[#1F2833] border border-brand-teal/30 text-brand-teal hover:text-white'
                      }`}
                    >
                      {activeHighTorqueMode ? '✔ DISCHARGING ARMED' : '✖ ARMED BYPASS (ENABLE)'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ────────────────── SECTION 4: PROCUREMENT & WEEK 2 DIAGNOSTICS REPORT ────────────────── */}
      {activeSubTab === 'PROCUREMENT' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          {/* Procurement list (Cols 7) */}
          <div className="xl:col-span-7 space-y-4 text-left">
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5">
              <div className="flex justify-between items-center border-b border-brand-teal/15 pb-3 mb-4">
                <span className="text-xs uppercase font-mono font-extrabold text-[#C5C6C7] flex items-center gap-1.5">
                  <ShoppingBag className="h-4.5 w-4.5 text-brand-cyan" /> Week 1–2 Tactical Parts Checklist
                </span>
                <span className="text-[9px] text-[#8892B0] font-mono uppercase">Toggle hardware arrival status</span>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'T-Motor AK80-64', category: 'Motor (QDD)', lead: '4 weeks', supplier: 'CubeMars' },
                  { name: 'Wittenstein Gearbox', category: 'Planetary 9:1', lead: '6 weeks', supplier: 'Wittenstein custom' },
                  { name: 'FUTEK Strain Gauge', category: 'Torque Sensor', lead: '4 weeks', supplier: 'FUTEK bridge' },
                  { name: 'Samsung 21700 Cells', category: 'Battery NMC 811', lead: '2 weeks', supplier: 'Mouser' },
                  { name: 'Maxwell Supercap', category: 'Supercapacitor 50F', lead: '2 weeks', supplier: 'Mouser' },
                  { name: 'BNO085 (IMU)', category: '9-axis orientation', lead: '1 week', supplier: 'SparkFun' },
                  { name: 'STM32H7 MCU', category: 'STM32 Dual-core 480MHz', lead: '2 weeks', supplier: 'STMicro' }
                ].map((item) => {
                  const isOrdered = procuredItems[item.name];
                  return (
                    <div 
                      key={item.name}
                      onClick={() => toggleProcuredState(item.name)}
                      className={`p-3 rounded border flex items-center justify-between cursor-pointer transition ${
                        isOrdered 
                          ? 'border-emerald-800/40 bg-emerald-950/10 text-zinc-300' 
                          : 'border-[#1F2833] hover:border-brand-teal/20 text-zinc-400 bg-black/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-4 w-4 rounded-sm border flex items-center justify-center ${
                          isOrdered ? 'bg-emerald-500 border-emerald-500 text-[#0B0C10]' : 'border-neutral-700'
                        }`}>
                          {isOrdered && <CheckCircle className="h-3.5 w-3.5 text-inherit" />}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold leading-normal font-mono">{item.name}</h4>
                          <span className="text-[9px] text-[#8892B0] uppercase font-mono tracking-wider">{item.category} ({item.supplier})</span>
                        </div>
                      </div>

                      <div className="text-right text-[10px] font-mono">
                        <span className="text-[#8892B0] block uppercase leading-none text-[8px] mb-1">Lead Time:</span>
                        <span className={isOrdered ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                          {isOrdered ? 'ARRIVED // SECURED' : `${item.lead}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Compliance Validator (Cols 5) */}
          <div className="xl:col-span-5 space-y-4 text-left">
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-5 space-y-4">
              <span className="text-xs uppercase font-mono font-extrabold text-white flex items-center gap-1.5">
                <CheckCircle className="h-4.5 w-4.5 text-brand-cyan" /> Week 2 End-State Validation
              </span>
              
              <p className="text-[10px] text-[#8892B0] font-mono uppercase leading-relaxed">
                // Execute active diagnosis matrices to certify compliance of the primary MER components with physical interface parameters.
              </p>

              {checkingCompliance && (
                <div className="space-y-1 font-mono text-[10px]">
                  <div className="flex justify-between text-brand-cyan font-bold">
                    <span>Compiling physical targets metrics audit...</span>
                    <span>{checkedComplianceCode}%</span>
                  </div>
                  <div className="w-full bg-[#1F2833] h-1.5 rounded overflow-hidden">
                    <div className="bg-brand-cyan h-full" style={{ width: `${checkedComplianceCode}%` }} />
                  </div>
                </div>
              )}

              <button
                onClick={generateComplianceAudit}
                disabled={checkingCompliance}
                className="w-full py-2 bg-[#1F2833] hover:bg-brand-teal text-brand-cyan hover:text-brand-dark border border-brand-teal/30 hover:border-brand-teal font-mono font-black text-xs uppercase rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Compass className={`h-4.5 w-4.5 ${checkingCompliance ? 'animate-spin' : ''}`} />
                {checkingCompliance ? 'Checking Core Kinematics...' : 'Execute Week 2 Compliance Validation'}
              </button>

              {complianceSummary && (
                <div className="bg-[#1F2833]/10 border border-brand-teal/25 p-4 rounded text-xs space-y-3 shadow-inner">
                  <div className="flex justify-between items-start border-b border-brand-teal/20 pb-2">
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase font-mono leading-none">MER COMPLIANCE STATEMENT</h4>
                      <span className="text-[9px] text-[#8892B0] font-mono block mt-1">ISSUED BY: Rumaan (MER Lead Coordinator)</span>
                    </div>
                    <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-1.5 py-0.5 rounded font-black">SIGNED</span>
                  </div>

                  <div className="space-y-1.5 font-mono text-[10px] leading-relaxed text-[#C5C6C7]">
                    <div className="flex justify-between border-b border-neutral-900 pb-1">
                      <span>1. Mission profiles (6) documented:</span>
                      <span className="text-emerald-400 font-bold">PASS [6/6 SECURED]</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-900 pb-1">
                      <span>2. Torque targets benchmarking:</span>
                      <span className="text-emerald-400 font-bold">PASS [10-120 Nm BENCHED]</span>
                    </div>
                    <div className="flex justify-between border-b border-[#1F2833] pb-1">
                      <span>3. Control loop latency &lt;1.2 ms:</span>
                      <span className="text-emerald-400 font-bold">PASS [Measured: 0.82 ms]</span>
                    </div>
                    <div className="flex justify-between border-b border-[#1F2833] pb-1">
                      <span>4. Battery cells nominal (48V):</span>
                      <span className="text-emerald-400 font-bold">PASS [&gt;250 Wh/kg NMC]</span>
                    </div>
                    <div className="flex justify-between border-b border-[#1F2833] pb-1">
                      <span>5. Tactical safety triggers (10ms):</span>
                      <span className="text-emerald-400 font-bold">PASS [Biometric scan ACK active]</span>
                    </div>
                    <div className="flex justify-between">
                      <span>6. Joint thermal rise modelling:</span>
                      <span className="text-emerald-400 font-bold">PASS [Calibrated &lt;45°C rise predicted]</span>
                    </div>
                  </div>

                  <div className="text-[8px] bg-black p-2 rounded font-mono text-center text-brand-teal uppercase mt-1">
                    // CONFIDENCE INDEX: 100% MAXIMUM STRAY CAPABILITY VERIFIED
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
