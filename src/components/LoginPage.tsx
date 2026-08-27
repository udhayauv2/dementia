import React, { useState } from 'react';
import { User, Role, DementiaStage } from '../types';
import { api } from '../services/api';
import { 
  Activity, Lock, Mail, UserCheck, AlertTriangle, Key, 
  Stethoscope, HeartHandshake, User as UserIcon, CheckCircle2, ArrowRight,
  Sparkles, Eye, EyeOff, Phone, Shield, Brain, X
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: User, token: string) => void;
  onCancel?: () => void;
  initialMode?: 'login' | 'register';
  isModal?: boolean;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onCancel,
  initialMode = 'login',
  isModal = false,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [selectedRoleTab, setSelectedRoleTab] = useState<Role>('patient');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('patient.arthur@gmail.com');
  const [loginPassword, setLoginPassword] = useState('PatientPassword123!');
  const [showPassword, setShowPassword] = useState(false);

  // Register fields
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<Role>('patient');
  const [regPhone, setRegPhone] = useState('');
  const [regEmergencyContact, setRegEmergencyContact] = useState('');
  const [regAge, setRegAge] = useState<number>(74);
  const [regStage, setRegStage] = useState<DementiaStage>('Mild Cognitive Impairment');
  const [regAssignedFamilyEmail, setRegAssignedFamilyEmail] = useState('family.daughter@gmail.com');
  const [regAssignedClinicalEmail, setRegAssignedClinicalEmail] = useState('nurse.sarah@hospital.org');

  // Status
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Switch role template in sign in mode
  const handleSelectRoleTab = (role: Role) => {
    setSelectedRoleTab(role);
    setErrorMsg(null);
    if (role === 'admin') {
      setLoginEmail('admin@mira.org');
      setLoginPassword('AdminPassword123!');
    } else if (role === 'nurse') {
      setLoginEmail('nurse.sarah@hospital.org');
      setLoginPassword('NursePassword123!');
    } else if (role === 'family') {
      setLoginEmail('family.daughter@gmail.com');
      setLoginPassword('FamilyPassword123!');
    } else {
      setLoginEmail('patient.arthur@gmail.com');
      setLoginPassword('PatientPassword123!');
    }
  };

  // Direct 1-click execution for any of the 4 roles
  const handleQuickDemo = async (demoRole: Role) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    let email = '';
    let password = '';

    if (demoRole === 'admin') {
      email = 'admin@mira.org';
      password = 'AdminPassword123!';
    } else if (demoRole === 'nurse') {
      email = 'nurse.sarah@hospital.org';
      password = 'NursePassword123!';
    } else if (demoRole === 'family') {
      email = 'family.daughter@gmail.com';
      password = 'FamilyPassword123!';
    } else {
      email = 'patient.arthur@gmail.com';
      password = 'PatientPassword123!';
    }

    setLoginEmail(email);
    setLoginPassword(password);
    setSelectedRoleTab(demoRole);

    try {
      setLoading(true);
      const res = await api.login({ email, password });
      setSuccessMsg(`Logged in as ${res.user.fullName} (${res.user.role.toUpperCase()})`);
      setTimeout(() => {
        onLoginSuccess(res.user, res.token);
      }, 300);
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      setLoading(true);
      const res = await api.login({ email: loginEmail, password: loginPassword || 'AdminPassword123!' });
      setSuccessMsg(`Welcome, ${res.user.fullName}! Entering ${res.user.role.toUpperCase()} portal...`);
      setTimeout(() => {
        onLoginSuccess(res.user, res.token);
      }, 350);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid credentials. Please check your email and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regFullName || !regEmail) {
      setErrorMsg('Full Name and Email are required.');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      setLoading(true);
      const res = await api.register({
        fullName: regFullName,
        email: regEmail,
        password: regPassword || 'CognitivePass123!',
        role: regRole,
        phoneNumber: regPhone,
        emergencyContact: regEmergencyContact,
        patientAge: regAge,
        dementiaStage: regStage,
        assignedFamilyEmail: regRole === 'patient' ? regAssignedFamilyEmail : undefined,
        assignedClinicalEmail: regRole === 'patient' ? regAssignedClinicalEmail : undefined,
      });

      setSuccessMsg(`Account created for ${res.user.fullName}! Entering ${res.user.role.toUpperCase()} view...`);
      setTimeout(() => {
        onLoginSuccess(res.user, res.token);
      }, 400);
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Please check the information provided.');
    } finally {
      setLoading(false);
    }
  };

  const containerClasses = isModal
    ? 'fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto'
    : 'min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 select-none';

  return (
    <div id="mira-auth-start-page" className={containerClasses}>
      
      {/* Centered Top Branding */}
      <div className="w-full max-w-[480px] flex flex-col items-center text-center mb-5">
        {/* Sky-Blue Pulse Icon Badge */}
        <div className="w-13 h-13 rounded-2xl bg-[#0284C7] flex items-center justify-center text-white shadow-lg shadow-sky-500/25 transition-transform hover:scale-105 duration-200">
          <Activity className="w-6 h-6 stroke-[2.5]" />
        </div>

        {/* Title: MIRA */}
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mt-3 font-sans">
          MIRA
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1 max-w-sm">
          AI-Based Cognitive Gaming & Memory Assistance Platform
        </p>
      </div>

      {/* Floating White Authentication Card */}
      <div className="w-full max-w-[480px] bg-white border border-slate-200/90 shadow-xl shadow-slate-200/70 rounded-3xl p-5 sm:p-7 relative transition-all">
        
        {onCancel && isModal && (
          <button
            onClick={onCancel}
            className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Card Mode Toggle */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              {mode === 'login' ? 'Sign In & Select Role' : 'Create New Account'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {mode === 'login' 
                ? 'Sign in to access your designated portal' 
                : 'Select your role to register into MIRA'}
            </p>
          </div>

          <div className="flex bg-slate-100 p-0.5 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => { setMode('login'); setErrorMsg(null); }}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setErrorMsg(null); }}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Register
            </button>
          </div>
        </div>

        {/* Status Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2.5 text-rose-900 text-xs animate-in fade-in">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="font-medium">{errorMsg}</div>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-2.5 text-emerald-900 text-xs animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="font-bold">{successMsg}</div>
          </div>
        )}

        {/* SIGN IN VIEW */}
        {mode === 'login' ? (
          <div>
            {/* Quick Role Destination Tabs */}
            <div className="mb-4">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Target Role / Destination
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {/* 1. User / Patient */}
                <button
                  type="button"
                  onClick={() => handleSelectRoleTab('patient')}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col ${
                    selectedRoleTab === 'patient'
                      ? 'bg-sky-50 border-sky-500 ring-1 ring-sky-500 text-sky-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-1 text-[#0284C7] font-bold text-[10px]">
                    <Brain className="w-3 h-3" />
                    <span>USER</span>
                  </div>
                  <div className="text-[11px] font-bold truncate mt-0.5">Patient</div>
                </button>

                {/* 2. Clinical */}
                <button
                  type="button"
                  onClick={() => handleSelectRoleTab('nurse')}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col ${
                    selectedRoleTab === 'nurse'
                      ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-1 text-emerald-600 font-bold text-[10px]">
                    <Stethoscope className="w-3 h-3" />
                    <span>CLINICAL</span>
                  </div>
                  <div className="text-[11px] font-bold truncate mt-0.5">Nurse / MD</div>
                </button>

                {/* 3. Family */}
                <button
                  type="button"
                  onClick={() => handleSelectRoleTab('family')}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col ${
                    selectedRoleTab === 'family'
                      ? 'bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500 text-indigo-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-1 text-indigo-600 font-bold text-[10px]">
                    <HeartHandshake className="w-3 h-3" />
                    <span>FAMILY</span>
                  </div>
                  <div className="text-[11px] font-bold truncate mt-0.5">Caregiver</div>
                </button>

                {/* 4. Admin */}
                <button
                  type="button"
                  onClick={() => handleSelectRoleTab('admin')}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col ${
                    selectedRoleTab === 'admin'
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-1 text-teal-400 font-bold text-[10px]">
                    <Shield className="w-3 h-3" />
                    <span>ADMIN</span>
                  </div>
                  <div className="text-[11px] font-bold truncate mt-0.5">Console</div>
                </button>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email@mira.org"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0284C7] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0284C7] transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Action Button: Sign In */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#0284C7] hover:bg-[#0369A1] active:bg-[#0274af] text-white rounded-xl text-sm font-bold shadow-md shadow-sky-600/20 hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer mt-4"
              >
                {loading ? (
                  <span>Signing In...</span>
                ) : (
                  <>
                    <span>Enter as {selectedRoleTab.toUpperCase()}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* CREATE ACCOUNT VIEW */
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  placeholder="e.g. Arthur Pendelton"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="e.g. patient.arthur@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0284C7] font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Account Role *
              </label>
              <select
                value={regRole}
                onChange={(e) => setRegRole(e.target.value as Role)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0284C7] cursor-pointer"
              >
                <option value="patient">User / Patient (Cognitive Drills & Companion)</option>
                <option value="nurse">Clinical / Nurse (Triage Queue & Observations)</option>
                <option value="family">Family Member (Caregiver Longitudinal Portal)</option>
              </select>
            </div>

            {/* Targeted Patient Registration Linkage */}
            {regRole === 'patient' && (
              <div className="p-3 bg-sky-50/70 border border-sky-200/80 rounded-xl space-y-2 text-xs">
                <div className="font-bold text-sky-950 flex items-center space-x-1.5">
                  <Brain className="w-3.5 h-3.5 text-sky-600" />
                  <span>Patient Configuration</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-sky-900 mb-0.5">Age</label>
                    <input
                      type="number"
                      value={regAge}
                      onChange={(e) => setRegAge(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg text-xs font-medium text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-sky-900 mb-0.5">Stage</label>
                    <select
                      value={regStage}
                      onChange={(e) => setRegStage(e.target.value as DementiaStage)}
                      className="w-full px-2 py-1.5 bg-white border border-sky-200 rounded-lg text-[11px] font-medium text-slate-900"
                    >
                      <option value="Mild Cognitive Impairment">Mild Impairment</option>
                      <option value="Normal / Mild Age Forgetfulness">Normal Forgetfulness</option>
                      <option value="Early Stage Dementia">Early Stage</option>
                      <option value="Moderate Dementia">Moderate</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-sky-900 mb-0.5">Linked Family Email</label>
                  <input
                    type="email"
                    value={regAssignedFamilyEmail}
                    onChange={(e) => setRegAssignedFamilyEmail(e.target.value)}
                    placeholder="family.daughter@gmail.com"
                    className="w-full px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-sky-900 mb-0.5">Linked Clinician Email</label>
                  <input
                    type="email"
                    value={regAssignedClinicalEmail}
                    onChange={(e) => setRegAssignedClinicalEmail(e.target.value)}
                    placeholder="nurse.sarah@hospital.org"
                    className="w-full px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg text-xs text-slate-900"
                  />
                </div>
              </div>
            )}

            {/* Action Button: Register */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#0284C7] hover:bg-[#0369A1] active:bg-[#0274af] text-white rounded-xl text-sm font-bold shadow-md shadow-sky-600/20 hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer mt-3"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account & Enter</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Direct One-Click Role Selector Dock below the card */}
      <div className="w-full max-w-[480px] mt-4 bg-white/80 backdrop-blur-xs border border-slate-200/80 rounded-2xl p-3 shadow-xs">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Instant Role Entrance</span>
          </span>
          <span className="text-[10px] text-slate-400 font-mono">1-click login</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {/* User / Patient */}
          <button
            type="button"
            onClick={() => handleQuickDemo('patient')}
            disabled={loading}
            className="p-2 bg-white hover:bg-sky-600 hover:text-white text-slate-800 rounded-xl border border-slate-200 hover:border-sky-600 text-left transition-all shadow-2xs group cursor-pointer"
            title="Move to User (Patient) Companion Page"
          >
            <div className="flex items-center space-x-1 text-[#0284C7] group-hover:text-white mb-0.5">
              <Brain className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase">1. USER</span>
            </div>
            <div className="text-[11px] font-bold leading-tight truncate">Arthur (Patient)</div>
          </button>

          {/* Clinical */}
          <button
            type="button"
            onClick={() => handleQuickDemo('nurse')}
            disabled={loading}
            className="p-2 bg-white hover:bg-emerald-600 hover:text-white text-slate-800 rounded-xl border border-slate-200 hover:border-emerald-600 text-left transition-all shadow-2xs group cursor-pointer"
            title="Move to Clinical Triage Page"
          >
            <div className="flex items-center space-x-1 text-emerald-600 group-hover:text-white mb-0.5">
              <Stethoscope className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase">2. CLINICAL</span>
            </div>
            <div className="text-[11px] font-bold leading-tight truncate">Sarah RN</div>
          </button>

          {/* Family */}
          <button
            type="button"
            onClick={() => handleQuickDemo('family')}
            disabled={loading}
            className="p-2 bg-white hover:bg-indigo-600 hover:text-white text-slate-800 rounded-xl border border-slate-200 hover:border-indigo-600 text-left transition-all shadow-2xs group cursor-pointer"
            title="Move to Family Portal Page"
          >
            <div className="flex items-center space-x-1 text-indigo-600 group-hover:text-white mb-0.5">
              <HeartHandshake className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase">3. FAMILY</span>
            </div>
            <div className="text-[11px] font-bold leading-tight truncate">Eleanor P.</div>
          </button>

          {/* Admin */}
          <button
            type="button"
            onClick={() => handleQuickDemo('admin')}
            disabled={loading}
            className="p-2 bg-white hover:bg-slate-900 hover:text-white text-slate-800 rounded-xl border border-slate-200 hover:border-slate-900 text-left transition-all shadow-2xs group cursor-pointer"
            title="Move to Admin Console Page"
          >
            <div className="flex items-center space-x-1 text-teal-600 group-hover:text-teal-300 mb-0.5">
              <Shield className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase">4. ADMIN</span>
            </div>
            <div className="text-[11px] font-bold leading-tight truncate">Dr. Vance</div>
          </button>
        </div>
      </div>

    </div>
  );
};
