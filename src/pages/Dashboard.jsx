import React, { useState } from 'react';
import StatCard from '../components/common/StatCard';
import LiveCameraFeed from '../components/dashboard/LiveCameraFeed';
import OccupancyChart from '../components/dashboard/OccupancyChart';
import QuickBookWidget from '../components/dashboard/QuickBookWidget';
import LiveActivityFeed from '../components/dashboard/LiveActivityFeed';
import VehicleEntryModal from '../components/parking/VehicleEntryModal';
import VehicleExitModal from '../components/parking/VehicleExitModal';
import { useParking } from '../context/ParkingContext';
import { useAuth } from '../context/AuthContext';
import {
  CarFront,
  CheckCircle2,
  AlertCircle,
  Activity,
  ArrowRight,
  Sparkles,
  Clock,
  Car,
  LogIn,
  LogOut,
  Layers
} from 'lucide-react';

const Dashboard = ({ onNavigatePage }) => {
  const {
    slots,
    totalSlots,
    availableSlots,
    occupiedSlots,
    reservedSlots,
    occupancyPercentage,
    history,
    setSelectedGuidanceSlot,
    triggerSensorSimulation
  } = useParking();

  const { currentUser } = useAuth();

  // Modals state
  const [entryModalOpen, setEntryModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  const handleOpenEntry = (slotId = null) => {
    setSelectedSlotId(slotId);
    setEntryModalOpen(true);
  };

  const handleOpenExit = (slotId = null) => {
    setSelectedSlotId(slotId);
    setExitModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-slate-800 shadow-card-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-full bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Smart Parking Management Module
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">• 40 Monitored Bays (A1–D10)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="text-emerald-400">{currentUser?.name || 'Driver'}</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Real-time monitoring of 40 parking bays across Zones A, B, C, and D. Automated vehicle number & owner registration with instant duration calculation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => handleOpenEntry(null)}
              className="py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-2 transition-all"
            >
              <LogIn className="w-4 h-4" />
              <span>+ Vehicle Entry</span>
            </button>
            <button
              onClick={() => handleOpenExit(null)}
              className="py-2.5 px-4 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>- Vehicle Exit</span>
            </button>
            <button
              onClick={() => onNavigatePage('slots')}
              className="py-2.5 px-3.5 bg-navy-800 hover:bg-navy-750 text-slate-200 border border-slate-700 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <span>View All 40 Slots</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>
        </div>
      </div>

      {/* DASHBOARD STATISTICS - Exactly as requested */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Total Parking Slots */}
        <StatCard
          title="Total Parking Slots"
          value={totalSlots}
          subtext="A1–A10, B1–B10, C1–C10, D1–D10"
          icon={CarFront}
        />

        {/* 2. Occupied Slots (Red) */}
        <StatCard
          title="Occupied Slots"
          value={occupiedSlots}
          subtext={`${reservedSlots} additionally reserved`}
          icon={Car}
          change="Red Status"
          trend="down"
        />

        {/* 3. Available Slots (Green) */}
        <StatCard
          title="Available Slots"
          value={availableSlots}
          subtext="Ready for immediate vehicle entry"
          icon={CheckCircle2}
          change="Green Status"
          trend="up"
        />

        {/* 4. Occupancy Percentage */}
        <StatCard
          title="Occupancy Percentage"
          value={`${occupancyPercentage}%`}
          subtext="Dynamic utilization metric"
          icon={Activity}
          change={occupancyPercentage > 75 ? 'Peak Hour' : 'Optimal'}
          trend={occupancyPercentage > 75 ? 'down' : 'up'}
        />
      </div>

      {/* Live 40-Slot Quick Overview Matrix with Green, Red, Yellow Colors */}
      <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Live 40-Slot Facility Overview (A1–D10)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any bay to trigger vehicle entry (Green) or vehicle exit (Red).
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs bg-navy-950 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium text-[11px]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              {availableSlots} Available
            </span>
            <span className="flex items-center gap-1.5 text-red-400 font-medium text-[11px]">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
              {occupiedSlots} Occupied
            </span>
            <span className="flex items-center gap-1.5 text-yellow-400 font-medium text-[11px]">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_8px_#eab308]" />
              {reservedSlots} Reserved
            </span>
          </div>
        </div>

        {/* 40 Slot Quick Matrix Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
          {slots.map((slot) => {
            const isAvail = slot.status === 'available';
            const isOcc = slot.status === 'occupied';
            const isRes = slot.status === 'reserved';

            let btnStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-300 hover:bg-emerald-500/20';
            if (isOcc) btnStyle = 'bg-red-950/40 border-red-500 text-red-300 hover:bg-red-500/20';
            else if (isRes) btnStyle = 'bg-amber-950/40 border-yellow-500 text-yellow-300 hover:bg-yellow-500/20';

            return (
              <button
                key={slot.id}
                onClick={() => {
                  if (isAvail) handleOpenEntry(slot.id);
                  else handleOpenExit(slot.id);
                }}
                title={
                  isAvail
                    ? `Slot ${slot.id}: Available (Click for Entry)`
                    : `Slot ${slot.id}: ${slot.vehicleNumber} (${slot.ownerName}) - Click to Exit`
                }
                className={`p-2 rounded-lg border text-center transition-all flex flex-col items-center justify-between h-14 ${btnStyle}`}
              >
                <span className="text-xs font-mono font-extrabold">{slot.id}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    isAvail
                      ? 'bg-emerald-400 shadow-[0_0_6px_#10b981]'
                      : isOcc
                      ? 'bg-red-500 shadow-[0_0_6px_#ef4444]'
                      : 'bg-yellow-400 shadow-[0_0_6px_#eab308]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: AI Vision & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Computer Vision & LSTM Occupancy Graph */}
        <div className="lg:col-span-2 space-y-6">
          <LiveCameraFeed />
          <OccupancyChart />
        </div>

        {/* Right Column (1 col): AI Recommender & Live Activity Feed */}
        <div className="space-y-6">
          <LiveActivityFeed />

          <QuickBookWidget
            onSelectSlot={(slot) => handleOpenEntry(slot.id)}
            onOpenGuidance={(slot) => {
              setSelectedGuidanceSlot(slot);
              onNavigatePage('guidance');
            }}
          />

          {/* Recent Parking Activity Table */}
          <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Recent Vehicle Sessions</span>
              </h4>
              <button
                onClick={() => onNavigatePage('history')}
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2.5">
              {history.slice(0, 4).map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-3 rounded-xl bg-navy-850/80 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-800 border border-slate-700 flex items-center justify-center font-mono font-bold text-emerald-400 text-xs">
                      {ticket.slotId}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white font-mono">
                        {ticket.vehicleNumber || ticket.vehiclePlate}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {ticket.ownerName || ticket.driverName || 'Driver'} • {ticket.zone || ticket.floor}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ticket.status === 'Active'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {ticket.status}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">
                      {ticket.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800">
              <button
                onClick={triggerSensorSimulation}
                className="w-full py-2 bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white rounded-lg text-xs font-medium border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Simulate Sensor Arrival / Departure</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Entry Modal */}
      {entryModalOpen && (
        <VehicleEntryModal
          isOpen={entryModalOpen}
          onClose={() => setEntryModalOpen(false)}
          initialSlotId={selectedSlotId}
          onSuccess={() => onNavigatePage('guidance')}
        />
      )}

      {/* Vehicle Exit Modal */}
      {exitModalOpen && (
        <VehicleExitModal
          isOpen={exitModalOpen}
          onClose={() => setExitModalOpen(false)}
          initialSlotId={selectedSlotId}
        />
      )}
    </div>
  );
};

export default Dashboard;
