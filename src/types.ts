export type WorldRegionId = 
  | 'engineering-city'
  | 'crystal-lab'
  | 'space-child-university'
  | 'scada-industrial'
  | 'space-frontier'
  | 'observatory'
  | 'emergent-institutions';

export interface WorldRegion {
  id: WorldRegionId;
  name: string;
  tagline: string;
  category: 'Engineering' | 'Science' | 'Education' | 'Industry' | 'Frontier' | 'Culture';
  coordinates: [number, number, number];
  color: string;
  accentColor: string;
  description: string;
  keyFeatures: string[];
  activeAgentsCount: number;
  currentActivity: string;
  resonanceFrequency: number; // in Hz
  harmonicPhase: number;
}

export interface CrystalSample {
  id: string;
  name: string;
  formula: string;
  structure: 'Hexagonal' | 'Cubic' | 'Tetragonal' | 'Chiral Resonance' | 'Super-Harmonic';
  purity: number; // 0..100%
  baseFrequency: number; // Hz
  harmonicOrders: number[];
  discoveredBy: string;
  provenanceTimestamp: string;
  diffractionPattern: number[];
  applications: string[];
}

export interface EngineeringProject {
  id: string;
  code: string;
  title: string;
  stage: 'Requirements' | 'CAD/Twin Modeling' | 'BOM & Procurement' | 'Virtual FAT' | 'Certified Release';
  progress: number;
  assignedTeam: string;
  gateStatus: 'Passed' | 'Under Audit' | 'Pending Review';
  leadAgent: string;
  twinHealth: number;
}

export interface CognitiveMemoryEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorType: 'Human Resident' | 'Scientist Agent' | 'Kute Explorer' | 'Industrial Pilot' | 'Autonomous Node';
  region: string;
  action: string;
  beliefDelta: string;
  resonanceImpact: number;
  evidenceHash: string;
}

export interface AudioSettings {
  muted: boolean;
  volume: number;
  frequency: number;
  chiralHarmonics: boolean;
}