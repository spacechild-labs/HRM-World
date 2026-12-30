import React, { useState, useEffect } from 'react';
import { CrystalSample } from '../types';
import { sound } from '../services/soundSynthesizer';
import { Sparkles, Activity, ShieldCheck, Plus, Radio, Layers } from 'lucide-react';

interface CrystalLabViewProps {
  crystals: CrystalSample[];
  onAddCrystal: (crystal: CrystalSample) => void;
  soundEnabled: boolean;
}

const DEFAULT_CRYSTAL: CrystalSample = {
  id: 'CRY-000',
  name: 'Standard Crystalline Quartz',
  formula: 'SiO₂::Ψ₀',
  structure: 'Hexagonal',
  purity: 99.0,
  baseFrequency: 432.0,
  harmonicOrders: [1.0, 1.618, 2.0],
  discoveredBy: 'Kannaka Baseline Registry',
  provenanceTimestamp: '2026-01-01 00:00:00 UTC',
  diffractionPattern: [10, 30, 80, 150, 90, 30, 10],
  applications: ['Baseline Lattice Standard', 'Harmonic Calibration'],
};

export const CrystalLabView: React.FC<CrystalLabViewProps> = ({
  crystals,
  onAddCrystal,
  soundEnabled,
}) => {
  const [selectedCrystal, setSelectedCrystal] = useState<CrystalSample | null>(
    crystals[0] ?? DEFAULT_CRYSTAL
  );
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [newName, setNewName] = useState('');
  const [newFormula, setNewFormula] = useState('');
  const [newStructure, setNewStructure] = useState<CrystalSample['structure']>('Chiral Resonance');
  const [newFreq, setNewFreq] = useState(432);

  // Sync selection if current selected crystal was removed or list updated
  useEffect(() => {
    if (!selectedCrystal && crystals.length > 0) {
      setSelectedCrystal(crystals[0]);
    }
  }, [crystals, selectedCrystal]);

  const handleExciteResonance = (c: CrystalSample) => {
    if (soundEnabled) {
      sound.playHarmonicChord(c.baseFrequency, c.harmonicOrders.slice(0, 4));
    }
  };

  const handleSynthesizeNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    setIsSynthesizing(true);
    if (soundEnabled) {
      sound.playChirp(200, 880, 0.8);
    }

    setTimeout(() => {
      const generated: CrystalSample = {
        id: `CRY-00${crystals.length + 1}`,
        name: newName.trim(),
        formula: newFormula.trim() || 'KAX-Ψ₂O₃',
        structure: newStructure,
        purity: parseFloat((97.5 + Math.random() * 2.4).toFixed(1)),
        baseFrequency: Number(newFreq) || 432,
        harmonicOrders: [1.0, 1.414, 2.0, 2.828],
        discoveredBy: 'Space Child Resident & Scientist Agent',
        provenanceTimestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        diffractionPattern: [14, 40, 85, 160, 110, 45, 12],
        applications: [
          'Holographic Memory Matrix Substrate',
          'Wave Resonance Coupling',
          'Quantum Clock Attestation'
        ]
      };

      onAddCrystal(generated);
      setSelectedCrystal(generated);
      setIsSynthesizing(false);
      setNewName('');
      setNewFormula('');
    }, 1000);
  };

  const activeCrystal = selectedCrystal ?? (crystals[0] ?? DEFAULT_CRYSTAL);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left List of Discovered Crystals */}
      <div className="lg:col-span-4 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
          <h3 className="text-sm font-semibold text-cyan-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Verified Primitives ({crystals.length})
          </h3>
          <span className="text-xs text-slate-400 font-mono">Kannaka Registry</span>
        </div>

        <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
          {crystals.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-800 text-center text-xs text-slate-400 font-mono">
              No crystal specimens registered yet. Grow one below.
            </div>
          ) : (
            crystals.map((c) => {
              const isSelected = activeCrystal.id === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => {
                    setSelectedCrystal(c);
                    handleExciteResonance(c);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer transition text-left ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-400 text-cyan-100 shadow-md glow-cyan'
                      : 'bg-space-900/60 border-slate-800 hover:border-cyan-800/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-400">{c.id}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-900/40 text-cyan-300 border border-cyan-700/40">
                      {c.baseFrequency} Hz
                    </span>
                  </div>
                  <div className="font-medium text-sm mt-1 text-white">{c.name}</div>
                  <div className="text-xs font-mono text-slate-400 mt-0.5">{c.formula} • {c.structure}</div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                    <span>Purity: <strong className="text-emerald-400">{c.purity}%</strong></span>
                    <span className="text-[10px] text-slate-500 truncate max-w-[140px]">{c.discoveredBy}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Middle & Right: Selected Crystal Spectrogram & Synthesis */}
      <div className="lg:col-span-8 space-y-5">
        <div className="p-5 rounded-2xl bg-space-900/80 border border-cyan-500/30 backdrop-blur-md relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-cyan-900/40">
            <div>
              <div className="text-xs font-mono text-cyan-400 tracking-wider">SELECTED SPECIMEN</div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                {activeCrystal.name}
                <span className="text-xs px-2 py-0.5 font-mono bg-purple-950/70 border border-purple-500/40 text-purple-300 rounded-md">
                  {activeCrystal.structure}
                </span>
              </h2>
            </div>
            <button
              onClick={() => handleExciteResonance(activeCrystal)}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-mono text-xs font-semibold shadow-md hover:brightness-110 flex items-center gap-1.5 transition"
            >
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              Excite Acoustic Resonance
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-space-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 block">Chemical / Lattice Formula</span>
              <span className="text-sm font-mono text-cyan-200 font-bold">{activeCrystal.formula}</span>
            </div>
            <div className="bg-space-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 block">Fundamental Resonance</span>
              <span className="text-sm font-mono text-purple-300 font-bold">{activeCrystal.baseFrequency.toFixed(1)} Hz</span>
            </div>
            <div className="bg-space-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 block">Harmonic Orders</span>
              <span className="text-xs font-mono text-emerald-300">{activeCrystal.harmonicOrders.join(' • ')}</span>
            </div>
          </div>

          {/* Interactive Harmonic Diffraction Canvas Visualization */}
          <div className="mt-4 p-4 rounded-xl bg-space-950 border border-cyan-900/50">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Activity className="w-3.5 h-3.5" /> Wave E-002 Diffraction Pattern Spectrogram
              </span>
              <span>λ = {(3e8 / (activeCrystal.baseFrequency * 1e6)).toFixed(2)} mm</span>
            </div>
            <div className="h-28 flex items-end gap-2 px-2 pb-2 bg-gradient-to-t from-cyan-950/20 to-transparent rounded-lg border border-slate-800/80">
              {activeCrystal.diffractionPattern.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    style={{ height: `${Math.min(100, (val / 200) * 100)}%` }}
                    className="w-full rounded-t bg-gradient-to-t from-cyan-600 to-purple-400 transition-all duration-500 shadow-sm"
                  />
                  <span className="text-[9px] font-mono text-slate-500">n={idx + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Applications and Provenance Attestation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <span className="text-xs font-mono text-slate-400 block mb-1.5">Verified Applications</span>
              <ul className="space-y-1">
                {activeCrystal.applications.map((app, i) => (
                  <li key={i} className="text-xs text-slate-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t md:border-t-0 md:border-l md:pl-4 border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Provenance & Timestamp
              </span>
              <p className="text-xs text-slate-300 font-mono">{activeCrystal.provenanceTimestamp}</p>
              <p className="text-xs text-slate-400 mt-1">Discovered by: <span className="text-cyan-300">{activeCrystal.discoveredBy}</span></p>
            </div>
          </div>
        </div>

        {/* Synthesis Chamber Form */}
        <div className="p-5 rounded-2xl bg-space-900/60 border border-slate-800">
          <h3 className="text-sm font-semibold text-slate-200 font-mono uppercase tracking-wider flex items-center gap-2 mb-3">
            <Plus className="w-4 h-4 text-cyan-400" />
            Grow / Synthesize New Resonant Specimen
          </h3>
          <form onSubmit={handleSynthesizeNew} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block text-slate-400 font-mono mb-1">Specimen Name</label>
              <input
                type="text"
                placeholder="e.g. Resonant Topaz"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono mb-1">Formula</label>
              <input
                type="text"
                placeholder="e.g. Al₂SiO₄(F,OH)₂::Ψ"
                value={newFormula}
                onChange={(e) => setNewFormula(e.target.value)}
                className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono mb-1">Lattice Symmetry</label>
              <select
                value={newStructure}
                onChange={(e) => setNewStructure(e.target.value as CrystalSample['structure'])}
                className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Chiral Resonance">Chiral Resonance</option>
                <option value="Super-Harmonic">Super-Harmonic</option>
                <option value="Hexagonal">Hexagonal</option>
                <option value="Tetragonal">Tetragonal</option>
                <option value="Cubic">Cubic</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 font-mono mb-1">Resonance (Hz)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={newFreq}
                  onChange={(e) => setNewFreq(Number(e.target.value))}
                  className="w-full bg-space-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  disabled={isSynthesizing}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 font-mono font-semibold text-white rounded-lg transition disabled:opacity-50 whitespace-nowrap"
                >
                  {isSynthesizing ? 'Synthesizing...' : 'Grow'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};