import React from 'react';
import { HOURLY_OCCUPANCY_DATA } from '../../data/initialData';
import { TrendingUp, AlertTriangle, Sparkles } from 'lucide-react';

const OccupancyChart = () => {
  // Peak hour is 18:00
  const maxOccupancy = Math.max(...HOURLY_OCCUPANCY_DATA.map((d) => d.occupancy));

  return (
    <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <span>Occupancy Demand & AI Prediction</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
              LSTM Forecast
            </span>
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time sensor occupancy vs deep learning demand model
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
            <span className="text-slate-300 text-[11px]">Sensor Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-400/40 border border-dashed border-emerald-400 inline-block"></span>
            <span className="text-slate-400 text-[11px]">AI Model</span>
          </div>
        </div>
      </div>

      {/* Bar Chart Visualization */}
      <div className="h-44 flex items-end justify-between gap-2 pt-4 px-2 border-b border-slate-800">
        {HOURLY_OCCUPANCY_DATA.map((item, idx) => {
          const heightPercent = Math.round((item.occupancy / 100) * 100);
          const aiHeightPercent = Math.round((item.aiPredicted / 100) * 100);
          const isPeak = item.occupancy >= 85;

          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
              {/* Tooltip on Hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-navy-950 text-white text-[10px] font-mono px-1.5 py-0.5 rounded border border-slate-700 absolute -translate-y-28 pointer-events-none shadow-lg z-20 whitespace-nowrap">
                Actual: {item.occupancy}% | AI: {item.aiPredicted}%
              </div>

              {/* Bars Pair */}
              <div className="w-full flex items-end justify-center gap-1 h-32">
                {/* Actual Sensor Bar */}
                <div
                  className={`w-3 sm:w-4 rounded-t-sm transition-all duration-500 ${
                    isPeak
                      ? 'bg-rose-500 shadow-sm'
                      : item.occupancy > 60
                      ? 'bg-emerald-500'
                      : 'bg-emerald-600/80'
                  }`}
                  style={{ height: `${heightPercent}%` }}
                />
                {/* AI Predicted Bar */}
                <div
                  className="w-1.5 sm:w-2 rounded-t-sm bg-slate-700/80 border-t border-emerald-400/80 transition-all duration-500"
                  style={{ height: `${aiHeightPercent}%` }}
                />
              </div>

              {/* Hour Label */}
              <span className="text-[10px] font-mono text-slate-400 group-hover:text-emerald-400">
                {item.hour}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Insights */}
      <div className="mt-3 pt-2 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-1.5 text-amber-400">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span className="font-medium text-[11px]">Peak Rush recorded at 18:00 (92% occupancy)</span>
        </div>
        <div className="flex items-center gap-1 text-emerald-400 text-[11px] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Forecast Accuracy: 98.4%</span>
        </div>
      </div>
    </div>
  );
};

export default OccupancyChart;
