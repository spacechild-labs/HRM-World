import React, { useState } from 'react';
import { sound } from '../services/soundSynthesizer';
import { GraduationCap, BookOpen, Award, CheckCircle, Zap, UserCheck, Play } from './icons';

interface Course {
  id: string;
  code: string;
  title: string;
  instructor: string;
  enrolledStudents: number;
  duration: string;
  syllabus: string[];
  resonanceHz: number;
}

const COURSES: Course[] = [
  {
    id: 'SCU-101',
    code: 'HARM-101',
    title: 'Foundations of Holographic Resonance & Wave Interference',
    instructor: 'Dr. Aris Thorne & Agent-Librarian',
    enrolledStudents: 142,
    duration: '4 Modules • 12 Interactive Labs',
    syllabus: [
      'Scalar & Vector Wave Equations in HRM Medium',
      'Chiral Crystal Diffraction Spectra Analysis',
      'Acoustic Wave Coupling & Frequency Standardization',
      'Non-destructive Holographic Substrate Inspection'
    ],
    resonanceHz: 396.0,
  },
  {
    id: 'SCU-102',
    code: 'TWIN-204',
    title: 'Digital Twin Delivery, Virtual FAT & 0xSCADA Reconciliation',
    instructor: 'Lead Engineer Vane & Industrial Pilot 07',
    enrolledStudents: 89,
    duration: '6 Modules • Hands-on Plant 7 Twin',
    syllabus: [
      'CAD / BOM Generation & Traceable Lifecycle Contracts',
      'Virtual FAT Stress Testing & Divergence Elimination',
      'Idempotent State Machines for SCADA Industrial Telemetry',
      'Failsafe Protocols & Automated Zero-Loss Auditing'
    ],
    resonanceHz: 528.0,
  },
  {
    id: 'SCU-103',
    code: 'COGN-301',
    title: 'Cognitive Architecture: Wave Memory vs Vector Embeddings',
    instructor: 'Prof. Kannaka Core & Scientist-09',
    enrolledStudents: 210,
    duration: '5 Modules • Kannaka Bench Assessment',
    syllabus: [
      'LongMemEval-S Benchmarking & Chiral Recall Regressions',
      'Bounded Dreaming & Transactional State Rehydration',
      'Sybil Corroboration & Cryptographic Attribution Ledger',
      'Predictive Cognition in Multi-Agent Co-existence'
    ],
    resonanceHz: 432.0,
  }
];

interface UniversityViewProps {
  soundEnabled: boolean;
}

export const UniversityView: React.FC<UniversityViewProps> = ({ soundEnabled }) => {
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>(['SCU-101']);
  const [assessmentStatus, setAssessmentStatus] = useState<string | null>(null);
  const [evaluating, setEvaluating] = useState(false);

  const handleEnroll = (courseId: string) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
      if (soundEnabled) {
        sound.playHarmonicChord(selectedCourse.resonanceHz, [1, 1.25, 1.5, 2]);
      }
    }
  };

  const handleRunAssessment = () => {
    setEvaluating(true);
    setAssessmentStatus(null);
    if (soundEnabled) {
      sound.playChirp(300, 750, 0.6);
    }

    setTimeout(() => {
      setEvaluating(false);
      setAssessmentStatus('Attestation Certified: 98.2% Competency Score logged to Space Child University Registry. Cryptographic Evidence: 0x9f1a...442b');
    }, 1400);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Course Catalog */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-blue-500/20">
          <h3 className="text-sm font-semibold text-blue-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-blue-400" />
            University Curriculum ({COURSES.length})
          </h3>
          <span className="text-xs text-slate-400 font-mono">SCU Registry</span>
        </div>

        <div className="space-y-2.5">
          {COURSES.map((c) => {
            const isSelected = selectedCourse.id === c.id;
            const isEnrolled = enrolledCourses.includes(c.id);

            return (
              <button
                type="button"
                key={c.id}
                onClick={() => {
                  setSelectedCourse(c);
                  if (soundEnabled) sound.playResonanceTone(c.resonanceHz, 0.3);
                }}
                aria-pressed={isSelected}
                className={`w-full p-4 rounded-xl border transition text-left focus:outline-none focus:ring-2 focus:ring-blue-400/60 ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-400 text-blue-100 shadow-lg'
                    : 'bg-space-900/60 border-slate-800 hover:border-blue-800/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-blue-400">{c.code}</span>
                  {isEnrolled && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-1">
                      <CheckCircle className="w-2.5 h-2.5" /> Enrolled
                    </span>
                  )}
                </div>
                <div className="font-semibold text-sm text-white">{c.title}</div>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  Instructor: <span className="text-blue-300">{c.instructor}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span>{c.duration}</span>
                  <span className="text-cyan-300 font-mono">{c.enrolledStudents} Scholars</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Course Detail & Interactive Assessment Ground */}
      <div className="lg:col-span-7 space-y-5">
        <div className="p-5 rounded-2xl bg-space-900/80 border border-blue-500/30 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-900/40">
            <div>
              <span className="text-xs font-mono text-blue-400">{selectedCourse.code} • RESONANCE {selectedCourse.resonanceHz} HZ</span>
              <h2 className="text-xl font-bold text-white mt-0.5">{selectedCourse.title}</h2>
              <div className="text-xs text-slate-400 font-mono mt-1">Instructor: {selectedCourse.instructor}</div>
            </div>

            {enrolledCourses.includes(selectedCourse.id) ? (
              <span className="px-3 py-1.5 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-300 font-mono text-xs flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Scholar Enrolled
              </span>
            ) : (
              <button
                onClick={() => handleEnroll(selectedCourse.id)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-mono text-xs font-semibold shadow-md flex items-center gap-1.5 transition"
              >
                <UserCheck className="w-3.5 h-3.5" /> Enroll Scholar (Agent or Human)
              </button>
            )}
          </div>

          {/* Syllabus Modules */}
          <div className="mt-4">
            <h4 className="text-xs font-mono text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Syllabus & Practical Lab Modules
            </h4>
            <div className="space-y-2">
              {selectedCourse.syllabus.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-space-950/70 border border-slate-800 text-xs text-slate-200 flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-950 border border-blue-500/40 text-blue-300 font-mono text-[10px] flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Assessment & Benchmarking Terminal */}
          <div className="mt-5 p-4 rounded-xl bg-space-950 border border-blue-900/50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-xs font-mono text-cyan-300 uppercase flex items-center gap-1.5 font-bold">
                  <Zap className="w-3.5 h-3.5" /> Practical Competency Assessment Ground
                </h4>
                <p className="text-[11px] text-slate-400">Run verifiable knowledge proofs for human residents and autonomous scientist agents.</p>
              </div>
              <button
                onClick={handleRunAssessment}
                disabled={evaluating}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs rounded-lg transition disabled:opacity-50 flex items-center gap-1.5"
              >
                <Play className="w-3 h-3 fill-white" />
                {evaluating ? 'Evaluating Benchmark...' : 'Run Assessment'}
              </button>
            </div>

            {assessmentStatus && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/50 rounded-lg text-xs font-mono text-emerald-300 flex items-start gap-2">
                <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{assessmentStatus}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};