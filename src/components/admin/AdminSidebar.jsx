import React, { useState } from 'react';
import Logo from '../common/Logo';
import { useParking } from '../../context/ParkingContext';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  CarFront,
  Cpu,
  Navigation,
  Users,
  History,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  ExternalLink,
  ArrowLeft,
  Server
} from 'lucide-react';

const AdminSidebar = ({ activeTab, onSelectTab, onLogout, onNavigateDriverPortal }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { availableSlots, totalSlots, registeredVehiclesList } = useParking();
  const { adminSession, adminLogout } = useAuth();

  const navItems = [
    {
      id: 'overview',
      label: 'Overview',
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
      badge: 'Smart'
    },
    {
      id: 'vehicles',
      label: 'Vehicle Records',
      icon: Users,
      badge: `${registeredVehiclesList.length}`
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
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      badge: null
    }
  ];

  const handleTabClick = (id) => {
    onSelectTab(id);
    setIsMobileOpen(false);
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else {
      adminLogout();
    }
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
        className={`fixed lg:static top-0 bottom-0 left-0 z-40 w-64 bg-navy-900 border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top: Logo & System Clearance Pill */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              Admin
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-navy-950 border border-slate-800 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] text-slate-300 font-medium">Supervisor Control Active</span>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex-1 py-3 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Admin Navigation
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-glow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-navy-850'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-md font-mono ${
                      isActive
                        ? 'bg-emerald-500/25 text-emerald-300'
                        : 'bg-navy-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Quick link to return to Driver Portal */}
          <div className="pt-3 mt-3 border-t border-slate-800">
            <button
              onClick={() => {
                setIsMobileOpen(false);
                if (onNavigateDriverPortal) onNavigateDriverPortal();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-emerald-300 hover:bg-navy-850 transition-all border border-dashed border-slate-800 hover:border-emerald-500/40"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-emerald-400" />
              <span>Back to Driver Portal</span>
            </button>
          </div>
        </div>

        {/* Bottom: Admin Profile & Logout Button */}
        <div className="p-3 border-t border-slate-800 bg-navy-950/60">
          <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 mb-2">
            <div className="flex items-center gap-2.5">
              <img
                src={
                  adminSession?.avatar ||
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250'
                }
                alt="Admin Profile"
                className="w-8 h-8 rounded-lg object-cover border border-emerald-500/40"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-white truncate">
                  {adminSession?.name || 'System Administrator'}
                </div>
                <div className="text-[10px] text-emerald-400 truncate font-mono">
                  {adminSession?.email || 'admin@parksphere.com'}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogoutClick}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-rose-200 border border-rose-500/30 text-xs font-bold transition-all shadow-sm group"
          >
            <LogOut className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5 text-rose-400" />
            <span>Logout from Admin</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
