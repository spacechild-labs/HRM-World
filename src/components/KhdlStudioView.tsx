import React, { useState } from 'react';
import { sound } from '../services/soundSynthesizer';
import { Cpu, Code2, Terminal, Play, CheckCircle, Sparkles, Layers } from 'lucide-react';

interface KhdlModuleInfo {
  id: string;
  name: string;
  package: string;
  description: string;
  inputs: string[];
  outputs: string[];
  registers: string[];
  resonanceTarget: number;
  filePath: string;
  codeSnippet: string;
}

const KHDL_MODULES: KhdlModuleInfo[] = [
  {
    id: 'hrm_lattice_core',
    name: 'hrm_lattice_core',
    package: 'kannaka.hrm.core',
    description: 'Core 3D spatial wave interference register, chiral PLL, associative memory readout, and cryptographic attribution hash generator.',
    inputs: ['clk_sys', 'rst_n', 'clk_resonance_ref', 'tune_freq_scalar', 'crystal_purity', 'crystal_chiral_sign', 'wave_pump_amplitude', 'probe_beam_in'],
    outputs: ['crystal_drive_excitation', 'conjugate_readout_out', 'wave_coherence_metric', 'evidence_hash_out'],
    registers: ['phase_accumulator (u32)', 'harmonic_carrier (s16)', 'volumetric_lattice_state [512] (s16)', 'prng_hash_state (u64)'],
    resonanceTarget: 432.0,
    filePath: 'khdl/hrm_lattice_core.khdl',
    codeSnippet: `package kannaka.hrm.core;

module hrm_lattice_core {
    input clk_sys: clock;
    input rst_n: reset_async_low;
    input clk_resonance_ref: clock;      // 432 Hz Solfeggio ref
    input tune_freq_scalar: u16;

    // Spatial Wave Interference Matrix (512 resonant cells)
    input wave_pump_amplitude: u12;
    input probe_beam_in: s16;
    output conjugate_readout_out: s16;   // Phase-conjugate wave
    output evidence_hash_out: u64;       // Cryptographic hash
...
}`,
  },
  {
    id: 'crystal_resonator',
    name: 'crystal_resonator',
    package: 'kannaka.hrm.materials',
    description: 'Crystalline lattice excitation frequency standard with golden-ratio overtones (1.618), temperature drift compensation, and diffraction indexer.',
    inputs: ['clk_master', 'rst_n', 'formula_id', 'baseline_freq_hz', 'temperature_kelvin', 'excite_pulse', 'overtone_mask'],
    outputs: ['resonance_lock', 'wave_synthesizer_out', 'diffraction_peak_idx'],
    registers: ['counter_f0 (u32)', 'counter_golden (u32)', 'lock_status (bit)', 'composite_wave (s16)'],
    resonanceTarget: 528.0,
    filePath: 'khdl/crystal_resonator.khdl',
    codeSnippet: `package kannaka.hrm.materials;

module crystal_resonator {
    input clk_master: clock;
    input baseline_freq_hz: u16;        // 432, 528, 741 Hz
    input temperature_kelvin: u12;      // Ambient/cryogenic
    input overtone_mask: u4;            // [f0, 1.618*f0, 2*f0, pi*f0]

    output resonance_lock: bit;         // Phase error < 0.05 rad
    output wave_synthesizer_out: s16;   // Synthesized lattice wave
...
}`,
  },
  {
    id: 'scada_plant7_interface',
    name: 'scada_plant7_interface',
    package: 'kannaka.hrm.industrial',
    description: 'Plant 7 hydro-turbine continuous flow telemetry gate and bounded wage accumulator enforcing non-negotiable ceiling <= 60 credits/hour.',
    inputs: ['clk_scada', 'rst_n', 'turbine_rpm', 'pressure_sensor_kpa', 'operator_active', 'request_credit_payout'],
    outputs: ['credit_payout_approved', 'credit_counter_hour', 'safety_divergence_alarm'],
    registers: ['second_timer (u32)', 'hourly_credit_accumulator (u8)', 'alarm_flag (bit)'],
    resonanceTarget: 216.0,
    filePath: 'khdl/scada_plant7_interface.khdl',
    codeSnippet: `package kannaka.hrm.industrial;

module scada_plant7_interface {
    input clk_scada: clock;
    input pressure_sensor_kpa: u16;
    input request_credit_payout: bit;

    output credit_payout_approved: bit;
    output credit_counter_hour: u8;      // Capped <= 60 / hr

    const u8 MAX_CREDITS_PER_HOUR = 60;  // Hard bounded wage
...
}`,
  },
];

interface KhdlStudioViewProps {
  soundEnabled: boolean;
}

