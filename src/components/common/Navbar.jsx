import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useParking } from '../../context/ParkingContext';
import {
  Bell,
  Search,
  User,
  Shield,
  LogOut,
  ChevronDown,
  Sparkles,
  Radio,
  CheckCheck,
  Trash2,
  Clock,
  Car
} from 'lucide-react';

const Navbar = ({ onOpenProfileModal }) => {
  const { currentUser, switchRole, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAllNotifications } = useNotifications();
  const { triggerSensorSimulation } = useParking();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-navy-900/80 backdrop-blur-md border-b border-slate-800/80">
      {/* Left: System Status & Live Clock */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-navy-800/60 border border-slate-700/60 text-xs text-slate-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-medium text-emerald-400">AI Core Online</span>
          <span className="text-slate-600">|</span>
          <span className="font-mono text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" />
            {currentTime}
          </span>
        </div>

        {/* Quick Simulation Trigger for BCA Viva demonstration */}
        <button
          onClick={triggerSensorSimulation}
          title="Simulate vehicle arrival/departure sensor event"
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all duration-200"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Simulate Sensor</span>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Role Toggle Pill */}
        <div className="flex items-center bg-navy-800 rounded-lg p-0.5 border border-slate-700/60 text-xs">
          <button
            onClick={() => currentUser?.role !== 'user' && switchRole()}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-all ${
              currentUser?.role === 'user'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>Driver</span>
          </button>
          <button
            onClick={() => {
              window.location.hash = '#/admin/dashboard';
              window.dispatchEvent(new Event('hashchange'));
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-all ${
              currentUser?.role === 'admin'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsProfileOpen(false);
            }}
            className="relative p-2 rounded-lg bg-navy-800/80 hover:bg-navy-750 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-navy-950 ring-2 ring-navy-900">
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-navy-900 border border-slate-700/80 shadow-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between p-3.5 bg-navy-850 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-white">Live Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-400 rounded-full font-medium">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={markAllAsRead}
                    title="Mark all as read"
                    className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Read all
                  </button>
                  <button
                    onClick={clearAllNotifications}
                    title="Clear list"
                    className="text-xs text-slate-400 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No active notifications.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={`p-3 text-left transition-colors cursor-pointer hover:bg-navy-800/60 ${
                        !n.read ? 'bg-emerald-500/5' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold text-slate-200">
                          {n.title}
                        </span>
                        <span className="text-[10px] text-slate-500">{n.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-navy-800/80 transition-colors border border-transparent hover:border-slate-700/60"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-emerald-500/40 bg-navy-800 flex items-center justify-center">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-4 h-4 text-emerald-400" />
              )}
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-semibold text-white leading-tight">
                {currentUser?.name || 'Driver'}
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">
                {currentUser?.role === 'admin' ? 'Administrator' : currentUser?.vehiclePlate || 'User'}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl bg-navy-900 border border-slate-700/80 shadow-2xl z-50 overflow-hidden py-1">
              <div className="p-3 border-b border-slate-800 bg-navy-850">
                <p className="text-xs font-bold text-white">{currentUser?.name}</p>
                <p className="text-[11px] text-slate-400">{currentUser?.email}</p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-emerald-400 font-medium">
                  <span>Wallet Balance</span>
                  <span className="font-mono font-bold">₹{currentUser?.walletBalance || 0}</span>
                </div>
              </div>

              <div className="p-1">
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    if (onOpenProfileModal) onOpenProfileModal();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-navy-800 rounded-lg transition-colors"
                >
                  <User className="w-4 h-4 text-emerald-400" />
                  <span>Edit Profile & Vehicles</span>
                </button>

                <button
                  onClick={() => {
                    switchRole();
                    setIsProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-navy-800 rounded-lg transition-colors"
                >
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Switch to {currentUser?.role === 'admin' ? 'Driver View' : 'Admin View'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
