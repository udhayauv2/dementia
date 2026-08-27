import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { MilestoneItem, PatientProfile } from '../types';
import { api } from '../services/api';
import { sounds } from '../services/audio';
import { 
  Trophy, Flame, Sparkles, CheckCircle2, Lock,
  Zap, Star, ArrowRight, Brain, RotateCcw, Award, Play
} from 'lucide-react';
import { motion } from 'motion/react';

interface MilestonesViewProps {
  patient: PatientProfile;
  onReturnToDashboard?: () => void;
  onLaunchNextGame?: (gameId: string) => void;
}

export const MilestonesView: React.FC<MilestonesViewProps> = ({ 
  patient,
  onReturnToDashboard,
  onLaunchNextGame,
}) => {
  const [milestones, setMilestones] = useState<MilestoneItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadMilestones = async () => {
      try {
        setLoading(true);
        const res = await api.getMilestones(patient.id);
        setMilestones(res.milestones);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadMilestones();
  }, [patient.id]);

  const celebrateMilestone = () => {
    sounds.playFanfare();
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#2563eb', '#059669', '#d97706', '#f59e0b', '#0f172a'],
    });
  };

  const unlockedCount = milestones.filter(m => m.unlocked).length;

  return (
    <div className="w-full space-y-4">
      {/* FLOWCHART MILESTONE CELEBRATION HERO BANNER */}
      {/* Features the exact lightning bolt and stars motif from user flowchart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="hd-card bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white border-2 border-blue-600 shadow-lg overflow-hidden relative"
      >
        {/* Background decorative constellation elements */}
        <div className="absolute right-4 top-2 text-blue-400/20 pointer-events-none select-none">
          <Star className="w-24 h-24 stroke-1 animate-pulse" />
        </div>

        <div className="hd-card-header border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="hd-card-title text-slate-200">
              Cognitive Milestones & Behavioral Adherence Badges
            </span>
          </div>
          <span className="font-mono text-[10px] text-teal-300 font-bold bg-teal-950 px-2 py-0.5 rounded-xs border border-teal-800">
            NODE: MILESTONE
          </span>
        </div>

        <div className="p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          {/* Left: Graphic representation matching flowchart diagram */}
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xs bg-blue-600 text-white flex flex-col items-center justify-center border-2 border-amber-300 shadow-md shrink-0 relative group">
              {/* Lightning bolt + Stars matching drawing */}
              <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300 fill-amber-300 drop-shadow animate-bounce" />
              <div className="absolute -top-2 -right-2 flex space-x-0.5">
                <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                <Star className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
              </div>
              <div className="absolute -bottom-2 -left-1">
                <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Milestone Unlocked • 7-Day Brain Streak!
                </h1>
                <span className="px-2 py-0.5 bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold rounded-xs uppercase">
                  LEVEL 4 ACTIVE
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                Neuroplasticity reinforcement active for <strong className="text-white">{patient.fullName}</strong>. 
                Daily cognitive drill compliance is at <strong className="text-emerald-400">92% adherence</strong>.
              </p>
            </div>
          </div>

          {/* Right: Quick Celebration & Next Step CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
            <button
              onClick={celebrateMilestone}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xs shadow-md transition-transform hover:scale-102 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Celebrate Fanfare</span>
            </button>

            {onReturnToDashboard && (
              <button
                onClick={onReturnToDashboard}
                className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xs border border-blue-400 shadow-md transition-colors cursor-pointer"
              >
                <span>Return to User Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Dense Stats Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-800 bg-slate-950/70 text-xs divide-x divide-slate-800">
          <div className="p-2.5 px-4">
            <span className="hd-stat-label text-slate-400">Active Streak</span>
            <span className="hd-stat-value text-amber-400">{patient.streakDays || 7} Days</span>
          </div>
          <div className="p-2.5 px-4">
            <span className="hd-stat-label text-slate-400">Badges Earned</span>
            <span className="hd-stat-value text-teal-300">{unlockedCount} / {milestones.length}</span>
          </div>
          <div className="p-2.5 px-4">
            <span className="hd-stat-label text-slate-400">Total Exercises</span>
            <span className="hd-stat-value text-blue-400">{patient.totalGamesPlayed || 24} Sessions</span>
          </div>
          <div className="p-2.5 px-4">
            <span className="hd-stat-label text-slate-400">Memory Domain Rank</span>
            <span className="hd-stat-value text-emerald-400">Tier III Mastery</span>
          </div>
        </div>
      </motion.div>

      {/* DOMAIN PROGRESSION LEVEL-UPS */}
      <div className="hd-card shadow-2xs">
        <div className="hd-card-header">
          <div className="flex items-center space-x-2">
            <Brain className="w-3.5 h-3.5 text-blue-600" />
            <span className="hd-card-title">Cognitive Domain Level-Up Progressions</span>
          </div>
          <span className="font-mono text-[10px] text-slate-500">ADAPTIVE CLINICAL METRICS</span>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#F8FAFC]">
          <div className="bg-white p-3 border border-slate-200 rounded-xs shadow-2xs">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-slate-800">Visual Memory</span>
              <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-xs">LVL 4/10</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-xs overflow-hidden">
              <div className="h-full bg-blue-600 rounded-xs" style={{ width: '75%' }}></div>
            </div>
            <span className="text-[10px] text-slate-400 font-mono mt-1.5 block">Card recall retention +14%</span>
          </div>

          <div className="bg-white p-3 border border-slate-200 rounded-xs shadow-2xs">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-slate-800">Psychomotor Speed</span>
              <span className="font-mono text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-xs">LVL 3/10</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-xs overflow-hidden">
              <div className="h-full bg-amber-500 rounded-xs" style={{ width: '60%' }}></div>
            </div>
            <span className="text-[10px] text-slate-400 font-mono mt-1.5 block">Chime latency: 1.1s avg</span>
          </div>

          <div className="bg-white p-3 border border-slate-200 rounded-xs shadow-2xs">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-slate-800">Selective Attention</span>
              <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-xs">LVL 3/10</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-xs overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-xs" style={{ width: '65%' }}></div>
            </div>
            <span className="text-[10px] text-slate-400 font-mono mt-1.5 block">Target discrimination: 92%</span>
          </div>

          <div className="bg-white p-3 border border-slate-200 rounded-xs shadow-2xs">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-slate-800">Executive Logic</span>
              <span className="font-mono text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-xs">LVL 3/10</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-xs overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-xs" style={{ width: '58%' }}></div>
            </div>
            <span className="text-[10px] text-slate-400 font-mono mt-1.5 block">Trail connect errors: 0</span>
          </div>
        </div>
      </div>

      {/* BADGES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {milestones.map((milestone) => (
          <div
            key={milestone.id}
            onClick={() => milestone.unlocked && celebrateMilestone()}
            className={`hd-card p-3.5 shadow-2xs justify-between cursor-pointer transition-all hover:border-blue-500 ${
              milestone.unlocked ? 'bg-white' : 'bg-slate-50 opacity-60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{milestone.badgeIcon}</span>
                {milestone.unlocked ? (
                  <span className="hd-badge hd-badge-emerald flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Achieved</span>
                  </span>
                ) : (
                  <span className="hd-badge bg-slate-200 text-slate-600 border border-slate-300">Locked</span>
                )}
              </div>

              <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                {milestone.title}
              </h4>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                {milestone.description}
              </p>
            </div>

            {milestone.unlockedAt && (
              <div className="mt-3 pt-2 border-t border-slate-100 font-mono text-[10px] text-slate-400 flex items-center justify-between">
                <span>UNLOCKED</span>
                <span>{new Date(milestone.unlockedAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
