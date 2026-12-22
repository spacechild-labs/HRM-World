import React, { useState } from 'react';
import { CognitiveMemoryEvent } from '../types';
import { sound } from '../services/soundSynthesizer';
import { Brain, Search, Hash, Sparkles } from 'lucide-react';

interface CognitiveLedgerViewProps {
  events: CognitiveMemoryEvent[];
  soundEnabled: boolean;
}

export const CognitiveLedgerView: React.FC<CognitiveLedgerViewProps> = ({ events, soundEnabled }) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((e) => {
    const matchesFilter = filterType === 'All' || e.actorType === filterType;
    const matchesSearch =
      e.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.beliefDelta.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Header & Filter Controls */}
      <div className="p-4 rounded-2xl bg-space-900/80 border border-cyan-500/30 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white font-mono">Cognitive Resonance & Memory Ledger</h3>
            <p className="text-[11px] text-slate-400">Verifiable beliefs, transactional state rehydration & wave associative memory.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter actions or actors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-space-950 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-space-950 border border-slate-700 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-cyan-400 font-mono"
          >
            <option value="All">All Entities</option>
            <option value="Human Resident">Human Residents</option>
            <option value="Scientist Agent">Scientist Agents</option>
            <option value="Autonomous Node">Autonomous Nodes</option>
            <option value="Industrial Pilot">Industrial Pilots</option>
          </select>
        </div>
      </div>

      {/* Memory Events Stream */}
      <div className="space-y-2.5">
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            onClick={() => {
              if (soundEnabled) sound.playResonanceTone(528, 0.15);
            }}
            className="p-4 rounded-xl bg-space-900/60 border border-slate-800/80 hover:border-cyan-500/40 transition flex flex-col md:flex-row md:items-center justify-between gap-3 text-left"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-400">{evt.actor}</span>
                <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
                  {evt.actorType}
                </span>
                <span className="text-slate-500 text-xs">•</span>
                <span className="text-[11px] text-slate-400 font-mono">{evt.region}</span>
              </div>
              <p className="text-xs text-slate-200 font-medium">{evt.action}</p>
              <p className="text-[11px] text-slate-400 italic">
                <strong className="text-purple-300 not-italic font-mono">Belief Delta:</strong> {evt.beliefDelta}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-space-950 border border-slate-800 text-emerald-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                Resonance: {evt.resonanceImpact > 0 ? `+${evt.resonanceImpact}` : evt.resonanceImpact}
              </span>
              <span className="text-[11px] font-mono text-slate-400 bg-space-950 px-2.5 py-1 rounded border border-slate-800 flex items-center gap-1">
                <Hash className="w-3 h-3 text-cyan-400" />
                {evt.evidenceHash}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};