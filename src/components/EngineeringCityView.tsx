import React, { useState } from 'react';
import { EngineeringProject } from '../types';
import { sound } from '../services/soundSynthesizer';
import { Cpu, CheckCircle2, AlertTriangle, Clock, Play, Plus, Layers } from './icons';

interface EngineeringCityViewProps {
  projects: EngineeringProject[];
  onAddProject: (project: EngineeringProject) => void;
  soundEnabled: boolean;
}

export const EngineeringCityView: React.FC<EngineeringCityViewProps> = ({
  projects,
  onAddProject,
  soundEnabled,
}) => {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(projects[0] ?? null);
  const [simulatingFAT, setSimulatingFAT] = useState(false);
  const [fatOutput, setFatOutput] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [team, setTeam] = useState('KAX Mechanical & 0xSCADA Guild');
  const [leadAgent, setLeadAgent] = useState('Agent-Engineer-77');

  const handleRunVirtualFAT = (proj: EngineeringProject) => {
    setSimulatingFAT(true);
    setFatOutput(null);

    if (soundEnabled) {
      sound.playResonanceTone(528, 0.4);
      setTimeout(() => sound.playResonanceTone(660, 0.6), 250);
    }

    setTimeout(() => {
      setSimulatingFAT(false);
      setFatOutput(`[FAT-RUN SUCCESS] Project ${proj.code} passed 10,000 continuous cycle stress vectors. Zero harmonic drift detected. Digital twin telemetry locked to authoritative state.`);
    }, 1500);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newProject: EngineeringProject = {
      id: `ENG-${projects.length + 105}`,
      code: code || `KAX-${Math.floor(Math.random() * 900 + 100)}`,
      title,
      stage: 'CAD/Twin Modeling',
      progress: 25,
      assignedTeam: team,
      gateStatus: 'Under Audit',
      leadAgent,
      twinHealth: 96.5,
    };

    onAddProject(newProject);
    setSelectedProject(newProject);
    setTitle('');
    setCode('');

    if (soundEnabled) {
      sound.playHarmonicChord(528, [1, 1.25, 1.5]);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: Project Selector & Gateway */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
          <h3 className="text-sm font-semibold text-purple-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" />
            Engineering Missions ({projects.length})
          </h3>
          <span className="text-xs text-slate-400 font-mono">Scoped Gateway</span>
        </div>

        <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          {projects.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-800 text-center text-xs text-slate-500 font-mono">
              No active engineering missions. Commission one below.
            </div>
          ) : (
            projects.map((proj) => {
              const isSelected = selectedProject?.id === proj.id;
              return (
              <div
                key={proj.id}
                onClick={() => {
                  setSelectedProject(proj);
                  if (soundEnabled) sound.playResonanceTone(440, 0.2);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition text-left ${
                  isSelected
                    ? 'bg-purple-950/40 border-purple-400 text-purple-100 shadow-lg glow-purple'
                    : 'bg-space-900/60 border-slate-800 hover:border-purple-800/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-purple-400">{proj.code}</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      proj.gateStatus === 'Passed'
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                        : proj.gateStatus === 'Under Audit'
                        ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    {proj.gateStatus}
                  </span>
                </div>
                <div className="font-semibold text-sm text-white line-clamp-1">{proj.title}</div>
                <div className="text-xs text-slate-400 font-mono mt-1 flex items-center justify-between">
                  <span>{proj.stage}</span>
                  <span className="text-cyan-300 font-bold">{proj.progress}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${proj.progress}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
        </div>
      </div>

      {/* Right Column: Mission Control & Digital Twin Telemetry */}
      <div className="lg:col-span-7 space-y-5">
        {selectedProject ? (
          <div className="p-5 rounded-2xl bg-space-900/80 border border-purple-500/30 backdrop-blur-md relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-purple-900/40">
              <div>
                <div className="text-xs font-mono text-purple-400 tracking-wider">PROJECT LIFECYCLE CONTRACT</div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  {selectedProject.title}
                </h2>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Assigned Team: <span className="text-purple-300">{selectedProject.assignedTeam}</span> • Lead: <span className="text-cyan-300">{selectedProject.leadAgent}</span>
                </div>
              </div>

              <button
                onClick={() => handleRunVirtualFAT(selectedProject)}
                disabled={simulatingFAT}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-semibold shadow-md flex items-center gap-2 transition disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {simulatingFAT ? 'Simulating FAT Steps...' : 'Execute Virtual FAT'}
              </button>
            </div>

            {/* Lifecycle Gates Step Progression */}
            <div className="mt-4">
              <span className="text-xs font-mono text-slate-400 block mb-2">Stage Acceptance Pipeline</span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs font-mono">
                {[
                  'Requirements',
                  'CAD/Twin Modeling',
                  'BOM & Procurement',
                  'Virtual FAT',
                  'Certified Release'
                ].map((step, idx) => {
                  const stages = [
                    'Requirements',
                    'CAD/Twin Modeling',
                    'BOM & Procurement',
                    'Virtual FAT',
                    'Certified Release'
                  ];
                  const currentIndex = stages.indexOf(selectedProject.stage);
                  const isPast = idx < currentIndex;
                  const isCurrent = idx === currentIndex;

                  return (
                    <div
                      key={step}
                      className={`p-2 rounded-lg border flex flex-col items-center justify-center gap-1 ${
                        isCurrent
                          ? 'bg-purple-900/50 border-purple-400 text-purple-200'
                          : isPast
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                          : 'bg-space-950 border-slate-800 text-slate-500'
                      }`}
                    >
                      {isPast ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isCurrent ? (
                        <Clock className="w-4 h-4 text-purple-300 animate-spin" />
                      ) : (
                        <Layers className="w-4 h-4 text-slate-600" />
                      )}
                      <span className="text-[10px] leading-tight">{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Twin Metrics & FAT Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-space-950/80 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-slate-400 block mb-1">Digital Twin Simulation Health</span>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold font-mono text-emerald-400">{selectedProject.twinHealth}%</span>
                  <span className="text-xs text-slate-400">Zero divergence with 0xSCADA physics models.</span>
                </div>
              </div>

              <div className="bg-space-950/80 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-slate-400 block mb-1">Traceability & Gate Status</span>
                <div className="flex items-center gap-2">
                  {selectedProject.gateStatus === 'Passed' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                  )}
                  <span className="text-sm font-semibold text-white">{selectedProject.gateStatus}</span>
                </div>
              </div>
            </div>

            {fatOutput && (
              <div className="mt-4 p-3 bg-emerald-950/40 border border-emerald-500/50 rounded-xl text-xs font-mono text-emerald-200">
                {fatOutput}
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-space-900/40 border border-slate-800 text-center text-slate-400 font-mono text-xs">
            Select an engineering mission from the left or commission a new mission below.
          </div>
        )}

        {/* Create / Commission New Mission */}
        <div className="p-5 rounded-2xl bg-space-900/60 border border-slate-800">
          <h3 className="text-sm font-semibold text-slate-200 font-mono uppercase tracking-wider flex items-center gap-2 mb-3">
            <Plus className="w-4 h-4 text-purple-400" />
            Commission New Resident Engineering Mission
          </h3>
          <form onSubmit={handleCreateProject} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block text-slate-400 font-mono mb-1">Mission Title</label>
              <input
                type="text"
                placeholder="e.g. Sub-Orbital Resonance Thruster"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-400"
                required
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono mb-1">Project Code</label>
              <input
                type="text"
                placeholder="e.g. THRUST-RES-01"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono mb-1">Engineering Guild / Team</label>
              <input
                type="text"
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono mb-1">Lead Resident/Agent</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={leadAgent}
                  onChange={(e) => setLeadAgent(e.target.value)}
                  className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 font-mono font-semibold text-white rounded-lg transition whitespace-nowrap"
                >
                  Commission
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};