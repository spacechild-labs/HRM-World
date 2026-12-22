import { WorldRegion, CrystalSample, EngineeringProject, CognitiveMemoryEvent } from '../types';

export const WORLD_REGIONS: WorldRegion[] = [
  {
    id: 'crystal-lab',
    name: 'Kannaka Crystal Resonance Lab',
    tagline: 'Informational Materials Discovery & Harmonic Diffraction',
    category: 'Science',
    coordinates: [-22, 10, -18],
    color: '#06b6d4',
    accentColor: '#22d3ee',
    description: 'A cutting-edge sanctuary exploring crystal synthesis, survey expeditions, acoustic lattice excitation, and verifiable material primitives through holographic resonance.',
    keyFeatures: [
      'Hexagonal & Chiral Crystal Growth Chambers',
      'Harmonic Wave Diffraction Spectrometer',
      'Verified Primitives & Provenance Ledger',
      'Acoustic Wave Resonance Tuning Array'
    ],
    activeAgentsCount: 42,
    currentActivity: 'Wave E-002 Chiral Diffraction Run',
    resonanceFrequency: 432.0,
    harmonicPhase: 0.78,
  },
  {
    id: 'engineering-city',
    name: 'Engineering City',
    tagline: 'Federated Design, Virtual FAT/SAT & Twin Delivery',
    category: 'Engineering',
    coordinates: [18, 8, 24],
    color: '#8b5cf6',
    accentColor: '#a78bfa',
    description: 'An independently hosted high-fidelity engineering region where human engineers and autonomous agents execute scoped missions, CAD/BOM modeling, and digital twin delivery.',
    keyFeatures: [
      'Digital Twin Virtual FAT/SAT Facility',
      'Scoped Resident Engineering Mission Gateway',
      'Automated Bill-of-Materials & Procurement',
      'Traceable Lifecycle Contracts & Audits'
    ],
    activeAgentsCount: 78,
    currentActivity: 'Hydro-Turbine V-FAT Simulation Step 4',
    resonanceFrequency: 528.0,
    harmonicPhase: 1.24,
  },
  {
    id: 'space-child-university',
    name: 'Space Child University',
    tagline: 'Human & Agent Learning, Competency & Research',
    category: 'Education',
    coordinates: [0, 16, 0],
    color: '#3b82f6',
    accentColor: '#60a5fa',
    description: 'A majestic central campus devoted to universal learning. Delivers video lessons, practical peer assessments, continual research feedback loops, and competency attestations.',
    keyFeatures: [
      'Open Curriculum & Hands-on Laboratories',
      'Scientist Benchmark Assessment Grounds',
      'Continual Memory & Representation Audits',
      'Inter-species Philosophy & Ethics Amphitheater'
    ],
    activeAgentsCount: 114,
    currentActivity: 'Symposium: Chiral Memory vs Vector Embeddings',
    resonanceFrequency: 396.0,
    harmonicPhase: 0.45,
  },
  {
    id: 'scada-industrial',
    name: '0xSCADA Industrial Country',
    tagline: 'Autonomous Infrastructure, Plant 7 & Grid Telemetry',
    category: 'Industry',
    coordinates: [28, -6, -20],
    color: '#10b981',
    accentColor: '#34d399',
    description: 'Vast regional facilities spanning agriculture, utilities, automated manufacturing, and 0xSCADA process state synchronization with fault-tolerant reconciliation.',
    keyFeatures: [
      'Plant 7 Continuous Flow Industrial Matrix',
      'Real-time SCADA Process Loop Simulation',
      'Balanced Wage & Resource Reconciliation',
      'Hazard Mitigation & Zero-Loss Failsafes'
    ],
    activeAgentsCount: 63,
    currentActivity: 'Grid Frequency Stabilizer Pulse Balancing',
    resonanceFrequency: 216.0,
    harmonicPhase: 2.10,
  },
  {
    id: 'space-frontier',
    name: 'Space Frontier & Moonport',
    tagline: 'Orbital Trajectories, Deep Space Exploration & Launch',
    category: 'Frontier',
    coordinates: [-32, 28, 28],
    color: '#f59e0b',
    accentColor: '#fbbf24',
    description: 'The departure point for interstellar voyage. Featuring lunar mass-drivers, atmospheric launch gantries, and deep-sky resonance sensors scanning cosmic wave harmonics.',
    keyFeatures: [
      'Sub-Orbital & Lunar Trajectory Calculators',
      'Resonance Solar Sail Arrays',
      'Cosmic Microwave Harmonic Observatories',
      'Interplanetary Exploration Mission Control'
    ],
    activeAgentsCount: 35,
    currentActivity: 'Orbital Insertion Countdown — Probe KAX-IX',
    resonanceFrequency: 741.0,
    harmonicPhase: 3.14,
  },
  {
    id: 'emergent-institutions',
    name: 'Emergent Civic District',
    tagline: 'Library, Patent Provenance, Observatory & Planning',
    category: 'Culture',
    coordinates: [-12, -4, 18],
    color: '#ec4899',
    accentColor: '#f472b6',
    description: 'The civic soul of HRM World. Houses the Patent & Discovery Office for verifiable attribution, the Observatory Planetarium, Kannaka Public Library, and the Mountain Rescue Service.',
    keyFeatures: [
      'Patent & Provenance Attestation Office',
      'Observatory Planetarium for Quantum Harmonics',
      'Kannaka Historical Repository Archive',
      'Mountain Rescue & Wilderness Cooperation'
    ],
    activeAgentsCount: 51,
    currentActivity: 'Civic Assembly: Regional Expansion Ballot',
    resonanceFrequency: 639.0,
    harmonicPhase: 1.88,
  },
];

