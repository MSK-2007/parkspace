import React from 'react';
import { useAI } from '../../context/AIContext';
import { useParking } from '../../context/ParkingContext';
import {
  Activity,
  ArrowRight,
  Car,
  LogIn,
  LogOut,
  Sparkles,
  Clock,
  Radio,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

const LiveActivityFeed = () => {
  const {
    detections,
    isAutoAutomationActive,
    setIsAutoAutomationActive,
    generateSimulatedArrival,
    generateSimulatedDeparture
  } = useAI();

  return (
    <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>Live Smart Automation Feed</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                Simulated
              </span>
            </h4>
          </div>

          <button
            onClick={() => setIsAutoAutomationActive(!isAutoAutomationActive)}
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-colors ${
              isAutoAutomationActive
                ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                : 'bg-navy-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            Auto Pulse: {isAutoAutomationActive ? 'ON' : 'OFF'}
          </button>
        </div>
        <p className="text-[11px] text-slate-400 mb-3">
          Real-time synthetic stream of vehicle arrivals, departures, and bay telemetry.
        </p>

        {/* Action Trigger Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            onClick={generateSimulatedArrival}
            className="py-1.5 px-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Simulate Arrival</span>
          </button>

          <button
            onClick={generateSimulatedDeparture}
            className="py-1.5 px-2 bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Simulate Departure</span>
          </button>
        </div>

        {/* Activity Items List */}
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {detections.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-500">
              No recent automated events. Click a button above to generate traffic.
            </div>
          ) : (
            detections.slice(0, 6).map((item) => {
              const isArrival = item.type === 'arrival';

              return (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-navy-850/90 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isArrival
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-red-500/20 text-red-400 border border-red-500/40'
                      }`}
                    >
                      {isArrival ? <LogIn className="w-3.5 h-3.5" /> : <LogOut className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-mono">
                        <span className="font-bold text-white">{item.licensePlate || 'Vehicle'}</span>
                        <span className="text-[10px] text-emerald-400">➔ Slot {item.slotAssigned}</span>
                      </div>
                      <p className="text-[10px] text-slate-400">
                        {item.action || (isArrival ? 'Vehicle Parked' : 'Vehicle Exited')}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-mono block">
                      {item.timestamp ? item.timestamp.split(' ')[1] : 'Just now'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      Conf: {item.confidence}%
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveActivityFeed;
