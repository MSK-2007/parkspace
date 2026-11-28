import React from 'react';

const StatCard = ({ title, value, subtext, icon: Icon, change, trend = 'up', variant = 'default' }) => {
  return (
    <div className="relative p-5 rounded-2xl bg-navy-900/90 border border-slate-800/80 hover:border-emerald-500/30 transition-all duration-300 shadow-card-dark group">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
        <div className="w-9 h-9 rounded-xl bg-navy-800/90 border border-slate-700/60 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/10 transition-all duration-300">
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">{value}</h3>
        {change && (
          <span
            className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${
              trend === 'up'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
            }`}
          >
            {change}
          </span>
        )}
      </div>

      {subtext && <p className="mt-1 text-xs text-slate-400 leading-snug">{subtext}</p>}
    </div>
  );
};

export default StatCard;
