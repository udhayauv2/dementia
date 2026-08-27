import React from 'react';
import { Role, User, PatientProfile } from '../types';
import { 
  Brain, HeartHandshake, Stethoscope, UserCircle, 
  Flame, Volume2, VolumeX, Shield, Sparkles,
  Lock, LogIn, LogOut, Key, Gamepad2, Bell, Image, Trophy
} from 'lucide-react';

interface NavbarProps {
  currentRole: Role;
  currentUser: User | null;
  onSelectRole: (role: Role) => void;
  activeTab: 'patient' | 'family' | 'nurse' | 'admin';
  onSelectTab: (tab: 'patient' | 'family' | 'nurse' | 'admin') => void;
  patient: PatientProfile | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenAICaretaker: () => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  currentUser,
  onSelectRole,
  activeTab,
  onSelectTab,
  patient,
  soundEnabled,
  onToggleSound,
  onOpenAICaretaker,
  onOpenAuthModal,
  onLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-2xs">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14">
          
          {/* Brand & Platform Identity */}
          <div className="flex items-center space-x-3">
            <div 
              onClick={() => {
                if (currentRole === 'admin') onSelectTab('admin');
                else if (currentRole === 'nurse') onSelectTab('nurse');
                else if (currentRole === 'family') onSelectTab('family');
                else onSelectTab('patient');
              }}
              className="flex items-center space-x-2.5 cursor-pointer group select-none"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-sm shadow-blue-500/20">
                <Brain className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5">
                  <span className="font-extrabold text-base tracking-tight text-slate-900 font-sans">
                    MIRA
                  </span>
                  <span className="font-mono text-[9px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-full border border-blue-200">
                    AI Companion
                  </span>
                </div>
              </div>
            </div>

            {/* Streak indicator for Patient */}
            {currentRole === 'patient' && patient && (
              <div className="hidden sm:flex items-center space-x-1.5 font-mono text-[11px] font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{patient.streakDays} DAY STREAK</span>
              </div>
            )}
          </div>

          {/* Center Navigation - Enforcing Strict Role Isolation */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
            {currentRole === 'patient' && (
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => onSelectTab('patient')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'patient'
                      ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <UserCircle className="w-3.5 h-3.5 text-blue-600" />
                  <span>Patient Dashboard</span>
                </button>
              </div>
            )}

            {currentRole === 'family' && (
              <button
                onClick={() => onSelectTab('family')}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-indigo-700 shadow-xs border border-slate-200 cursor-pointer"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-indigo-600" />
                <span>Family & Caregiver Portal</span>
              </button>
            )}

            {currentRole === 'nurse' && (
              <button
                onClick={() => onSelectTab('nurse')}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-xs border border-slate-200 cursor-pointer"
              >
                <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                <span>Clinical Triage Queue</span>
              </button>
            )}

            {currentRole === 'admin' && (
              <button
                onClick={() => onSelectTab('admin')}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-teal-300 shadow-xs cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-teal-400" />
                <span>Admin Master Console</span>
              </button>
            )}
          </nav>

          {/* Right Controls & User Profile Badge */}
          <div className="flex items-center space-x-2">
            
            {/* Aria AI Button */}
            <button
              onClick={onOpenAICaretaker}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">AI Caretaker</span>
              <span className="sm:hidden">Aria</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Authenticated User Pill & Switch Account */}
            {currentUser ? (
              <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-xl pl-2.5 pr-1.5 py-1">
                <div className="flex flex-col text-right hidden sm:block">
                  <div className="flex items-center justify-end space-x-1.5">
                    <span className="text-[11px] font-bold text-slate-900 truncate max-w-[120px]">
                      {currentUser.fullName}
                    </span>
                    <span className={`text-[9px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded-md ${
                      currentRole === 'admin'
                        ? 'bg-slate-900 text-teal-300'
                        : currentRole === 'nurse'
                        ? 'bg-emerald-100 text-emerald-800'
                        : currentRole === 'family'
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {currentRole}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 truncate max-w-[120px]">
                    {currentUser.email}
                  </span>
                </div>

                <button
                  onClick={onOpenAuthModal}
                  title="Switch Role or Account"
                  className="px-2 py-1 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-[10px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <Key className="w-3 h-3 text-blue-600" />
                  <span className="hidden md:inline">Switch</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-3.5 py-1.5 bg-[#0284C7] hover:bg-[#0369A1] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
