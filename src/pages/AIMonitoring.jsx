import React, { useState } from 'react';
import { useAI } from '../context/AIContext';
import { useParking } from '../context/ParkingContext';
import { PYTHON_OPENCV_SNIPPET } from '../services/aiService';
import {
  Camera,
  Cpu,
  Eye,
  Play,
  Pause,
  Sparkles,
  Sliders,
  Terminal,
  Activity,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Copy,
  Check,
  Radio,
  Car,
  Clock,
  Zap,
  Info
} from 'lucide-react';

const CAMERAS = [
  { id: 'cam-01', name: 'Camera 01: North Gate Inflow ANPR', location: 'Gate 01 Main Entry', type: 'Optical ANPR 4K' },
  { id: 'cam-02', name: 'Camera 02: Zone A Central Aisle', location: 'Ground Floor Level 1', type: 'Wide-Angle IR' },
  { id: 'cam-03', name: 'Camera 03: Zone B Basement Charger Hub', location: 'Basement Level -1', type: 'Optical ANPR 4K' },
  { id: 'cam-04', name: 'Camera 04: South Gate Outflow Barrier', location: 'Gate 02 Exit Booth', type: 'Optical Speed Cam' },
];

const AIMonitoring = () => {
  const {
    isSimulated,
    detections,
    activeCameraId,
    setActiveCameraId,
    isStreamPaused,
    setIsStreamPaused,
    boundingBoxesVisible,
    setBoundingBoxesVisible,
    confidenceThreshold,
    setConfidenceThreshold,
    fps,
    latencyMs,
    activityLogs,
    clearLogs,
    isAutoAutomationActive,
    setIsAutoAutomationActive,
    generateSimulatedArrival,
    generateSimulatedDeparture
  } = useAI();

  const { slots, occupiedSlots, availableSlots, totalSlots } = useParking();

  const [copiedCode, setCopiedCode] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);

  const activeCamObj = CAMERAS.find((c) => c.id === activeCameraId) || CAMERAS[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(PYTHON_OPENCV_SNIPPET);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Simulation Disclosure Notice - MANDATORY REQUIREMENT */}
      <div className="p-4 rounded-2xl bg-navy-900 border border-emerald-500/40 shadow-glow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            <Cpu className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Simulated AI Computer Vision Engine
              </span>
              <span className="text-[11px] text-slate-400 font-mono">BCA Capstone Architecture</span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Demonstrates real-time object detection and license plate recognition using demo optical feeds and synthetic events.
              Code structure is fully prepared for drop-in <strong>Python + OpenCV + YOLOv8</strong> integration.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowCodeModal(!showCodeModal)}
          className="px-3.5 py-1.5 bg-navy-800 hover:bg-navy-750 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <Code2 className="w-4 h-4 text-emerald-400" />
          <span>Python / OpenCV Blueprint</span>
        </button>
      </div>

      {/* Python / OpenCV Architecture Blueprint Drawer */}
      {showCodeModal && (
        <div className="p-5 rounded-2xl bg-navy-950 border border-slate-800 shadow-2xl space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-bold text-white">
                Python + OpenCV Backend Integration Architecture
              </h4>
            </div>
            <button
              onClick={handleCopyCode}
              className="px-3 py-1 bg-navy-800 hover:bg-navy-700 text-slate-300 rounded text-xs flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied Script' : 'Copy Python Source'}</span>
            </button>
          </div>
          <p className="text-xs text-slate-400">
            Deploy this script alongside real RTSP IP CCTV cameras to send real bounding box vectors to ParkSphere.
          </p>
          <pre className="p-4 rounded-xl bg-navy-900 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-56 leading-relaxed">
            {PYTHON_OPENCV_SNIPPET}
          </pre>
        </div>
      )}

      {/* Main Grid: Camera Viewport & Stream Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Camera Preview & Visual Overlays */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
            {/* Camera Header & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span>{activeCamObj.name}</span>
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      FEED ACTIVE
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">{activeCamObj.location} • {activeCamObj.type}</p>
                </div>
              </div>

              {/* Camera Switcher Tabs */}
              <div className="flex items-center gap-1 bg-navy-950 p-1 rounded-xl border border-slate-800 text-xs">
                {CAMERAS.map((cam) => (
                  <button
                    key={cam.id}
                    onClick={() => setActiveCameraId(cam.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      activeCameraId === cam.id
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {cam.id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Video Canvas Viewport */}
            <div className="relative w-full aspect-video rounded-xl bg-navy-950 overflow-hidden border border-slate-800 group">
              {/* Surveillance Grid Lines */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(16, 185, 129, 0.2) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Simulated Graphical Scene */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg viewBox="0 0 600 340" className="w-full h-full object-cover opacity-75">
                  <polygon points="50,340 550,340 380,110 220,110" fill="#0b1120" stroke="#1e293b" strokeWidth="2" />
                  <line x1="300" y1="110" x2="300" y2="340" stroke="#10b981" strokeWidth="2" strokeDasharray="12 12" opacity="0.5" />
                  
                  {/* Left Stalls */}
                  <line x1="120" y1="280" x2="220" y2="280" stroke="#334155" strokeWidth="2" />
                  <line x1="150" y1="210" x2="230" y2="210" stroke="#334155" strokeWidth="2" />
                  
                  {/* Right Stalls */}
                  <line x1="380" y1="280" x2="480" y2="280" stroke="#334155" strokeWidth="2" />
                  <line x1="370" y1="210" x2="450" y2="210" stroke="#334155" strokeWidth="2" />
                  
                  {/* Parked Vehicle Silhouette */}
                  <rect x="80" y="210" width="120" height="70" rx="8" fill="#1e293b" stroke="#334155" />
                  <circle cx="110" cy="280" r="10" fill="#070b14" />
                  <circle cx="170" cy="280" r="10" fill="#070b14" />
                  
                  {/* Approaching Vehicle with Headlights */}
                  <rect x="250" y="180" width="100" height="80" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                  <rect x="260" y="190" width="80" height="32" rx="4" fill="#1e293b" />
                  <polygon points="260,250 200,340 230,340 270,250" fill="url(#aiBeam)" opacity="0.6" />
                  <polygon points="340,250 370,250 400,340 370,340" fill="url(#aiBeam)" opacity="0.6" />

                  <defs>
                    <linearGradient id="aiBeam" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* AI Bounding Boxes Overlays (Simulated) */}
              {boundingBoxesVisible && (
                <div className="absolute inset-0 pointer-events-none p-4">
                  {/* Main Detected Car Box */}
                  <div className="absolute top-[48%] left-[40%] w-[28%] h-[32%] border-2 border-emerald-400 bg-emerald-500/10 rounded-sm">
                    <div className="absolute -top-5 left-0 bg-emerald-500 text-navy-950 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap shadow flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-navy-950 animate-ping"></span>
                      CAR DETECTED (98.6%)
                    </div>
                    <div className="absolute -bottom-5 left-0 bg-navy-900 border border-emerald-400 text-emerald-300 px-1.5 py-0.5 rounded text-[9px] font-mono whitespace-nowrap">
                      ANPR: KA-01-MJ-4590 [99.2%]
                    </div>
                  </div>

                  {/* Vacant Bay Marker */}
                  <div className="absolute top-[58%] right-[12%] w-[22%] h-[26%] border-2 border-dashed border-emerald-400/80 bg-emerald-500/5 rounded-sm">
                    <div className="absolute -top-4 right-0 bg-emerald-500 text-navy-950 px-1.5 text-[9px] font-mono font-bold">
                      SLOT A2 [VACANT]
                    </div>
                  </div>

                  {/* Occupied Bay Marker */}
                  <div className="absolute top-[58%] left-[12%] w-[22%] h-[26%] border border-red-500/80 bg-red-500/5 rounded-sm">
                    <div className="absolute -top-4 left-0 bg-red-500 text-white px-1.5 text-[9px] font-mono font-bold">
                      SLOT A1 [OCCUPIED]
                    </div>
                  </div>
                </div>
              )}

              {/* Live HUD Badges */}
              <div className="absolute top-3 left-3 flex items-center gap-2 bg-navy-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/60 text-[10px] font-mono text-slate-200">
                <span className="font-bold text-white">{activeCamObj.id.toUpperCase()}</span>
                <span className="text-slate-500">•</span>
                <span className="text-emerald-400 font-bold">{fps} FPS</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300">{latencyMs}ms Latency</span>
              </div>

              <div className="absolute top-3 right-3 bg-navy-900/90 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-700/60 text-[10px] font-mono text-emerald-400 font-bold">
                SIMULATED INFERENCE
              </div>

              {/* Viewport Control Bar */}
              <div className="absolute bottom-2 inset-x-2 flex items-center justify-between bg-navy-900/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsStreamPaused(!isStreamPaused)}
                    className="flex items-center gap-1 px-2.5 py-1 bg-navy-800 hover:bg-navy-750 text-slate-300 rounded text-xs transition-colors border border-slate-700"
                  >
                    {isStreamPaused ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
                    <span>{isStreamPaused ? 'Resume' : 'Pause'}</span>
                  </button>

                  <button
                    onClick={() => setBoundingBoxesVisible(!boundingBoxesVisible)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs border font-medium transition-colors ${
                      boundingBoxesVisible
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-navy-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Boxes: {boundingBoxesVisible ? 'ON' : 'OFF'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400 text-[11px] hidden sm:inline">Threshold:</span>
                  <input
                    type="range"
                    min="75"
                    max="99"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                    className="w-20 accent-emerald-500 cursor-pointer"
                  />
                  <span className="font-mono text-emerald-400 font-bold text-xs">{confidenceThreshold}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Module 3: Interactive Simulation Trigger Controls */}
          <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 shadow-card-dark flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Simulation Event Dispatcher</span>
              </h4>
              <p className="text-[11px] text-slate-400">Trigger vehicle arrivals & departures to test detector.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={generateSimulatedArrival}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <span>+ Simulate Arrival</span>
              </button>

              <button
                onClick={generateSimulatedDeparture}
                className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <span>- Simulate Departure</span>
              </button>

              <button
                onClick={() => setIsAutoAutomationActive(!isAutoAutomationActive)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                  isAutoAutomationActive
                    ? 'bg-amber-500 text-navy-950 border-amber-400 shadow-glow-sm'
                    : 'bg-navy-800 text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Auto-Simulation: {isAutoAutomationActive ? 'PULSING (10s)' : 'OFF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Detection Confidence Metrics & Parking Status */}
        <div className="space-y-4">
          {/* Parking Detection Status Card */}
          <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Parking Detection Telemetry</span>
            </h4>

            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Computer Vision Status:</span>
                <span className="font-mono text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Active (Simulated)
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Mean Confidence:</span>
                <span className="font-mono text-emerald-400 font-extrabold text-sm">98.6%</span>
              </div>

              <div className="p-2.5 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">ANPR Plate Accuracy:</span>
                <span className="font-mono text-emerald-400 font-extrabold text-sm">99.2%</span>
              </div>

              <div className="p-2.5 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Total Facility Slots:</span>
                <span className="font-mono text-white font-bold">{totalSlots} Bays (A1–D10)</span>
              </div>

              <div className="p-2.5 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Occupancy Verified:</span>
                <span className="font-mono text-red-400 font-bold">{occupiedSlots} Parked (Red)</span>
              </div>

              <div className="p-2.5 rounded-xl bg-navy-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Available Detected:</span>
                <span className="font-mono text-emerald-400 font-bold">{availableSlots} Vacant (Green)</span>
              </div>
            </div>
          </div>

          {/* Real-time Activity Logs (Terminal Style) */}
          <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark flex flex-col h-72">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800">
              <span className="text-xs font-bold text-white flex items-center gap-1.5 font-mono">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                Live Inference Logs
              </span>
              <button
                onClick={clearLogs}
                className="text-[10px] text-slate-400 hover:text-red-400 transition-colors"
              >
                Clear
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 font-mono text-[10px] text-slate-300 pr-1">
              {activityLogs.map((log, i) => (
                <div key={i} className="leading-tight break-all">
                  <span className={log.includes('DETECT') ? 'text-emerald-400' : log.includes('ANPR') ? 'text-cyan-300' : log.includes('WARN') ? 'text-amber-400' : 'text-slate-400'}>
                    {log}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detection Events & History Table */}
      <div className="rounded-2xl bg-navy-900 border border-slate-800 overflow-hidden shadow-card-dark">
        <div className="p-4 bg-navy-850 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Simulated Vehicle Detection History</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Chronological log of vehicle arrivals, optical plate scans, and bay state changes.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold">
            {detections.length} Events Logged
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-900 text-slate-400 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-5 py-3">Event ID</th>
                <th className="px-5 py-3">Timestamp</th>
                <th className="px-5 py-3">Camera Node</th>
                <th className="px-5 py-3">Detected Object</th>
                <th className="px-5 py-3">License Plate (ANPR)</th>
                <th className="px-5 py-3">Confidence %</th>
                <th className="px-5 py-3">Bay Assigned</th>
                <th className="px-5 py-3 text-right">Event Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {detections.slice(0, 10).map((det) => (
                <tr key={det.id} className="hover:bg-navy-850/40 transition-colors">
                  <td className="px-5 py-3 font-bold text-emerald-400">{det.id}</td>
                  <td className="px-5 py-3 text-slate-300">{det.timestamp}</td>
                  <td className="px-5 py-3 text-slate-400 font-sans">{det.cameraName}</td>
                  <td className="px-5 py-3 text-white font-sans">{det.subClass || det.class}</td>
                  <td className="px-5 py-3 font-bold text-white">{det.licensePlate || 'N/A'}</td>
                  <td className="px-5 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">
                      {det.confidence}%
                    </span>
                  </td>
                  <td className="px-5 py-3 text-emerald-400 font-bold">
                    Slot {det.slotAssigned}
                  </td>
                  <td className="px-5 py-3 text-right font-sans">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        det.type === 'arrival'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-red-500/10 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {det.action}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AIMonitoring;
