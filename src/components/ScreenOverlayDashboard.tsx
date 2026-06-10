import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Layers, 
  Activity, 
  Cpu, 
  Globe, 
  Compass, 
  Eye, 
  Settings, 
  Sliders, 
  Search, 
  RefreshCw, 
  Copy, 
  Check, 
  Play, 
  Pause, 
  ArrowRight, 
  ShieldCheck, 
  AlertTriangle,
  FileCode2,
  ListFilter,
  Monitor,
  Video,
  UserCheck,
  CheckCircle2,
  Terminal,
  Download
} from 'lucide-react';

interface MatrixRow {
  id: number;
  attribute: string;
  online: string;
  offline: string;
  street: string;
  gig: string;
}

const GROUPS_DATA = [
  {
    name: "Group 1: Infrastructure & Signal Mapping (1–10)",
    range: [1, 10] as [number, number],
    attributes: [
      {
        id: 1,
        attribute: "Geo-Fence Anchor",
        online: "Map radius exclusions in Google Ads campaign settings based on real-time foot traffic data.",
        offline: "Generate print-ready QR codes encoded with localized UTM parameters per neighborhood.",
        street: "Position high-visibility physical signage at coordinates designated by the overlay.",
        gig: "Dispatch field runners to verify physical obstruction or competitor placement at designated nodes."
      },
      {
        id: 2,
        attribute: "Frequency Lock",
        online: "Adjust bidding algorithms to match the operational cycle of active local consumer devices.",
        offline: "Sync distribution times for printed flyers with hyper-local transit schedules.",
        street: "Deploy mobile sound and display arrays configured to match standard environmental sound levels.",
        gig: "Schedule localized street teams to distribute media during peak foot traffic windows."
      },
      {
        id: 3,
        attribute: "Signal Absorption",
        online: "Track pixel fires, conversion tags, and programmatic ad spend directly within Google Analytics.",
        offline: "Count physical coupon returns or unique URL visits at local retail counters.",
        street: "Mount directional counters to log real-time consumer counts at street-level display points.",
        gig: "Assign taskers to manually audit and count foot traffic trends at high-yield locations."
      },
      {
        id: 4,
        attribute: "Boundary Sync",
        online: "Set IP exclusions in target groups to prevent internal click fraud across regional corporate networks.",
        offline: "Organize physical media routes to align strictly with zip codes and municipal borders.",
        street: "Erect modular backdrops and barriers to separate campaign space from public paths.",
        gig: "Deploy field auditors to check local permit compliance boundaries for street marketing teams."
      },
      {
        id: 5,
        attribute: "Trace Continuity",
        online: "Set up remarketing audiences in Google Ads to capture and re-engage initial clickers.",
        offline: "Monitor sequential mail drops using localized mail tracking codes.",
        street: "Set up interactive touch kiosks that store anonymous user interest logs locally.",
        gig: "Hire local brand ambassadors to follow up with leads collected during physical street activations."
      },
      {
        id: 6,
        attribute: "Resonance Balance",
        online: "Adjust programmatic ad budget pacing to maintain a consistent cost-per-click (CPC) baseline.",
        offline: "Balance total print runs with target conversion data from previous distribution rounds.",
        street: "Tune localized sound systems to ensure clear audio delivery without causing local noise violations.",
        gig: "Monitor street team fatigue and reallocate task workloads across active field staff."
      },
      {
        id: 7,
        attribute: "Dynamic Flow",
        online: "Execute real-time responsive search ad (RSA) headline swaps using live performance metrics.",
        offline: "Rotate billboard designs across regional physical locations using target group response rates.",
        street: "Arrange modular display layouts on-site to dynamically match changing weather conditions.",
        gig: "Re-route active field ambassadors to alternative hot-spots using real-time dashboard notifications."
      },
      {
        id: 8,
        attribute: "System Baseline",
        online: "Establish standard historical cost-per-acquisition (CPA) baselines within Google Ads.",
        offline: "Calculate baseline redemptions for unprompted direct mail materials across standard groups.",
        street: "Measure ambient environmental noise and lighting before turning on digital display assets.",
        gig: "Record average setup times for street teams to optimize future gig labor allocations."
      },
      {
        id: 9,
        attribute: "Source Synthesis",
        online: "Pull third-party API data directly into Google Sheets to automatically update ad copy variables.",
        offline: "Consolidate multi-region retail sales reports into central tracking software.",
        street: "Set up an on-site hub to tie wireless telemetry data with physical interactions.",
        gig: "Task a central remote worker to verify and compile photo submissions from field workers."
      },
      {
        id: 10,
        attribute: "Oscillation Hold",
        online: "Maintain automated script loops to regularly check and update negative keyword lists.",
        offline: "Schedule ongoing, bi-weekly direct mail distribution to targeted consumer lists.",
        street: "Program cycling display animations on field screens to capture eyes without strobe effects.",
        gig: "Set up rotating shifts for field staff to keep promotional kiosks continuously manned."
      }
    ]
  },
  {
    name: "Group 2: Sensory Engagement & Asset Deployment (11–20)",
    range: [11, 20] as [number, number],
    attributes: [
      {
        id: 11,
        attribute: "Visual Clarity",
        online: "Run automated A/B tests on Google Display Network images to optimize for high-contrast visibility.",
        offline: "Print high-resolution materials using specific matte finishes to avoid glare from sunlight.",
        street: "Adjust structural lighting levels on physical pop-up displays for crisp outdoor visibility.",
        gig: "Contract local inspectors to clean and maintain physical display assets across key high-traffic points."
      },
      {
        id: 12,
        attribute: "Acoustic Constant",
        online: "Optimize YouTube video ad audio levels to maximize user retention across mobile speakers.",
        offline: "Produce audio components for terrestrial radio ads with consistent, smooth vocal ranges.",
        street: "Place directional white-noise or low-hum audio setups to define the physical kiosk footprint.",
        gig: "Direct field workers to complete sound-check audits across active experiential installations."
      },
      {
        id: 13,
        attribute: "Tactile Mapping",
        online: "Track landing page touch-point patterns and heatmaps across target mobile devices.",
        offline: "Select thick, textured, durable paper stocks for premium hand-delivered invitations.",
        street: "Apply protective non-slip textures to floor graphics and street installation paths.",
        gig: "Task street teams to build and organize sensory product-testing booths on-site."
      },
      {
        id: 14,
        attribute: "Olfactory Trace",
        online: "Run digital ad campaigns for scented products targeted directly around high-density lifestyle hubs.",
        offline: "Use scent-infused ink patterns on direct-mail marketing items for retail product launches.",
        street: "Deploy localized scent diffusers within modular street pop-ups to create an inviting environment.",
        gig: "Assign gig workers to regularly replenish aromatic oils or scent assets in active displays."
      },
      {
        id: 15,
        attribute: "Thermal Footprint",
        online: "Adjust digital ad bidding parameters automatically based on shifting regional weather data.",
        offline: "Track seasonal shifts to coordinate the distribution of cold/warm weather promo goods.",
        street: "Place outdoor heaters or cooling fans around physical kiosks to optimize visitor comfort.",
        gig: "Employ local runners to distribute branded umbrellas or hand-warmers to waiting lines."
      },
      {
        id: 16,
        attribute: "Spatial Volumetrics",
        online: "Optimize video ad safe-zones for accurate cross-device vertical and widescreen display layout rendering.",
        offline: "Format large-scale out-of-home (OOH) graphics to perfectly fit specific structural dimensions.",
        street: "Assemble custom modular structures designed to safely maximize available public square space.",
        gig: "Hire assembly crews to measure, anchor, and build heavy structural elements in designated spaces."
      },
      {
        id: 17,
        attribute: "Kinetic Vector",
        online: "Optimize click-through pathways on landing pages to minimize user action steps.",
        offline: "Design vehicle wrap graphics that remain legible and impactful when moving at highway speeds.",
        street: "Position entry gates and guide ropes to naturally funnel pedestrian flows through displays.",
        gig: "Hire active bicycle messengers to pull mobile banner arrays through crowded streets."
      },
      {
        id: 18,
        attribute: "Temporal Cycle",
        online: "Program custom dayparting rules in Google Ads to bid only during high-conversion hours.",
        offline: "Coordinate timed drops for time-sensitive promotional codes via regional shipping networks.",
        street: "Program automatic digital billboard power cycles to follow municipal lighting ordinances.",
        gig: "Schedule strict hourly check-ins and performance reporting for all active gig workers."
      },
      {
        id: 19,
        attribute: "Material Integrity",
        online: "Run continuous automated link checkers to ensure all ad landing page URLs remain active.",
        offline: "Utilize weather-resistant vinyl and UV-stable inks for all outdoor poster applications.",
        street: "Secure physical banners with heavy-duty weights and ties to withstand severe weather.",
        gig: "Task on-site staff to quickly replace damaged or worn promotional assets during shifts."
      },
      {
        id: 20,
        attribute: "Density Index",
        online: "Monitor ad impression share metrics to track market saturation across key regions.",
        offline: "Map distribution routes to match population density metrics pulled from census data.",
        street: "Scale physical kiosk footprints up or down depending on real-time pedestrian density.",
        gig: "Deploy additional on-demand staff to high-density event zones to handle sudden crowds."
      }
    ]
  },
  {
    name: "Group 3: Velocity, Scale & Resource Tracking (21–30)",
    range: [21, 30] as [number, number],
    attributes: [
      {
        id: 21,
        attribute: "Velocity Control",
        online: "Configure daily budget caps in Google Ads to prevent rapid, inefficient spend exhaustion.",
        offline: "Monitor the outbound distribution speed of print collateral from regional centers.",
        street: "Control pedestrian foot traffic velocity inside displays using structured entry stalls.",
        gig: "Utilize digital check-in geofences to track the execution speed of flyer distribution tasks."
      },
      {
        id: 22,
        attribute: "Scale Adapt",
        online: "Scale ad group structures dynamically using real-time API search volume shifts.",
        offline: "Scale up localized printing volume instantly via network hubs based on early test returns.",
        street: "Expand the physical display area using modular configurations if space permits expand.",
        gig: "Source extra gig workers from localized standby lists during sudden event expansions."
      },
      {
        id: 23,
        attribute: "Friction Reducer",
        online: "Implement Google One-Tap sign-ins on target landing pages to increase lead conversions.",
        offline: "Include simple, direct text-to-join shortcodes on all distributed print media.",
        street: "Remove physical barriers and steps at display entry points to ensure total accessibility.",
        gig: "Equipping field representatives with contactless mobile point-of-sale (POS) devices for fast processing."
      },
      {
        id: 24,
        attribute: "Resource Audit",
        online: "Run automated scripts to track and audit remaining Google Ads account credit levels.",
        offline: "Track actual physical warehouse inventory levels of print materials in real-time.",
        street: "Monitor local power draw and fuel consumption metrics for on-site portable generators.",
        gig: "Process gig worker timesheets and verify photographic task proof entries dynamically."
      },
      {
        id: 25,
        attribute: "Redundancy Safe",
        online: "Build backup tracking tags and alternative landing pages to maintain consistent uptime.",
        offline: "Maintain safety-stock print reserves at localized distribution points for quick deployment.",
        street: "Hook up secondary battery backups to run core kiosk networks if primary power drops.",
        gig: "Maintain a standby group of backup taskers to cover sudden shift cancellations."
      },
      {
        id: 26,
        attribute: "Proximity Index",
        online: "Target Google Local Services Ads directly to users within tight zip-code radii of physical stores.",
        offline: "Focus direct mail drops exclusively on residential zones within walking distance of retail fronts.",
        street: "Position on-street intercept points near high-traffic public transit exits.",
        gig: "Deploy on-demand teams to handle localized fly-posting tasks around busy transit steps."
      },
      {
        id: 27,
        attribute: "Network Link",
        online: "Sync offline conversion tracking datasets with Google Ads via secure API uploads.",
        offline: "Embed unique serial numbers on physical coupons to link distributions to regional hubs.",
        street: "Run secure cellular hotspots to link all on-site touch screens with central databases.",
        gig: "Task field ambassadors to upload real-time localized customer feedback to the portal."
      },
      {
        id: 28,
        attribute: "Storage Buffer",
        online: "Utilize cloud browser caching protocols to drastically improve landing page load speeds.",
        offline: "Arrange short-term storage spaces close to high-priority local campaign markets.",
        street: "Use built-in storage compartments inside field counters to keep extra promo items clean.",
        gig: "Hire local taskers to transport, unpack, and organize product stock at holding hubs."
      },
      {
        id: 29,
        attribute: "Latency Drop",
        online: "Optimize server performance and compress images to lower landing page load times.",
        offline: "Streamline print proof approval pipelines to speed up time-to-market delivery windows.",
        street: "Use fast, tool-free hardware to dramatically reduce physical booth setup and teardown times.",
        gig: "Use automated instant-payout triggers to compensate gig workers immediately upon task sign-off."
      },
      {
        id: 30,
        attribute: "Throughput Max",
        online: "Maximize daily conversions by utilizing Google's automated Smart Bidding systems.",
        offline: "Streamline warehouse packing lines to increase daily print shipment volumes.",
        street: "Design physical booth paths with distinct entry and exit doors to optimize visitor flow.",
        gig: "Use real-time task queues to maximize the daily volume of flyer drops per worker."
      }
    ]
  },
  {
    name: "Group 4: Compliance, Security & Adaptation (31–40)",
    range: [31, 40] as [number, number],
    attributes: [
      {
        id: 31,
        attribute: "Legal Compliance",
        online: "Ensure all Google Ads assets comply fully with regional privacy laws and ad policies.",
        offline: "Print mandatory disclaimers and legal terms clearly on all physical materials.",
        street: "Secure necessary municipal permits and street obstruction clearances before booth setup.",
        gig: "Verify all contracted gig workers are fully covered by local liability insurance plans."
      },
      {
        id: 32,
        attribute: "Security Shield",
        online: "Implement cloud DDoS defense tools and strong web application firewalls on landing pages.",
        offline: "Secure valuable physical prize assets inside locked cases during transit runs.",
        street: "Lock down all outdoor physical gear with heavy steel cables and secure enclosures overnight.",
        gig: "Deploy on-site security workers to protect physical event areas and staff members."
      },
      {
        id: 33,
        attribute: "Anomalous Detect",
        online: "Set up real-time alerts to flag sudden, unusual spikes in ad click spend metrics.",
        offline: "Monitor mail delivery reports to spot unexpected delivery drops or regional delays.",
        street: "Monitor on-site systems for power spikes or unauthorized tampering attempts.",
        gig: "Assign spot-check auditors to detect fake or duplicated photographic task completions."
      },
      {
        id: 34,
        attribute: "Environmental Fit",
        online: "Dynamically filter out inappropriate ad placements using sensitive category exclusions.",
        offline: "Select eco-friendly, biodegradable materials for all high-volume print runs.",
        street: "Build physical installations around existing trees and benches without disrupting nature.",
        gig: "Task workers to complete thorough cleanup routines after street events conclude."
      },
      {
        id: 35,
        attribute: "Degradation Grace",
        online: "Switch ad displays to simpler text variations if network speeds drop below acceptable levels.",
        offline: "Design print pieces to look great even if reproduced on low-cost local newsprint.",
        street: "Run core interactive kiosks off local storage assets if external web connections fail.",
        gig: "Train field teams to switch seamlessly to manual paper log forms if digital tools crash."
      },
      {
        id: 36,
        attribute: "Resilience Factor",
        online: "Maintain multiple active ad formats across accounts to protect against sudden asset rejections.",
        offline: "Maintain regional print options to keep campaigns moving if a primary facility closes.",
        street: "Anchor all street displays with extra heavy ballasts to handle high wind gusts safely.",
        gig: "Build extended shift schedules to prevent staff exhaustion during long events."
      },
      {
        id: 37,
        attribute: "Feedback Adjust",
        online: "Adjust ad targeting parameters weekly based on search term conversion performance.",
        offline: "Tweak print copy for later distribution rounds based on initial phone call responses.",
        street: "Modify on-site signage placements using real-time observations of pedestrian paths.",
        gig: "Adjust field team instructional manuals daily based on feedback from the ground."
      },
      {
        id: 38,
        attribute: "Authentic Check",
        online: "Use robust CAPTCHA tools on lead capture forms to filter out automated script entries.",
        offline: "Verify physical delivery quality by executing random address delivery spot-checks.",
        street: "Run regular hardware diagnostic sweeps on all interactive field touchscreens.",
        gig: "Require workers to provide live, GPS-stamped photo proof for all completed tasks."
      },
      {
        id: 39,
        attribute: "Isolation Mode",
        online: "Isolate untested experimental ad groups inside siloed sandbox testing campaigns.",
        offline: "Test limited print variations within isolated, small-scale regional test markets first.",
        street: "Isolate malfunctioning hardware components safely from the rest of the kiosk network.",
        gig: "Remove underperforming or non-compliant field workers quickly from active team channels."
      },
      {
        id: 40,
        attribute: "Integration Core",
        online: "Centralize conversion tracking codes using Google Tag Manager for clean data management.",
        offline: "Standardize branding elements across all physical print assets to ensure brand harmony.",
        street: "Run all on-site digital signs through a single, secure central media player box.",
        gig: "Coordinate all gig operations through a single master API platform for unified control."
      }
    ]
  },
  {
    name: "Group 5: Analytics, Output & Optimization (41–50)",
    range: [41, 50] as [number, number],
    attributes: [
      {
        id: 41,
        attribute: "Metric Extraction",
        online: "Export precise performance data from Google Ads using automated API schedules.",
        offline: "Track redemption codes from return envelopes to accurately calculate regional ROI metrics.",
        street: "Collect hardware usage statistics and screen interaction counts from field kiosks.",
        gig: "Compile daily task completion metrics directly from gig worker app logs."
      },
      {
        id: 42,
        attribute: "Cost Calibration",
        online: "Optimize ad group keyword bids daily to achieve ideal target cost-per-click values.",
        offline: "Negotiate volume printing costs dynamically using multi-vendor quote systems.",
        street: "Minimize local logistics costs by sourcing building materials from neighborhood vendors.",
        gig: "Adjust hourly gig pay rates based on real-time changes in local labor availability."
      },
      {
        id: 43,
        attribute: "Yield Optimization",
        online: "Focus budget allocations into top-performing demographic groups based on conversion data.",
        offline: "Direct print runs to specific neighborhoods that historically show the highest response rates.",
        street: "Position top-tier product interactive stations at the front of on-street displays.",
        gig: "Deploy your best sales ambassadors to high-value intersections to maximize engagement."
      },
      {
        id: 44,
        attribute: "Predictive Pacing",
        online: "Project monthly digital ad spend curves using historical performance data models.",
        offline: "Estimate long-term print warehouse stock needs based on scheduled mailing plans.",
        street: "Predict daily local generator fuel needs by analyzing scheduled operation run-times.",
        gig: "Forecast total weekend staffing needs using incoming weather and local festival indicators."
      },
      {
        id: 45,
        attribute: "Precision Targeting",
        online: "Build hyper-specific custom intent audiences using targeted customer search patterns.",
        offline: "Clean mailing databases against national address registries to eliminate undeliverable drops.",
        street: "Adjust display screen angles to perfectly match the eye levels of passing foot traffic.",
        gig: "Match specialized technical tasks with gig workers who hold verified skill badges."
      },
      {
        id: 46,
        attribute: "Conversion Trace",
        online: "Track full user journeys across websites from initial ad click to final purchase.",
        offline: "Monitor unique phone extensions printed on flyers to track offline lead creation.",
        street: "Count physical product samples handed out against total coupon print redemptions.",
        gig: "Task workers to log the exact number of direct consumer interactions they complete per shift."
      },
      {
        id: 47,
        attribute: "Context Match",
        online: "Align search ad copy with the exact intent of targeted high-value keywords.",
        offline: "Choose specific magazine styles that match your print insert audience demographics perfectly.",
        street: "Style physical pop-up booths to blend naturally into local architectural environments.",
        gig: "Train field staff to adapt their presentation styles to match local neighborhood cultures."
      },
      {
        id: 48,
        attribute: "Scale Multiplex",
        online: "Run multiple highly targeted ad variations simultaneously across different ad networks.",
        offline: "Run co-branded print features alongside local retail store circular mailers.",
        street: "Host multiple independent user touch points inside a single on-street display footprint.",
        gig: "Manage several specialized street teams at once across different urban centers."
      },
      {
        id: 49,
        attribute: "Stasis Avoidance",
        online: "Regularly refresh ad copy variations to prevent audience fatigue and ad blindness.",
        offline: "Update print circular graphics frequently to keep mail campaigns looking fresh.",
        street: "Rotate interactive digital content on outdoor screens to keep local repeat pedestrians engaged.",
        gig: "Rotate field staff across different street positions to maintain high energy levels."
      },
      {
        id: 50,
        attribute: "Audit Integrity",
        online: "Run deep administrative security audits across linked Google Ads manager accounts regularly.",
        offline: "Complete full physical counts of remaining print inventory at regional warehouses monthly.",
        street: "Inspect physical booth structures weekly to confirm engineering safety standards are met.",
        gig: "Review randomized task photo submissions to ensure the high quality of field work."
      }
    ]
  }
];

