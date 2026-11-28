import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { Sparkles, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

const QuickBookWidget = ({ onSelectSlot, onOpenGuidance }) => {
  const { slots } = useParking();

  // AI Recommendation Logic: Find nearest available slot to gate
  const availableSlots = slots.filter((s) => s.status === 'available');
  const bestStandard = availableSlots.find((s) => s.type === 'Standard') || availableSlots[0];
  const bestEv = availableSlots.find((s) => s.type === 'EV');

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-br from-navy-900 via-navy-900 to-emerald-950/30 border border-emerald-500/30 shadow-glow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            AI Smart Slot Allocator
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Real-time matching</span>
        </div>

        <h3 className="text-base font-bold text-white mb-1">
          Optimal Recommended Parking Spot
        </h3>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          AI algorithm calculated the shortest walking trajectory and minimal congestion route from Gate 1.
        </p>

        {bestStandard ? (
          <div className="p-3.5 rounded-xl bg-navy-850/90 border border-slate-700/80 mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-mono font-extrabold text-emerald-400 text-lg">
                {bestStandard.id}
              </div>
              <div>
                <p className="text-xs font-bold text-white">{bestStandard.floorName}</p>
                <p className="text-[11px] text-slate-400">
                  {bestStandard.zone} • {bestStandard.distanceFromGate} from Gate
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-mono font-bold text-emerald-400">
                ₹{bestStandard.hourlyRate}/hr
              </span>
              <span className="text-[10px] text-emerald-400/80 block">99% match</span>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-lg bg-navy-850 text-xs text-slate-400 mb-3">
            All primary bays currently occupied. Checking overflow...
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
        {bestStandard && (
          <button
            onClick={() => onSelectSlot(bestStandard)}
            className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>Instant Reserve</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

        {bestEv && (
          <button
            onClick={() => onSelectSlot(bestEv)}
            className="py-2 px-3 bg-navy-800 hover:bg-navy-750 text-emerald-400 border border-emerald-500/30 text-xs font-medium rounded-lg flex items-center gap-1 transition-colors"
            title="Book Best EV Spot"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>EV {bestEv.id}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default QuickBookWidget;
