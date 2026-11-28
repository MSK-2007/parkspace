import React, { useState, useEffect } from 'react';
import { Camera, Radio, Maximize2, RefreshCw, Eye, ShieldAlert, Cpu } from 'lucide-react';

const CAMERAS = [
  { id: 'cam-01', name: 'Camera 01: North Gate Barrier', floor: 'Level 1 Entry', fps: '30 FPS', streamType: '4K AI Optical' },
  { id: 'cam-02', name: 'Camera 02: Level 1 Bay Central', floor: 'Ground Floor A', fps: '28 FPS', streamType: 'Night Vision IR' },
  { id: 'cam-03', name: 'Camera 03: Basement 1 Fast Charger', floor: 'Basement Level B', fps: '30 FPS', streamType: '4K AI Optical' },
];

const LiveCameraFeed = () => {
  const [selectedCam, setSelectedCam] = useState(CAMERAS[0]);
  const [aiBoundingBoxesVisible, setAiBoundingBoxesVisible] = useState(true);
  const [confidence, setConfidence] = useState(98.4);
  const [frameTime, setFrameTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameTime(new Date().toLocaleTimeString());
      setConfidence((prev) => +(97 + Math.random() * 2.5).toFixed(1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark flex flex-col justify-between">
      {/* Feed Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Camera className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span>AI Computer Vision Feed</span>
              <span className="flex items-center gap-1 text-[10px] text-rose-400 font-mono bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                LIVE
              </span>
            </h4>
            <p className="text-[11px] text-slate-400">YOLOv8 Edge Neural Detection • ANPR Enabled</p>
          </div>
        </div>

        {/* Cam Switcher Tabs */}
        <div className="flex items-center gap-1 bg-navy-950 p-1 rounded-lg border border-slate-800 text-xs">
          {CAMERAS.map((cam) => (
            <button
              key={cam.id}
              onClick={() => setSelectedCam(cam)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all ${
                selectedCam.id === cam.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cam.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Simulated Video Canvas Viewport */}
      <div className="relative w-full aspect-video rounded-xl bg-navy-950 overflow-hidden border border-slate-800 group">
        {/* Simulated surveillance grid background */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(16, 185, 129, 0.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Darkened Parking Lot Surveillance Graphic */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover opacity-70">
            {/* Perspective roadway */}
            <polygon points="50,340 550,340 380,120 220,120" fill="#0b1120" stroke="#1e293b" strokeWidth="2" />
            <line x1="300" y1="120" x2="300" y2="340" stroke="#10b981" strokeWidth="2" strokeDasharray="12 12" opacity="0.4" />
            
            {/* Parking stall lines */}
            <line x1="120" y1="280" x2="220" y2="280" stroke="#334155" strokeWidth="2" />
            <line x1="380" y1="280" x2="480" y2="280" stroke="#334155" strokeWidth="2" />
            
            {/* Parked Vehicle Silhouette 1 */}
            <rect x="90" y="220" width="110" height="60" rx="8" fill="#1e293b" stroke="#334155" />
            <circle cx="115" cy="280" r="10" fill="#070b14" />
            <circle cx="175" cy="280" r="10" fill="#070b14" />
            
            {/* Approaching Car */}
            <rect x="250" y="190" width="100" height="75" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
            <rect x="260" y="200" width="80" height="30" rx="4" fill="#1e293b" />
            {/* Headlights beam */}
            <polygon points="260,250 210,340 240,340 270,250" fill="url(#lightBeam)" opacity="0.6" />
            <polygon points="340,250 370,250 400,340 370,340" fill="url(#lightBeam)" opacity="0.6" />
            
            <defs>
              <linearGradient id="lightBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* AI Bounding Boxes Overlay */}
        {aiBoundingBoxesVisible && (
          <div className="absolute inset-0 pointer-events-none p-4">
            {/* Detected Car 1 Box */}
            <div className="absolute top-[52%] left-[40%] w-[26%] h-[30%] border-2 border-emerald-400 bg-emerald-500/10 rounded-sm">
              <div className="absolute -top-5 left-0 bg-emerald-500 text-navy-950 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap shadow">
                VEHICLE ({confidence}%)
              </div>
              <div className="absolute -bottom-5 left-0 bg-navy-900 border border-emerald-400/80 text-emerald-300 px-1 py-0.5 rounded text-[9px] font-mono whitespace-nowrap">
                ANPR: KA-01-MJ-4590
              </div>
            </div>

            {/* Detected Stalled Car 2 Box */}
            <div className="absolute top-[60%] left-[14%] w-[20%] h-[24%] border border-cyan-400/80 bg-cyan-500/5 rounded-sm">
              <div className="absolute -top-4 left-0 bg-cyan-500 text-navy-950 px-1 text-[9px] font-mono font-bold">
                SLOT A-01 [PARKED]
              </div>
            </div>

            {/* Empty Bay Detection */}
            <div className="absolute top-[60%] right-[14%] w-[20%] h-[24%] border border-dashed border-emerald-400/70 bg-emerald-500/5 rounded-sm">
              <div className="absolute -top-4 right-0 bg-emerald-500 text-navy-950 px-1 text-[9px] font-mono font-bold">
                SLOT A-02 [VACANT]
              </div>
            </div>
          </div>
        )}

        {/* Video HUD Overlays */}
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-navy-900/80 backdrop-blur-md px-2.5 py-1 rounded border border-slate-700/60 text-[10px] font-mono text-slate-200">
          <span className="font-bold text-white">{selectedCam.name}</span>
          <span className="text-slate-500">•</span>
          <span className="text-emerald-400">{selectedCam.fps}</span>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-navy-900/80 backdrop-blur-md px-2.5 py-1 rounded border border-slate-700/60 text-[10px] font-mono text-slate-300">
          <span>{frameTime}</span>
        </div>

        {/* Bottom controls on hover */}
        <div className="absolute bottom-2 inset-x-2 flex items-center justify-between bg-navy-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAiBoundingBoxesVisible(!aiBoundingBoxesVisible)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border transition-colors ${
                aiBoundingBoxesVisible
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-navy-800 text-slate-400 border-slate-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>AI Bounding Boxes: {aiBoundingBoxesVisible ? 'ON' : 'OFF'}</span>
            </button>
            <span className="text-[10px] text-slate-400 hidden sm:inline">
              Latency: <span className="text-emerald-400 font-mono">18ms</span>
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>GPU TensorRT Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCameraFeed;
