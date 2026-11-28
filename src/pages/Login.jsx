import React, { useState } from 'react';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Mail, Lock, LogIn, ArrowRight, ShieldCheck, Car, Sparkles, CheckCircle2 } from 'lucide-react';

const Login = ({ onNavigateRegister, onLoginSuccess }) => {
  const { login, loginDemo } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    if (password.length < 5) {
      setError('Password must be at least 5 characters long.');
      return;
    }

    const res = login(email, password);
    if (res.success) {
      addToast(`Welcome back, ${res.user.name}!`, 'success');
      if (onLoginSuccess) onLoginSuccess();
    }
  };

  const handleQuickDemo = (role) => {
    const res = loginDemo(role);
    addToast(`Signed in as Demo ${role === 'admin' ? 'Administrator' : 'Driver'}`, 'success');
    if (onLoginSuccess) onLoginSuccess();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-navy-950 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Tagline */}
        <div className="text-center mb-8 flex flex-col items-center">
          <Logo size="lg" className="justify-center mb-3" />
          <p className="text-sm text-slate-400 max-w-sm">
            AI-Enabled Smart Parking and Autonomous Vehicle Guidance System
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-navy-900/90 border border-slate-800 shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
          <div className="mb-6">
            <h2 className="text-xl font-extrabold text-white">Sign In to ParkSphere</h2>
            <p className="text-xs text-slate-400 mt-1">
              Access your real-time parking spot, EV charging, and indoor wayfinding.
            </p>
          </div>

          {/* Quick Demo Buttons for Evaluator / Examiner */}
          <div className="mb-6 p-3 rounded-xl bg-navy-850 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                Examiner Quick Demo Access
              </span>
              <span className="text-[10px] text-emerald-400 font-medium">1-Click</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('user')}
                className="py-2 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Car className="w-3.5 h-3.5" />
                <span>Demo Driver</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('admin')}
                className="py-2 px-3 rounded-lg bg-navy-800 hover:bg-navy-750 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Demo Admin</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="driver@parksphere.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950 border border-slate-700/80 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950 border border-slate-700/80 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs shadow-glow-sm flex items-center justify-center gap-2 transition-all mt-2"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Switch to Register */}
          <div className="mt-6 pt-4 border-t border-slate-800 text-center space-y-2">
            <p className="text-xs text-slate-400">
              New driver on the network?{' '}
              <button
                type="button"
                onClick={onNavigateRegister}
                className="text-emerald-400 font-semibold hover:underline"
              >
                Create Account
              </button>
            </p>

            {/* Dedicated Gateway to Admin Login */}
            <div className="pt-2">
              <a
                href="#/admin/login"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.location.hash !== '#/admin/login') {
                    window.location.hash = '#/admin/login';
                  }
                  window.dispatchEvent(new Event('hashchange'));
                }}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 font-medium px-3 py-1.5 rounded-lg bg-navy-950 border border-slate-800 hover:border-emerald-500/30 transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Restricted Facility: Administrator Login</span>
              </a>
            </div>
          </div>
        </div>

        {/* BCA Final Year Tag */}
        <p className="text-center text-[11px] text-slate-400 mt-6">
          BCA Final Year Project • Smart City IoT & Edge AI Architecture
        </p>
      </div>
    </div>
  );
};

export default Login;
