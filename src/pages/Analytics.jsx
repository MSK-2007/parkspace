import React from 'react';
import StatCard from '../components/common/StatCard';
import { useParking } from '../context/ParkingContext';
import { HOURLY_OCCUPANCY_DATA } from '../data/initialData';
import {
  TrendingUp,
  BarChart3,
  PieChart,
  Car,
  LogIn,
  LogOut,
  Clock,
  Layers,
  Zap,
  Activity,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

const Analytics = () => {
  const {
    slots,
    totalSlots,
    availableSlots,
    occupiedSlots,
    reservedSlots,
    occupancyPercentage,
    history
  } = useParking();

  // Zone utilization calculation
  const getZoneStats = (zoneKey) => {
    const zoneSlots = slots.filter((s) => s.floor === zoneKey);
    const count = zoneSlots.length;
    const occ = zoneSlots.filter((s) => s.status === 'occupied').length;
    const res = zoneSlots.filter((s) => s.status === 'reserved').length;
    const avail = zoneSlots.filter((s) => s.status === 'available').length;
    const pct = count > 0 ? Math.round(((occ + res) / count) * 100) : 0;
    const estRev = occ * (zoneSlots[0]?.hourlyRate || 40) * 2.5;

    return { count, occ, res, avail, pct, estRev };
  };

  const zoneA = getZoneStats('A');
  const zoneB = getZoneStats('B');
  const zoneC = getZoneStats('C');
  const zoneD = getZoneStats('D');

  // Simulated Hourly Entry & Exit Traffic Flow
  const HOURLY_TRAFFIC = [
    { hour: '08:00', entries: 18, exits: 4, occupancy: 30 },
    { hour: '10:00', entries: 34, exits: 12, occupancy: 55 },
    { hour: '12:00', entries: 42, exits: 22, occupancy: 78 },
    { hour: '14:00', entries: 28, exits: 35, occupancy: 65 },
    { hour: '16:00', entries: 38, exits: 30, occupancy: 68 },
    { hour: '18:00', entries: 56, exits: 26, occupancy: 90 }, // Peak Rush
    { hour: '20:00', entries: 24, exits: 48, occupancy: 60 },
    { hour: '22:00', entries: 10, exits: 32, occupancy: 35 }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
            <span>Facility Parking Analytics & Predictive Trends</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time occupancy trends, vehicle entry/exit statistics, and section-wise utilization.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-900 border border-slate-800 text-xs font-mono text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-emerald-400" />
          <span>Telemetry Cycle: 24-Hour Real-Time Window</span>
        </div>
      </div>

      {/* KPI TOP METRICS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Overall Occupancy"
          value={`${occupancyPercentage}%`}
          subtext={`${occupiedSlots} occupied of ${totalSlots} total bays`}
          icon={Activity}
          change={occupancyPercentage > 75 ? 'Peak Load' : 'Normal'}
          trend={occupancyPercentage > 75 ? 'down' : 'up'}
        />
        <StatCard
          title="Today Total Inflows"
          value="184 Vehicles"
          subtext="Automated ANPR barrier entries"
          icon={LogIn}
          change="+14% vs yesterday"
          trend="up"
        />
        <StatCard
          title="Today Outflows"
          value="156 Vehicles"
          subtext="Checkout barriers cleared"
          icon={LogOut}
          change="98.8% checkout speed"
          trend="up"
        />
        <StatCard
          title="Avg. Dwell Duration"
          value="2h 15m"
          subtext="₹84.50 avg. fee per vehicle"
          icon={Clock}
          change="+8 min dwell"
          trend="up"
        />
      </div>

      {/* CHART 1: HOURLY PARKING TRENDS & OCCUPANCY CURVE */}
      <div className="p-6 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Hourly Inflow vs Outflow Parking Trends</span>
            </h3>
            <p className="text-xs text-slate-400">
              Comparative traffic movement throughout operating hours with peak rush identification.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
              Vehicle Entries
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-3 h-3 rounded bg-cyan-400/80 inline-block" />
              Vehicle Exits
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              Occupancy %
            </span>
          </div>
        </div>

        {/* Visual Bar Graph */}
        <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-800">
          {HOURLY_TRAFFIC.map((item, idx) => {
            const entryH = Math.min(100, Math.round((item.entries / 60) * 100));
            const exitH = Math.min(100, Math.round((item.exits / 60) * 100));
            const isPeak = item.occupancy >= 85;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                {/* Tooltip */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-navy-950 text-white text-[10px] font-mono px-2 py-1 rounded border border-slate-700 absolute -translate-y-36 pointer-events-none shadow-xl z-20 whitespace-nowrap">
                  {item.hour} • Entries: {item.entries} | Exits: {item.exits} | Occ: {item.occupancy}%
                </div>

                {/* Bars */}
                <div className="w-full flex items-end justify-center gap-1 h-40">
                  {/* Entry Bar (Green) */}
                  <div
                    className={`w-3 sm:w-4 rounded-t-sm transition-all duration-500 ${
                      isPeak ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-emerald-500/80'
                    }`}
                    style={{ height: `${entryH}%` }}
                  />
                  {/* Exit Bar (Cyan) */}
                  <div
                    className="w-3 sm:w-4 rounded-t-sm bg-cyan-500/70 hover:bg-cyan-400 transition-all duration-500"
                    style={{ height: `${exitH}%` }}
                  />
                </div>

                {/* Hour label */}
                <span className={`text-[10px] font-mono ${isPeak ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                  {item.hour}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <span className="flex items-center gap-1.5 text-amber-400 font-medium">
            <AlertTriangle className="w-3.5 h-3.5" />
            Peak Load observed at 18:00 (56 entries • 90% peak capacity)
          </span>
          <span className="text-emerald-400 font-mono text-[11px]">
            LSTM Neural Forecast Accuracy: 98.4%
          </span>
        </div>
      </div>

      {/* SECTION-WISE PARKING UTILIZATION (ZONE A, B, C, D) */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-400" />
          <span>Section-Wise Parking Utilization (Zones A, B, C, D)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { key: 'A', name: 'Zone A (Ground Level)', desc: 'Premium & EV 50kW Bays', stats: zoneA, color: 'emerald' },
            { key: 'B', name: 'Zone B (Basement 1)', desc: 'Standard & High Clearance', stats: zoneB, color: 'blue' },
            { key: 'C', name: 'Zone C (Basement 2)', desc: 'Economy & Long-Stay', stats: zoneC, color: 'indigo' },
            { key: 'D', name: 'Zone D (Rooftop Deck)', desc: 'Solar Canopy & Open Air', stats: zoneD, color: 'amber' }
          ].map((z) => (
            <div
              key={z.key}
              className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold font-mono text-emerald-400">
                    Zone {z.key} (10 Bays)
                  </span>
                  <span className="text-xs font-mono font-bold text-white">{z.stats.pct}% Used</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-0.5">{z.name}</h4>
                <p className="text-[11px] text-slate-400 mb-3">{z.desc}</p>

                {/* Progress Bar */}
                <div className="w-full bg-navy-950 rounded-full h-2.5 overflow-hidden mb-3 border border-slate-800">
                  <div
                    className={`h-full transition-all duration-700 ${
                      z.stats.pct > 75 ? 'bg-red-500' : z.stats.pct > 50 ? 'bg-amber-400' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${z.stats.pct}%` }}
                  />
                </div>

                <div className="space-y-1.5 text-xs text-slate-400">
                  <div className="flex justify-between">
                    <span>Occupied / Reserved:</span>
                    <span className="text-slate-200 font-mono font-bold">
                      {z.stats.occ + z.stats.res} / {z.stats.count}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Available Free Bays:</span>
                    <span className="text-emerald-400 font-mono font-bold">{z.stats.avail} Open</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 mt-3 flex justify-between items-center text-xs">
                <span className="text-slate-400">Active Yield:</span>
                <span className="font-mono font-extrabold text-white">₹{z.stats.estRev}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VEHICLE ENTRY & EXIT DETAILED CLASSIFICATION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Entry Statistics */}
        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <LogIn className="w-4 h-4 text-emerald-400" />
            <span>Vehicle Entry Classification Breakdown</span>
          </h4>

          <div className="space-y-3">
            {[
              { type: 'Sedans (Compact & Mid-Size)', pct: 42, count: 77, color: 'bg-emerald-500' },
              { type: 'SUVs & MUVs (High Clearance)', pct: 31, count: 57, color: 'bg-cyan-500' },
              { type: 'Electric Vehicles (EV 50kW Connected)', pct: 18, count: 33, color: 'bg-emerald-400' },
              { type: 'Two-Wheelers & Scooters', pct: 9, count: 17, color: 'bg-indigo-400' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-medium">{item.type}</span>
                  <span className="font-mono text-slate-400">{item.count} cars ({item.pct}%)</span>
                </div>
                <div className="w-full bg-navy-950 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-navy-950 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>Average Entry Inflow Clearance:</span>
            <span className="text-emerald-400 font-mono font-bold">2.8 Seconds / Vehicle</span>
          </div>
        </div>

        {/* Exit & Revenue Statistics */}
        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <LogOut className="w-4 h-4 text-emerald-400" />
            <span>Vehicle Exit & Billing Performance</span>
          </h4>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Total Completed Checkouts Today:</span>
              <span className="font-mono text-white font-bold text-sm">156 Vehicles</span>
            </div>

            <div className="p-3 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Total Parking Revenue Collected:</span>
              <span className="font-mono text-emerald-400 font-extrabold text-base">₹14,850</span>
            </div>

            <div className="p-3 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Fastag / ANPR Auto-Debit Share:</span>
              <span className="font-mono text-white font-bold">84% (Cashless)</span>
            </div>

            <div className="p-3 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">EV Power Dispensed:</span>
              <span className="font-mono text-emerald-400 font-bold">340 kWh</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center justify-between">
            <span>Automated Barrier Disengagement:</span>
            <span className="font-mono font-bold">100% Reliability</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