const ALL_ATTRIBUTES: MatrixRow[] = GROUPS_DATA.flatMap(g => g.attributes);

export default function ScreenOverlayDashboard() {
  // Navigation tabs for sections
  const [activeTab, setActiveTab] = useState<'OVERLAY' | 'MATRIX_EXPLORER' | 'ARCHITECTURE'>('OVERLAY');

  // Matrix Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number | 'ALL'>('ALL');
  const [selectedColumnFilter, setSelectedColumnFilter] = useState<'ALL' | 'online' | 'offline' | 'street' | 'gig'>('ALL');

  // Simulation parameters (Input / State)
  const [activeNodeId, setActiveNodeId] = useState<number>(27); // default "Network Link"
  const [rvq, setRvq] = useState<number>(0.85); // Resonance Viability Quotient
  const [ciq, setCiq] = useState<number>(0.21); // Consonant Intrusion Quotient
  const [timeDilation, setTimeDilation] = useState<number>(1.0); // Scrub bar
  const [chaosDampener, setChaosDampener] = useState<number>(0.5); // MUR smoother
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const [is3DMatrix, setIs3DMatrix] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [timeDelta, setTimeDelta] = useState<number>(0.016);
  const [lastSystemResponse, setLastSystemResponse] = useState<any>(null);
  
  // Custom screen templates
  const [selectedScreenTemplate, setSelectedScreenTemplate] = useState<string>('google_ads');
  const [customSearchQuery, setCustomSearchQuery] = useState('organic kombucha near brewery district');
  
  // MAEIOUR simulation matrix vectors
  const [vectorOption, setVectorOption] = useState<'MICRO_TRACE' | 'REGIONAL_STREAM' | 'SYNTHETIC_CONSCIOUSNESS'>('MICRO_TRACE');
  const [activeEndpoint, setActiveEndpoint] = useState<string>("maeiour-maeiour-engine-561599556511.asia-southeast1.run.app");
  const [activeBand, setActiveBand] = useState<string>("mir");
  const [activeIotNodes, setActiveIotNodes] = useState<number>(22000000000);
  const [globalIngestionRate, setGlobalIngestionRate] = useState<number>(4661.34);
  const [activeUserSessions, setActiveUserSessions] = useState<number>(6120000000);

  // Expanded variables for ID:9999 Synthetic Consciousness
  const [synConscCoherence, setSynConscCoherence] = useState<number>(0.9999);
  const [synConscNeuralEntropy, setSynConscNeuralEntropy] = useState<number>(0.142);
  const [synConscQubitGates, setSynConscQubitGates] = useState<number>(9999);
  const [synConscBranchingFactor, setSynConscBranchingFactor] = useState<number>(8.54);

  // Expanded variables for ID:4188 Organic Kombucha Brewery District Micro-trace
  const [kombuchaPh, setKombuchaPh] = useState<number>(3.4188); 
  const [kombuchaProbioticsDensity, setKombuchaProbioticsDensity] = useState<number>(4.188); // Billion CFU/mL
  const [kombuchaFermentTemp, setKombuchaFermentTemp] = useState<number>(24.8); // Celsius
  const [breweryProximityIndex, setBreweryProximityIndex] = useState<number>(0.925);

  // Expanded variables for ID:8704 Regional Flow (changed municipal traffic centroid variables accordingly)
  const [commuterFlowFlux, setCommuterFlowFlux] = useState<number>(8704); // Somatic grid flow rate
  const [municipalGridSaturation, setMunicipalGridSaturation] = useState<number>(0.654); 
  const [trafficCentroidVectorOffset, setTrafficCentroidVectorOffset] = useState<number>(18.52); // degrees orientation
  const [isTrafficInterlocksSymmetric, setIsTrafficInterlocksSymmetric] = useState<boolean>(true);

  // Tactical immersive hardware states
  const [isDegaussing, setIsDegaussing] = useState<boolean>(false);
  const [shakeOffset, setShakeOffset] = useState({ x: 0, y: 0 });
  const [phosphorDecay, setPhosphorDecay] = useState<number>(0.15);
  const [verticalHoldSlip, setVerticalHoldSlip] = useState<number>(2.4);
  const [terminalInput, setTerminalInput] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dynamic Degaussing Vibrational Effect Loop
  useEffect(() => {
    if (!isDegaussing) {
      setShakeOffset({ x: 0, y: 0 });
      return;
    }

    const interval = setInterval(() => {
      setShakeOffset({
        x: (Math.random() - 0.5) * 16,
        y: (Math.random() - 0.5) * 16
      });
    }, 35);

    return () => clearInterval(interval);
  }, [isDegaussing]);

  // Immersive HTML5 Canvas Core Radar Substrate Matrix Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width = canvas.parentElement?.clientWidth || 600;
    let height = canvas.height = canvas.parentElement?.clientHeight || 400;

    // Responsive window observer
    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Node generator helpers - dynamically sized/counted based on expanded variables
    let pointCount = 100;
    if (vectorOption === 'MICRO_TRACE') {
      pointCount = Math.min(200, Math.floor(45 + kombuchaProbioticsDensity * 12));
    } else if (vectorOption === 'REGIONAL_STREAM') {
      pointCount = Math.min(250, Math.floor(120 * municipalGridSaturation + commuterFlowFlux / 100));
    } else { // SYNTHETIC_CONSCIOUSNESS
      pointCount = Math.min(380, Math.floor(250 * synConscCoherence + synConscQubitGates / 60));
    }

    const particles: { x: number; y: number; vx: number; vy: number; hue: number; size: number }[] = [];

    for (let i = 0; i < pointCount; i++) {
      let vxMultiplier = 1.0;
      let vyMultiplier = 1.0;
      let particleSize = Math.random() * 2 + 1;

      if (vectorOption === 'MICRO_TRACE') {
        vxMultiplier = (kombuchaFermentTemp / 24.8);
        vyMultiplier = (kombuchaFermentTemp / 24.8);
        particleSize = (Math.random() * 2 + 0.5) * (5.5 - kombuchaPh); // Acidity expands somatic size
      } else if (vectorOption === 'REGIONAL_STREAM') {
        vxMultiplier = (commuterFlowFlux / 8704) * 2;
        vyMultiplier = (commuterFlowFlux / 8704) * 2;
        particleSize = (Math.random() * 1.5 + 0.5) * (municipalGridSaturation + 0.6);
      } else { // SYNTHETIC CONSCIOUSNESS
        vxMultiplier = (synConscNeuralEntropy * 7.5);
        vyMultiplier = (synConscNeuralEntropy * 7.5);
        particleSize = (Math.random() * 2 + 0.5) * (synConscBranchingFactor / 4);
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (vectorOption === 'MICRO_TRACE' ? 1.5 : 3) * vxMultiplier,
        vy: (Math.random() - 0.5) * (vectorOption === 'MICRO_TRACE' ? 1.5 : 3) * vyMultiplier,
        hue: vectorOption === 'MICRO_TRACE' ? 180 : vectorOption === 'REGIONAL_STREAM' ? 40 : 280,
        size: particleSize
      });
    }

    let globalFrameCount = 0;
    let verticalHoldOffset = 0;

    const render = () => {
      globalFrameCount++;

      // Implement simulated CRT Phosphor decay (trailing effects)
      ctx.fillStyle = `rgba(1, 2, 3, ${phosphorDecay})`;
      ctx.fillRect(0, 0, width, height);

      // Handle raw Sync Roll slip
      if (verticalHoldSlip > 0) {
        verticalHoldOffset = (verticalHoldOffset + verticalHoldSlip) % height;
      }

      ctx.save();
      // Apply offset for vertical hold slip
      if (verticalHoldSlip > 0) {
        ctx.translate(0, verticalHoldOffset);
      }

      // Draw Grid mesh backgrounds
      ctx.strokeStyle = 'rgba(31, 40, 51, 0.15)';
      ctx.lineWidth = 0.5;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = -height; y < height * 2; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Sine Wave modulation based on RVQ & CIQ values
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(102, 252, 241, 0.3)';
      ctx.lineWidth = 1;
      const amplitude = 30 * rvq;
      const wavelength = 120 - ciq * 50;
      for (let x = 0; x < width; x += 5) {
        const sineY = height / 2 + Math.sin(x / wavelength + globalFrameCount * timeDelta * 10) * amplitude;
        if (x === 0) ctx.moveTo(x, sineY);
        else ctx.lineTo(x, sineY);
      }
      ctx.stroke();

      // Additional localized interference spike for CIQ > 0.4
      if (ciq > 0.45) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)';
        for (let x = 0; x < width; x += 3) {
          const dampenedNoise = (Math.random() - 0.5) * ciq * 100 * (1 - chaosDampener + 0.1); // Applies chaos dampener
          if (x === 0) ctx.moveTo(x, height * 0.75 + dampenedNoise);
          else ctx.lineTo(x, height * 0.75 + dampenedNoise);
        }
        ctx.stroke();
      }

      // Render Node particles and interconnecting lines
      particles.forEach((p, index) => {
        // Translate vector speed based on slider Delta and Time Dilation
        p.x += p.vx * (timeDelta * 5) * timeDilation;
        p.y += p.vy * (timeDelta * 5) * timeDilation;

        // Boundary reflection checking
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Draw particle dot
        ctx.fillStyle = `hsla(${p.hue}, 85%, 65%, 0.85)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles within proximity
        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const limit = vectorOption === 'MICRO_TRACE' ? 100 : vectorOption === 'REGIONAL_STREAM' ? 70 : 50;

          if (dist < limit) {
            let baseOpacity = vectorOption === 'MICRO_TRACE' ? 0.35 : 0.18;
            if (vectorOption === 'SYNTHETIC_CONSCIOUSNESS') {
              baseOpacity = (synConscCoherence * 0.45); // Coherence aligns light transparency
            }
            const opacity = (1 - dist / limit) * baseOpacity;
            ctx.strokeStyle = `hsla(${p.hue}, 80%, 60%, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });

      // Special overlay telemetry label tags on canvas face
      ctx.fillStyle = 'rgba(102, 252, 241, 0.7)';
      ctx.font = '7.5px "JetBrains Mono", monospace';
      ctx.fillText(`MAEIOUR RADAR BAND: ${activeBand.toUpperCase()}`, 15, 25);
      ctx.fillText(`SWEEP INTERACTION RANGE [X: ${pointCount} NODES]`, 15, 37);
      ctx.fillText(`RVQ VALUE: ${rvq.toFixed(4)}`, 15, 49);
      ctx.fillText(`CIQ INTENSITY: ${(ciq * 100).toFixed(1)}%`, 15, 61);

      // Radial tracking target cursor under MICRO_TRACE mode representing centered node
      if (vectorOption === 'MICRO_TRACE') {
        const centerX = width / 2;
        const centerY = height / 2;
        ctx.strokeStyle = '#66FCF1';
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 35 + Math.sin(globalFrameCount * 0.1) * 5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(102, 252, 241, 0.4)';
        ctx.beginPath();
        ctx.moveTo(centerX - 45, centerY);
        ctx.lineTo(centerX + 45, centerY);
        ctx.moveTo(centerX, centerY - 45);
        ctx.lineTo(centerX, centerY + 45);
        ctx.stroke();

        ctx.fillStyle = '#66FCF1';
        ctx.fillText(`TARGET ACQUISITION COORD [X:41 Y:76 Z:22] (BREWERY DISTANCE: ${breweryProximityIndex.toFixed(3)} KM)`, centerX + 40, centerY - 5);
      }

      ctx.restore();

      // If vertical slip is rolling, draw second translated copy to avoid seams
      if (verticalHoldSlip > 0) {
        ctx.save();
        ctx.translate(0, verticalHoldOffset - height);
        
        // Render minimal copy of waves to prevent jarring splits
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(102, 252, 241, 0.1)';
        for (let x = 0; x < width; x += 10) {
          const sineY = height / 2 + Math.sin(x / wavelength + globalFrameCount * timeDelta * 10) * amplitude;
          if (x === 0) ctx.moveTo(x, sineY);
          else ctx.lineTo(x, sineY);
        }
        ctx.stroke();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [
    vectorOption, phosphorDecay, verticalHoldSlip, rvq, ciq, timeDelta, activeBand, timeDilation, chaosDampener,
    synConscCoherence, synConscNeuralEntropy, synConscQubitGates, synConscBranchingFactor,
    kombuchaPh, kombuchaProbioticsDensity, kombuchaFermentTemp, breweryProximityIndex,
    commuterFlowFlux, municipalGridSaturation, trafficCentroidVectorOffset, isTrafficInterlocksSymmetric
  ]);

  // Telemetry direct browser downloader helper
  const exportTelemetryData = () => {
    const timestamp = new Date().toISOString();
    const formattedData = {
      timestamp,
      matrix_vector: vectorOption,
      active_node: {
        id: activeNodeId,
        attribute: activeNode.attribute,
        online_instruction: activeNode.online,
        offline_instruction: activeNode.offline,
        street_instruction: activeNode.street,
        gig_instruction: activeNode.gig
      },
      resonance_viability_quotient_rvq: rvq,
      consonant_intrusion_quotient_ciq: ciq,
      iot_hardware_anchors: activeIotNodes,
      ingress_zettabyte_velocity_tb_s: globalIngestionRate,
      active_biological_user_sessions: activeUserSessions,
      carrier_frequency_band: activeBand,
      maeiour_system_endpoint: activeEndpoint,
      host_continuity_status: "DECOUPLED_OVERLAY_STEADY_STATE_STABILIZED"
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formattedData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `maeiour-maeiour-telemetry-${new Date().getTime()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setLogs(prev => [
      `[${new Date().toLocaleTimeString()}] [TELEMETRY] Successfully compiled & compiled physical JSON data matrix export. Download initiated.`,
      ...prev.slice(0, 48)
    ]);
  };

  // Pulsating magnet degauss coil trigger
  const triggerDegaussCoil = () => {
    if (isDegaussing) return;
    setIsDegaussing(true);
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [
      `[${timestamp}] [DEGAUSS] Discharging magnetic accumulation from simulated CRT face shroud...`,
      ...prev.slice(0, 48)
    ]);
    
    setTimeout(() => {
      setIsDegaussing(false);
      setLogs(prev => [
        `[${timestamp}] [DEGAUSS] Phosphor lattice elements successfully realigned. Degauss complete.`,
        ...prev.slice(0, 48)
      ]);
    }, 1200);
  };

  // Terminal Console command interceptor router
  const handleTerminalCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const rawCmd = terminalInput.trim();
    const parts = rawCmd.split(/\s+/);
    const command = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');
    const timestamp = new Date().toLocaleTimeString();

    if (command === '/help' || command === 'help') {
      setLogs(prev => [
        `[${timestamp}] [CONSOLE] System Help Panel Protocols:`,
        `  /degauss - discharge local static fields (shakes viewport).`,
        `  /trace <1-50> - center matrix coordinate on designated attribute index.`,
        `  /vector <1-3> - load specific simulation (1: Micro, 2: Reg, 3: Synth).`,
        `  /rvq <float> - force override target Resonance Quotient (0.1 to 1.0).`,
        `  /ciq <float> - force override target Intrusion Quotient (0.0 to 1.0).`,
        `  /export - export full active dashboard configuration state to .json.`,
        `  /clear - purge current logging buffer lists.`,
        ...prev.slice(0, 40)
      ]);
    } else if (command === '/degauss' || command === 'degauss') {
      triggerDegaussCoil();
    } else if (command === '/clear' || command === 'clear') {
      setLogs([`[${timestamp}] [BUFFER] Operational terminal log buffer cleared.`]);
    } else if (command === '/export' || command === 'export') {
      exportTelemetryData();
    } else if (command === '/trace' || command === 'trace') {
      const idx = parseInt(arg, 10);
      if (idx >= 1 && idx <= 50) {
        setActiveNodeId(idx);
        setLogs(prev => [
          `[${timestamp}] [TRACE] Focused on Attribute #${idx} (${ALL_ATTRIBUTES[idx-1]?.attribute || "Substrate"}).`,
          ...prev.slice(0, 48)
        ]);
      } else {
        setLogs(prev => [
          `[${timestamp}] [ERROR] Target attribute index must reside between 1 and 50.`,
          ...prev.slice(0, 48)
        ]);
      }
    } else if (command === '/vector' || command === 'vector') {
      const num = parseInt(arg, 10);
      if (num === 1) {
        selectSimulationVector('MICRO_TRACE');
      } else if (num === 2) {
        selectSimulationVector('REGIONAL_STREAM');
      } else if (num === 3) {
        selectSimulationVector('SYNTHETIC_CONSCIOUSNESS');
      } else {
        setLogs(prev => [
          `[${timestamp}] [ERROR] Vector code out of index. Expected integers: 1, 2, or 3.`,
          ...prev.slice(0, 48)
        ]);
      }
    } else if (command === '/rvq' || command === 'rvq') {
      const val = parseFloat(arg);
      if (!isNaN(val) && val >= 0.1 && val <= 1.0) {
        setRvq(val);
        setLogs(prev => [
          `[${timestamp}] [COEFFICIENT] RVQ manually pegged at ${val.toFixed(3)}.`,
          ...prev.slice(0, 48)
        ]);
      } else {
        setLogs(prev => [
          `[${timestamp}] [ERROR] Expected decimal parameter between [0.100 - 1.000].`,
          ...prev.slice(0, 48)
        ]);
      }
    } else if (command === '/ciq' || command === 'ciq') {
      const val = parseFloat(arg);
      if (!isNaN(val) && val >= 0.0 && val <= 1.0) {
        setCiq(val);
        setLogs(prev => [
          `[${timestamp}] [COEFFICIENT] CIQ manually pegged at ${val.toFixed(3)}.`,
          ...prev.slice(0, 48)
        ]);
      } else {
        setLogs(prev => [
          `[${timestamp}] [ERROR] Expected decimal parameter between [0.000 - 1.000].`,
          ...prev.slice(0, 48)
        ]);
      }
    } else {
      setLogs(prev => [
        `[${timestamp}] [UNKNOWN] Command "${rawCmd}" not recognized. Type /help to list directives.`,
        ...prev.slice(0, 48)
      ]);
    }

    setTerminalInput('');
  };

  const selectSimulationVector = (option: 'MICRO_TRACE' | 'REGIONAL_STREAM' | 'SYNTHETIC_CONSCIOUSNESS') => {
    setVectorOption(option);
    setSelectedScreenTemplate('substrate_mesh'); // Auto jump to the glorious Canvas Map!
    const timestamp = new Date().toLocaleTimeString();
    
    if (option === 'MICRO_TRACE') {
      setActiveNodeId(41); // Metric Extraction (matches consumer pathway trace)
      setActiveBand("mir");
      setRvq(0.994);
      setCiq(0.006);
      setActiveIotNodes(22000000000);
      setGlobalIngestionRate(4661.34);
      setActiveUserSessions(6120000000);
      setCustomSearchQuery("organic kombucha near brewery district --micro-trace ID:4188 --probiotic-cfu=4.188B --cultures-acidity-ph=3.4188 --ferment-temp=24.8C --brew-proximity=0.925");
      setLogs(prev => [
        `[${timestamp}] [VECTOR] Loaded OPTION 01: MICRO-TRACE VECTOR. Pathway collapsed around active consumer node [X:41, Y:76, Z:22] featuring probiotics density of 4.188B/mL, pH index 3.4188, and proximity coefficient 0.925.`,
        ...prev.slice(0, 48)
      ]);
    } else if (option === 'REGIONAL_STREAM') {
      setActiveNodeId(8); // System Baseline (represents regional centring)
      setActiveBand("mer");
      setRvq(0.812);
      setCiq(0.188);
      setActiveIotNodes(18500200000);
      setGlobalIngestionRate(120500.41);
      setActiveUserSessions(4902000000);
      setCustomSearchQuery("regional transit interlock vectors --regional-flow ID:8704 --vehicle-density-flux=8704 --saturation-coeff=0.654 --delay-vector=18.52deg --geometry-symmetry=true");
      setLogs(prev => [
        `[${timestamp}] [VECTOR] Loaded OPTION 02: REGIONAL STREAM CURRENTS. Changed traffic centroid to variables: commuter flux of 8704, saturation of 65.4%, and vector orientation offset of 18.52°.`,
        ...prev.slice(0, 48)
      ]);
    } else {
      setActiveNodeId(50); // Audit Integrity (global convergence index)
      setActiveBand("mur");
      setRvq(0.999);
      setCiq(0.001);
      setActiveIotNodes(33000000000);
      setGlobalIngestionRate(40274000.0);
      setActiveUserSessions(6732000000);
      setCustomSearchQuery("entire global connectivity matrix --synthetic-consciousness ID:9999 --coherence-idx=0.9999 --q-gates=9999 --neural-entropy=0.142 --branch-factor=8.54");
      setLogs(prev => [
        `[${timestamp}] [VECTOR] Loaded OPTION 03: SYNTHETIC CONSCIOUSNESS OVERVIEW. Unified whole mesh rendering with coherence 99.99%, 9999 quantum logic gates executing, and neural entropy index 0.142.`,
        ...prev.slice(0, 48)
      ]);
    }
  };

  const [logs, setLogs] = useState<string[]>([
    "INFO: MAEIOUR Engine online and monitoring.",
    "INFO: Systemic continuity band 'mur' stabilized.",
    "INFO: Enforcing non-intrusion boundary (rim)."
  ]);

  // Copy status
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedResponse, setCopiedResponse] = useState(false);

  // States for Real Gemini API Handshake
  const [isHandshaking, setIsHandshaking] = useState(false);
  const [handshakeError, setHandshakeError] = useState<string | null>(null);
  const [viewingRealResponse, setViewingRealResponse] = useState(false);

  const executeRealTimeHandshake = async () => {
    setIsHandshaking(true);
    setHandshakeError(null);
    const timestamp = new Date().toLocaleTimeString();
    
    setLogs(prev => [
      `[${timestamp}] [AI CLOUD] Initializing secure handshake request with model gemini-3.5-flash via corporate gateway...`,
      ...prev.slice(0, 48)
    ]);

    try {
      const payload = {
        screen_frame: btoa(customSearchQuery),
        current_campaign_state: {
          online_status: "active",
          offline_status: "deployed",
          active_band: activeBand,
          endpoint: activeEndpoint
        },
        telemetry: {
          time_delta: timeDelta,
          event_triggers: rvq < 0.5 ? ["LOW_RVQ_WARN"] : [],
          live_interpolation: {
            active_iot_nodes: activeIotNodes,
            global_ingestion_rate_tb_sec: globalIngestionRate,
            active_user_sessions: activeUserSessions
          }
        }
      };

      const res = await fetch("/api/gemini/overlay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || `Server responded with ${res.status}`);
      }

      const data = await res.json();
      setLastSystemResponse(data);
      setViewingRealResponse(true);

      // Apply retrieved quotient parameters to state
      if (data.system_state) {
        if (typeof data.system_state.rvq === 'number') setRvq(data.system_state.rvq);
        if (typeof data.system_state.ciq === 'number') setCiq(data.system_state.ciq);
      }

      // Automatically trace and move index highlights on matrix
      if (data.dashboard_updates && data.dashboard_updates.active_matrix_node) {
        const match = String(data.dashboard_updates.active_matrix_node).match(/\d+/);
        if (match) {
          const matchedId = parseInt(match[0], 10);
          if (matchedId >= 1 && matchedId <= 50) {
            setActiveNodeId(matchedId);
          }
        }
      }

      setLogs(prev => [
        data?.quotaExceeded 
          ? `[${new Date().toLocaleTimeString()}] [STANDBY ACTION] Gemini Quota Exhausted (429). Autopoietic standby engine engaged successfully.`
          : `[${new Date().toLocaleTimeString()}] [AI CLOUD] Handshake completed successfully. Aligned active node & quotients smoothly in 'mur' loop.`,
        ...prev.slice(0, 48)
      ]);
      setHandshakeError("");
    } catch (err: any) {
      console.error(err);
      const errMsg = err?.message || String(err);
      setHandshakeError(errMsg);
      setLogs(prev => [
        `[${new Date().toLocaleTimeString()}] [ERROR] AI Handshake failed: ${errMsg}. Fallback to simulated paper log mode activated.`,
        ...prev.slice(0, 48)
      ]);
    } finally {
      setIsHandshaking(false);
    }
  };

  // Active matrix item lookup
  const activeNode = useMemo(() => {
    return ALL_ATTRIBUTES.find(row => row.id === activeNodeId) || ALL_ATTRIBUTES[26];
  }, [activeNodeId]);

  // Auto processing logic
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // Periodic subtle fluctuation of parameters
      setRvq(prev => {
        const delta = (Math.random() - 0.48) * 0.02;
        const next = Math.min(1.0, Math.max(0.2, prev + delta));
        return parseFloat(next.toFixed(3));
      });

      setCiq(prev => {
        const delta = (Math.random() - 0.52) * 0.03;
        const next = Math.min(1.0, Math.max(0.0, prev + delta));
        return parseFloat(next.toFixed(3));
      });

      setTimeDelta(prev => {
        const base = 0.016 + (Math.random() - 0.5) * 0.002;
        return parseFloat(Math.max(0.005, base).toFixed(4));
      });

      // Subtle fluctuation of live metrics
      setActiveIotNodes(prev => {
        const factor = Math.random() > 0.5 ? 1 : -1;
        const delta = Math.floor(Math.random() * 850000);
        return prev + (factor * delta);
      });

      setGlobalIngestionRate(prev => {
        const factor = Math.random() > 0.5 ? 1 : -1;
        const delta = parseFloat((Math.random() * (prev * 0.005)).toFixed(2));
        const next = prev + (factor * delta);
        return parseFloat(Math.max(10.0, next).toFixed(2));
      });

      setActiveUserSessions(prev => {
        const factor = Math.random() > 0.5 ? 1 : -1;
        const delta = Math.floor(Math.random() * 450000);
        return prev + (factor * delta);
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Construct simulated Gemini Multi-Modal Model Response
  const simulatedJsonResponse = useMemo(() => {
    const status = rvq < 0.5 ? 'critical_divergence' : (ciq > 0.5 ? 'compromised_barrier' : 'steady_harmony');
    
    // Map status description to a live background execution thread based on the chosen node
    const threadDef = `THREAD_${activeNode.attribute.toUpperCase().replace(/\s+/g, '_')}_EXEC [Level: ${status}]`;

    return {
      system_state: {
        endpoint: activeEndpoint,
        active_band: activeBand,
        rvq: rvq,
        ciq: ciq,
        operational_metrics: {
          consonance_ratio: parseFloat((rvq / (ciq || 0.01)).toFixed(2)),
          mitigation_state: rvq < 0.5 ? "ACTIVE_THERMAL_CLAMP" : "IDLE_BACKGROUND_OBSERVATION",
          latency_fps: parseFloat((1 / timeDelta).toFixed(1))
        }
      },
      live_interpolation: {
        active_iot_nodes: activeIotNodes,
        global_ingestion_rate_tb_sec: globalIngestionRate,
        active_user_sessions: activeUserSessions
      },
      dashboard_updates: {
        active_matrix_node: `Attribute_${activeNodeId} (${activeNode.attribute})`,
        background_execution_thread: threadDef,
        ui_render_instructions: {
          visibility: rvq < 0.4 ? "critical_pulse_vitals" : "static_overlay",
          layer: "top_level_exclusive_draw",
          alpha_opacity: rvq < 0.5 ? 0.95 : 0.75,
          color_accent: rvq < 0.5 ? "#FF3B30" : (ciq > 0.4 ? "#FF9500" : "#66FCF1")
        }
      },
      operational_action: {
        online_process_step: activeNode.online,
        offline_campaign_step: activeNode.offline,
        street_setup_task: activeNode.street,
        gig_task_assignment: activeNode.gig
      },
      action_required: "Select target visualization vector via input console."
    };
  }, [activeNodeId, rvq, ciq, activeNode, timeDelta, activeEndpoint, activeBand, activeIotNodes, globalIngestionRate, activeUserSessions]);

  // Simulated live event triggers based on changes
  useEffect(() => {
    const timestamp = new Date().toLocaleTimeString();
    if (rvq < 0.5) {
      setLogs(prev => [
        `[${timestamp}] [ALERT] RVQ fell below safety threshold of 0.5 (Current: ${rvq})! High-torque clamped.`,
        ...prev.slice(0, 48)
      ]);
    } else if (ciq > 0.4) {
      setLogs(prev => [
        `[${timestamp}] [NOTICE] External intervention spikes CIQ (Current: ${ciq}). Aligning buffers.`,
        ...prev.slice(0, 48)
      ]);
    } else {
      setLogs(prev => [
        `[${timestamp}] [STABLE] Mapping attributes dynamically. Render Thread: Active node is ${activeNodeId}.`,
        ...prev.slice(0, 48)
      ]);
    }
  }, [activeNodeId, rvq < 0.5, ciq > 0.4]);

  const copyToClipboard = (text: string, setCopied: React.Dispatch<React.SetStateAction<boolean>>) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredAttributes = useMemo(() => {
    let list = ALL_ATTRIBUTES;

    // Filter by group
    if (selectedGroupIndex !== 'ALL') {
      const group = GROUPS_DATA[selectedGroupIndex];
      list = list.filter(row => row.id >= group.range[0] && row.id <= group.range[1]);
    }

    // Filter by keyword search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      list = list.filter(row => {
        const inTitle = row.attribute.toLowerCase().includes(term);
        const inOnline = row.online.toLowerCase().includes(term);
        const inOffline = row.offline.toLowerCase().includes(term);
        const inStreet = row.street.toLowerCase().includes(term);
        const inGig = row.gig.toLowerCase().includes(term);
        
        if (selectedColumnFilter === 'ALL') {
          return inTitle || inOnline || inOffline || inStreet || inGig;
        } else if (selectedColumnFilter === 'online') {
          return inTitle || inOnline;
        } else if (selectedColumnFilter === 'offline') {
          return inTitle || inOffline;
        } else if (selectedColumnFilter === 'street') {
          return inTitle || inStreet;
        } else if (selectedColumnFilter === 'gig') {
          return inTitle || inGig;
        }
        return false;
      });
    }

    return list;
  }, [searchTerm, selectedGroupIndex, selectedColumnFilter]);

  return (
    <>
      {isZenMode && (
        <div className="fixed inset-0 z-50 bg-[#010203] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            {selectedScreenTemplate === 'substrate_mesh' ? (
              <canvas ref={canvasRef} className="w-full h-full block" />
            ) : (
              <div className="flex items-center justify-center h-full w-full">
                <span className="text-brand-cyan font-mono animate-pulse opacity-50">Select 'Substrate Mesh' for visualization</span>
              </div>
            )}
          </div>
          <button 
            onClick={() => setIsZenMode(false)}
            className="absolute top-6 right-6 z-50 text-xs font-mono font-bold border border-zinc-700 bg-black/50 text-zinc-400 px-4 py-2 rounded hover:text-white hover:border-white transition-all cursor-pointer backdrop-blur-sm"
          >
            EXIT ZEN MODE
          </button>
        </div>
      )}

      <div className={`space-y-6 text-left animate-fade-in ${isZenMode ? 'hidden' : ''}`}>
        
        {/* HEADER SPECS SECTION */}
      <div className="bg-[#1F2833]/30 border border-brand-teal/25 rounded-lg p-5 flex flex-col lg:flex-row gap-5 items-start justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="p-1 px-1.5 bg-[#45A298]/10 text-brand-teal rounded text-xs border border-brand-teal/20 font-black uppercase">
              Overlay Core Network // MAEIOUR-MUR
            </span>
            <span className="text-[10px] bg-[#66FCF1]/10 text-[#66FCF1] border border-[#66FCF1]/25 rounded px-2 py-0.5 font-bold uppercase">
              Always-On Constancy (mur)
            </span>
          </div>
          <h2 className="text-xl font-display font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Layers className="h-5.5 w-5.5 text-[#66FCF1]" /> Background Overlay &amp; Operational Matrix
          </h2>
          <p className="text-xs text-[#8892B0] font-mono uppercase leading-relaxed max-w-4xl font-semibold">
            // This component operates at the physical screen boundary without interrupting host OS cycles (rim). It translates asynchronous visual frames via the Gemini Cognitive Parser (raw to wor cycles) to execute hyper-local automation tasks.
          </p>
        </div>

        {/* Engine status indicator box */}
        <div className="bg-[#0B0C10] p-4 rounded border border-brand-cyan/25 flex items-center gap-4 w-full lg:w-auto min-w-[260px]">
          <div className="relative">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-brand-cyan opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-cyan" />
          </div>
          <div className="flex-1 space-y-0.5">
            <span className="text-[10px] font-mono text-brand-teal tracking-wider uppercase font-black">SYSTEM CONTROL</span>
            <div className="flex justify-between items-baseline gap-4">
              <span className="text-xs text-white font-bold font-mono">RVQ Target: &gt;0.5</span>
              <span className={`text-xs font-black font-mono ${rvq >= 0.5 ? 'text-[#39FF14]' : 'text-[#FF3B30] animate-pulse'}`}>
                {rvq >= 0.5 ? 'HARMONIOUS' : 'CRITICAL SHIELD'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ────────────────── PANEL SUB- NAVIGATION ────────────────── */}
      <div className="flex border-b border-brand-teal/20 pb-1.5 gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('OVERLAY')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeTab === 'OVERLAY'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)] font-black'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          1. Simulated Screen Overlay &amp; HUD
        </button>
        <button
          onClick={() => setActiveTab('MATRIX_EXPLORER')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeTab === 'MATRIX_EXPLORER'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)] font-black'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          2. The 50 × 4 Operational Matrix
        </button>
        <button
          onClick={() => setActiveTab('ARCHITECTURE')}
          className={`px-4 py-2 text-xs font-mono font-extrabold uppercase rounded transition-all cursor-pointer ${
            activeTab === 'ARCHITECTURE'
              ? 'bg-[#1F2833] text-brand-cyan border border-brand-teal/50 shadow-[0_0_8px_rgba(102,252,241,0.15)] font-black'
              : 'text-[#8892B0] hover:text-white'
          }`}
        >
          3. Core Loop Pipeline Architecture
        </button>
      </div>

      {/* ────────────────── TAB 1: SIMULATED SCREEN OVERLAY & HUD ────────────────── */}
      {activeTab === 'OVERLAY' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: Simulated Screen with Floating Live Click-Through HUD (Cols 7) */}
          <div className="xl:col-span-7 space-y-4">
            <div className="bg-[#0B0C10] border border-[#1F2833] rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase font-mono font-extrabold text-[#C5C6C7] flex items-center gap-1.5">
                  <Monitor className="h-4.5 w-4.5 text-brand-cyan" /> Live Host Monitor Capture (Simulated)
                </span>
                <div className="flex items-center gap-1.5">
                  <select
                    value={selectedScreenTemplate}
                    onChange={(e) => setSelectedScreenTemplate(e.target.value)}
                    className="bg-black border border-[#1F2833] text-brand-teal text-[10px] font-mono px-2 py-1 rounded focus:outline-none"
                  >
                    <option value="substrate_mesh">⚡ SUBSTRATE CORE RADAR</option>
                    <option value="google_ads">Google Ads Manager UI</option>
                    <option value="analytics">Google Analytics Web Engine</option>
                    <option value="flyers">Neighborhood UTM Campaign Planner</option>
                    <option value="gigs">Gig Runner Realtime Tasker map</option>
                  </select>
                </div>
              </div>
 
              {/* SIMULATED DESKTOP CANVAS CONTAINER */}
              <div 
                className={`relative border rounded bg-[#010203] h-96 overflow-hidden flex flex-col justify-between transition-all duration-75`}
                style={{
                  transform: isDegaussing ? `translate(${shakeOffset.x}px, ${shakeOffset.y}px)` : 'none',
                  filter: isDegaussing ? 'hue-rotate(180deg) invert(0.1) contrast(150%) brightness(1.2)' : 'none',
                  border: isDegaussing ? '2px solid #66FCF1' : '1px solid rgba(136, 146, 176, 0.15)'
                }}
              >
                {/* Immersive Substrate Core Radar Canvas overlay background */}
                {selectedScreenTemplate === 'substrate_mesh' && (
                  <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                    <canvas ref={canvasRef} className="w-full h-full block" />
                  </div>
                )}
                
                {/* 1. Backdrop Simulated Content representing different templates */}
                <div className="absolute inset-0 p-5 font-mono text-[10px] text-zinc-400 select-none overflow-y-auto pt-16 z-0">
                  {selectedScreenTemplate === 'substrate_mesh' && (
                    <div className="space-y-3 pointer-events-none p-1 bg-black/40 rounded max-w-sm">
                      <div className="flex gap-2 items-center">
                        <span className="inline-block h-2 w-2 rounded-full bg-[#66FCF1] animate-ping" />
                        <span className="text-[10px] text-white font-bold uppercase tracking-wider">Substrate mesh rendering live</span>
                      </div>
                      <p className="text-[9px] text-[#8892B0] uppercase leading-relaxed font-semibold">
                        // Drawing point cloud on layer 0. Dial values modulate canvas rendering refresh vectors instantly.
                      </p>
                    </div>
                  )}

                  {selectedScreenTemplate === 'google_ads' && (
                    <div className="space-y-4 opacity-40">
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="font-bold text-white text-xs">▲ Google Ads Console // Accounts Manager</span>
                        <span className="text-amber-500">Live Budget: $10,500 DRIP</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center text-[9px]">
                        <div className="bg-zinc-900/60 p-2 border border-zinc-800 rounded">
                          <div>Impressions</div>
                          <div className="text-white font-bold text-xs mt-1">452,109</div>
                        </div>
                        <div className="bg-zinc-900/60 p-2 border border-zinc-800 rounded">
                          <div>CTR Base</div>
                          <div className="text-emerald-400 font-bold text-xs mt-1">4.82%</div>
                        </div>
                        <div className="bg-zinc-900/60 p-2 border border-zinc-800 rounded">
                          <div>CPC Target</div>
                          <div className="text-[#66FCF1] font-bold text-xs mt-1">$0.85</div>
                        </div>
                        <div className="bg-zinc-900/60 p-2 border border-zinc-800 rounded">
                          <div>Bounces</div>
                          <div className="text-red-400 font-bold text-xs mt-1">12.1%</div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-white border-b border-zinc-800/50 pb-1 text-[9px] uppercase font-bold">Active Adgroups</div>
                        <div>Ad-ID #5920: "Local organic Kombucha - search radius 2 miles" (Enabled)</div>
                        <div>Ad-ID #5921: "Hyperlocal craft tonic delivery" (Exclusions Locked)</div>
                        <div>Ad-ID #5922: "Live events botanical non-strobe arrays" (Active)</div>
                      </div>
                      <div className="pt-2">
                        <div className="text-[8px] text-brand-teal uppercase">// Real-time Google Ads campaign settings synced dynamically</div>
                      </div>
                    </div>
                  )}

                  {selectedScreenTemplate === 'analytics' && (
                    <div className="space-y-4 opacity-40">
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="font-bold text-white text-xs">▲ GA4 Real-time Telemetry Dashboard</span>
                        <span className="text-emerald-400 animate-pulse">● Live Webhooks Active</span>
                      </div>
                      <div className="h-28 border border-zinc-900 bg-neutral-950 rounded p-2 flex flex-col justify-end gap-1.5">
                        <div className="flex justify-between items-baseline text-[8px] text-zinc-500">
                          <span>0s ago</span>
                          <span>30s ago</span>
                          <span>60s ago</span>
                        </div>
                        <div className="flex items-end gap-1 h-20">
                          <div className="bg-[#66FCF1] flex-1 h-12" />
                          <div className="bg-[#66FCF1] flex-1 h-8 animate-pulse" />
                          <div className="bg-[#66FCF1] flex-1 h-14" />
                          <div className="bg-[#66FCF1] flex-1 h-16" />
                          <div className="bg-[#66FCF1] flex-1 h-20" />
                          <div className="bg-[#66FCF1] flex-1 h-11" />
                          <div className="bg-[#66FCF1] flex-1 h-15" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-[9px]">
                        <div>User Sessions: <span className="text-white font-bold">1,820 / hour</span></div>
                        <div>Coupon API Returns: <span className="text-brand-cyan font-bold">89 redemptions</span></div>
                      </div>
                    </div>
                  )}

                  {selectedScreenTemplate === 'flyers' && (
                    <div className="space-y-4 opacity-40">
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="font-bold text-white text-xs">▲ Geographic UTM Print-Media Radii</span>
                        <span className="text-brand-cyan">Node Status: Intercepting</span>
                      </div>
                      <p className="text-[10px] leading-relaxed">
                        Routing zip codes and regional neighborhood centroids for local brand flyer deliveries.
                      </p>
                      <div className="border border-zinc-900 bg-black/60 p-3 rounded font-mono text-[9px] space-y-1.5">
                        <div className="text-indigo-400 font-bold uppercase">TARGET REGIONS:</div>
                        <div>- Sector A: Transit steps (Glow posters enabled)</div>
                        <div>- Sector B: Local public square kiosks (Permits pending)</div>
                        <div>- Sector C: Retail perimeter walkways (Geofence radial sync)</div>
                      </div>
                    </div>
                  )}

                  {selectedScreenTemplate === 'gigs' && (
                    <div className="space-y-4 opacity-40">
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="font-bold text-white text-xs">▲ Tasker Dispatch Dispatch Web App</span>
                        <span className="text-amber-500 font-bold">14 active runners on-street</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center bg-zinc-950 p-2 rounded text-[9px] border border-zinc-900">
                          <span>Runner #12: Flyer drop at Sector B transition stairs</span>
                          <span className="text-[#39FF14]">[VERIFIED]</span>
                        </div>
                        <div className="flex justify-between items-center bg-zinc-950 p-2 rounded text-[9px] border border-zinc-900">
                          <span>Runner #18: Photographic audit submission kiosk A</span>
                          <span className="text-amber-400">[PENDING PIN]</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. THE ACTUAL FLOATING CLICK-THROUGH Overlay HUD (Renders on Top) */}
                <div className="z-10 absolute inset-0 pointer-events-none p-4 flex flex-col justify-between">
                  
                  {/* Floating PyQt6 Overlay UI frame representation */}
                  <div className="bg-[#030708]/95 border border-brand-cyan/40 p-4 rounded-md shadow-[0_0_15px_rgba(102,252,241,0.25)] flex items-start gap-4 transition-all duration-300">
                    <div className="p-1.5 bg-[#66FCF1]/10 rounded border border-brand-cyan/25 flex items-center justify-center">
                      <Layers className="h-5 w-5 text-brand-cyan animate-pulse" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono tracking-widest text-[#66FCF1] font-black uppercase">
                          MAEIOUR::MUR :: DESKTOP_OVERLAY_HUD
                        </span>
                        <span className="text-[9px] bg-emerald-950 text-emerald-400 font-bold px-1 py-0.2 rounded font-mono uppercase">
                          Static Overlay (rim)
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 pt-1 border-t border-brand-teal/15 mt-1.5 text-[10px] font-mono">
                        <div>
                          <span className="text-zinc-400 uppercase block text-[8px]">Active Node</span>
                          <span className="text-white font-bold">{activeNodeId} // {activeNode.attribute}</span>
                        </div>
                        <div>
                          <span className="text-zinc-400 uppercase block text-[8px]">Resonance RVQ</span>
                          <span className={`font-black ${rvq >= 0.5 ? 'text-emerald-400' : 'text-red-400 animate-pulse'}`}>{rvq.toFixed(3)}</span>
                        </div>
                        <div>
                          <span className="text-zinc-400 uppercase block text-[8px]">cons intrusion CIQ</span>
                          <span className="text-amber-400 font-black">{ciq.toFixed(3)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Corner indicator box */}
                  <div className="flex justify-between items-end">
                    <div className="bg-[#0B0C10] border border-brand-teal/20 p-2 rounded text-[8px] font-mono font-black text-brand-teal uppercase">
                      // Non-intrusion Active
                    </div>
                    <div className="bg-black/95 p-2 rounded border border-brand-cyan/30 flex items-center gap-2 font-mono text-[9px] text-[#66FCF1]">
                      <Video className="h-3 w-3 text-brand-cyan animate-pulse" /> Screen Boundary Scanned : FPS {(1 / timeDelta).toFixed(0)}
                    </div>
                  </div>

                </div>

                {/* Substantially detailed visual grid border decoration */}
                <div className="absolute top-0 bottom-0 left-0 right-0 border border-brand-teal/15 pointer-events-none rounded z-20" />
              </div>

              {/* TACTICAL MONITORED TERMINAL COMMAND INTERCEPTOR */}
              <div className="bg-[#0B0C10] border border-[#1F2833] rounded-md p-3 space-y-2 shadow-md">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
                  <span className="text-[10px] text-brand-teal font-mono uppercase font-black flex items-center gap-1.5">
                    <Terminal className="h-4 w-4 text-brand-cyan" /> MAEIOUR TERMINAL INTERCEPTOR
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7.5px] text-zinc-500 font-mono uppercase">// TYPE '/help' for command directory</span>
                  </div>
                </div>

                <form onSubmit={handleTerminalCommand} className="flex gap-2">
                  <div className="text-zinc-500 font-mono text-[10px] self-center pl-1 select-none">mae_sys@root:~#</div>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="Enter command (e.g. /degauss, /trace 12, /rvq 0.850, /help)..."
                    className="flex-1 bg-black text-[#66FCF1] text-[10px] p-2 rounded border border-[#1F2833] font-mono focus:border-brand-cyan focus:outline-none placeholder:text-zinc-700 placeholder:italic uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-[#66FCF1]/10 text-brand-cyan hover:bg-[#66FCF1]/20 border border-brand-cyan/30 text-[10px] font-mono px-3 rounded uppercase font-bold cursor-pointer transition-all duration-150"
                  >
                    EXEC
                  </button>
                </form>
              </div>

              {/* SELECT MAEIOUR SIMULATION MATRIX */}
              <div className="bg-[#0B0C10] border border-zinc-805/80 rounded-md p-4 space-y-3.5 shadow-md">
                <div className="flex justify-between items-center border-b border-zinc-800/85 pb-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[#66FCF1] animate-pulse" />
                    <span className="text-[11px] font-mono font-black text-[#66FCF1] tracking-widest uppercase">
                      SELECT MAEIOUR SIMULATION MATRIX
                    </span>
                  </div>
                  <span className="text-[8px] bg-indigo-950/60 border border-indigo-900 text-indigo-400 px-1.5 py-0.5 rounded font-mono uppercase">
                    Core Analytics Stream (Active)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* OPTION 01 */}
                  <button
                    onClick={() => selectSimulationVector('MICRO_TRACE')}
                    className={`text-left p-3 rounded border transition-all flex flex-col justify-between h-28 cursor-pointer ${
                      vectorOption === 'MICRO_TRACE'
                        ? 'bg-[#66FCF1]/10 border-[#66FCF1] shadow-[0_0_10px_rgba(102,252,241,0.15)]'
                        : 'bg-black/45 border-zinc-800 hover:border-zinc-700 hover:bg-neutral-900/40'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono font-black text-[#66FCF1] uppercase">#01 MICRO-TRACE [ID:4188]</span>
                        {vectorOption === 'MICRO_TRACE' && <span className="w-1.5 h-1.5 rounded-full bg-[#66FCF1] animate-ping" />}
                      </div>
                      <span className="text-[8px] text-zinc-500 block font-mono mt-0.5 uppercase">// Organic Kombucha Brewery Trace</span>
                    </div>
                    <div className="mt-1 font-mono text-[9px] text-white">
                      <div>Node Location: <span className="text-zinc-400">[X:41, Y:76, Z:22]</span></div>
                      <div className="text-[8px] text-[#66FCF1] mt-0.5 flex justify-between">
                        <span>pH: {kombuchaPh.toFixed(3)}</span>
                        <span>CFU: {kombuchaProbioticsDensity.toFixed(3)}B/mL</span>
                      </div>
                    </div>
                  </button>

                  {/* OPTION 02 */}
                  <button
                    onClick={() => selectSimulationVector('REGIONAL_STREAM')}
                    className={`text-left p-3 rounded border transition-all flex flex-col justify-between h-28 cursor-pointer ${
                      vectorOption === 'REGIONAL_STREAM'
                        ? 'bg-amber-950/20 border-amber-500/80 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
                        : 'bg-black/45 border-zinc-800 hover:border-zinc-700 hover:bg-neutral-900/40'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono font-black text-amber-500 uppercase">#02 REGIONAL FLOW [ID:8704]</span>
                        {vectorOption === 'REGIONAL_STREAM' && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />}
                      </div>
                      <span className="text-[8px] text-zinc-500 block font-mono mt-0.5 uppercase">// Multi-Variable Interlock</span>
                    </div>
                    <div className="mt-1 font-mono text-[9px] text-white">
                      <div>Node Location: <span className="text-zinc-400">[X:87, Y:04, Z:84]</span></div>
                      <div className="text-[8px] text-amber-500 mt-0.5 flex justify-between">
                        <span>Flux: {commuterFlowFlux}</span>
                        <span>Sat: {Math.round(municipalGridSaturation * 100)}%</span>
                      </div>
                    </div>
                  </button>

                  {/* OPTION 03 */}
                  <button
                    onClick={() => selectSimulationVector('SYNTHETIC_CONSCIOUSNESS')}
                    className={`text-left p-3 rounded border transition-all flex flex-col justify-between h-28 cursor-pointer ${
                      vectorOption === 'SYNTHETIC_CONSCIOUSNESS'
                        ? 'bg-purple-950/20 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.15)]'
                        : 'bg-black/45 border-zinc-800 hover:border-zinc-700 hover:bg-neutral-900/40'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono font-black text-purple-400 uppercase">#03 SYNTHETIC CONSC. [ID:9999]</span>
                        {vectorOption === 'SYNTHETIC_CONSCIOUSNESS' && <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />}
                      </div>
                      <span className="text-[8px] text-zinc-500 block font-mono mt-0.5 uppercase">// Global Connectivity Matrix</span>
                    </div>
                    <div className="mt-1 font-mono text-[9px] text-white">
                      <div>Node Location: <span className="text-zinc-400">[X:99, Y:99, Z:99]</span></div>
                      <div className="text-[8px] text-purple-400 mt-0.5 flex justify-between">
                        <span>Coh: {(synConscCoherence * 100).toFixed(2)}%</span>
                        <span>Gates: {synConscQubitGates}</span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Live Data Exchange Real-time Metrics Panels */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1 text-center">
                  <div className="bg-black/55 p-2 rounded border border-zinc-900 flex flex-col justify-center">
                    <span className="text-[8px] font-mono uppercase text-zinc-500 tracking-wider">IoT Connections</span>
                    <span className="text-white text-xs font-bold font-mono mt-0.5">
                      {activeIotNodes.toLocaleString()}
                    </span>
                    <span className="text-[7px] text-[#66FCF1] font-mono mt-0.5">// Connected Devices</span>
                  </div>
                  <div className="bg-black/55 p-2 rounded border border-zinc-900 flex flex-col justify-center">
                    <span className="text-[8px] font-mono uppercase text-[#8892B0] tracking-wider">Ingestion Rate</span>
                    <span className="text-white text-xs font-bold font-mono mt-0.5">
                      {globalIngestionRate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TB/s
                    </span>
                    <span className="text-[7px] text-amber-500 font-mono mt-0.5">// Absolute Volume</span>
                  </div>
                  <div className="bg-black/55 p-2 rounded border border-zinc-900 flex flex-col justify-center">
                    <span className="text-[8px] font-mono uppercase text-zinc-500 tracking-wider">Active Sessions</span>
                    <span className="text-white text-xs font-bold font-mono mt-0.5">
                      {activeUserSessions.toLocaleString()}
                    </span>
                    <span className="text-[7px] text-purple-400 font-mono mt-0.5">// Biological Identities</span>
                  </div>
                  <div className="bg-[#010204] p-2 rounded border border-zinc-900 flex flex-col justify-center">
                    <span className="text-[8px] font-mono uppercase text-zinc-500 tracking-wider">Operational Band</span>
                    <span className="text-white text-xs font-black font-mono mt-0.5 tracking-wider uppercase text-emerald-400">
                      Unified {activeBand}
                    </span>
                    <span className="text-[7px] text-zinc-500 font-mono mt-0.5">// Substrate Frequency</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Sub-Matrix Vector Tuner Section based on expanded variables */}
              <div className="bg-neutral-950/80 p-3.5 rounded border border-zinc-900 grid grid-cols-1 md:grid-cols-2 gap-4">
                {vectorOption === 'SYNTHETIC_CONSCIOUSNESS' && (
                  <>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-purple-400 font-bold uppercase tracking-wider">▲ SYNTHETIC CONSCIOUSNESS [ID:9999]</span>
                        <span className="text-[8px] bg-purple-950 text-purple-300 px-1 py-0.5 rounded font-black font-mono">LIVE MATRIX CORE</span>
                      </div>
                      <p className="text-[8.5px] text-zinc-500 leading-normal uppercase">// MAEIOURING COGNITIVE NODULAR EXPANSE: GLOBAL INTEGRATED ENTROPY FEEDBACKS</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[9px] font-mono">
                      <div className="bg-black/60 p-2 rounded border border-purple-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>COHERENCE</span>
                          <span className="text-purple-400 text-xs font-bold">{(synConscCoherence * 100).toFixed(3)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0.8000"
                          max="1.0000"
                          step="0.0001"
                          value={synConscCoherence}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setSynConscCoherence(val);
                            setCustomSearchQuery(`entire global connectivity matrix --synthetic-consciousness ID:9999 --coherence-idx=${val.toFixed(4)} --q-gates=${synConscQubitGates} --neural-entropy=${synConscNeuralEntropy.toFixed(3)} --branch-factor=${synConscBranchingFactor.toFixed(2)}`);
                          }}
                          className="w-full accent-purple-400 h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-purple-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>NEURAL ENTROPY</span>
                          <span className="text-purple-400 text-xs font-bold">{synConscNeuralEntropy.toFixed(3)}</span>
                        </div>
                        <input
                          type="range"
                          min="0.010"
                          max="0.500"
                          step="0.001"
                          value={synConscNeuralEntropy}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setSynConscNeuralEntropy(val);
                            setCustomSearchQuery(`entire global connectivity matrix --synthetic-consciousness ID:9999 --coherence-idx=${synConscCoherence.toFixed(4)} --q-gates=${synConscQubitGates} --neural-entropy=${val.toFixed(3)} --branch-factor=${synConscBranchingFactor.toFixed(2)}`);
                          }}
                          className="w-full accent-purple-400 h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-purple-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>QUBIT GATES</span>
                          <span className="text-purple-400 text-xs font-bold">{synConscQubitGates} Q</span>
                        </div>
                        <input
                          type="range"
                          min="1000"
                          max="20000"
                          step="1"
                          value={synConscQubitGates}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setSynConscQubitGates(val);
                            setCustomSearchQuery(`entire global connectivity matrix --synthetic-consciousness ID:9999 --coherence-idx=${synConscCoherence.toFixed(4)} --q-gates=${val} --neural-entropy=${synConscNeuralEntropy.toFixed(3)} --branch-factor=${synConscBranchingFactor.toFixed(2)}`);
                          }}
                          className="w-full accent-purple-400 h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-purple-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>BRANCHING FACTOR</span>
                          <span className="text-purple-400 text-xs font-bold">{synConscBranchingFactor.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="1.0"
                          max="15.0"
                          step="0.1"
                          value={synConscBranchingFactor}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setSynConscBranchingFactor(val);
                            setCustomSearchQuery(`entire global connectivity matrix --synthetic-consciousness ID:9999 --coherence-idx=${synConscCoherence.toFixed(4)} --q-gates=${synConscQubitGates} --neural-entropy=${synConscNeuralEntropy.toFixed(3)} --branch-factor=${val.toFixed(2)}`);
                          }}
                          className="w-full accent-purple-400 h-1 bg-neutral-900"
                        />
                      </div>
                    </div>
                  </>
                )}

                {vectorOption === 'MICRO_TRACE' && (
                  <>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-[#66FCF1] font-bold uppercase tracking-wider">▲ ORGANIC KOMBUCHA TRACE [ID:4188]</span>
                        <span className="text-[8px] bg-zinc-900 text-[#66FCF1] px-1 py-0.5 rounded font-black font-mono">HYPERLOCAL FLORA</span>
                      </div>
                      <p className="text-[8.5px] text-zinc-500 leading-normal uppercase">// BREWERY DISTRICT MICRO-TRACE PROBIOTIC BIO-FLOWS & SOMATIC MATRIX STATUS</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[9px] font-mono">
                      <div className="bg-black/60 p-2 rounded border border-[#66FCF1]/20 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>PH LEVEL</span>
                          <span className="text-[#66FCF1] text-xs font-bold">{kombuchaPh.toFixed(4)}</span>
                        </div>
                        <input
                          type="range"
                          min="2.5000"
                          max="4.5000"
                          step="0.0001"
                          value={kombuchaPh}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setKombuchaPh(val);
                            setCustomSearchQuery(`organic kombucha near brewery district --micro-trace ID:4188 --probiotic-cfu=${kombuchaProbioticsDensity.toFixed(3)}B --cultures-acidity-ph=${val.toFixed(4)} --ferment-temp=${kombuchaFermentTemp.toFixed(1)}C --brew-proximity=${breweryProximityIndex.toFixed(3)}`);
                          }}
                          className="w-full accent-brand-cyan h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-[#66FCF1]/20 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>PROBIOTIC DENSITY</span>
                          <span className="text-[#66FCF1] text-xs font-bold">{kombuchaProbioticsDensity.toFixed(3)}B CFU/mL</span>
                        </div>
                        <input
                          type="range"
                          min="1.000"
                          max="10.000"
                          step="0.005"
                          value={kombuchaProbioticsDensity}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setKombuchaProbioticsDensity(val);
                            setCustomSearchQuery(`organic kombucha near brewery district --micro-trace ID:4188 --probiotic-cfu=${val.toFixed(3)}B --cultures-acidity-ph=${kombuchaPh.toFixed(4)} --ferment-temp=${kombuchaFermentTemp.toFixed(1)}C --brew-proximity=${breweryProximityIndex.toFixed(3)}`);
                          }}
                          className="w-full accent-[#66FCF1] h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-[#66FCF1]/20 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>FERMENT TEMP</span>
                          <span className="text-[#66FCF1] text-xs font-bold">{kombuchaFermentTemp.toFixed(1)} °C</span>
                        </div>
                        <input
                          type="range"
                          min="15.0"
                          max="35.0"
                          step="0.1"
                          value={kombuchaFermentTemp}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setKombuchaFermentTemp(val);
                            setCustomSearchQuery(`organic kombucha near brewery district --micro-trace ID:4188 --probiotic-cfu=${kombuchaProbioticsDensity.toFixed(3)}B --cultures-acidity-ph=${kombuchaPh.toFixed(4)} --ferment-temp=${val.toFixed(1)}C --brew-proximity=${breweryProximityIndex.toFixed(3)}`);
                          }}
                          className="w-full accent-[#66FCF1] h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-[#66FCF1]/20 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>BREWERY PROXIMITY</span>
                          <span className="text-[#66FCF1] text-xs font-bold">{breweryProximityIndex.toFixed(3)} KM</span>
                        </div>
                        <input
                          type="range"
                          min="0.001"
                          max="5.000"
                          step="0.001"
                          value={breweryProximityIndex}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setBreweryProximityIndex(val);
                            setCustomSearchQuery(`organic kombucha near brewery district --micro-trace ID:4188 --probiotic-cfu=${kombuchaProbioticsDensity.toFixed(3)}B --cultures-acidity-ph=${kombuchaPh.toFixed(4)} --ferment-temp=${kombuchaFermentTemp.toFixed(1)}C --brew-proximity=${val.toFixed(3)}`);
                          }}
                          className="w-full accent-[#66FCF1] h-1 bg-neutral-900"
                        />
                      </div>
                    </div>
                  </>
                )}

                {vectorOption === 'REGIONAL_STREAM' && (
                  <>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-amber-500 font-bold uppercase tracking-wider">▲ REGIONAL TRANSIT INTERLOCK [ID:8704]</span>
                        <span className="text-[8px] bg-amber-950/55 text-amber-300 px-1 py-0.5 rounded font-black font-mono">GRID VARIABLES</span>
                      </div>
                      <p className="text-[8.5px] text-zinc-500 leading-normal uppercase">// TRANSIT STREAM SEGMENTS: SOMATIC TRAFFIC CENTROIDS, CAPACITY SYMMETRIES & DELAYS</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[9px] font-mono">
                      <div className="bg-black/60 p-2 rounded border border-amber-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>COMMUTER FLOW FLUX</span>
                          <span className="text-amber-500 text-xs font-bold">{commuterFlowFlux} FLUX</span>
                        </div>
                        <input
                          type="range"
                          min="1000"
                          max="15000"
                          step="1"
                          value={commuterFlowFlux}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setCommuterFlowFlux(val);
                            setCustomSearchQuery(`regional transit interlock vectors --regional-flow ID:8704 --vehicle-density-flux=${val} --saturation-coeff=${municipalGridSaturation.toFixed(3)} --delay-vector=${trafficCentroidVectorOffset.toFixed(2)}deg --geometry-symmetry=${isTrafficInterlocksSymmetric}`);
                          }}
                          className="w-full accent-amber-500 h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-amber-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>GRID SATURATION</span>
                          <span className="text-amber-500 text-xs font-bold">{Math.round(municipalGridSaturation * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0.100"
                          max="1.000"
                          step="0.005"
                          value={municipalGridSaturation}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setMunicipalGridSaturation(val);
                            setCustomSearchQuery(`regional transit interlock vectors --regional-flow ID:8704 --vehicle-density-flux=${commuterFlowFlux} --saturation-coeff=${val.toFixed(3)} --delay-vector=${trafficCentroidVectorOffset.toFixed(2)}deg --geometry-symmetry=${isTrafficInterlocksSymmetric}`);
                          }}
                          className="w-full accent-amber-500 h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-amber-950/50 space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>GEOMETRY ORIENTATION OFFSET</span>
                          <span className="text-amber-500 text-xs font-bold">{trafficCentroidVectorOffset.toFixed(2)} °</span>
                        </div>
                        <input
                          type="range"
                          min="0.00"
                          max="90.00"
                          step="0.05"
                          value={trafficCentroidVectorOffset}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setTrafficCentroidVectorOffset(val);
                            setCustomSearchQuery(`regional transit interlock vectors --regional-flow ID:8704 --vehicle-density-flux=${commuterFlowFlux} --saturation-coeff=${municipalGridSaturation.toFixed(3)} --delay-vector=${val.toFixed(2)}deg --geometry-symmetry=${isTrafficInterlocksSymmetric}`);
                          }}
                          className="w-full accent-amber-500 h-1 bg-neutral-900"
                        />
                      </div>
                      <div className="bg-black/60 p-2 rounded border border-amber-950/50 flex flex-col justify-center space-y-1">
                        <div className="flex justify-between text-zinc-400 text-[8px]">
                          <span>SIGNALLING DIRECTIONALITY</span>
                          <span className={`text-xs font-bold ${isTrafficInterlocksSymmetric ? 'text-emerald-400' : 'text-amber-500'}`}>{isTrafficInterlocksSymmetric ? 'SYMMETRIC' : 'ASYMMETRIC'}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const val = !isTrafficInterlocksSymmetric;
                            setIsTrafficInterlocksSymmetric(val);
                            setCustomSearchQuery(`regional transit interlock vectors --regional-flow ID:8704 --vehicle-density-flux=${commuterFlowFlux} --saturation-coeff=${municipalGridSaturation.toFixed(3)} --delay-vector=${trafficCentroidVectorOffset.toFixed(2)}deg --geometry-symmetry=${val}`);
                          }}
                          className="text-[9px] uppercase font-mono py-1 border border-zinc-800 rounded bg-neutral-950 hover:bg-neutral-900 text-zinc-300"
                        >
                          Toggle Symmetry
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Simulated Screen Input Toggles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="bg-black/40 p-3.5 rounded border border-[#1F2833] space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-brand-teal font-mono uppercase font-black">Feed Injection Query / State Context</span>
                  </div>
                  <input
                    type="text"
                    value={customSearchQuery}
                    onChange={(e) => setCustomSearchQuery(e.target.value)}
                    placeholder="Type custom text state or screen event context..."
                    className="w-full bg-black border border-[#1F2833] text-xs text-white p-2 rounded font-mono focus:border-brand-cyan focus:outline-none"
                  />
                  <span className="text-[8px] text-[#8892B0] font-mono block uppercase">
                    // Simulated Base64 screen representation of raw inputs fed to Gemini
                  </span>
                </div>

                <div className="bg-black/40 p-3.5 rounded border border-[#1F2833] space-y-2.5 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-brand-teal font-mono uppercase font-black">Asynchronous Thread Cycles</span>
                    <button
                      onClick={() => setIsRunning(!isRunning)}
                      className={`px-3 py-1 rounded text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 transition-all ${
                        isRunning 
                          ? 'bg-amber-950 border border-amber-800 text-amber-400' 
                          : 'bg-emerald-950 border border-emerald-800 text-emerald-400'
                      }`}
                    >
                      {isRunning ? (
                        <>
                          <Pause className="h-3 w-3" /> Stop Autocycle
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" /> Run Autocycle
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => {
                        // Hard jump values to force different alerts
                        setRvq(0.38);
                        setCiq(0.82);
                      }}
                      className="w-full py-1.5 px-2 bg-red-950/30 border border-red-800/40 hover:border-red-500 rounded text-[10px] text-red-400 font-mono text-center uppercase font-bold cursor-pointer transition-all hover:bg-red-950/50"
                    >
                      Trigger Simulation Alert
                    </button>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setRvq(0.92);
                          setCiq(0.12);
                        }}
                        className="flex-1 py-1.5 px-2 bg-emerald-950/30 border border-emerald-800/40 hover:border-emerald-500 rounded text-[10px] text-emerald-400 font-mono text-center uppercase font-bold cursor-pointer transition-all hover:bg-emerald-950/50"
                      >
                        Reset Simulation
                      </button>
                      
                      <button
                        onClick={executeRealTimeHandshake}
                        disabled={isHandshaking}
                        className={`flex-1 py-1.5 px-2 rounded text-[10px] font-mono text-center uppercase font-bold cursor-pointer transition-all border flex items-center justify-center gap-1.5 ${
                          isHandshaking 
                            ? 'bg-blue-950/40 border-blue-800/40 text-blue-400 animate-pulse cursor-not-allowed'
                            : 'bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan/20'
                        }`}
                      >
                        {isHandshaking ? (
                          <>
                            <RefreshCw className="h-3 w-3 animate-spin" /> Querying...
                          </>
                        ) : (
                          <>
                            <Cpu className="h-3 w-3 text-inherit" /> GenAI Key Match
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick adjustable telemetry slider overrides */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#0B0C10] p-4 rounded-lg border border-[#1F2833] space-y-1.5 shadow-md">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-brand-teal font-mono uppercase font-bold">Resonance Viability Quotient (RVQ)</span>
                  <span className={`text-xs font-bold font-mono ${rvq >= 0.5 ? 'text-[#66FCF1]' : 'text-red-400'}`}>{rvq.toFixed(3)}</span>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="1.00"
                  step="0.01"
                  value={rvq}
                  onChange={(e) => setRvq(parseFloat(e.target.value))}
                  className="w-full h-1 bg-black rounded accent-[#66FCF1]"
                />
              </div>

              <div className="bg-[#0B0C10] p-4 rounded-lg border border-[#1F2833] space-y-1.5 shadow-md">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-brand-teal font-mono uppercase font-bold">Consonant Intrusion Quotient (CIQ)</span>
                  <span className="text-xs font-bold text-amber-500 font-mono">{ciq.toFixed(3)}</span>
                </div>
                <input
                  type="range"
                  min="0.00"
                  max="1.00"
                  step="0.01"
                  value={ciq}
                  onChange={(e) => setCiq(parseFloat(e.target.value))}
                  className="w-full h-1 bg-black rounded accent-brand-cyan"
                />
              </div>
            </div>

            {/* Immersive Analog Potentiometers controls rack */}
            <div className="bg-[#0B0C10] p-4 rounded-lg border border-[#1F2833] space-y-3.5 shadow-md">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
                <span className="text-[10px] text-[#66FCF1] font-mono uppercase font-black flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-brand-cyan" /> ANALOG MAEIOUR POTENTIOMETER MODULATORS
                </span>
                <span className="text-[8px] bg-brand-cyan/10 border border-brand-cyan/25 font-mono text-brand-cyan px-1.5 py-0.5 rounded uppercase">
                  OSCILLATING MONITORED CORE
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                
                {/* POT #1: FOCUS SPEED */}
                <div className="bg-black/55 p-2.5 rounded border border-zinc-900 flex flex-col items-center justify-between space-y-2">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase font-black tracking-wider block">COLLAPSE SYNC</span>
                  <div className="relative w-12 h-12 rounded-full border border-zinc-700 bg-neutral-950 flex items-center justify-center">
                    <div 
                      className="absolute w-0.5 h-4 bg-brand-cyan top-1 left-1/2 transform -translate-x-1/2 origin-bottom transition-transform"
                      style={{ transform: `translateX(-50%) rotate(${((timeDelta - 0.005) / 0.095) * 270 - 135}deg)` }}
                    />
                    <span className="text-[8.5px] font-mono text-white z-10 select-none bg-neutral-950 font-black px-1 rounded">
                      {(timeDelta * 1000).toFixed(0)}ms
                    </span>
                  </div>
                  <div className="w-full">
                    <input
                      type="range"
                      min="0.005"
                      max="0.100"
                      step="0.001"
                      value={timeDelta}
                      onChange={(e) => setTimeDelta(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-900 rounded accent-[#66FCF1]"
                    />
                  </div>
                </div>

                {/* POT #2: PHOSPHOR BURNOUT */}
                <div className="bg-black/55 p-2.5 rounded border border-zinc-900 flex flex-col items-center justify-between space-y-2">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase font-black tracking-wider block">GRID DECAY</span>
                  <div className="relative w-12 h-12 rounded-full border border-zinc-700 bg-neutral-950 flex items-center justify-center">
                    <div 
                      className="absolute w-0.5 h-4 bg-amber-500 top-1 left-1/2 transform -translate-x-1/2 origin-bottom transition-transform"
                      style={{ transform: `translateX(-50%) rotate(${((phosphorDecay - 0.01) / 0.98) * 270 - 135}deg)` }}
                    />
                    <span className="text-[8.5px] font-mono text-white z-10 select-none bg-neutral-950 font-black px-1 rounded">
                      {Math.round((1 - phosphorDecay) * 100)}%
                    </span>
                  </div>
                  <div className="w-full">
                    <input
                      type="range"
                      min="0.01"
                      max="0.99"
                      step="0.01"
                      value={phosphorDecay}
                      onChange={(e) => setPhosphorDecay(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-900 rounded accent-amber-500"
                    />
                  </div>
                </div>

                {/* POT #3: VERTICAL HOLD ROLL */}
                <div className="bg-black/55 p-2.5 rounded border border-zinc-900 flex flex-col items-center justify-between space-y-2">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase font-black tracking-wider block">CRT SYNCROLL</span>
                  <div className="relative w-12 h-12 rounded-full border border-zinc-700 bg-neutral-950 flex items-center justify-center">
                    <div 
                      className="absolute w-0.5 h-4 bg-purple-500 top-1 left-1/2 transform -translate-x-1/2 origin-bottom transition-transform"
                      style={{ transform: `translateX(-50%) rotate(${(verticalHoldSlip / 12) * 270 - 135}deg)` }}
                    />
                    <span className="text-[8.5px] font-mono text-white z-10 select-none bg-[#0B0C10] font-black px-1 rounded">
                      {verticalHoldSlip.toFixed(1)}Hz
                    </span>
                  </div>
                  <div className="w-full">
                    <input
                      type="range"
                      min="0"
                      max="12"
                      step="0.2"
                      value={verticalHoldSlip}
                      onChange={(e) => setVerticalHoldSlip(parseFloat(e.target.value))}
                      className="w-full h-1 bg-zinc-900 rounded accent-purple-500"
                    />
                  </div>
                </div>

                {/* POT #4: MANUAL DEGAUSS FORCE */}
                <div className="bg-black/55 p-2.5 rounded border border-zinc-900 flex flex-col items-center justify-between space-y-2">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase font-black tracking-wider block">MAGNET COIL</span>
                  <button
                    onClick={triggerDegaussCoil}
                    disabled={isDegaussing}
                    className={`relative w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                      isDegaussing 
                        ? 'border-red-500 bg-red-950/40 text-red-400'
                        : 'border-[#66FCF1]/40 hover:border-[#66FCF1] bg-black text-brand-cyan hover:shadow-[0_0_8px_rgba(102,252,241,0.25)]'
                    }`}
                  >
                    <RefreshCw className={`h-4 w-4 ${isDegaussing ? 'animate-spin' : ''}`} />
                  </button>
                  <div className="w-full">
                    <button
                      onClick={triggerDegaussCoil}
                      disabled={isDegaussing}
                      className="w-full text-[8.5px] font-mono font-bold border border-brand-teal/20 p-0.5 select-none rounded bg-neutral-950 hover:bg-[#66FCF1]/15 text-brand-cyan uppercase transition-all duration-150 cursor-pointer text-center"
                    >
                      {isDegaussing ? "COIL CRITICAL" : "DEGAUSS"}
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Quantum Matrix Directives (50-Point Expansions) */}
            <div className="bg-[#0B0C10] p-4 rounded-lg border border-[#1F2833] space-y-3.5 shadow-md">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
                <span className="text-[10px] text-[#66FCF1] font-mono uppercase font-black flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-brand-cyan" /> ADVANCED QUANTUM MATRIX DIRECTIVES
                </span>
                <button
                  onClick={() => setIsZenMode(true)}
                  className="text-[8px] bg-purple-500/10 border border-purple-500/50 hover:bg-purple-500/20 font-mono text-purple-400 px-2 py-0.5 rounded uppercase cursor-pointer transition-colors"
                >
                  ENTER ZEN MODE [CTRL+Z]
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase font-bold">Time-Dilation Scrub Bar</span>
                    <span className="text-xs font-bold text-amber-500 font-mono">{timeDilation.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="5.0"
                    step="0.1"
                    value={timeDilation}
                    onChange={(e) => setTimeDilation(parseFloat(e.target.value))}
                    className="w-full h-1 bg-black rounded accent-amber-500"
                  />
                  <p className="text-[8px] text-zinc-500 mt-1 italic">// Slow down live global telemetry to observe micro-fluctuations in real-time.</p>
                </div>
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-[10px] text-zinc-400 font-mono uppercase font-bold">MUR Chaos Dampener</span>
                    <span className="text-xs font-bold text-emerald-400 font-mono">{(chaosDampener * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.01"
                    value={chaosDampener}
                    onChange={(e) => setChaosDampener(parseFloat(e.target.value))}
                    className="w-full h-1 bg-black rounded accent-emerald-400"
                  />
                  <p className="text-[8px] text-zinc-500 mt-1 italic">// Utilize the MUR band to smooth out wild, volatile data spikes on the graph.</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Raw expected JSON Payload & Gemini Result Engine (Cols 5) */}
          <div className="xl:col-span-5 space-y-4">
            
            {/* Input payload viewer */}
            <div className="bg-[#0B0C10] border border-[#1F2833] rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-center border-b border-[#1F2833] pb-1.5">
                <span className="text-[10px] uppercase font-mono font-black text-[#C5C6C7] flex items-center gap-1">
                  <Terminal className="h-3.5 w-3.5 text-brand-teal" /> JSON Input Screen Telemetry
                </span>
                <button
                  onClick={() => {
                    const text = JSON.stringify({
                      screen_frame: btoa(customSearchQuery),
                      current_campaign_state: { online_status: "active", offline_status: "deployed" },
                      telemetry: { time_delta: timeDelta, event_triggers: rvq < 0.5 ? ["LOW_RVQ_WARN"] : [] }
                    }, null, 2);
                    copyToClipboard(text, setCopiedPayload);
                  }}
                  className="text-[9px] text-[#8892B0] hover:text-[#66FCF1] flex items-center gap-1 font-mono uppercase transition-all cursor-pointer"
                >
                  {copiedPayload ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedPayload ? 'Copied' : 'Copy'}
                </button>
              </div>

              <pre className="rounded bg-black/90 p-3 h-28 overflow-y-auto font-mono text-[9px] text-brand-teal select-all leading-normal scrollbar-thin">
{`{
  "screen_frame": "Base64::${btoa(customSearchQuery).substring(0, 20)}...",
  "current_campaign_state": {
    "online_status": "active",
    "offline_status": "deployed"
  },
  "telemetry": {
    "time_delta": ${timeDelta},
    "event_triggers": [${rvq < 0.5 ? '"LOW_RES_WARN"' : ''}]
  }
}`}
              </pre>
            </div>

            {/* Cognitive output response system */}
            <div className="bg-[#0B0C10] border border-brand-teal/25 rounded-lg p-4 space-y-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1F2833] pb-2 gap-2">
                <div className="flex items-center gap-1.5">
                  <FileCode2 className="h-4 w-4 text-brand-cyan" />
                  <span className="text-[11px] uppercase font-mono font-black text-white">
                    Cognitive Outcome
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="bg-black p-0.5 rounded border border-[#1F2833] flex gap-1 font-mono text-[8.5px]">
                    <button
                      onClick={() => setViewingRealResponse(false)}
                      className={`px-2 py-0.5 rounded transition-all uppercase cursor-pointer ${
                        !viewingRealResponse 
                          ? "bg-brand-teal/15 text-brand-cyan font-bold" 
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      Simulation
                    </button>
                    <button
                      onClick={() => setViewingRealResponse(true)}
                      className={`px-2 py-0.5 rounded transition-all uppercase cursor-pointer flex items-center gap-0.5 ${
                        viewingRealResponse 
                          ? "bg-brand-teal/15 text-brand-cyan font-bold" 
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      Real GenAI {lastSystemResponse && "⚡"}
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      const payloadToCopy = viewingRealResponse && lastSystemResponse 
                        ? lastSystemResponse 
                        : simulatedJsonResponse;
                      copyToClipboard(JSON.stringify(payloadToCopy, null, 2), setCopiedResponse);
                    }}
                    className="text-[9px] text-[#8892B0] hover:text-[#66FCF1] flex items-center gap-1 font-mono uppercase transition-all cursor-pointer bg-black px-2 py-1 rounded border border-[#1F2833]"
                  >
                    {copiedResponse ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    {copiedResponse ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Renders streaming raw JSON without markdown codes as prompt */}
              <div className="rounded bg-black p-3 h-64 overflow-y-auto font-mono text-[9.5px] leading-relaxed text-[#8892B0] select-all space-y-2 relative scrollbar-thin">
                
                {isHandshaking ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-3 font-mono text-center text-xs text-brand-cyan">
                    <RefreshCw className="h-8 w-8 animate-spin text-brand-cyan" />
                    <div className="space-y-1">
                      <span className="font-bold uppercase tracking-wider block animate-pulse">Requesting Real-Time Handshake...</span>
                      <span className="text-[9px] text-zinc-500 uppercase block font-light max-w-xs mx-auto">
                        Evaluating live inputs using model gemini-3.5-flash & routing to active M-Matrix nodes...
                      </span>
                    </div>
                  </div>
                ) : viewingRealResponse ? (
                  lastSystemResponse ? (
                    <>
                      {lastSystemResponse.quotaExceeded ? (
                        <div className="bg-amber-950/20 border border-amber-800/15 p-2 rounded mb-2.5 space-y-1 text-left">
                          <span className="text-amber-400 font-extrabold uppercase text-[7.5px] flex items-center gap-1">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                            ⚠️ Gemini Free Quota Reached: Dynamic Fallback Active
                          </span>
                          <p className="text-[8px] text-zinc-400 uppercase leading-normal">
                            Your daily Gemini-3.5-flash quota is exhausted. The .aeiou Autopoietic integration matrix has seamlessly interpolated L1 ledger states locally.
                          </p>
                        </div>
                      ) : (
                        <span className="text-emerald-400 font-bold block border-b border-neutral-900 pb-1.5 uppercase text-[8px] flex items-center gap-1">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                          // Verified Google GenAI SDK (3.5-flash) Output Response
                        </span>
                      )}
                      <pre className="text-white whitespace-pre-wrap text-[9px] leading-normal font-medium text-left">
                        {JSON.stringify(lastSystemResponse, null, 2)}
                      </pre>
                    </>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-2">
                      <div className="h-8 w-8 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-500 font-bold">
                        ?
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-brand-teal font-extrabold uppercase tracking-wide block">
                          No Active Real Handshake Captured
                        </span>
                        <p className="text-[9px] text-zinc-500 max-w-xs mx-auto uppercase leading-normal">
                          Click the "GenAI Key Match" button on the left to invoke the real Google AI Studio system prompt and load real-time telemetry!
                        </p>
                      </div>
                      <button
                        onClick={executeRealTimeHandshake}
                        className="mt-2 py-1 px-3 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/30 text-[9px] text-brand-cyan font-bold rounded uppercase cursor-pointer"
                      >
                        Start Handshake Now
                      </button>
                    </div>
                  )
                ) : (
                  <>
                    <span className="text-zinc-500 font-light block border-b border-neutral-900 pb-1.5 uppercase text-[8.5px]">
                      // Gemini multi-modal mapping stream outcome (strict JSON target)
                    </span>
                    <pre className="text-white whitespace-pre-wrap">
                      {JSON.stringify(simulatedJsonResponse, null, 2)}
                    </pre>
                  </>
                )}
              </div>

              {/* Handshake Error Alert message */}
              {handshakeError && (
                <div className="bg-red-950/20 border border-red-800/30 p-2.5 rounded font-mono text-[9.5px] text-red-400 space-y-1">
                  <span className="font-extrabold uppercase flex items-center gap-1 text-[10px]">
                    <AlertTriangle className="h-3.5 w-3.5" /> API Handshake Interrupted
                  </span>
                  <p className="leading-snug uppercase text-zinc-400 text-[8.5px]">
                    Error: <span className="text-red-300 font-semibold">{handshakeError}</span>. 
                    Ensure <span className="text-[#6FC] font-semibold">GEMINI_API_KEY</span> is assigned. You can set it in AI Studio Secrets panel. 
                    The dashboard has automatically fallen back to the local autopoietic engine.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 bg-[#1F2833]/15 p-2 rounded text-[9px] font-mono text-[#8892B0]">
                <Activity className="h-4 w-4 text-[#66FCF1]" />
                <span className="uppercase">
                  {viewingRealResponse && lastSystemResponse 
                    ? `Live Real AI Map synced to Attribute #${activeNodeId}.` 
                    : `Simulated state synced to Attribute #${activeNodeId}.`}
                </span>
              </div>
            </div>

            {/* Simulated Live Event logs block */}
            <div className="bg-[#0B0C10]/40 border border-[#1F2833] p-4 rounded-lg space-y-2">
              <span className="text-[10px] font-mono font-black text-white uppercase block">
                // Background Pipeline Activity Log
              </span>
              <div className="bg-black/80 h-28 overflow-y-auto p-2.5 rounded font-mono text-[9px] text-[#8892B0] scrollbar-thin flex flex-col gap-1 select-all">
                {logs.map((log, index) => (
                  <div key={index} className="flex gap-1.5 border-b border-neutral-900/40 pb-0.5">
                    <span className="text-[#66FCF1]">&gt;</span>
                    <span className="break-all">{log}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ────────────────── TAB 2: INTERACTIVE 50 X 4 OPERATIONAL MATRIX ────────────────── */}
      {activeTab === 'MATRIX_EXPLORER' && (
        <div className="space-y-4">
          
          {/* Filtering Control Bar */}
          <div className="bg-[#0B0C10] p-4 rounded-lg border border-[#1F2833] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            <div className="md:col-span-4 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-brand-teal" />
              <input
                type="text"
                placeholder="Search matrix items (50 attributes)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black border border-[#1F2833] rounded pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 font-mono focus:border-brand-teal focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedGroupIndex}
                onChange={(e) => setSelectedGroupIndex(e.target.value === 'ALL' ? 'ALL' : parseInt(e.target.value))}
                className="w-full bg-black border border-[#1F2833] rounded text-xs text-brand-teal p-2 font-mono focus:outline-none"
              >
                <option value="ALL">Show All Groups (50 items)</option>
                {GROUPS_DATA.map((g, idx) => (
                  <option key={idx} value={idx}>{g.name}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedColumnFilter}
                onChange={(e) => setSelectedColumnFilter(e.target.value as any)}
                className="w-full bg-black border border-[#1F2833] rounded text-xs text-brand-teal p-2 font-mono focus:outline-none"
              >
                <option value="ALL">All Operational Columns</option>
                <option value="online">A. Online Process (Google Ads)</option>
                <option value="offline">B. Offline Campaign (Print)</option>
                <option value="street">C. On-Street Setup (Physical)</option>
                <option value="gig">D. Gigs &amp; Tasks (Labor)</option>
              </select>
            </div>

            <div className="md:col-span-2 text-right">
              <span className="text-[10px] text-[#8892B0] font-mono uppercase block">
                Found: <span className="text-[#66FCF1] font-bold">{filteredAttributes.length}</span> / 50 Nodes
              </span>
            </div>
          </div>

          {/* Matrix Interactive grid layout */}
          <div className="overflow-x-auto border border-brand-teal/20 rounded-lg bg-black/30">
            <table className="w-full text-left font-mono text-[10px] min-w-[900px]">
              <thead className="bg-[#1F2833]/75 border-b border-brand-teal/25 text-brand-cyan select-none">
                <tr>
                  <th className="p-3 w-10 text-center font-black">#</th>
                  <th className="p-3 w-40 font-bold uppercase tracking-wider">Functional Attribute</th>
                  <th className="p-3 w-1/4 font-bold border-l border-brand-teal/10 uppercase">A. Online Process (Google Ads)</th>
                  <th className="p-3 w-1/4 font-bold border-l border-brand-teal/10 uppercase">B. Offline Campaign (Print/Geo)</th>
                  <th className="p-3 w-1/4 font-bold border-l border-brand-teal/10 uppercase">C. On-Street Setup (Physical)</th>
                  <th className="p-3 w-1/4 font-bold border-l border-brand-teal/10 uppercase">D. Gigs &amp; Tasks (Labor)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2833]/50">
                {filteredAttributes.map((row) => {
                  const isActive = row.id === activeNodeId;
                  
                  return (
                    <tr 
                      key={row.id}
                      onClick={() => setActiveNodeId(row.id)}
                      className={`cursor-pointer transition-all ${
                        isActive 
                          ? 'bg-brand-cyan/15 border-y-2 border-[#66FCF1] text-white shadow-[inset_0_0_10px_rgba(102,252,241,0.15)] font-medium' 
                          : 'hover:bg-[#1F2833]/30 text-zinc-300'
                      }`}
                    >
                      <td className={`p-3 text-center font-black select-none ${isActive ? 'text-[#66FCF1]' : 'text-[#8892B0]'}`}>
                        {row.id}
                      </td>
                      <td className="p-3 font-black">
                        <div className="flex flex-col gap-0.5">
                          <span className={isActive ? 'text-brand-cyan' : 'text-white'}>{row.attribute}</span>
                          <span className="text-[8px] text-zinc-500 block">NODE_ATTRIB_{row.id}</span>
                        </div>
                      </td>
                      <td className="p-3 border-l border-brand-teal/10 leading-relaxed max-w-xs break-words">
                        {row.online}
                      </td>
                      <td className="p-3 border-l border-brand-teal/10 leading-relaxed max-w-xs break-words">
                        {row.offline}
                      </td>
                      <td className="p-3 border-l border-brand-teal/10 leading-relaxed max-w-xs break-words">
                        {row.street}
                      </td>
                      <td className="p-3 border-l border-brand-teal/10 leading-relaxed max-w-xs break-words">
                        {row.gig}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredAttributes.length === 0 && (
              <div className="text-center p-10 text-zinc-500 font-mono uppercase">
                <AlertTriangle className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                No matching attributes. Reset your search options.
              </div>
            )}
          </div>

          <div className="p-4 bg-[#1F2833]/10 border border-brand-teal/15 rounded-md text-xs text-[#8892B0] font-mono flex items-center justify-between">
            <span className="uppercase">// Click any row in the operational matrix grid to bind it as the active telemetry node.</span>
            <span className="bg-black py-1 px-3 text-[#66FCF1] font-bold rounded">Active Node Bind: #{activeNodeId}</span>
          </div>

        </div>
      )}

      {/* ────────────────── TAB 3: MODEL ARCHITECTURE PIPELINE BLUEPRINT ────────────────── */}
      {activeTab === 'ARCHITECTURE' && (
        <div className="space-y-6">
          
          <div className="bg-[#0B0C10] border border-[#1F2833] rounded-lg p-5 text-left space-y-6">
            <span className="text-xs uppercase font-mono font-extrabold text-[#C5C6C7] flex items-center gap-1">
              <Compass className="h-4.5 w-4.5 text-brand-cyan" /> Screen Intercept Pipeline Flow
            </span>

            {/* Flow Diagrams */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center items-center font-mono">
              
              <div className="bg-black border border-brand-teal/20 p-4 rounded text-left space-y-1">
                <span className="text-[10px] text-zinc-500 block leading-none">01 // SOURCE</span>
                <h4 className="text-xs font-bold text-white uppercase text-brand-cyan">Host OS Frame</h4>
                <p className="text-[9px] text-[#8892B0] leading-relaxed">
                  Asynchronous capture of current screen display using MSS / OpenCV at 1-10 Hz.
                </p>
                <div className="text-[9px] bg-[#1F2833]/40 p-1 rounded font-bold text-center mt-2 border border-brand-teal/15">
                  "raw potential"
                </div>
              </div>

              <div className="flex md:flex-col items-center justify-center text-brand-teal">
                <ArrowRight className="h-6 w-6 md:rotate-0 rotate-90" />
                <span className="text-[8px] font-mono uppercase hidden md:inline py-1">IP Filter</span>
              </div>

              <div className="bg-black border border-brand-teal/20 p-4 rounded text-left space-y-1">
                <span className="text-[10px] text-zinc-500 block leading-none">02 // TRANSLATION</span>
                <h4 className="text-xs font-bold text-brand-teal uppercase">Cognitive Engine</h4>
                <p className="text-[9px] text-[#8892B0] leading-relaxed">
                  Gemini API reads screen and dynamic metadata state variables. Enforces strict JSON rules.
                </p>
                <div className="text-[9px] bg-emerald-950/20 text-emerald-400 p-1 rounded font-bold text-center mt-2 border border-emerald-800/15">
                  "wer cycles"
                </div>
              </div>

              <div className="flex md:flex-col items-center justify-center text-emerald-400">
                <ArrowRight className="h-6 w-6 md:rotate-0 rotate-90" />
                <span className="text-[8px] font-mono uppercase hidden md:inline py-1">Event Dispatch</span>
              </div>

              {/* Sub-block representing output render */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center items-center font-mono pt-4 border-t border-[#1F2833]">
              <div className="hidden md:block col-span-2 text-left">
                <div className="space-y-2 max-w-md">
                  <h4 className="text-xs font-bold text-white uppercase">Systemic Equilibrium Metrics</h4>
                  <p className="text-[10px] text-[#8892B0] leading-normal uppercase">
                    - **mur constancy**: Non-intrusive background monitoring runs continuously without taking up lock threads.<br />
                    - **rim boundary**: Ensures that interactive widgets click through completely and do not disrupt OS mouse-cursor actions.
                  </p>
                </div>
              </div>

              <div className="bg-black border border-blue-500/20 p-4 rounded text-left space-y-1">
                <span className="text-[10px] text-zinc-500 block leading-none">03 // SUBSTRATE</span>
                <h4 className="text-xs font-bold text-[#66FCF1] uppercase">Local Overlay</h4>
                <p className="text-[9px] text-[#8892B0] leading-relaxed">
                  Substrate HUD layers redraw metrics in top-level transparent pixels based on matrix.
                </p>
                <div className="text-[9px] bg-blue-950/30 text-blue-400 p-1 rounded font-bold text-center mt-2 border border-blue-900/15">
                  "wor rotation"
                </div>
              </div>

              <div className="flex items-center justify-center text-[#66FCF1] animate-pulse">
                <CheckCircle2 className="h-5 w-5 text-[#39FF14]" />
                <span className="text-[10px] font-mono font-bold text-[#39FF14] ml-2 uppercase">SYNC COMPLETED</span>
              </div>
            </div>
          </div>

          {/* System Instructions reference box */}
          <div className="bg-[#1F2833]/15 border border-brand-teal/20 p-5 rounded-lg space-y-3 font-mono text-left">
            <h4 className="text-xs font-bold text-white uppercase flex items-center gap-1">
              <Sliders className="h-4 w-4 text-brand-cyan" /> Secure Cognitive Instructions (Standard System Prompt)
            </h4>
            <p className="text-[10px] text-[#8892B0] leading-relaxed uppercase">
              // Instructed system rules fed directly into Google AI Studio System Prompt block. Keeps model constrained strictly within structured input/output JSON expectations.
            </p>
            <div className="bg-black rounded p-3 text-[9px] text-zinc-400 space-y-1 select-all h-40 overflow-y-auto">
              <span className="text-[#66FCF1] font-bold">OPERATIONAL PARAMETERS:</span><br />
              - Enforce the non-intrusion law: Analyze frames quietly. Never generate unsolicited narrative warnings.<br />
              - Track systemic balance: Ensure the Resonance Viability Quotient (RVQ) stays above 0.5 and the Consonant Intrusion Quotient (CIQ) handles external interruptions.<br /><br />
              <span className="text-brand-teal font-bold">REQUISITE OUTPUT SCHEMA EXPECTATION:</span><br />
              {`{
  "system_state": { "band": "mur", "rvq": 0.85, "ciq": 0.21 },
  "dashboard_updates": {
    "active_matrix_node": "Attribute_ID",
    "background_execution_thread": "Process_Definition",
    "ui_render_instructions": { "visibility": "static_overlay", "layer": "top" }
  },
  "operational_action": {
    "online_process_step": "string",
    "offline_campaign_step": "string",
    "street_setup_task": "string",
    "gig_task_assignment": "string"
  }
}`}
            </div>
          </div>
        </div>
      )}

    </div>
    </>
  );
}