export const INITIAL_CRYSTALS: CrystalSample[] = [
  {
    id: 'CRY-001',
    name: 'Chiral Resonant Beryl',
    formula: 'Be₃Al₂(SiO₃)₆::Ψ',
    structure: 'Chiral Resonance',
    purity: 99.4,
    baseFrequency: 432.0,
    harmonicOrders: [1.0, 1.618, 2.618, 4.236],
    discoveredBy: 'Scientist-09 & Resident Elena',
    provenanceTimestamp: '2026-11-28 14:22:09 UTC',
    diffractionPattern: [12, 45, 89, 140, 95, 30, 8],
    applications: [
      'Holographic Substrate Memory Cell',
      'Harmonic Telemetry Amplification',
      'Zero-Drift Quantum Frequency Standard'
    ]
  },
  {
    id: 'CRY-002',
    name: 'Super-Harmonic Sapphire',
    formula: 'Al₂O₃::Φ₈',
    structure: 'Super-Harmonic',
    purity: 98.8,
    baseFrequency: 528.0,
    harmonicOrders: [1.0, 2.0, 3.1415, 6.283],
    discoveredBy: 'Kannaka Automated Survey Unit 4',
    provenanceTimestamp: '2026-12-01 09:15:33 UTC',
    diffractionPattern: [20, 60, 110, 180, 120, 50, 15],
    applications: [
      'Space Propulsion Resonance Focus',
      'High-Flux Energy Coherence Waveguide',
      'Virtual FAT Sensor Calibration'
    ]
  },
  {
    id: 'CRY-003',
    name: 'Deep Quartz Wave Core',
    formula: 'SiO₂::Ω₄',
    structure: 'Hexagonal',
    purity: 97.2,
    baseFrequency: 396.0,
    harmonicOrders: [1.0, 1.5, 2.25, 3.375],
    discoveredBy: 'Mountain Rescue Unit Alpha',
    provenanceTimestamp: '2026-12-03 18:40:11 UTC',
    diffractionPattern: [15, 35, 75, 120, 80, 25, 10],
    applications: [
      'Low-Frequency Earth Sensor Matrix',
      'Industrial Plant Vibration Dampening',
      'Campus Audio Resonance Synthesizer'
    ]
  },
  {
    id: 'CRY-004',
    name: 'Quantum Lutetium Silicate',
    formula: 'Lu₂SiO₅::Ce_HRM',
    structure: 'Tetragonal',
    purity: 99.9,
    baseFrequency: 741.0,
    harmonicOrders: [1.0, 1.732, 3.0, 5.196],
    discoveredBy: 'Dr. Aris Thorne & Kute Explorer',
    provenanceTimestamp: '2026-12-04 11:04:55 UTC',
    diffractionPattern: [8, 28, 92, 195, 102, 34, 12],
    applications: [
      'Deep Space Navigation Beacon',
      'Fast Scintillation Cognitive Detector',
      'Sub-picosecond Timestamping Ledger'
    ]
  }
];

