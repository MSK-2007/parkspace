import React, { useState } from 'react';
import RouteVisualizer from '../components/guidance/RouteVisualizer';
import TurnInstructions from '../components/guidance/TurnInstructions';
import { useParking } from '../context/ParkingContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Navigation,
  Compass,
  MapPin,
  Clock,
  Car,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Zap,
  ArrowRight,
  Search,
  Check,
  BookmarkCheck,
  ShieldCheck,
  LogIn
} from 'lucide-react';

const VehicleGuidance = ({ onNavigatePage }) => {
  const {
    slots,
    selectedGuidanceSlot,
    setSelectedGuidanceSlot,
    enterVehicle,
    reserveSlot
  } = useParking();

  const { currentUser } = useAuth();
  const { addToast } = useToast();

  // State: Vehicle Registration Number Input
  const [vehicleNumber, setVehicleNumber] = useState(currentUser?.vehiclePlate || 'KA-03-NC-4491');
  const [ownerName, setOwnerName] = useState(currentUser?.name || 'Manish Kumar');

  // Filter available slots
  const availableSlots = slots.filter((s) => s.status === 'available');

  // Recommendation logic: find the available slot closest to entrance (Zone A, lowest number)
  const recommendedSlot =
    availableSlots.find((s) => s.floor === 'A') ||
    availableSlots.find((s) => s.floor === 'B') ||
    availableSlots[0] ||
    slots[0];

  // Active slot for guidance routing
  const [activeSlotId, setActiveSlotId] = useState(
    selectedGuidanceSlot?.id || recommendedSlot?.id || 'A2'
  );

  const activeSlot = slots.find((s) => s.id === activeSlotId) || slots[0];

  // Distance calculation simulation
  const getSlotDistance = (slot) => {
    if (!slot) return '25m';
    if (slot.floor === 'A') return `${12 + (parseInt(slot.id.replace(/\D/g, '')) || 1) * 3}m`;
    if (slot.floor === 'B') return `${40 + (parseInt(slot.id.replace(/\D/g, '')) || 1) * 3}m`;
    if (slot.floor === 'C') return `${75 + (parseInt(slot.id.replace(/\D/g, '')) || 1) * 3}m`;
    return `${100 + (parseInt(slot.id.replace(/\D/g, '')) || 1) * 3}m`;
  };

  const handleSelectSlot = (slotId) => {
    setActiveSlotId(slotId);
    const target = slots.find((s) => s.id === slotId);
    if (target) setSelectedGuidanceSlot(target);
  };

  // 1-Click Action: Reserve / Enter Slot
  const handleReserveNow = () => {
    if (!vehicleNumber.trim()) {
      addToast('Please enter your vehicle registration number.', 'error');
      return;
    }

    if (activeSlot.status !== 'available') {
      addToast(`Slot ${activeSlot.id} is currently ${activeSlot.status}. Please select an available slot.`, 'warning');
      return;
    }

    const res = enterVehicle({
      slotId: activeSlot.id,
      vehicleNumber: vehicleNumber.toUpperCase().trim(),
      ownerName: ownerName.trim() || 'Driver',
      vehicleType: 'Car',
      hourlyRate: activeSlot.hourlyRate
    });

    if (res.success) {
      addToast(`Slot ${activeSlot.id} confirmed and reserved for ${vehicleNumber}! Follow the green navigation route.`, 'success');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Navigation className="w-6 h-6 text-emerald-400" />
            <span>AI Autonomous Vehicle Guidance</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Shortest-path indoor wayfinding with turn-by-turn guidance and automated slot reservation.
          </p>
        </div>

        {/* Quick Plate Selector */}
        <div className="flex items-center gap-2 bg-navy-900 border border-slate-800 p-2 rounded-xl text-xs">
          <span className="text-slate-400">Quick Plate:</span>
          {['KA-03-NC-4491', 'MH-02-EE-8821', 'DL-01-CQ-5511'].map((plate) => (
            <button
              key={plate}
              onClick={() => setVehicleNumber(plate)}
              className={`px-2 py-1 rounded font-mono font-bold transition-colors ${
                vehicleNumber === plate
                  ? 'bg-emerald-500 text-navy-950'
                  : 'bg-navy-800 text-slate-300 hover:text-white'
              }`}
            >
              {plate}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Vehicle Registration & Slot Search Bar */}
      <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        {/* Vehicle Registration Number Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Car className="w-4 h-4 text-emerald-400" />
            <span>Vehicle Registration Number</span>
          </label>
          <input
            type="text"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
            placeholder="e.g. KA-01-AB-1234"
            className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-xs font-mono font-bold uppercase text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Owner Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Driver / Owner Name
          </label>
          <input
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="e.g. Manish Kumar"
            className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Select from Available Slots */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex justify-between">
            <span>Choose Destination Slot</span>
            <span className="text-emerald-400 font-mono text-[11px]">{availableSlots.length} Available</span>
          </label>
          <select
            value={activeSlotId}
            onChange={(e) => handleSelectSlot(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-xs font-mono font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
          >
            {slots.map((s) => (
              <option key={s.id} value={s.id}>
                Slot {s.id} – {s.zone} ({s.status.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. AI Recommended Nearest Slot Banner */}
      {recommendedSlot && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-navy-900 to-navy-900 border border-emerald-500/40 shadow-glow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center font-mono font-black text-emerald-400 text-xl shadow-sm">
              {recommendedSlot.id}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  AI Recommended Nearest Slot
                </span>
                <span className="text-xs text-slate-400 font-mono">Shortest Inflow Route</span>
              </div>
              <h3 className="text-sm font-bold text-white mt-0.5">
                Slot {recommendedSlot.id} • {recommendedSlot.floorName}
              </h3>
              <p className="text-xs text-slate-400">
                Walking Distance to Core Elevator: <span className="text-emerald-400 font-mono font-semibold">15 meters</span> • Est. Inflow: 35s
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => handleSelectSlot(recommendedSlot.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeSlotId === recommendedSlot.id
                  ? 'bg-emerald-500 text-navy-950 shadow-glow-sm'
                  : 'bg-navy-850 hover:bg-navy-800 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {activeSlotId === recommendedSlot.id ? '✓ Selected as Route Target' : 'Select Nearest Slot'}
            </button>
          </div>
        </div>
      )}

      {/* 3. Selected Slot Status Inspector & Action Bar */}
      <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-navy-850 border border-slate-700 flex items-center justify-center font-mono font-black text-lg text-white">
            {activeSlot.id}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">Target Bay: Slot {activeSlot.id}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  activeSlot.status === 'available'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : activeSlot.status === 'occupied'
                    ? 'bg-red-500/20 text-red-300 border-red-500/40'
                    : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
                }`}
              >
                {activeSlot.status.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeSlot.floorName} • Distance from Gate 1: <strong className="text-slate-200">{getSlotDistance(activeSlot)}</strong> • Rate: <strong className="text-emerald-400">₹{activeSlot.hourlyRate}/hr</strong>
            </p>
          </div>
        </div>

        {/* Reserve Slot Action Button */}
        <div className="flex items-center gap-2">
          {activeSlot.status === 'available' ? (
            <button
              onClick={handleReserveNow}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-2 transition-all"
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>Reserve Slot {activeSlot.id} Now</span>
            </button>
          ) : (
            <div className="px-3.5 py-1.5 rounded-xl bg-navy-950 border border-slate-800 text-xs text-slate-400 flex items-center gap-2 font-mono">
              <Car className="w-4 h-4 text-emerald-400" />
              <span>Currently {activeSlot.status.toUpperCase()} ({activeSlot.vehicleNumber || 'Vehicle'})</span>
            </div>
          )}
        </div>
      </div>

      {/* 4. Visual Parking Route & Turn-by-Turn Directions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Route Canvas */}
        <div className="lg:col-span-2">
          <RouteVisualizer targetSlot={activeSlot} />
        </div>

        {/* Step-by-Step Directions */}
        <div>
          <TurnInstructions targetSlot={activeSlot} />
        </div>
      </div>
    </div>
  );
};

export default VehicleGuidance;
