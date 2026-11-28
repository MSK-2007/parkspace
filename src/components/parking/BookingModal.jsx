import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useParking } from '../../context/ParkingContext';
import { Car, Clock, Zap, Shield, CheckCircle2, AlertCircle } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, slot, onSuccess }) => {
  const { currentUser } = useAuth();
  const { bookSlot, pricingConfig } = useParking();

  const [durationHours, setDurationHours] = useState(2);
  const [vehiclePlate, setVehiclePlate] = useState(currentUser?.vehiclePlate || 'KA-03-NC-4491');
  const [vehicleModel, setVehicleModel] = useState(currentUser?.vehicleModel || 'Honda City');
  const [needEvCharging, setNeedEvCharging] = useState(slot?.type === 'EV');
  const [validationError, setValidationError] = useState('');

  if (!slot) return null;

  const baseRate = slot.hourlyRate || 40;
  const surgeMultiplier = pricingConfig.surgeActive ? pricingConfig.peakSurgeMultiplier : 1;
  const effectiveHourly = Math.round(baseRate * surgeMultiplier);
  const totalAmount = effectiveHourly * durationHours;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    // Validation
    if (!vehiclePlate || vehiclePlate.trim().length < 5) {
      setValidationError('Please enter a valid vehicle license plate number (e.g. KA-01-AB-1234).');
      return;
    }

    const result = bookSlot({
      slotId: slot.id,
      vehiclePlate: vehiclePlate.toUpperCase().trim(),
      vehicleModel,
      durationHours,
      driverName: currentUser?.name || 'Driver'
    });

    if (result.success) {
      if (onSuccess) onSuccess(result.ticket);
      onClose();
    } else {
      setValidationError(result.error || 'Failed to book slot.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Reserve Slot ${slot.id}`}
      subtitle={`${slot.floorName} • ${slot.zone}`}
    >
      <form onSubmit={handleBookingSubmit} className="space-y-4">
        {/* Slot Overview Summary */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-navy-850 border border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-mono font-extrabold text-white">{slot.id}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                {slot.type} Bay
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Distance from Gate: <span className="text-slate-200">{slot.distanceFromGate}</span>
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Base Rate</span>
            <span className="text-lg font-mono font-bold text-emerald-400">₹{effectiveHourly}/hr</span>
            {pricingConfig.surgeActive && (
              <span className="text-[10px] text-amber-400 block">Rush hour +25%</span>
            )}
          </div>
        </div>

        {/* Validation Error Message */}
        {validationError && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Vehicle Registration Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              License Plate No. <span className="text-emerald-400">*</span>
            </label>
            <div className="relative">
              <Car className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value.toUpperCase())}
                placeholder="KA-01-AB-1234"
                className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono font-semibold text-white uppercase focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Vehicle Model
            </label>
            <input
              type="text"
              value={vehicleModel}
              onChange={(e) => setVehicleModel(e.target.value)}
              placeholder="e.g. Honda City / Hyundai Creta"
              className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Duration Slider */}
        <div className="p-3.5 rounded-xl bg-navy-850 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              Estimated Duration
            </label>
            <span className="text-sm font-mono font-bold text-white">
              {durationHours} {durationHours === 1 ? 'Hour' : 'Hours'}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="1"
            value={durationHours}
            onChange={(e) => setDurationHours(parseInt(e.target.value))}
            className="w-full accent-emerald-500 bg-navy-800 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>1 Hour</span>
            <span>4 Hours</span>
            <span>8 Hours</span>
          </div>
        </div>

        {/* EV Option Toggle if EV slot */}
        {slot.type === 'EV' && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-xs font-semibold text-white">Enable 50kW Fast Charging</p>
                <p className="text-[10px] text-slate-400">Automatic connector unlocking at slot</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={needEvCharging}
              onChange={(e) => setNeedEvCharging(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
        )}

        {/* Total Cost Breakdown */}
        <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-800/80">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Parking Fee ({durationHours} hrs × ₹{effectiveHourly})</span>
            <span className="font-mono text-slate-200">₹{totalAmount}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>AI Smart Barrier Access & Guidance</span>
            <span className="text-emerald-400 font-semibold">Included FREE</span>
          </div>
          <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
            <span className="text-xs font-bold text-white uppercase">Total Payable</span>
            <span className="text-xl font-mono font-extrabold text-emerald-400">
              ₹{totalAmount}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-navy-800 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-glow-sm flex items-center gap-2 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            Confirm & Reserve
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default BookingModal;
