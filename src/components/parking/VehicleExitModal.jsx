import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { useParking, calculateParkingDuration, getFormattedTimestamp } from '../../context/ParkingContext';
import { Car, User, Clock, ArrowRight, CheckCircle2, AlertCircle, Receipt, Printer, QrCode } from 'lucide-react';

const VehicleExitModal = ({ isOpen, onClose, initialSlotId = null, onSuccess }) => {
  const { slots, exitVehicle } = useParking();

  const occupiedSlots = slots.filter((s) => s.status === 'occupied' || s.status === 'reserved');

  const [selectedSlotId, setSelectedSlotId] = useState(initialSlotId || occupiedSlots[0]?.id || '');
  const [completedSummary, setCompletedSummary] = useState(null);
  const [error, setError] = useState('');
  const [currentExitTime, setCurrentExitTime] = useState(getFormattedTimestamp());

  useEffect(() => {
    if (initialSlotId) {
      setSelectedSlotId(initialSlotId);
    } else if (occupiedSlots.length > 0 && !occupiedSlots.some(s => s.id === selectedSlotId)) {
      setSelectedSlotId(occupiedSlots[0].id);
    }
  }, [initialSlotId, occupiedSlots]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentExitTime(getFormattedTimestamp());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const currentSlotObj = slots.find((s) => s.id === selectedSlotId);

  // Compute live duration & fee preview
  const liveDuration = currentSlotObj?.entryTime
    ? calculateParkingDuration(currentSlotObj.entryTime, currentExitTime)
    : { durationText: '1h 00m', billableHours: 1 };

  const estimatedFee = (currentSlotObj?.hourlyRate || 40) * liveDuration.billableHours;

  const handleProcessExit = () => {
    setError('');

    if (!selectedSlotId) {
      setError('Please select an occupied parking slot to release.');
      return;
    }

    const result = exitVehicle(selectedSlotId, currentExitTime);
    if (result.success) {
      setCompletedSummary(result.summary);
      if (onSuccess) onSuccess(result.summary);
    } else {
      setError(result.error || 'Failed to process vehicle exit.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setCompletedSummary(null);
        onClose();
      }}
      title={completedSummary ? "Vehicle Exit Receipt" : "Vehicle Exit & Checkout"}
      subtitle={completedSummary ? `Reference Ref: ${completedSummary.slotId}-EXIT` : "Calculate parking duration, record exit timestamp, and release slot."}
      maxWidth={completedSummary ? "max-w-md" : "max-w-lg"}
    >
      {/* If exit is confirmed, display the receipt */}
      {completedSummary ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-3 font-sans">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h4 className="text-base font-extrabold text-white">ParkSphere Exit Receipt</h4>
                <p className="text-[11px] text-emerald-400 font-mono">STATUS: PAID & VACATED</p>
              </div>
              <div className="w-12 h-12 bg-white p-1 rounded-lg flex items-center justify-center">
                <QrCode className="w-full h-full text-navy-950" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">RELEASED SLOT</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">
                  Slot {completedSummary.slotId}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">VEHICLE REGISTRATION</span>
                <span className="font-mono font-bold text-white">
                  {completedSummary.vehicleNumber}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">OWNER NAME</span>
                <span className="font-medium text-slate-200">
                  {completedSummary.ownerName}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">TOTAL DURATION</span>
                <span className="font-mono font-bold text-emerald-400">
                  {completedSummary.duration}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">ENTRY TIMESTAMP</span>
                <span className="font-mono text-slate-300 text-[11px]">{completedSummary.entryTime}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">EXIT TIMESTAMP</span>
                <span className="font-mono text-slate-300 text-[11px]">{completedSummary.exitTime}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline font-bold">
              <span className="text-xs text-white uppercase">Total Amount Paid</span>
              <span className="text-xl font-mono text-emerald-400">₹{completedSummary.fee}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-navy-800 hover:bg-navy-750 border border-slate-700 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              <span>Print Receipt</span>
            </button>
            <button
              onClick={() => {
                setCompletedSummary(null);
                onClose();
              }}
              className="px-4 py-2 text-xs font-bold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        /* Exit Processing Form */
        <div className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {occupiedSlots.length === 0 ? (
            <div className="p-6 text-center rounded-xl bg-navy-950 border border-slate-800 text-slate-400 text-xs">
              No occupied slots currently. All bays are available or empty!
            </div>
          ) : (
            <>
              {/* Slot Selector */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Select Occupied Slot to Release (Red)
                </label>
                <select
                  value={selectedSlotId}
                  onChange={(e) => setSelectedSlotId(e.target.value)}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
                >
                  {occupiedSlots.map((s) => (
                    <option key={s.id} value={s.id}>
                      Slot {s.id} – {s.vehicleNumber || 'Car'} ({s.ownerName || 'Driver'}) – {s.zone}
                    </option>
                  ))}
                </select>
              </div>

              {/* Occupied Vehicle Summary */}
              {currentSlotObj && (
                <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-slate-400">Registered Vehicle:</span>
                    <span className="font-mono font-bold text-white text-sm">
                      {currentSlotObj.vehicleNumber || 'KA-01-MJ-4590'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Vehicle Owner:</span>
                    <span className="font-medium text-slate-200">
                      {currentSlotObj.ownerName || 'Driver'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Entry Timestamp:</span>
                    <span className="font-mono text-slate-300 text-[11px]">
                      {currentSlotObj.entryTime || '2026-11-28 18:00'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Exit Timestamp:</span>
                    <span className="font-mono text-emerald-400 text-[11px] font-bold">
                      {currentExitTime}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                    <span className="text-slate-300 font-semibold">Calculated Duration:</span>
                    <span className="font-mono font-extrabold text-emerald-400 text-sm">
                      {liveDuration.durationText}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300 font-semibold">Total Amount Due:</span>
                    <span className="font-mono font-extrabold text-white text-base">
                      ₹{estimatedFee}
                    </span>
                  </div>
                </div>
              )}

              {/* Status Transition Note */}
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  Confirming exit will release <strong>Slot {selectedSlotId}</strong>, set status to <strong>Available (Green)</strong>, and update statistics.
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-navy-800 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleProcessExit}
                  className="px-5 py-2 text-xs font-bold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-glow-sm flex items-center gap-2 transition-all"
                >
                  <Receipt className="w-4 h-4" />
                  <span>Release Slot & Check Out</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </Modal>
  );
};

export default VehicleExitModal;
