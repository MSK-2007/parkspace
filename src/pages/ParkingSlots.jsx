import React, { useState } from 'react';
import SlotCard from '../components/parking/SlotCard';
import FloorMap from '../components/parking/FloorMap';
import VehicleEntryModal from '../components/parking/VehicleEntryModal';
import VehicleExitModal from '../components/parking/VehicleExitModal';
import { useParking } from '../context/ParkingContext';
import {
  CarFront,
  Search,
  Filter,
  Map as MapIcon,
  Grid,
  LogIn,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';

const ParkingSlots = ({ onNavigatePage }) => {
  const {
    slots,
    totalSlots,
    availableSlots,
    occupiedSlots,
    reservedSlots,
    occupancyPercentage,
    setSelectedGuidanceSlot
  } = useParking();

  const [activeZone, setActiveZone] = useState('ALL'); // 'ALL' | 'A' | 'B' | 'C' | 'D'
  const [availabilityFilter, setAvailabilityFilter] = useState('all'); // 'all' | 'available' | 'occupied' | 'reserved'
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  // Modals state
  const [entryModalOpen, setEntryModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [targetSlotId, setTargetSlotId] = useState(null);

  // Filter slots
  const filteredSlots = slots.filter((slot) => {
    // Zone filter
    if (activeZone !== 'ALL' && slot.floor !== activeZone) return false;

    // Availability filter (Green = Available, Red = Occupied, Yellow = Reserved)
    if (availabilityFilter === 'available' && slot.status !== 'available') return false;
    if (availabilityFilter === 'occupied' && slot.status !== 'occupied') return false;
    if (availabilityFilter === 'reserved' && slot.status !== 'reserved') return false;

    // Search query: by slot ID (e.g. "B4"), vehicle number, or owner name
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchId = slot.id.toLowerCase().includes(q);
      const matchNumber = slot.vehicleNumber?.toLowerCase().includes(q);
      const matchOwner = slot.ownerName?.toLowerCase().includes(q);
      const matchType = slot.vehicleType?.toLowerCase().includes(q);
      const matchZone = slot.zone?.toLowerCase().includes(q);
      return matchId || matchNumber || matchOwner || matchType || matchZone;
    }

    return true;
  });

  const handleOpenEntry = (slotId = null) => {
    setTargetSlotId(slotId);
    setEntryModalOpen(true);
  };

  const handleOpenExit = (slotId = null) => {
    setTargetSlotId(slotId);
    setExitModalOpen(true);
  };

  const handleGuidance = (slot) => {
    setSelectedGuidanceSlot(slot);
    onNavigatePage('guidance');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <CarFront className="w-6 h-6 text-emerald-400" />
            <span>Smart Parking Management Module</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            40 Monitored Parking Slots (A1–A10, B1–B10, C1–C10, D1–D10) • Real-time Entry & Exit
          </p>
        </div>

        {/* Action Triggers & View Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => handleOpenEntry(null)}
            className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-1.5 transition-all"
          >
            <LogIn className="w-4 h-4" />
            <span>+ Vehicle Entry</span>
          </button>

          <button
            onClick={() => handleOpenExit(null)}
            className="px-3.5 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>- Vehicle Exit</span>
          </button>

          {/* View Mode Toggle: Grid Cards vs 2D Floor Plan */}
          <div className="flex items-center bg-navy-900 border border-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-emerald-500 text-navy-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Cards</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium transition-all ${
                viewMode === 'map'
                  ? 'bg-emerald-500 text-navy-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Floor Plan</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Zone Cards Bar with Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <button
          onClick={() => setActiveZone('ALL')}
          className={`p-3 rounded-xl text-left border transition-all ${
            activeZone === 'ALL'
              ? 'bg-navy-900 border-emerald-500/80 shadow-glow-sm'
              : 'bg-navy-900/60 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Facility Total</span>
          <span className="text-base font-extrabold text-white">All 40 Slots</span>
          <span className="text-[11px] text-emerald-400 font-mono block mt-0.5">
            {availableSlots} Available
          </span>
        </button>

        {['A', 'B', 'C', 'D'].map((zoneKey) => {
          const zoneSlots = slots.filter((s) => s.floor === zoneKey);
          const zoneAvail = zoneSlots.filter((s) => s.status === 'available').length;
          const isActive = activeZone === zoneKey;

          return (
            <button
              key={zoneKey}
              onClick={() => setActiveZone(zoneKey)}
              className={`p-3 rounded-xl text-left border transition-all ${
                isActive
                  ? 'bg-navy-900 border-emerald-500/80 shadow-glow-sm'
                  : 'bg-navy-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Zone {zoneKey}</span>
                <span className="text-[10px] text-slate-500 font-mono">10 Slots</span>
              </div>
              <span className="text-base font-extrabold text-white font-mono">
                {zoneKey}1–{zoneKey}10
              </span>
              <span className={`text-[11px] font-mono block mt-0.5 ${zoneAvail > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {zoneAvail} / 10 Free
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 shadow-card-dark">
        {/* Search Input: Slot, Plate, Owner */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search slot (e.g. B4), vehicle plate, owner name..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-navy-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Availability Filter Buttons with Color Badges */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 text-xs">
          <button
            onClick={() => setAvailabilityFilter('all')}
            className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-colors border ${
              availabilityFilter === 'all'
                ? 'bg-navy-800 text-white border-slate-600'
                : 'bg-navy-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            All Slots ({filteredSlots.length})
          </button>

          <button
            onClick={() => setAvailabilityFilter('available')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold whitespace-nowrap transition-colors border ${
              availabilityFilter === 'available'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-glow-sm'
                : 'bg-navy-950 text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Available ({availableSlots})</span>
          </button>

          <button
            onClick={() => setAvailabilityFilter('occupied')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold whitespace-nowrap transition-colors border ${
              availabilityFilter === 'occupied'
                ? 'bg-red-500/20 text-red-300 border-red-500'
                : 'bg-navy-950 text-red-400 border-red-500/30 hover:border-red-500/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <span>Occupied ({occupiedSlots})</span>
          </button>

          <button
            onClick={() => setAvailabilityFilter('reserved')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold whitespace-nowrap transition-colors border ${
              availabilityFilter === 'reserved'
                ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500'
                : 'bg-navy-950 text-yellow-400 border-yellow-500/30 hover:border-yellow-500/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
            <span>Reserved ({reservedSlots})</span>
          </button>
        </div>
      </div>

      {/* Visual Presentation: Floor Plan or Grid Cards */}
      {viewMode === 'map' ? (
        <FloorMap
          floor={activeZone}
          slots={slots}
          onEntry={handleOpenEntry}
          onExit={handleOpenExit}
          selectedSlotId={null}
        />
      ) : (
        <div>
          {filteredSlots.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-navy-900 border border-slate-800 text-slate-400 text-sm">
              No parking slots matched your current search criteria or filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredSlots.map((slot) => (
                <SlotCard
                  key={slot.id}
                  slot={slot}
                  onEntry={handleOpenEntry}
                  onExit={handleOpenExit}
                  onGuidance={handleGuidance}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Vehicle Entry Modal */}
      {entryModalOpen && (
        <VehicleEntryModal
          isOpen={entryModalOpen}
          onClose={() => setEntryModalOpen(false)}
          initialSlotId={targetSlotId}
          onSuccess={() => onNavigatePage('guidance')}
        />
      )}

      {/* Vehicle Exit Modal */}
      {exitModalOpen && (
        <VehicleExitModal
          isOpen={exitModalOpen}
          onClose={() => setExitModalOpen(false)}
          initialSlotId={targetSlotId}
        />
      )}
    </div>
  );
};

export default ParkingSlots;