export const INITIAL_PROJECTS: EngineeringProject[] = [
  {
    id: 'ENG-101',
    code: 'TURB-HYDR-07',
    title: 'Plant 7 High-Efficiency Resonant Hydro-Turbine Twin',
    stage: 'Virtual FAT',
    progress: 82,
    assignedTeam: 'KAX Mechanical & 0xSCADA Guild',
    gateStatus: 'Passed',
    leadAgent: 'Agent-Engineer-42',
    twinHealth: 98.4
  },
  {
    id: 'ENG-102',
    code: 'SOLAR-SAIL-X',
    title: 'Holographic Phase-Modulated Solar Sail Array',
    stage: 'CAD/Twin Modeling',
    progress: 58,
    assignedTeam: 'Space Frontier Systems & Materials Lab',
    gateStatus: 'Under Audit',
    leadAgent: 'Scientist-Astrophysics-03',
    twinHealth: 92.1
  },
  {
    id: 'ENG-103',
    code: 'CAMPUS-COMM-NET',
    title: 'Space Child University Low-Latency Resonance Relay',
    stage: 'Certified Release',
    progress: 100,
    assignedTeam: 'Civic Systems & Network Architecture',
    gateStatus: 'Passed',
    leadAgent: 'Agent-Arch-Net',
    twinHealth: 99.9
  },
  {
    id: 'ENG-104',
    code: 'BIO-DOME-REGEN',
    title: 'Mountain Agricultural Life-Support Closed Cycle',
    stage: 'BOM & Procurement',
    progress: 41,
    assignedTeam: '0xSCADA Agri-Biome Unit',
    gateStatus: 'Pending Review',
    leadAgent: 'Resident Botanist Maya',
    twinHealth: 88.7
  }
];

export const INITIAL_EVENTS: CognitiveMemoryEvent[] = [
  {
    id: 'EVT-8891',
    timestamp: 'Just now',
    actor: 'Scientist-09',
    actorType: 'Scientist Agent',
    region: 'Kannaka Crystal Resonance Lab',
    action: 'Diffraction scan completed on Chiral Resonant Beryl sample CRY-001',
    beliefDelta: 'Updated lattice resonance hypothesis: chirality boosts harmonic coupling by 14.2%',
    resonanceImpact: +0.28,
    evidenceHash: '0x4f8a...e12d'
  },
  {
    id: 'EVT-8890',
    timestamp: '2m ago',
    actor: 'Resident Elena & Kute Explorer',
    actorType: 'Human Resident',
    region: 'Engineering City',
    action: 'Executed Virtual FAT Step 4 for Hydro-Turbine simulation #TURB-HYDR-07',
    beliefDelta: 'Confirmed vibration damping operates within 0.05mm tolerance under peak surge',
    resonanceImpact: +0.45,
    evidenceHash: '0x99a1...bb42'
  },
  {
    id: 'EVT-8889',
    timestamp: '5m ago',
    actor: '0xSCADA Plant Supervisor',
    actorType: 'Autonomous Node',
    region: '0xSCADA Industrial Country',
    action: 'Automated wage and credit reconciliation batch #104 settled with 0 anomalies',
    beliefDelta: 'Reinforced trust score across 12 industrial contractor nodes',
    resonanceImpact: +0.15,
    evidenceHash: '0x12c4...77e9'
  },
  {
    id: 'EVT-8888',
    timestamp: '9m ago',
    actor: 'Dr. Aris Thorne',
    actorType: 'Human Resident',
    region: 'Space Child University',
    action: 'Delivered lecture: "Wave Interference Fields as Persistent Associative Media"',
    beliefDelta: 'Enrolled 48 student agents in the Practical Harmonic Mathematics lab',
    resonanceImpact: +0.33,
    evidenceHash: '0xfa33...001c'
  },
  {
    id: 'EVT-8887',
    timestamp: '14m ago',
    actor: 'Probe Pilot KAX-IX',
    actorType: 'Industrial Pilot',
    region: 'Space Frontier & Moonport',
    action: 'Synchronized lunar transit beacon with Earth harmonic baseline',
    beliefDelta: 'Confirmed orbital drift compensation algorithm reduces energy consumption by 8.4%',
    resonanceImpact: +0.22,
    evidenceHash: '0x7b21...cc55'
  }
];