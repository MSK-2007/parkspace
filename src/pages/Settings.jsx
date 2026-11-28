import React, { useState } from 'react';
import Modal from '../components/common/Modal';
import { useParking } from '../context/ParkingContext';
import { useAI } from '../context/AIContext';
import { useToast } from '../context/ToastContext';
import {
  Settings as SettingsIcon,
  Sliders,
  Bell,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle2,
  AlertTriangle,
  Save,
  Cpu,
  Layers,
  Zap
} from 'lucide-react';

const Settings = () => {
  const {
    settings,
    updateSettings,
    pricingConfig,
    setPricingConfig,
    resetToDefaults,
    totalSlots
  } = useParking();

  const {
    isAutoAutomationActive,
    setIsAutoAutomationActive,
    confidenceThreshold,
    setConfidenceThreshold
  } = useAI();

  const { addToast } = useToast();

  const [localSettings, setLocalSettings] = useState(settings);
  const [localPricing, setLocalPricing] = useState(pricingConfig);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const handleSaveAll = (e) => {
    e.preventDefault();
    updateSettings(localSettings);
    setPricingConfig(localPricing);
    addToast('All facility configurations and preferences saved!', 'success');
  };

  const handleConfirmReset = () => {
    resetToDefaults();
    setIsResetModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-emerald-400" />
            <span>Facility System Settings & Preferences</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure parking capacity thresholds, automated simulation pulse, notifications, and factory reset.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-2 transition-all w-fit"
        >
          <Save className="w-4 h-4" />
          <span>Save Preferences</span>
        </button>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-6">
        {/* 1. PARKING CAPACITY & RATE SETTINGS */}
        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Layers className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Parking Capacity & Tariff Configuration</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            {/* Standard Rate */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">Standard Hourly Rate (₹)</label>
              <input
                type="number"
                value={localPricing.standardRate}
                onChange={(e) =>
                  setLocalPricing({ ...localPricing, standardRate: parseInt(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-navy-950 border border-slate-700 rounded-lg font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* EV Rate */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">EV Fast-Charging Rate (₹)</label>
              <input
                type="number"
                value={localPricing.evRate}
                onChange={(e) =>
                  setLocalPricing({ ...localPricing, evRate: parseInt(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-navy-950 border border-slate-700 rounded-lg font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Capacity Threshold */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">
                Capacity Warning Threshold ({localSettings.capacityAlertThreshold}%)
              </label>
              <input
                type="range"
                min="70"
                max="95"
                step="5"
                value={localSettings.capacityAlertThreshold}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, capacityAlertThreshold: parseInt(e.target.value) })
                }
                className="w-full accent-emerald-500 cursor-pointer mt-2"
              />
              <span className="text-[10px] text-slate-500">Triggers peak rush warning above this level</span>
            </div>
          </div>

          {/* Toggles */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
            <div>
              <p className="font-semibold text-white">Auto-Close Inflow Barrier at 100% Capacity</p>
              <p className="text-[11px] text-slate-400">Prevents overflow congestion by automatically blocking gate</p>
            </div>
            <input
              type="checkbox"
              checked={localSettings.autoCloseGateAtFull}
              onChange={(e) =>
                setLocalSettings({ ...localSettings, autoCloseGateAtFull: e.target.checked })
              }
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* 2. DEMO MODE & AI SIMULATION SETTINGS */}
        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">BCA Viva Demo Mode & Simulation Controls</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Auto Traffic Generator Toggle */}
            <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Auto-Simulate Live Traffic Pulse</p>
                <p className="text-[11px] text-slate-400">Alternates random arrivals and departures every 10s</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAutoAutomationActive(!isAutoAutomationActive)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                  isAutoAutomationActive
                    ? 'bg-emerald-500 text-navy-950 shadow-glow-sm'
                    : 'bg-navy-800 text-slate-400 border border-slate-700'
                }`}
              >
                {isAutoAutomationActive ? 'ACTIVE (ON)' : 'PAUSED (OFF)'}
              </button>
            </div>

            {/* AI Confidence Threshold */}
            <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">AI Detection Sensitivity ({confidenceThreshold}%)</p>
                <p className="text-[11px] text-slate-400">YOLOv8 & ANPR Optical OCR minimum confidence</p>
              </div>
              <input
                type="range"
                min="75"
                max="99"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                className="w-24 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 3. NOTIFICATION PREFERENCES */}
        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Bell className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Notification & Alert Preferences</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">In-App Toast Alerts</p>
                <p className="text-[11px] text-slate-400">Display floating status badges for vehicle entry, exit, and billing</p>
              </div>
              <input
                type="checkbox"
                checked={localSettings.pushNotifications}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, pushNotifications: e.target.checked })
                }
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
              <div>
                <p className="text-white font-medium">Peak Hour Rush Notifications</p>
                <p className="text-[11px] text-slate-400">Dispatch alerts when facility exceeds the 85% occupancy threshold</p>
              </div>
              <input
                type="checkbox"
                checked={localSettings.peakHourAlerts}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, peakHourAlerts: e.target.checked })
                }
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 4. FACTORY DEMO DATA RESET */}
        <div className="p-5 rounded-2xl bg-navy-900 border border-red-500/30 shadow-card-dark space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-red-400" />
              <h3 className="text-sm font-bold text-white">Reset Demo Data (External Examination Clean Slate)</h3>
            </div>
            <button
              type="button"
              onClick={() => setIsResetModalOpen(true)}
              className="px-3.5 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold text-xs rounded-xl transition-colors"
            >
              Reset to Factory Seed
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Instantly restores default 40 slots (A1–D10), seeds fresh test historical sessions, and cleans any custom testing anomalies for a flawless viva presentation.
          </p>
        </div>
      </form>

      {/* CONFIRM RESET MODAL */}
      {isResetModalOpen && (
        <Modal
          isOpen={isResetModalOpen}
          onClose={() => setIsResetModalOpen(false)}
          title="Reset to Factory Demo Data?"
          subtitle="This will restore the 40 slots (A1–D10) and seed parking history."
          maxWidth="max-w-sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-slate-300">
              Are you sure? All live changes will be reverted to initial seed data. This is ideal before starting an examiner demonstration.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setIsResetModalOpen(false)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-300 bg-navy-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReset}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-500 rounded-lg shadow-sm transition-colors"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Settings;
