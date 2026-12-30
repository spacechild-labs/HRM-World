import React, { useState, useEffect } from 'react';
import { sound } from '../services/soundSynthesizer';
import { Factory, Zap, ShieldCheck, RefreshCw, Gauge } from './icons';

interface ScadaNode {
  id: string;
  name: string;
  type: 'Continuous Flow' | 'Turbine Generator' | 'Hydro Pumping' | 'Grid Synchronizer';
  status: 'Nominal' | 'Synchronizing' | 'Audit Loop' | 'Maintenance';
  pressureBar: number;
  outputMW: number;
  efficiency: number;
  lastReconciled: string;
}

const INITIAL_NODES: ScadaNode[] = [
  {
    id: 'NODE-P7-01',
    name: 'Plant 7 Alpha Hydro-Turbine Array',
    type: 'Turbine Generator',
    status: 'Nominal',
    pressureBar: 14.8,
    outputMW: 42.6,
    efficiency: 98.4,
    lastReconciled: '0.4s ago',
  },
  {
    id: 'NODE-P7-02',
    name: '0xSCADA Continuous Catalytic Loop',
    type: 'Continuous Flow',
    status: 'Nominal',
    pressureBar: 28.2,
    outputMW: 18.2,
    efficiency: 97.1,
    lastReconciled: '1.2s ago',
  },
  {
    id: 'NODE-P7-03',
    name: 'Sub-surface Reservoir Pump Station',
    type: 'Hydro Pumping',
    status: 'Synchronizing',
    pressureBar: 9.4,
    outputMW: 8.9,
    efficiency: 94.8,
    lastReconciled: '2.5s ago',
  },
  {
    id: 'NODE-P7-04',
    name: 'Harmonic Grid Phase Frequency Balancer',
    type: 'Grid Synchronizer',
    status: 'Nominal',
    pressureBar: 1.02,
    outputMW: 64.0,
    efficiency: 99.7,
    lastReconciled: '0.1s ago',
  },
];

interface ScadaIndustrialViewProps {
  soundEnabled: boolean;
}

export const ScadaIndustrialView: React.FC<ScadaIndustrialViewProps> = ({ soundEnabled }) => {
  const [nodes, setNodes] = useState<ScadaNode[]>(INITIAL_NODES);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(INITIAL_NODES[0].id);
  const [wageBatchId, setWageBatchId] = useState(108);
  const [isReconciling, setIsReconciling] = useState(false);
  const [auditLog, setAuditLog] = useState<string>(
    'Batch #107 reconciled: 60 play credits/hr distributed across 12 industrial nodes. 0 balance anomalies.'
  );

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0] ?? null;

  // Minor telemetry jitter for live industrial simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setNodes((prev) =>
        prev.map((n) => ({
          ...n,
          pressureBar: +(n.pressureBar + (Math.random() - 0.5) * 0.2).toFixed(2),
          outputMW: +(n.outputMW + (Math.random() - 0.5) * 0.4).toFixed(1),
        }))
      );
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleRunReconciliation = () => {
    setIsReconciling(true);
    if (soundEnabled) {
      sound.playResonanceTone(216, 0.4);
      setTimeout(() => sound.playResonanceTone(432, 0.4), 200);
    }

    setTimeout(() => {
      const nextBatch = wageBatchId + 1;
      setWageBatchId(nextBatch);
      setIsReconciling(false);
      setAuditLog(
        `Batch #${nextBatch} committed: Idempotent wage settlement applied. 60.0 credits/hour per operator. Total: 720 KAX credits issued with cryptographic proof 0x${Math.random().toString(16).slice(2, 10)}.`
      );
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Node Matrix List */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-emerald-500/20">
          <h3 className="text-sm font-semibold text-emerald-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <Factory className="w-4 h-4 text-emerald-400" />
            0xSCADA Plant Telemetry ({nodes.length})
          </h3>
          <span className="text-xs text-slate-400 font-mono">Continuous Flow</span>
        </div>

        <div className="space-y-2.5">
          {nodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            return (
              <div
                key={node.id}
                onClick={() => {
                  setSelectedNodeId(node.id);
                  if (soundEnabled) sound.playResonanceTone(216, 0.2);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition text-left ${
                  isSelected
                    ? 'bg-emerald-950/40 border-emerald-400 text-emerald-100 shadow-md'
                    : 'bg-space-900/60 border-slate-800 hover:border-emerald-800/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono font-bold text-emerald-400">{node.id}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-900/40 border border-emerald-500/30 text-emerald-300">
                    {node.status}
                  </span>
                </div>
                <div className="font-semibold text-sm text-white">{node.name}</div>
                <div className="text-xs text-slate-400 font-mono mt-1 flex items-center justify-between">
                  <span>Power: <strong className="text-cyan-300">{node.outputMW} MW</strong></span>
                  <span>Pressure: <strong className="text-amber-300">{node.pressureBar} bar</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail & Credit/Wage Reconciliation */}
      <div className="lg:col-span-7 space-y-5">
        {selectedNode ? (
          <div className="p-5 rounded-2xl bg-space-900/80 border border-emerald-500/30 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-emerald-900/40">
              <div>
                <span className="text-xs font-mono text-emerald-400">{selectedNode.id} • {selectedNode.type}</span>
                <h2 className="text-xl font-bold text-white mt-0.5">{selectedNode.name}</h2>
                <div className="text-xs text-slate-400 font-mono mt-0.5">Authoritative 0xSCADA State Controller</div>
              </div>

              <button
                onClick={handleRunReconciliation}
                disabled={isReconciling}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono text-xs font-semibold shadow-md flex items-center gap-1.5 transition disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isReconciling ? 'animate-spin' : ''}`} />
                {isReconciling ? 'Settling Ledger...' : 'Run Credit Reconciliation'}
              </button>
            </div>

            {/* Telemetry Gauges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-4">
              <div className="p-3.5 rounded-xl bg-space-950/70 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                  <span>Output Generation</span>
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">{selectedNode.outputMW} MW</div>
                <span className="text-[10px] text-slate-400 font-mono">Grid Base Synchronized</span>
              </div>

              <div className="p-3.5 rounded-xl bg-space-950/70 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                  <span>Lattice Pressure</span>
                  <Gauge className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-amber-300 mt-1">{selectedNode.pressureBar} bar</div>
                <span className="text-[10px] text-slate-400 font-mono">Steady hydro-pneumatic</span>
              </div>

              <div className="p-3.5 rounded-xl bg-space-950/70 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                  <span>Thermal Efficiency</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-emerald-300 mt-1">{selectedNode.efficiency}%</div>
                <span className="text-[10px] text-slate-400 font-mono">Zero energy divergence</span>
              </div>
            </div>

            {/* Bounded Wage & Economic Safety Audit */}
            <div className="mt-5 p-4 rounded-xl bg-space-950 border border-emerald-900/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-emerald-300 uppercase flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Bounded Wage & Resource Reconciliation Engine
                </span>
                <span className="text-[10px] font-mono text-slate-400">Rule: 60 credits/hr maximum</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                {auditLog}
              </p>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-space-900/40 border border-slate-800 text-center text-slate-400 font-mono text-xs">
            No active 0xSCADA telemetry node selected.
          </div>
        )}
      </div>
    </div>
  );
};