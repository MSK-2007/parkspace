import React, { useState } from 'react';
import Logo from './Logo';
import { useParking } from '../../context/ParkingContext';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  CarFront,
  Navigation,
  History,
  ShieldCheck,
  Menu,
  X,
  Sparkles,
  Zap,
  Info,
  Cpu,
  BarChart3,
  Settings
} from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { availableSlots, totalSlots, occupancyPercentage } = useParking();
  const { currentUser } = useAuth();

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: 'Live'
    },
    {
      id: 'slots',
      label: 'Parking Slots',
      icon: CarFront,
      badge: `${availableSlots} Open`
    },
    {
      id: 'aimonitoring',
      label: 'AI Monitoring',
      icon: Cpu,
      badge: 'Simulated'
    },
    {
      id: 'guidance',
      label: 'Vehicle Guidance',
      icon: Navigation,
      badge: 'AI Route'
    },
    {
      id: 'history',
      label: 'Parking History',
      icon: History,
      badge: null
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      badge: '24h'
    },
    {
      id: 'admin',
      label: 'Admin Panel',
      icon: ShieldCheck,
      badge: currentUser?.role === 'admin' ? 'Admin' : null
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      badge: null
    }
  ];

  const handleNavClick = (id) => {
    if (id === 'admin') {
      window.location.hash = '#/admin/dashboard';
      window.dispatchEvent(new Event('hashchange'));
      setIsMobileOpen(false);
      return;
    }
    setActivePage(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Hamburger Button */}
      <div className="lg:hidden fixed top-3 left-4 z-40">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-lg bg-navy-850 text-slate-200 border border-slate-700/80 shadow-lg hover:text-white focus:outline-none"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-navy-950/80 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-navy-900 border-r border-slate-800/80 flex flex-col z-40 transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center px-5 border-b border-slate-800/80 bg-navy-900/90">
          <Logo size="default" />
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            System Modules
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-glow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-navy-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-navy-800 text-slate-400 border border-slate-700/60'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Facility Status Widget */}
        <div className="p-4 border-t border-slate-800/80 bg-navy-950/60 m-3 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-slate-400 font-medium">Facility Capacity</span>
            <span className="font-mono font-bold text-emerald-400">{occupancyPercentage}%</span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-navy-800 rounded-full h-2 overflow-hidden mb-3">
            <div
              className={`h-full transition-all duration-500 ${
                occupancyPercentage > 85
                  ? 'bg-rose-500'
                  : occupancyPercentage > 65
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${occupancyPercentage}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
              {availableSlots} Available
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-400 inline-block"></span>
              {totalSlots - availableSlots} Occupied
            </span>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              EV Fast Charge
            </span>
            <span className="text-emerald-400 font-semibold">Active</span>
          </div>
        </div>

        {/* BCA Final Project Credits */}
        <div className="px-5 py-2.5 text-[10px] text-slate-400 text-center border-t border-slate-800/40">
          ParkSphere v2.4 • BCA Final Year Project
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
