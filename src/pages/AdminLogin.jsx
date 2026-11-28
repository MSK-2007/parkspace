import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Logo from '../components/common/Logo';
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  ArrowLeft,
  Sparkles,
  Server,
  Cpu
} from 'lucide-react';

const AdminLogin = ({ onNavigateDashboard, onNavigateDriverPortal }) => {
  const { adminLogin } = useAuth();
  const { addToast } = useToast();

  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Fill demo credentials on 1-click for examiner ease
  const handleAutoFillDemo = () => {
    setEmailOrUsername('admin@parksphere.com');
    setPassword('Admin@123');
    setErrorMessage('');
    addToast('Demo credentials autofilled!', 'info');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    // Small delay to simulate realistic secure authentication handshake
    setTimeout(() => {
      const result = adminLogin(emailOrUsername, password, rememberMe);

      if (result.success) {
        addToast('Admin access granted! Redirecting to Control Center...', 'success');
        if (onNavigateDashboard) {
          onNavigateDashboard();
        }
      } else {
        setErrorMessage(result.error);
        addToast(result.error, 'error');
      }
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-between relative overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Background Ambient Glows & Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Header / Portal Switcher */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size="md" />
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Gateway</span>
          </div>
        </div>

        <button
          onClick={onNavigateDriverPortal}
          type="button"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-emerald-400 px-3.5 py-2 rounded-xl bg-navy-900/60 hover:bg-navy-850 border border-slate-800 transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Driver Portal</span>
        </button>
      </header>

      {/* Main Container: Centered Card + Parking Illustration */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex-1 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual Theme & Parking System Illustration (Hidden on very small mobile) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pr-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-medium w-fit">
              <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Facility Management & AI Sensor Control</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
                Secure Control Center for <span className="text-emerald-400">Smart Facility</span> Operations
              </h1>
              <p className="text-sm text-slate-400 leading-relaxed">
                Supervise 40 automated parking bays, monitor live camera feeds, trigger emergency sensor overrides, and analyze real-time parking trends.
              </p>
            </div>

            {/* Custom Parking-Themed Vector Illustration */}
            <div className="relative rounded-2xl bg-gradient-to-b from-navy-900/90 to-navy-950/90 border border-slate-800/80 p-5 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
              
              <svg
                viewBox="0 0 460 220"
                className="w-full h-auto drop-shadow-lg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Floor Grid Lines */}
                <path d="M20 180 L440 180" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M20 70 L440 70" stroke="#1e293b" strokeWidth="1.5" />
                <path d="M60 210 L140 30" stroke="#1e293b" strokeWidth="1" opacity="0.4" />
                <path d="M230 210 L250 30" stroke="#1e293b" strokeWidth="1" opacity="0.4" />
                <path d="M400 210 L350 30" stroke="#1e293b" strokeWidth="1" opacity="0.4" />

                {/* Parking Slots (A1 to A4) */}
                {/* Slot A1 (Occupied - Red) */}
                <rect x="30" y="80" width="85" height="90" rx="8" fill="#1e1e2f" stroke="#ef4444" strokeWidth="2" strokeDasharray="2 2" opacity="0.9" />
                <rect x="42" y="95" width="60" height="60" rx="6" fill="#ef4444" fillOpacity="0.2" />
                <text x="72" y="112" fill="#ef4444" fontSize="10" fontWeight="bold" textAnchor="middle">BAY A1</text>
                <text x="72" y="136" fill="#f87171" fontSize="9" textAnchor="middle">OCCUPIED</text>
                <circle cx="72" cy="148" r="3" fill="#ef4444" />

                {/* Slot A2 (Available - Emerald) */}
                <rect x="130" y="80" width="85" height="90" rx="8" fill="#0f2b23" stroke="#10b981" strokeWidth="2" />
                <text x="172" y="105" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">BAY A2</text>
                {/* Vehicle Silhouette in Green Slot */}
                <path d="M152 145 C152 135 158 128 165 127 L180 127 C187 128 193 135 193 145 L193 155 L152 155 Z" fill="#10b981" fillOpacity="0.8" />
                <circle cx="160" cy="155" r="4" fill="#047857" />
                <circle cx="185" cy="155" r="4" fill="#047857" />
                <text x="172" y="122" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle">ACTIVE BAY</text>

                {/* Slot A3 (Reserved - Amber) */}
                <rect x="230" y="80" width="85" height="90" rx="8" fill="#1e1e2f" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" opacity="0.9" />
                <text x="272" y="112" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">BAY A3</text>
                <text x="272" y="136" fill="#fbbf24" fontSize="9" textAnchor="middle">RESERVED</text>
                <circle cx="272" cy="148" r="3" fill="#f59e0b" />

                {/* Slot A4 (Available - Emerald) */}
                <rect x="330" y="80" width="85" height="90" rx="8" fill="#0b1720" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2" />
                <text x="372" y="115" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">BAY A4</text>
                <text x="372" y="138" fill="#34d399" fontSize="9" textAnchor="middle">OPEN</text>

                {/* AI Laser Guidance Path */}
                <path d="M70 205 Q 172 195, 172 165" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 4" className="animate-pulse" />
                <circle cx="70" cy="205" r="4" fill="#34d399" />
                <circle cx="172" cy="165" r="4" fill="#10b981" />

                {/* Overhead Smart CCTV Sensor */}
                <path d="M215 15 L245 15 L230 40 Z" fill="#334155" />
                <rect x="220" y="38" width="20" height="12" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                <circle cx="230" cy="44" r="3" fill="#10b981" className="animate-ping" opacity="0.8" />
                <polygon points="210,54 250,54 280,110 180,110" fill="url(#laserGrad)" opacity="0.35" />

                <defs>
                  <linearGradient id="laserGrad" x1="230" y1="44" x2="230" y2="110" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#10b981" stopOpacity="0.8" />
                    <stop offset="1" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2.5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping" />
                  Zone A Telemetry: Nominal
                </span>
                <span className="font-mono text-emerald-400">40 / 40 Nodes Monitored</span>
              </div>
            </div>

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-navy-900/60 border border-slate-800/80">
                <div className="font-bold text-white">RBAC 2.0</div>
                <div className="text-[10px] text-slate-400">Role-Based Guard</div>
              </div>
              <div className="p-2.5 rounded-xl bg-navy-900/60 border border-slate-800/80">
                <div className="font-bold text-emerald-400">YOLOv8 Sim</div>
                <div className="text-[10px] text-slate-400">Vision Stream</div>
              </div>
              <div className="p-2.5 rounded-xl bg-navy-900/60 border border-slate-800/80">
                <div className="font-bold text-teal-400">Live State</div>
                <div className="text-[10px] text-slate-400">localStorage Sync</div>
              </div>
            </div>
          </div>

          {/* Right Column: Centered Glassmorphic Admin Login Form */}
          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            <div className="bg-navy-900/90 border border-slate-800/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 relative">
              
              {/* Card Header */}
              <div className="text-center mb-6">
                <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 mb-3 shadow-inner">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-black text-white tracking-tight">Admin Authentication</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Enter administrative credentials to access the facility control center.
                </p>
              </div>

              {/* Error Message Box */}
              {errorMessage && (
                <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2.5 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
                  <div className="flex-1 leading-relaxed">
                    <p className="font-semibold text-rose-200">Authentication Failed</p>
                    <p className="mt-0.5">{errorMessage}</p>
                  </div>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username / Email Field */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Admin Username or Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={emailOrUsername}
                      onChange={(e) => {
                        setEmailOrUsername(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="admin@parksphere.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950/80 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      autoComplete="username"
                    />
                  </div>
                </div>

                {/* Password Field with Show/Hide toggle */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">
                      Admin Password
                    </label>
                    <span className="text-[11px] text-slate-400">Case-sensitive</span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-navy-950/80 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
                      tabIndex={-1}
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me Checkbox & Reset */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300 hover:text-white">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-700 bg-navy-950 text-emerald-500 focus:ring-emerald-500/40 focus:ring-offset-0 cursor-pointer accent-emerald-500"
                    />
                    <span>Remember admin session</span>
                  </label>
                  <span className="text-[11px] text-emerald-400/90 font-mono">24h Timeout</span>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-3 px-4 rounded-xl font-bold text-sm text-navy-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-md hover:shadow-glow-lg transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                      <span>Verifying Security Clearance...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" />
                      <span>Login as Admin</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Demo Credentials Box & 1-Click Autofill */}
              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <div className="bg-navy-950/70 border border-slate-800 rounded-xl p-3.5 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Demo Credentials for Evaluation</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleAutoFillDemo}
                      className="px-2 py-1 rounded-md bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border border-emerald-500/30 text-[10px] font-bold transition-all"
                    >
                      Autofill Demo
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-slate-300">
                    <div className="bg-navy-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-400">User:</span>
                      <span className="text-emerald-300 font-semibold">admin@parksphere.com</span>
                    </div>
                    <div className="bg-navy-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-400">Pass:</span>
                      <span className="text-emerald-300 font-semibold">Admin@123</span>
                    </div>
                  </div>
                </div>

                {/* Educational / BCA Demo Notice */}
                <p className="mt-3 text-[10px] text-slate-400 text-center leading-relaxed">
                  <strong className="text-slate-300">Development Mode:</strong> Authenticates via environment configuration (<code className="text-emerald-400">VITE_ADMIN_EMAIL</code>). In production, configure HTTPS token-based OAuth2 backend.
                </p>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 px-6 border-t border-slate-800/60 bg-navy-950/80 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>ParkSphere Smart Parking System • Administrative Gateway</span>
          <span className="text-slate-400">BCA Final Year Capstone Project</span>
        </div>
      </footer>
    </div>
  );
};

export default AdminLogin;
