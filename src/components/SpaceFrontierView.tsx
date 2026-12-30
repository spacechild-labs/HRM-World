import React, { useState } from 'react';
import { sound } from '../services/soundSynthesizer';
import { Rocket, Radio, Sparkles, Navigation } from './icons';

interface MissionTrajectory {
  id: string;
  name: string;
  destination: 'Lunar South Pole' | 'L2 Lagrange Harmonic Focus' | 'Deep Oort Sensor Grid';
  status: 'In Transit' | 'Orbital Injection' | 'Telemetry Sync';
  deltaV: number; // km/s
  distanceKm: string;
  resonanceLock: number; // Hz
}

const MISSIONS: MissionTrajectory[] = [
  {
    id: 'KAX-IX',
    name: 'Lunar Probe KAX-IX',
    destination: 'Lunar South Pole',
    status: 'Orbital Injection',
    deltaV: 3.84,
    distanceKm: '384,400 km',
    resonanceLock: 741.0,
  },
  {
    id: 'SOLAR-X',
    name: 'Holographic Phase Sail X1',
    destination: 'L2 Lagrange Harmonic Focus',
    status: 'In Transit',
    deltaV: 5.12,
    distanceKm: '1,500,000 km',
    resonanceLock: 528.0,
  },
  {
    id: 'DEEP-WAVE',
    name: 'Cosmic Resonance Microwave Buoy',
    destination: 'Deep Oort Sensor Grid',
    status: 'Telemetry Sync',
    deltaV: 11.2,
    distanceKm: '12,800,000 km',
    resonanceLock: 432.0,
  },
];

interface SpaceFrontierViewProps {
  soundEnabled: boolean;
}

export const SpaceFrontierView: React.FC<SpaceFrontierViewProps> = ({ soundEnabled }) => {
  const [selectedMission, setSelectedMission] = useState<MissionTrajectory | null>(MISSIONS[0] ?? null);
  const [pulseCount, setPulseCount] = useState(4);
  const [isPulsing, setIsPulsing] = useState(false);
  const [signalLog, setSignalLog] = useState<string | null>(null);

  const handleTransmitResonancePulse = () => {
    if (!selectedMission) return;
    setIsPulsing(true);
    setSignalLog(null);
    if (soundEnabled) {
      sound.playChirp(400, 950, 0.8);
    }

    const currentDestination = selectedMission.destination;
    setTimeout(() => {
      setIsPulsing(false);
      setPulseCount((prev) => prev + 1);
      setSignalLog(
        `Signal confirmed at ${currentDestination}. Round-trip latency: 2.56s. Doppler frequency shift: +0.024 Hz. Wave integrity: 99.8%. Total pulses logged: ${pulseCount + 1}.`
      );
    }, 1300);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Mission List */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
          <h3 className="text-sm font-semibold text-amber-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <Rocket className="w-4 h-4 text-amber-400" />
            Moonport & Space Missions ({MISSIONS.length})
          </h3>
          <span className="text-xs text-slate-400 font-mono">Deep Sky Telemetry</span>
        </div>

        <div className="space-y-2.5">
          {MISSIONS.map((m) => {
            const isSelected = selectedMission?.id === m.id;
            return (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedMission(m);
                  if (soundEnabled) sound.playResonanceTone(m.resonanceLock, 0.3);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition text-left ${
                  isSelected
                    ? 'bg-amber-950/40 border-amber-400 text-amber-100 shadow-lg'
                    : 'bg-space-900/60 border-slate-800 hover:border-amber-800/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-amber-400">{m.id}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-300">
                    {m.status}
                  </span>
                </div>
                <div className="font-semibold text-sm text-white">{m.name}</div>
                <div className="text-xs text-slate-400 font-mono mt-1 flex items-center justify-between">
                  <span>Dest: <strong className="text-slate-200">{m.destination}</strong></span>
                  <span className="text-cyan-300 font-bold">{m.distanceKm}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission Detail & Trajectory Calculator */}
      <div className="lg:col-span-7 space-y-5">
        {selectedMission ? (
          <div className="p-5 rounded-2xl bg-space-900/80 border border-amber-500/30 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-amber-900/40">
              <div>
                <span className="text-xs font-mono text-amber-400">{selectedMission.id} • RESONANCE {selectedMission.resonanceLock} HZ</span>
                <h2 className="text-xl font-bold text-white mt-0.5">{selectedMission.name}</h2>
                <div className="text-xs text-slate-400 font-mono mt-0.5">Destination: {selectedMission.destination}</div>
              </div>

              <button
                onClick={handleTransmitResonancePulse}
                disabled={isPulsing}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-mono text-xs font-semibold shadow-md flex items-center gap-1.5 transition disabled:opacity-50"
              >
                <Radio className={`w-3.5 h-3.5 ${isPulsing ? 'animate-ping' : ''}`} />
                {isPulsing ? 'Transmitting Harmonic Pulse...' : 'Beam Resonance Ping'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-4">
              <div className="p-3.5 rounded-xl bg-space-950/70 border border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 block">Total Delta-V Expended</span>
                <span className="text-xl font-bold font-mono text-amber-300 mt-1 block">{selectedMission.deltaV} km/s</span>
                <span className="text-[10px] text-slate-500 font-mono">Mass-driver assisted</span>
              </div>

              <div className="p-3.5 rounded-xl bg-space-950/70 border border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 block">Distance from World Core</span>
                <span className="text-xl font-bold font-mono text-cyan-300 mt-1 block">{selectedMission.distanceKm}</span>
                <span className="text-[10px] text-slate-500 font-mono">Continuous laser rangefinding</span>
              </div>

              <div className="p-3.5 rounded-xl bg-space-950/70 border border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 block">Resonance Coupling</span>
                <span className="text-xl font-bold font-mono text-emerald-300 mt-1 block">{selectedMission.resonanceLock} Hz</span>
                <span className="text-[10px] text-slate-500 font-mono">Phase locked loop</span>
              </div>
            </div>

            {signalLog && (
              <div className="mt-4 p-3 bg-amber-950/40 border border-amber-500/50 rounded-xl text-xs font-mono text-amber-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{signalLog}</span>
              </div>
            )}

            {/* Lunar Mass-Driver Launch Gantry Status */}
            <div className="mt-5 p-4 rounded-xl bg-space-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-white font-bold">Moonport Magnetic Mass-Driver Gantry</h4>
                  <p className="text-[11px] text-slate-400">Next sub-orbital payload scheduled: KAX Cargo Delivery Module 14</p>
                </div>
              </div>
              <span className="text-xs font-mono px-3 py-1 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 rounded-lg">
                Ready for Launch
              </span>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-space-900/40 border border-slate-800 text-center text-slate-400 font-mono text-xs">
            No space mission selected.
          </div>
        )}
      </div>
    </div>
  );
};