import React from 'react';
import { Car, Zap, Accessibility, ShieldCheck, ArrowRight, User } from 'lucide-react';

const FloorMap = ({ floor, slots, onEntry, onExit, onSelectSlot, selectedSlotId }) => {
  // If 'ALL' is selected, show all 40 slots, else filter by floor
  const displayedSlots = floor === 'ALL' ? slots : slots.filter((s) => s.floor === floor);

  const half = Math.ceil(displayedSlots.length / 2);
  const topAisle = displayedSlots.slice(0, half);
  const bottomAisle = displayedSlots.slice(half);

  const handleSlotClick = (slot) => {
    if (slot.status === 'available') {
      if (onEntry) onEntry(slot.id);
      else if (onSelectSlot) onSelectSlot(slot);
    } else {
      if (onExit) onExit(slot.id);
      else if (onSelectSlot) onSelectSlot(slot);
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 relative overflow-hidden shadow-card-dark">
      {/* Top Header of Map */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <span>
              {floor === 'ALL' ? 'Complete 40-Bay Facility Matrix' : `Zone ${floor} Architectural Layout`}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-navy-800 text-slate-300 font-normal">
              {displayedSlots.length} Slots
            </span>
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Interactive visual lot: click <strong className="text-emerald-400">Green</strong> to Enter, click <strong className="text-red-400">Red</strong> to Exit.
          </p>
        </div>

        {/* Map Legend */}
        <div className="flex items-center gap-3 text-xs bg-navy-950 px-3 py-1.5 rounded-xl border border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500 shadow-[0_0_8px_#10b981] inline-block"></span>
            <span className="text-emerald-300 text-[11px] font-bold">Green = Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-red-500 shadow-[0_0_8px_#ef4444] inline-block"></span>
            <span className="text-red-300 text-[11px] font-bold">Red = Occupied</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-yellow-400 shadow-[0_0_8px_#eab308] inline-block"></span>
            <span className="text-yellow-300 text-[11px] font-bold">Yellow = Reserved</span>
          </div>
        </div>
      </div>

      {/* Main Parking Floor Arena */}
      <div className="relative border border-slate-800/80 rounded-xl bg-navy-950/90 p-4 sm:p-6 overflow-x-auto">
        {/* Entrance / Exit Indicators */}
        <div className="flex items-center justify-between text-xs font-mono mb-4 text-emerald-400 px-2">
          <div className="flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
            <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
            <span>INFLOW BARRIER GATE 01 (ANPR ENABLED)</span>
          </div>
          <div className="flex items-center gap-1 bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded border border-blue-500/30">
            <span>OUTFLOW CHECKOUT BOOTH</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Top Parking Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-6">
          {topAisle.map((slot) => {
            const isAvail = slot.status === 'available';
            const isOccupied = slot.status === 'occupied';
            const isReserved = slot.status === 'reserved';

            let borderStyle = 'border-emerald-500 bg-emerald-950/25 hover:border-emerald-300';
            let dotColor = 'bg-emerald-400 shadow-[0_0_8px_#10b981] animate-ping';
            let statusText = 'FREE';

            if (isOccupied) {
              borderStyle = 'border-red-500 bg-red-950/25 hover:border-red-400';
              dotColor = 'bg-red-500 shadow-[0_0_8px_#ef4444]';
              statusText = 'OCCUPIED';
            } else if (isReserved) {
              borderStyle = 'border-yellow-500 bg-amber-950/25 hover:border-yellow-400';
              dotColor = 'bg-yellow-400 shadow-[0_0_8px_#eab308]';
              statusText = 'RESERVED';
            }

            return (
              <button
                key={slot.id}
                onClick={() => handleSlotClick(slot)}
                className={`group relative p-2.5 rounded-xl border-2 text-left transition-all duration-200 flex flex-col justify-between h-32 ${borderStyle}`}
              >
                {/* Header: Slot ID + Status Dot */}
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-mono font-black text-white">{slot.id}</span>
                    <span className="text-[9px] text-slate-400 font-mono">({slot.zone})</span>
                  </div>
                  <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                </div>

                {/* Body Content */}
                <div className="my-auto text-center flex flex-col items-center justify-center w-full">
                  {!isAvail ? (
                    <div className="flex flex-col items-center text-slate-200 w-full px-1">
                      <Car className={`w-6 h-6 ${isOccupied ? 'text-red-400' : 'text-yellow-400'}`} />
                      <span className="text-[10px] font-mono font-bold mt-0.5 truncate w-full text-center">
                        {slot.vehicleNumber || 'KA-XX-0000'}
                      </span>
                      <span className="text-[9px] text-slate-400 truncate w-full text-center">
                        {slot.ownerName || 'Driver'}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-emerald-400">
                      <span className="text-xs font-mono font-extrabold tracking-wide">
                        {statusText}
                      </span>
                      <span className="text-[10px] text-emerald-400/80 mt-0.5">Click to Enter</span>
                    </div>
                  )}
                </div>

                {/* Footer Rate & Action Cue */}
                <div className="text-[10px] font-mono text-slate-400 flex justify-between items-center w-full pt-1 border-t border-slate-800/60">
                  <span className={isAvail ? 'text-emerald-400 font-bold' : isOccupied ? 'text-red-400 font-bold' : 'text-yellow-400 font-bold'}>
                    {isAvail ? 'Click Entry' : 'Click Exit'}
                  </span>
                  <span className="text-slate-300 font-semibold">₹{slot.hourlyRate}/h</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Central One-Way Driveway Lane */}
        <div className="h-14 rounded-lg bg-navy-900 border border-slate-800 flex items-center justify-between px-6 my-4 parking-lane-dash relative">
          <span className="text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
            ◄ CENTRAL WAYFINDING LANE • ULTRASONIC SENSOR GRID ACTIVE ►
          </span>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
            <span>40 SLOTS ONLINE</span>
          </div>
        </div>

        {/* Bottom Parking Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 mt-6">
          {bottomAisle.map((slot) => {
            const isAvail = slot.status === 'available';
            const isOccupied = slot.status === 'occupied';
            const isReserved = slot.status === 'reserved';

            let borderStyle = 'border-emerald-500 bg-emerald-950/25 hover:border-emerald-300';
            let dotColor = 'bg-emerald-400 shadow-[0_0_8px_#10b981] animate-ping';
            let statusText = 'FREE';

            if (isOccupied) {
              borderStyle = 'border-red-500 bg-red-950/25 hover:border-red-400';
              dotColor = 'bg-red-500 shadow-[0_0_8px_#ef4444]';
              statusText = 'OCCUPIED';
            } else if (isReserved) {
              borderStyle = 'border-yellow-500 bg-amber-950/25 hover:border-yellow-400';
              dotColor = 'bg-yellow-400 shadow-[0_0_8px_#eab308]';
              statusText = 'RESERVED';
            }

            return (
              <button
                key={slot.id}
                onClick={() => handleSlotClick(slot)}
                className={`group relative p-2.5 rounded-xl border-2 text-left transition-all duration-200 flex flex-col justify-between h-32 ${borderStyle}`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-mono font-black text-white">{slot.id}</span>
                    <span className="text-[9px] text-slate-400 font-mono">({slot.zone})</span>
                  </div>
                  <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                </div>

                <div className="my-auto text-center flex flex-col items-center justify-center w-full">
                  {!isAvail ? (
                    <div className="flex flex-col items-center text-slate-200 w-full px-1">
                      <Car className={`w-6 h-6 ${isOccupied ? 'text-red-400' : 'text-yellow-400'}`} />
                      <span className="text-[10px] font-mono font-bold mt-0.5 truncate w-full text-center">
                        {slot.vehicleNumber || 'KA-XX-0000'}
                      </span>
                      <span className="text-[9px] text-slate-400 truncate w-full text-center">
                        {slot.ownerName || 'Driver'}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-emerald-400">
                      <span className="text-xs font-mono font-extrabold tracking-wide">
                        {statusText}
                      </span>
                      <span className="text-[10px] text-emerald-400/80 mt-0.5">Click to Enter</span>
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-slate-400 flex justify-between items-center w-full pt-1 border-t border-slate-800/60">
                  <span className={isAvail ? 'text-emerald-400 font-bold' : isOccupied ? 'text-red-400 font-bold' : 'text-yellow-400 font-bold'}>
                    {isAvail ? 'Click Entry' : 'Click Exit'}
                  </span>
                  <span className="text-slate-300 font-semibold">₹{slot.hourlyRate}/h</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FloorMap;
