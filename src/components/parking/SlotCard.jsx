import React from 'react';
import { Zap, Accessibility, ShieldCheck, Car, Navigation, CheckCircle2, Clock, User, LogOut, LogIn } from 'lucide-react';

const SlotCard = ({ slot, onEntry, onExit, onGuidance }) => {
  const isAvailable = slot.status === 'available';
  const isOccupied = slot.status === 'occupied';
  const isReserved = slot.status === 'reserved';

  // Strict Slot Colors as requested:
  // Green = Available
  // Red = Occupied
  // Yellow = Reserved
  let slotColorTheme = {
    cardBg: 'bg-emerald-950/20 border-emerald-500/50 hover:border-emerald-400 hover:shadow-glow-sm',
    badgeBg: 'bg-emerald-500/20 border-emerald-500 text-emerald-300',
    dotBg: 'bg-emerald-400 shadow-[0_0_8px_#10b981]',
    textAccent: 'text-emerald-400',
    label: 'Available (Green)'
  };

  if (isOccupied) {
    slotColorTheme = {
      cardBg: 'bg-red-950/25 border-red-500/50 hover:border-red-400 hover:shadow-[0_0_15px_-3px_rgba(239,68,68,0.25)]',
      badgeBg: 'bg-red-500/20 border-red-500 text-red-300',
      dotBg: 'bg-red-500 shadow-[0_0_8px_#ef4444]',
      textAccent: 'text-red-400',
      label: 'Occupied (Red)'
    };
  } else if (isReserved) {
    slotColorTheme = {
      cardBg: 'bg-amber-950/25 border-yellow-500/50 hover:border-yellow-400 hover:shadow-[0_0_15px_-3px_rgba(234,179,8,0.25)]',
      badgeBg: 'bg-yellow-500/20 border-yellow-500 text-yellow-300',
      dotBg: 'bg-yellow-400 shadow-[0_0_8px_#eab308]',
      textAccent: 'text-yellow-400',
      label: 'Reserved (Yellow)'
    };
  }

  return (
    <div
      className={`relative rounded-xl p-4 transition-all duration-300 border flex flex-col justify-between ${slotColorTheme.cardBg}`}
    >
      {/* Top Row: Slot ID & Status Badge */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black font-mono text-white tracking-wide">
              {slot.id}
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy-800 border border-slate-700 text-slate-300 font-semibold uppercase">
              {slot.zone}
            </span>
          </div>

          {/* Color-coded Status Badge */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${slotColorTheme.badgeBg}`}
          >
            <span className={`w-2 h-2 rounded-full ${slotColorTheme.dotBg} ${isAvailable ? 'animate-pulse' : ''}`} />
            <span>{isAvailable ? 'Available' : isOccupied ? 'Occupied' : 'Reserved'}</span>
          </div>
        </div>

        {/* Slot Info Details */}
        <div className="text-xs space-y-1.5 mb-3 text-slate-400">
          <div className="flex items-center justify-between">
            <span>Type:</span>
            <span className="text-slate-200 font-medium">{slot.type} Bay</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Hourly Rate:</span>
            <span className="font-mono text-emerald-400 font-bold">₹{slot.hourlyRate}/hr</span>
          </div>

          {/* Occupied Vehicle & Owner Registration Info */}
          {(isOccupied || isReserved) && (
            <div className="mt-2.5 p-2.5 rounded-lg bg-navy-900/90 border border-slate-800 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 text-white font-mono font-bold">
                <Car className="w-3.5 h-3.5 text-emerald-400" />
                <span className="truncate">{slot.vehicleNumber || 'KA-01-XX-0000'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <User className="w-3 h-3 text-slate-400" />
                <span className="truncate">{slot.ownerName || 'Registered Driver'}</span>
              </div>
              {slot.entryTime && (
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] pt-1 border-t border-slate-800 font-mono">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  <span>Entry: {slot.entryTime}</span>
                </div>
              )}
            </div>
          )}

          {isAvailable && (
            <div className="mt-2 p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-[11px] text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ready for Vehicle Entry</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-2.5 border-t border-slate-800/80 flex items-center gap-2">
        {isAvailable ? (
          <>
            <button
              onClick={() => onEntry(slot.id)}
              className="flex-1 py-1.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Vehicle Entry</span>
            </button>
            <button
              onClick={() => onGuidance(slot)}
              title="View Guidance to this slot"
              className="p-1.5 bg-navy-800 hover:bg-navy-750 text-emerald-400 border border-slate-700 rounded-lg transition-colors"
            >
              <Navigation className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onExit(slot.id)}
              className="flex-1 py-1.5 px-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Vehicle Exit</span>
            </button>
            <button
              onClick={() => onGuidance(slot)}
              title="View Guidance Route"
              className="p-1.5 bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white border border-slate-700 rounded-lg transition-colors"
            >
              <Navigation className="w-4 h-4 text-emerald-400" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SlotCard;
