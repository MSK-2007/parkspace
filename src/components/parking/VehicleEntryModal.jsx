import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { useParking, getFormattedTimestamp } from '../../context/ParkingContext';
import { useAuth } from '../../context/AuthContext';
import { Car, User, Clock, ArrowRight, ShieldCheck, AlertCircle, CheckCircle2, Hash } from 'lucide-react';

const VehicleEntryModal = ({ isOpen, onClose, initialSlotId = null, onSuccess }) => {
  const { slots, enterVehicle } = useParking();
  const { currentUser } = useAuth();

  const availableSlots = slots.filter((s) => s.status === 'available');

  const [selectedSlotId, setSelectedSlotId] = useState(initialSlotId || availableSlots[0]?.id || 'A1');
  const [vehicleNumber, setVehicleNumber] = useState(currentUser?.vehiclePlate || 'KA-03-NC-4491');
  const [ownerName, setOwnerName] = useState(currentUser?.name || 'Manish Kumar');
  const [vehicleType, setVehicleType] = useState('Car (Sedan)');
  const [error, setError] = useState('');
  const [liveTime, setLiveTime] = useState(getFormattedTimestamp());

  useEffect(() => {
    if (initialSlotId) {
      setSelectedSlotId(initialSlotId);
    } else if (availableSlots.length > 0 && !availableSlots.some(s => s.id === selectedSlotId)) {
      setSelectedSlotId(availableSlots[0].id);
    }
  }, [initialSlotId, availableSlots]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(getFormattedTimestamp());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const currentSlotObj = slots.find((s) => s.id === selectedSlotId);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedSlotId) {
      setError('Please select an available parking slot.');
      return;
    }
    if (!vehicleNumber.trim()) {
      setError('Please enter a vehicle registration number (e.g. KA-01-AB-1234).');
      return;
    }
    if (!ownerName.trim()) {
      setError('Please enter the vehicle owner name.');
      return;
    }

    const result = enterVehicle({
      slotId: selectedSlotId,
      vehicleNumber: vehicleNumber.toUpperCase().trim(),
      ownerName: ownerName.trim(),
      vehicleType,
      hourlyRate: currentSlotObj?.hourlyRate || 40
    });

    if (result.success) {
      if (onSuccess) onSuccess(result);
      onClose();
    } else {
      setError(result.error || 'Failed to register vehicle entry.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Smart Vehicle Entry Registration"
      subtitle="Record vehicle registration number, owner name, and assign parking slot."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Slot Selection */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
            <span>Select Available Slot <span className="text-emerald-400">*</span></span>
            <span className="text-[11px] text-emerald-400 font-mono">
              {availableSlots.length} Slots Available (Green)
            </span>
          </label>
          <div className="relative">
            <Hash className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <select
              value={selectedSlotId}
              onChange={(e) => setSelectedSlotId(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
              required
            >
              {availableSlots.length === 0 ? (
                <option value="">No available slots</option>
              ) : (
                availableSlots.map((s) => (
                  <option key={s.id} value={s.id}>
                    Slot {s.id} – {s.zone} (₹{s.hourlyRate}/hr) - {s.type}
                  </option>
                ))
              )}
            </select>
          </div>
          {currentSlotObj && (
            <p className="text-[11px] text-slate-400 mt-1">
              Location: <span className="text-slate-200">{currentSlotObj.floorName}</span> • Rate: <span className="text-emerald-400 font-mono font-bold">₹{currentSlotObj.hourlyRate}/hr</span>
            </p>
          )}
        </div>

        {/* Vehicle Registration Number */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Vehicle Registration Number <span className="text-emerald-400">*</span>
          </label>
          <div className="relative">
            <Car className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
              placeholder="e.g. KA-01-MJ-4590"
              className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-0.5">Automated Optical Number Plate Recognition (ANPR) Format</p>
        </div>

        {/* Owner Name */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Vehicle Owner Name <span className="text-emerald-400">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="e.g. Manish Kumar"
              className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>
        </div>

        {/* Vehicle Type */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Vehicle Classification
            </label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="Car (Sedan)">Car (Sedan)</option>
              <option value="SUV / MUV">SUV / MUV</option>
              <option value="EV (Electric Vehicle)">EV (Electric Vehicle)</option>
              <option value="Two-Wheeler / Bike">Two-Wheeler</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Entry Timestamp (Recorded)
            </label>
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-navy-950 border border-slate-800 text-xs font-mono text-emerald-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{liveTime}</span>
            </div>
          </div>
        </div>

        {/* Summary Box */}
        <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-800 text-xs space-y-1.5">
          <div className="flex justify-between text-slate-400">
            <span>Target Bay:</span>
            <span className="font-mono font-bold text-white">Slot {selectedSlotId}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Initial Status Transition:</span>
            <span className="text-emerald-400 font-semibold">Available (Green) ➔ Occupied (Red)</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Base Hourly Rate:</span>
            <span className="font-mono text-emerald-400 font-bold">₹{currentSlotObj?.hourlyRate || 40}/hr</span>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-navy-800 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={availableSlots.length === 0}
            className="px-5 py-2 text-xs font-bold text-navy-950 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-glow-sm flex items-center gap-2 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Confirm Vehicle Entry</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default VehicleEntryModal;