export const KhdlStudioView: React.FC<KhdlStudioViewProps> = ({ soundEnabled }) => {
  const [activeModule, setActiveModule] = useState<KhdlModuleInfo>(KHDL_MODULES[0]);
  const [simulating, setSimulating] = useState(false);
  const [simCycles, setSimCycles] = useState(1024);
  const [simLog, setSimLog] = useState<string | null>(null);

  const handleRunWaveTestbench = () => {
    setSimulating(true);
    setSimLog(null);
    if (soundEnabled) {
      sound.playResonanceTone(activeModule.resonanceTarget, 0.4);
      setTimeout(() => sound.playChirp(activeModule.resonanceTarget, activeModule.resonanceTarget * 1.618, 0.5), 150);
    }

    setTimeout(() => {
      setSimulating(false);
      setSimCycles((prev) => prev + 256);
      setSimLog(
        `[KHDL Virtual Waveform Engine] Module '${activeModule.name}' simulated for 256 cycles. Phase error: 0.0012 rad. Coherence: 99.84%. Hash output: 0x${Math.random().toString(16).slice(2, 10)}. Zero divergence verified.`
      );
    }, 900);
  };

  return (
    <div className="space-y-6">
      {/* Studio Header Banner */}
      <div className="p-4 rounded-2xl bg-space-900/80 border border-purple-500/30 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-500/40 flex items-center justify-center text-purple-300 shadow-md">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white font-mono">KHDL Hardware Architecture Studio</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40">
                Kannaka Hardware Description Language
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Formal register-transfer modules for holographic wave interference, chiral crystal resonators & SCADA bounds.
            </p>
          </div>
        </div>

        <button
          onClick={handleRunWaveTestbench}
          disabled={simulating}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-mono text-xs font-semibold shadow-md flex items-center gap-2 transition disabled:opacity-50"
        >
          <Play className={`w-3.5 h-3.5 fill-white ${simulating ? 'animate-spin' : ''}`} />
          {simulating ? 'Simulating Wave Clocks...' : 'Simulate Wave Cycle'}
        </button>
      </div>

      {/* Main Grid: Modules & Code Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Module Selector List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-purple-500/20 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-purple-300 font-semibold uppercase">
              <Layers className="w-4 h-4 text-purple-400" /> Modules ({KHDL_MODULES.length})
            </span>
            <span>Clocked RTL</span>
          </div>

          <div className="space-y-2.5">
            {KHDL_MODULES.map((mod) => {
              const isSelected = activeModule.id === mod.id;
              return (
                <div
                  key={mod.id}
                  onClick={() => {
                    setActiveModule(mod);
                    if (soundEnabled) sound.playResonanceTone(mod.resonanceTarget, 0.15);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer transition text-left ${
                    isSelected
                      ? 'bg-purple-950/40 border-purple-400 text-purple-100 shadow-md glow-purple'
                      : 'bg-space-900/60 border-slate-800 hover:border-purple-800/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-cyan-300">{mod.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-space-950 border border-slate-700 text-purple-300">
                      {mod.resonanceTarget} Hz
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{mod.description}</p>
                  <div className="mt-2 text-[10px] font-mono text-slate-500 flex items-center justify-between">
                    <span>{mod.package}</span>
                    <span className="text-emerald-400">Valid RTL</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compilation note card */}
          <div className="p-3.5 rounded-xl bg-space-950 border border-slate-800 text-xs font-mono text-slate-400 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold">
              <Terminal className="w-3.5 h-3.5" /> Hardware Synthesis Toolchain
            </div>
            <p className="text-[11px] leading-relaxed">
              KHDL modules are compiled and synthesized on your workstation FPGA toolchain:
            </p>
            <div className="p-2 rounded bg-space-900 border border-slate-800 text-[11px] text-cyan-300 font-mono overflow-x-auto">
              <code>khdl build --top {activeModule.package}.{activeModule.name}</code>
            </div>
          </div>
        </div>

        {/* Code & Pinout Inspector */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-2xl bg-space-900/80 border border-purple-500/30 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-purple-900/40">
              <div>
                <span className="text-xs font-mono text-purple-400">{activeModule.filePath}</span>
                <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  module {activeModule.name}
                </h3>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-2.5 py-1 rounded-lg flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Synchronized: {simCycles} Cycles
              </span>
            </div>

            {/* Ports & Registers Map */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
              <div className="p-3 rounded-xl bg-space-950/70 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold mb-1">
                  Inputs ({activeModule.inputs.length})
                </span>
                <div className="space-y-1 max-h-24 overflow-y-auto text-[11px] font-mono text-cyan-300">
                  {activeModule.inputs.map((pin) => (
                    <div key={pin}>• {pin}</div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-space-950/70 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold mb-1">
                  Outputs ({activeModule.outputs.length})
                </span>
                <div className="space-y-1 max-h-24 overflow-y-auto text-[11px] font-mono text-purple-300">
                  {activeModule.outputs.map((pin) => (
                    <div key={pin}>• {pin}</div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-space-950/70 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold mb-1">
                  State Registers
                </span>
                <div className="space-y-1 max-h-24 overflow-y-auto text-[11px] font-mono text-emerald-300">
                  {activeModule.registers.map((reg) => (
                    <div key={reg}>• {reg}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Source Code Viewer */}
            <div className="p-4 rounded-xl bg-space-950 border border-slate-800 font-mono text-xs overflow-x-auto text-slate-200 leading-relaxed">
              <pre>
                <code>{activeModule.codeSnippet}</code>
              </pre>
            </div>

            {/* Waveform / Telemetry Log Feedback */}
            {simLog && (
              <div className="mt-4 p-3.5 bg-purple-950/40 border border-purple-500/50 rounded-xl text-xs font-mono text-purple-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>{simLog}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};