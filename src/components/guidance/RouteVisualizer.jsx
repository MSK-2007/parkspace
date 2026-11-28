import React, { useState, useEffect } from 'react';
import { Navigation, Play, Pause, RotateCcw, CheckCircle2, Car, MapPin, Compass } from 'lucide-react';

const RouteVisualizer = ({ targetSlot }) => {
  const [carPositionStep, setCarPositionStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Coordinate waypoints for vehicle animation from Gate to Slot
  const WAYPOINTS = [
    { x: 50, y: 310, angle: 0, label: 'Gate 01 Inflow Barrier' },
    { x: 180, y: 310, angle: 0, label: 'Entry Avenue Straight' },
    { x: 180, y: 190, angle: -90, label: 'Turn Left into Central Lane' },
    { x: 340, y: 190, angle: 0, label: 'Passing Pillar B' },
    { x: 340, y: 110, angle: -90, label: `Turning into Bay ${targetSlot?.id || 'A1'}` },
    { x: 390, y: 110, angle: 0, label: `Parked at ${targetSlot?.id || 'A1'}` },
  ];

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCarPositionStep((prev) => (prev + 1) % WAYPOINTS.length);
      }, 1600);
    }
    return () => clearInterval(timer);
  }, [isPlaying, WAYPOINTS.length]);

  const currentWaypoint = WAYPOINTS[carPositionStep];
  const progressPercent = Math.round(((carPositionStep + 1) / WAYPOINTS.length) * 100);

  return (
    <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark">
      {/* Visualizer Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-400" />
            <span>AI Turn-by-Turn Wayfinding Canvas</span>
          </h4>
          <p className="text-xs text-slate-400">
            Guiding vehicle to <span className="text-emerald-400 font-mono font-bold">{targetSlot?.id || 'Selected Slot'}</span> ({targetSlot?.floorName || 'Ground Floor'})
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg bg-navy-800 hover:bg-navy-750 text-slate-300 border border-slate-700 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isPlaying ? 'Pause' : 'Resume'}</span>
          </button>
          <button
            onClick={() => setCarPositionStep(0)}
            className="p-1 rounded-lg bg-navy-800 text-slate-400 hover:text-white border border-slate-700"
            title="Reset simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Indoor Navigation Map */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-xl bg-navy-950 border border-slate-800 overflow-hidden">
        {/* Subtle grid lines */}
        <svg className="w-full h-full" viewBox="0 0 500 360">
          <defs>
            <pattern id="gridPattern" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </pattern>
            {/* Glowing route line gradient */}
            <linearGradient id="routeGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          {/* Grid Background */}
          <rect width="500" height="360" fill="url(#gridPattern)" />

          {/* Parking bays outlines */}
          {/* Top Row Stalls */}
          <g fill="#0b1120" stroke="#1e293b" strokeWidth="1.5">
            <rect x="50" y="50" width="45" height="70" rx="3" />
            <rect x="110" y="50" width="45" height="70" rx="3" />
            <rect x="170" y="50" width="45" height="70" rx="3" />
            <rect x="230" y="50" width="45" height="70" rx="3" />
            <rect x="290" y="50" width="45" height="70" rx="3" />
            {/* Target Slot Bay Highlight */}
            <rect x="360" y="50" width="65" height="80" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="2.5" className="animate-pulse" />
          </g>

          <text x="392" y="80" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace">
            {targetSlot?.id || 'A1'}
          </text>
          <text x="392" y="98" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontFamily="sans-serif">
            DESTINATION
          </text>

          {/* Roadways / Corridors */}
          <path
            d="M 20 310 L 200 310 L 200 190 L 360 190 L 360 110 L 400 110"
            fill="none"
            stroke="#1e293b"
            strokeWidth="32"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Navigation Path Highlighted Track */}
          <path
            d="M 50 310 L 180 310 L 180 190 L 340 190 L 340 110 L 390 110"
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="4"
            strokeDasharray="6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Gate Marker */}
          <circle cx="50" cy="310" r="10" fill="#10b981" />
          <text x="50" y="340" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">
            GATE 01 ENTRANCE
          </text>

          {/* Dynamic Animated Vehicle Marker */}
          <g
            transform={`translate(${currentWaypoint.x}, ${currentWaypoint.y}) rotate(${currentWaypoint.angle})`}
            className="transition-all duration-700 ease-in-out"
          >
            {/* Car Pulse Radar */}
            <circle cx="0" cy="0" r="16" fill="rgba(16, 185, 129, 0.25)" className="animate-ping" />
            <rect x="-14" y="-8" width="28" height="16" rx="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
            {/* Windshield */}
            <rect x="-4" y="-6" width="8" height="12" rx="1" fill="#0b1120" />
          </g>
        </svg>

        {/* Live Step Overlay Tag */}
        <div className="absolute bottom-3 left-3 bg-navy-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-2 text-xs">
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-slate-300">
            Step {carPositionStep + 1} of {WAYPOINTS.length}:{' '}
            <strong className="text-white">{currentWaypoint.label}</strong>
          </span>
        </div>

        {/* Route Progress */}
        <div className="absolute top-3 right-3 bg-navy-900/90 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700 text-xs font-mono">
          <span className="text-slate-400">Route Progress: </span>
          <span className="text-emerald-400 font-bold">{progressPercent}%</span>
        </div>
      </div>
    </div>
  );
};

export default RouteVisualizer;
