import React, { useState } from 'react';
import {
  WORLD_REGIONS,
  INITIAL_CRYSTALS,
  INITIAL_PROJECTS,
  INITIAL_EVENTS,
} from './data/mockData';
import { WorldRegion, CrystalSample, EngineeringProject, CognitiveMemoryEvent } from './types';
import { HoloWorld3D } from './components/HoloWorld3D';
import { CrystalLabView } from './components/CrystalLabView';
import { EngineeringCityView } from './components/EngineeringCityView';
import { UniversityView } from './components/UniversityView';
import { ScadaIndustrialView } from './components/ScadaIndustrialView';
import { SpaceFrontierView } from './components/SpaceFrontierView';
import { CognitiveLedgerView } from './components/CognitiveLedgerView';
import { KhdlStudioView } from './components/KhdlStudioView';
import { sound } from './services/soundSynthesizer';
import {
  Globe2,
  Sparkles,
  Cpu,
  GraduationCap,
  Factory,
  Rocket,
  Brain,
  Volume2,
  VolumeX,
  Sliders,
  ChevronRight,
  Layers,
} from 'lucide-react';

type TabView =
  | 'overview'
  | 'crystal-lab'
  | 'engineering-city'
  | 'space-child-university'
  | 'scada-industrial'
  | 'space-frontier'
  | 'khdl-studio'
  | 'cognitive-ledger';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>('overview');
  const [selectedRegion, setSelectedRegion] = useState<WorldRegion | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [baseResonance, setBaseResonance] = useState(432.0); // Natural baseline Hz

  // Data collections with user mutation capabilities
  const [crystals, setCrystals] = useState<CrystalSample[]>(INITIAL_CRYSTALS);
  const [projects, setProjects] = useState<EngineeringProject[]>(INITIAL_PROJECTS);
  const [events, setEvents] = useState<CognitiveMemoryEvent[]>(INITIAL_EVENTS);

  const handleSelectRegion = (region: WorldRegion | null) => {
    setSelectedRegion(region);
    if (region) {
      if (region.id === 'crystal-lab') setActiveTab('crystal-lab');
      else if (region.id === 'engineering-city') setActiveTab('engineering-city');
      else if (region.id === 'space-child-university') setActiveTab('space-child-university');
      else if (region.id === 'scada-industrial') setActiveTab('scada-industrial');
      else if (region.id === 'space-frontier') setActiveTab('space-frontier');
    }
  };

  const handleAddCrystal = (newCrystal: CrystalSample) => {
    setCrystals((prev) => [newCrystal, ...prev]);
    // Log cognitive event
    const newEvent: CognitiveMemoryEvent = {
      id: `EVT-${Math.floor(Math.random() * 8000 + 1000)}`,
      timestamp: 'Just now',
      actor: 'Human Resident & Scientist Agent',
      actorType: 'Scientist Agent',
      region: 'Kannaka Crystal Resonance Lab',
      action: `Synthesized specimen ${newCrystal.name} (${newCrystal.formula}) with fundamental ${newCrystal.baseFrequency} Hz`,
      beliefDelta: `Verified primitive logged to Kannaka Registry at purity ${newCrystal.purity}%`,
      resonanceImpact: +0.35,
      evidenceHash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
    };
    setEvents((prev) => [newEvent, ...prev]);
  };

  const handleAddProject = (newProject: EngineeringProject) => {
    setProjects((prev) => [newProject, ...prev]);
    const newEvent: CognitiveMemoryEvent = {
      id: `EVT-${Math.floor(Math.random() * 8000 + 1000)}`,
      timestamp: 'Just now',
      actor: newProject.leadAgent,
      actorType: 'Industrial Pilot',
      region: 'Engineering City',
      action: `Commissioned engineering mission ${newProject.code}: ${newProject.title}`,
      beliefDelta: 'Established digital twin lifecycle contract and CAD/BOM requirements baseline',
      resonanceImpact: +0.25,
      evidenceHash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
    };
    setEvents((prev) => [newEvent, ...prev]);
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.setVolume(next ? 0.8 : 0);
    if (next) sound.playResonanceTone(baseResonance, 0.4);
  };

  return (
    <div className="min-h-screen bg-space-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Holographic Navigation Bar */}
      <header className="border-b border-cyan-500/20 bg-space-900/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white shadow-lg glow-cyan ring-1 ring-cyan-300/40">
              <Globe2 className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-extrabold tracking-wider text-white">
                  HRM WORLD
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                  Holographic Resonance Medium
                </span>
              </div>
              <p className="text-xs text-slate-400">
                A Realm for Growth, Discovery & Co-existence
              </p>
            </div>
          </div>

          {/* Resonance Tuner & Sound Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-space-950 border border-slate-800 rounded-xl px-3 py-1.5">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-mono text-slate-400">Tuning:</span>
              <input
                type="range"
                min={396}
                max={741}
                step={1}
                value={baseResonance}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setBaseResonance(val);
                  if (soundEnabled) sound.playResonanceTone(val, 0.15);
                }}
                className="w-20 accent-cyan-400 cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-cyan-300">{baseResonance} Hz</span>
            </div>

            <button
              onClick={toggleSound}
              className={`p-2 rounded-xl border transition ${
                soundEnabled
                  ? 'bg-cyan-950/70 border-cyan-500/40 text-cyan-300'
                  : 'bg-space-950 border-slate-800 text-slate-500'
              }`}
              title={soundEnabled ? 'Acoustic Sound Enabled' : 'Muted'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Constellation View Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex overflow-x-auto gap-1 py-1.5 text-xs font-mono border-t border-slate-800/60 scrollbar-none">
          <button
            onClick={() => {
              setActiveTab('overview');
              setSelectedRegion(null);
            }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'overview'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" /> 3D HoloWorld
          </button>

          <button
            onClick={() => setActiveTab('crystal-lab')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'crystal-lab'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Crystal Resonance Lab
          </button>

          <button
            onClick={() => setActiveTab('engineering-city')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'engineering-city'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" /> Engineering City & Twins
          </button>

          <button
            onClick={() => setActiveTab('space-child-university')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'space-child-university'
                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-blue-400" /> Space Child University
          </button>

          <button
            onClick={() => setActiveTab('scada-industrial')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'scada-industrial'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Factory className="w-3.5 h-3.5 text-emerald-400" /> 0xSCADA & Plant 7
          </button>

          <button
            onClick={() => setActiveTab('space-frontier')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'space-frontier'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Rocket className="w-3.5 h-3.5 text-amber-400" /> Moonport & Space Frontier
          </button>

          <button
            onClick={() => setActiveTab('khdl-studio')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'khdl-studio'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" /> KHDL Hardware Studio
          </button>

          <button
            onClick={() => setActiveTab('cognitive-ledger')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'cognitive-ledger'
                ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Brain className="w-3.5 h-3.5 text-pink-400" /> Memory Ledger ({events.length})
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 3D WebGL Hologram World */}
            <HoloWorld3D
              regions={WORLD_REGIONS}
              activeRegion={selectedRegion}
              onSelectRegion={handleSelectRegion}
              soundEnabled={soundEnabled}
              baseResonance={baseResonance}
            />

            {/* Constellation Region Cards Matrix */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" /> Regional Constellation Districts
                </h2>
                <span className="text-xs text-slate-400 font-mono">
                  Interconnected by Holographic Wave Resonance
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {WORLD_REGIONS.map((region) => (
                  <div
                    key={region.id}
                    onClick={() => handleSelectRegion(region)}
                    className="p-4 rounded-2xl bg-space-900/60 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition flex flex-col justify-between group text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
                          style={{
                            borderColor: `${region.color}40`,
                            backgroundColor: `${region.color}15`,
                            color: region.accentColor,
                          }}
                        >
                          {region.category} • {region.resonanceFrequency} Hz
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {region.activeAgentsCount} Active Nodes
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                        {region.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {region.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-cyan-400">
                      <span>{region.currentActivity}</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Live Cognitive Ledger Stream */}
            <div className="pt-2">
              <CognitiveLedgerView events={events.slice(0, 4)} soundEnabled={soundEnabled} />
            </div>
          </div>
        )}

        {activeTab === 'crystal-lab' && (
          <CrystalLabView
            crystals={crystals}
            onAddCrystal={handleAddCrystal}
            soundEnabled={soundEnabled}
          />
        )}

        {activeTab === 'engineering-city' && (
          <EngineeringCityView
            projects={projects}
            onAddProject={handleAddProject}
            soundEnabled={soundEnabled}
          />
        )}

        {activeTab === 'space-child-university' && (
          <UniversityView soundEnabled={soundEnabled} />
        )}

        {activeTab === 'scada-industrial' && (
          <ScadaIndustrialView soundEnabled={soundEnabled} />
        )}

        {activeTab === 'space-frontier' && (
          <SpaceFrontierView soundEnabled={soundEnabled} />
        )}

        {activeTab === 'khdl-studio' && (
          <KhdlStudioView soundEnabled={soundEnabled} />
        )}

        {activeTab === 'cognitive-ledger' && (
          <CognitiveLedgerView events={events} soundEnabled={soundEnabled} />
        )}
      </main>

      {/* Footer / System Status */}
      <footer className="border-t border-slate-800/80 bg-space-950 py-4 text-xs font-mono text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>HRM Lattice Core Synchronized (432 Hz Baseline)</span>
            <span className="text-slate-600">|</span>
            <span>Kannaka Constellation v1.2</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>Space Child University</span>
            <span>0xSCADA Plant 7</span>
            <span>Engineering City</span>
          </div>
        </div>
      </footer>
    </div>
  );
};