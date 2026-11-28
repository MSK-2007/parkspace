import React, { useState } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import StatCard from '../components/common/StatCard';
import Modal from '../components/common/Modal';
import { useParking } from '../context/ParkingContext';
import { useAuth } from '../context/AuthContext';
import { useAI } from '../context/AIContext';
import { useToast } from '../context/ToastContext';

// Import existing modular pages for full integration inside Admin
import AIMonitoring from './AIMonitoring';
import VehicleGuidance from './VehicleGuidance';
import ParkingHistory from './ParkingHistory';
import Analytics from './Analytics';
import Settings from './Settings';

import {
  ShieldCheck,
  PlusCircle,
  Edit2,
  Trash2,
  Search,
  Activity,
  CarFront,
  Car,
  CheckCircle2,
  AlertTriangle,
  User,
  Clock,
  Sparkles,
  Layers,
  SlidersHorizontal,
  LogOut,
  RefreshCw,
  Zap,
  Radio,
  FileSpreadsheet,
  ArrowRight,
  Filter
} from 'lucide-react';

const AdminDashboard = ({
  activeTab = 'overview',
  onSelectTab,
  onLogout,
  onNavigateDriverPortal
}) => {
  const { adminSession, adminLogout } = useAuth();
  const {
    slots,
    totalSlots,
    availableSlots,
    occupiedSlots,
    reservedSlots,
    registeredVehiclesList,
    history,
    addParkingSlot,
    editParkingSlot,
    deleteParkingSlot,
    updateSlotStatus,
    triggerSensorSimulation
  } = useParking();

  const { activityLogs } = useAI();
  const { addToast } = useToast();

  // Modals state for slot CRUD
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [deletingSlotId, setDeletingSlotId] = useState(null);

  // Forms state
  const [addForm, setAddForm] = useState({
    id: '',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level',
    type: 'Standard',
    hourlyRate: 40,
    features: ['Covered Bay', 'CCTV 4K']
  });

  const [editForm, setEditForm] = useState({
    zone: '',
    floor: '',
    type: 'Standard',
    hourlyRate: 40
  });

  // Search & Filters
  const [slotSearch, setSlotSearch] = useState('');
  const [vehicleSearch, setVehicleSearch] = useState('');
  const [slotStatusFilter, setSlotStatusFilter] = useState('all');

  // Filtered Slots
  const filteredSlots = slots.filter((s) => {
    if (slotStatusFilter !== 'all' && s.status !== slotStatusFilter) return false;
    if (slotSearch.trim()) {
      const q = slotSearch.toLowerCase().trim();
      const mId = s.id.toLowerCase().includes(q);
      const mZone = s.zone?.toLowerCase().includes(q);
      const mPlate = s.vehicleNumber?.toLowerCase().includes(q);
      const mOwner = s.ownerName?.toLowerCase().includes(q);
      return mId || mZone || mPlate || mOwner;
    }
    return true;
  });

  // Filtered Registered Vehicles
  const filteredVehicles = registeredVehiclesList.filter((v) => {
    if (vehicleSearch.trim()) {
      const q = vehicleSearch.toLowerCase().trim();
      return (
        v.plate.toLowerCase().includes(q) ||
        v.owner.toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q) ||
        v.currentSlot.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Handle Add Slot
  const handleAddSubmit = (e) => {
    e.preventDefault();
    const res = addParkingSlot(addForm);
    if (res.success) {
      setIsAddModalOpen(false);
      setAddForm({
        id: '',
        zone: 'Zone A',
        floor: 'A',
        floorName: 'Zone A - Ground Level',
        type: 'Standard',
        hourlyRate: 40,
        features: ['Covered Bay', 'CCTV 4K']
      });
      addToast(`Parking slot ${addForm.id} created successfully!`, 'success');
    } else {
      addToast(res.error, 'error');
    }
  };

  // Open Edit Modal
  const handleOpenEdit = (slot) => {
    setEditingSlot(slot);
    setEditForm({
      zone: slot.zone,
      floor: slot.floor,
      type: slot.type,
      hourlyRate: slot.hourlyRate
    });
  };

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingSlot) return;
    const res = editParkingSlot(editingSlot.id, editForm);
    if (res.success) {
      setEditingSlot(null);
      addToast(`Slot ${editingSlot.id} updated!`, 'success');
    }
  };

  // Handle Delete Confirmation
  const confirmDelete = () => {
    if (!deletingSlotId) return;
    deleteParkingSlot(deletingSlotId);
    setDeletingSlotId(null);
    addToast('Parking slot removed from registry.', 'info');
  };

  // Safe navigation mapping
  const handleTabSelect = (tab) => {
    if (onSelectTab) {
      onSelectTab(tab);
    }
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      adminLogout();
    }
  };

  // Zone statistics computation
  const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D'];
  const zoneStats = zones.map((z) => {
    const zSlots = slots.filter((s) => s.zone === z || s.id.startsWith(z.slice(-1)));
    const zOcc = zSlots.filter((s) => s.status === 'occupied').length;
    const zTotal = zSlots.length || 1;
    const pct = Math.round((zOcc / zTotal) * 100);
    return { name: z, total: zTotal, occupied: zOcc, pct };
  });

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col lg:flex-row antialiased selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Dedicated Admin Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={handleTabSelect}
        onLogout={handleLogout}
        onNavigateDriverPortal={onNavigateDriverPortal}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header / Bar */}
        <header className="sticky top-0 z-30 bg-navy-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3 pl-12 lg:pl-0">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Control Center</span>
                <span className="text-slate-600">/</span>
                <h2 className="text-sm sm:text-base font-bold text-white capitalize">
                  {activeTab === 'overview'
                    ? 'Facility Overview'
                    : activeTab === 'slots'
                    ? 'Parking Slots Management'
                    : activeTab === 'aimonitoring'
                    ? 'AI Camera Monitoring'
                    : activeTab === 'guidance'
                    ? 'Vehicle Path Guidance'
                    : activeTab === 'vehicles'
                    ? 'Vehicle Records Database'
                    : activeTab === 'history'
                    ? 'Parking Audit History'
                    : activeTab === 'analytics'
                    ? 'Operational Analytics'
                    : 'System Settings'}
                </h2>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                ParkSphere Bengaluru Hub • Real-time telemetry & bay automation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-navy-950 border border-slate-800 text-xs text-slate-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>40 BAYS SYNCED</span>
            </div>

            {/* Quick Logout Button in Header */}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all"
              title="End Admin Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Dynamic Tab Body */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          
          {/* ===================== TAB 1: OVERVIEW ===================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Header Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-slate-800 shadow-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-80 h-full bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Facility Supervisor Mode</span>
                    </div>
                    <h1 className="text-2xl font-black text-white">Smart Parking Facility Status</h1>
                    <p className="text-xs text-slate-400 mt-1 max-w-xl">
                      Central administrative dashboard overseeing 40 sensor-equipped bays across 4 zones, camera detection pipelines, and real-time vehicle allocation.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => {
                        triggerSensorSimulation();
                        addToast('IoT sensor simulation pulse sent!', 'info');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-navy-800 hover:bg-navy-750 text-white font-semibold text-xs border border-slate-700 flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                      <span>Pulse Sensors</span>
                    </button>
                    <button
                      onClick={() => handleTabSelect('slots')}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-1.5 transition-all"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Manage Slots</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 6 Key Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <StatCard title="Total Slots" value={totalSlots} icon={CarFront} />
                <StatCard
                  title="Available"
                  value={availableSlots}
                  icon={CheckCircle2}
                  change="Open"
                  trend="up"
                />
                <StatCard
                  title="Occupied"
                  value={occupiedSlots}
                  icon={Car}
                  change="In Use"
                  trend="down"
                />
                <StatCard
                  title="Reserved"
                  value={reservedSlots}
                  icon={Clock}
                  change="Hold"
                />
                <StatCard
                  title="Registered Cars"
                  value={registeredVehiclesList.length}
                  icon={User}
                />
                <StatCard
                  title="Audit Sessions"
                  value={history.length}
                  icon={Activity}
                />
              </div>

              {/* Zone Utilization Gauges + Quick Control Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Zone Breakdown */}
                <div className="lg:col-span-6 p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-emerald-400" />
                      <span>Section-Wise Bay Utilization</span>
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">Zones A to D</span>
                  </div>

                  <div className="space-y-3.5">
                    {zoneStats.map((z) => (
                      <div key={z.name} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-semibold text-slate-200">{z.name}</span>
                          <span className="text-slate-400 font-mono">
                            {z.occupied} / {z.total} Occupied ({z.pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-navy-950 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              z.pct > 75
                                ? 'bg-red-500'
                                : z.pct > 40
                                ? 'bg-amber-400'
                                : 'bg-emerald-400'
                            }`}
                            style={{ width: `${z.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" /> Green = Optimal
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-500" /> Red = Congested
                    </span>
                  </div>
                </div>

                {/* Quick Navigation Panels */}
                <div className="lg:col-span-6 p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <span>Quick Administrative Shortcuts</span>
                    </h3>
                    <span className="text-xs text-slate-400">8 Modules</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <button
                      onClick={() => handleTabSelect('slots')}
                      className="p-3 rounded-xl bg-navy-950 hover:bg-navy-850 border border-slate-800 text-left transition-all hover:border-emerald-500/40 group"
                    >
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>Slots CRUD</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">Add, edit, delete & toggle slots</p>
                    </button>

                    <button
                      onClick={() => handleTabSelect('aimonitoring')}
                      className="p-3 rounded-xl bg-navy-950 hover:bg-navy-850 border border-slate-800 text-left transition-all hover:border-emerald-500/40 group"
                    >
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>AI Monitoring</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">CCTV camera feeds & YOLOv8</p>
                    </button>

                    <button
                      onClick={() => handleTabSelect('vehicles')}
                      className="p-3 rounded-xl bg-navy-950 hover:bg-navy-850 border border-slate-800 text-left transition-all hover:border-emerald-500/40 group"
                    >
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>Vehicle Registry</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">Owner records & active plates</p>
                    </button>

                    <button
                      onClick={() => handleTabSelect('analytics')}
                      className="p-3 rounded-xl bg-navy-950 hover:bg-navy-850 border border-slate-800 text-left transition-all hover:border-emerald-500/40 group"
                    >
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>Analytics</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">24h trends & hourly breakdown</p>
                    </button>
                  </div>
                </div>

              </div>

              {/* Real-time System Activity Stream */}
              <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Real-Time Facility Activity & Sensor Telemetry</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Showing latest events
                  </span>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto font-mono text-xs pr-1">
                  {activityLogs.length === 0 ? (
                    <div className="text-center py-6 text-slate-500">No events logged yet.</div>
                  ) : (
                    activityLogs.slice(0, 8).map((log) => (
                      <div
                        key={log.id}
                        className="p-2.5 rounded-xl bg-navy-950 border border-slate-800/80 flex items-center justify-between gap-3 text-slate-300"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full flex-shrink-0 ${
                              log.type === 'entry'
                                ? 'bg-emerald-400'
                                : log.type === 'exit'
                                ? 'bg-amber-400'
                                : 'bg-blue-400'
                            }`}
                          />
                          <span className="text-slate-400 text-[10px] whitespace-nowrap">
                            {log.timestamp}
                          </span>
                          <span className="truncate text-slate-200">{log.message}</span>
                        </div>
                        {log.slotId && (
                          <span className="px-2 py-0.5 rounded bg-navy-900 text-emerald-300 font-bold border border-slate-700 text-[10px]">
                            {log.slotId}
                          </span>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 2: PARKING SLOTS (CRUD + UPDATE STATUS) ===================== */}
          {activeTab === 'slots' && (
            <div className="space-y-6">
              {/* Header with Add Slot CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <CarFront className="w-5 h-5 text-emerald-400" />
                    <span>Parking Slots Lifecycle Management</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Add new parking bays, modify slot configuration, remove bays, or immediately update real-time sensor status.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-1.5 transition-all self-start sm:self-auto"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add Parking Slot</span>
                </button>
              </div>

              {/* Search & Filter Toolbar */}
              <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-card-dark">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={slotSearch}
                    onChange={(e) => setSlotSearch(e.target.value)}
                    placeholder="Search by Slot ID (e.g. A1), Zone, Plate..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-navy-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto text-xs">
                  {['all', 'available', 'occupied', 'reserved'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setSlotStatusFilter(st)}
                      className={`px-3 py-1 rounded-lg font-medium border capitalize whitespace-nowrap transition-colors ${
                        slotStatusFilter === st
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 font-bold'
                          : 'bg-navy-800 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slots Table */}
              <div className="rounded-2xl bg-navy-900 border border-slate-800 overflow-hidden shadow-card-dark">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-navy-850 text-slate-400 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="px-5 py-3.5">Slot ID</th>
                        <th className="px-5 py-3.5">Zone & Level</th>
                        <th className="px-5 py-3.5">Type</th>
                        <th className="px-5 py-3.5">Hourly Rate</th>
                        <th className="px-5 py-3.5">Current Status</th>
                        <th className="px-5 py-3.5">Vehicle Assigned</th>
                        <th className="px-5 py-3.5">Owner Name</th>
                        <th className="px-5 py-3.5">Update Status</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-mono">
                      {filteredSlots.length === 0 ? (
                        <tr>
                          <td colSpan="9" className="px-5 py-8 text-center text-slate-500">
                            No parking slots found matching criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredSlots.map((slot) => {
                          const isAvail = slot.status === 'available';
                          const isOcc = slot.status === 'occupied';

                          return (
                            <tr key={slot.id} className="hover:bg-navy-850/50 transition-colors">
                              <td className="px-5 py-3.5 font-bold text-white text-sm">
                                {slot.id}
                              </td>
                              <td className="px-5 py-3.5 text-slate-300 font-sans">
                                <div>{slot.zone}</div>
                                <span className="text-[10px] text-slate-500">{slot.floorName}</span>
                              </td>
                              <td className="px-5 py-3.5 font-sans">
                                <span className="px-2 py-0.5 rounded bg-navy-800 border border-slate-700 text-slate-300 text-[10px]">
                                  {slot.type}
                                </span>
                              </td>
                              <td className="px-5 py-3.5 text-emerald-400 font-bold">
                                ₹{slot.hourlyRate}/h
                              </td>
                              <td className="px-5 py-3.5">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                    isAvail
                                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                                      : isOcc
                                      ? 'bg-red-500/20 text-red-300 border-red-500'
                                      : 'bg-yellow-500/20 text-yellow-300 border-yellow-500'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isAvail
                                        ? 'bg-emerald-400'
                                        : isOcc
                                        ? 'bg-red-500'
                                        : 'bg-yellow-400'
                                    }`}
                                  />
                                  {slot.status.toUpperCase()}
                                </span>
                              </td>
                              <td className="px-5 py-3.5 text-white font-bold">
                                {slot.vehicleNumber || <span className="text-slate-600 font-normal">—</span>}
                              </td>
                              <td className="px-5 py-3.5 text-slate-300 font-sans">
                                {slot.ownerName || <span className="text-slate-600">—</span>}
                              </td>
                              <td className="px-5 py-3.5 font-sans">
                                <select
                                  value={slot.status}
                                  onChange={(e) => updateSlotStatus(slot.id, e.target.value)}
                                  className="px-2 py-1 rounded bg-navy-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                                >
                                  <option value="available">🟢 Available</option>
                                  <option value="occupied">🔴 Occupied</option>
                                  <option value="reserved">🟡 Reserved</option>
                                </select>
                              </td>
                              <td className="px-5 py-3.5 text-right font-sans">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => handleOpenEdit(slot)}
                                    className="p-1.5 rounded-lg bg-navy-800 text-slate-400 hover:text-emerald-300 hover:bg-navy-750 border border-slate-700 transition-colors"
                                    title="Edit Slot Parameters"
                                  >
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => setDeletingSlotId(slot.id)}
                                    className="p-1.5 rounded-lg bg-navy-800 text-slate-400 hover:text-red-400 hover:bg-navy-750 border border-slate-700 transition-colors"
                                    title="Delete Slot"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 3: AI MONITORING ===================== */}
          {activeTab === 'aimonitoring' && (
            <AIMonitoring onNavigatePage={(page) => handleTabSelect(page)} />
          )}

          {/* ===================== TAB 4: VEHICLE GUIDANCE ===================== */}
          {activeTab === 'guidance' && (
            <VehicleGuidance onNavigatePage={(page) => handleTabSelect(page)} />
          )}

          {/* ===================== TAB 5: VEHICLE RECORDS ===================== */}
          {activeTab === 'vehicles' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-emerald-400" />
                    <span>Registered Vehicle Database</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Search and inspect driver vehicle records, license plates, allocated bays, and registration timestamps.
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={vehicleSearch}
                    onChange={(e) => setVehicleSearch(e.target.value)}
                    placeholder="Search plate, driver name, vehicle..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-navy-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-navy-900 border border-slate-800 overflow-hidden shadow-card-dark">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-navy-850 text-slate-400 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="px-5 py-3.5">License Plate</th>
                        <th className="px-5 py-3.5">Owner Name</th>
                        <th className="px-5 py-3.5">Vehicle Model & Type</th>
                        <th className="px-5 py-3.5">Current Bay</th>
                        <th className="px-5 py-3.5">Registered On</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-mono">
                      {filteredVehicles.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-5 py-8 text-center text-slate-500">
                            No vehicles found matching search.
                          </td>
                        </tr>
                      ) : (
                        filteredVehicles.map((veh) => (
                          <tr key={veh.id} className="hover:bg-navy-850/50 transition-colors">
                            <td className="px-5 py-3.5 font-bold text-emerald-400 text-sm">
                              {veh.plate}
                            </td>
                            <td className="px-5 py-3.5 font-sans text-white font-medium">
                              {veh.owner}
                            </td>
                            <td className="px-5 py-3.5 font-sans text-slate-300">
                              <div>{veh.model}</div>
                              <span className="text-[10px] text-slate-500">{veh.type}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              {veh.currentSlot ? (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                                  {veh.currentSlot}
                                </span>
                              ) : (
                                <span className="text-slate-500">Not Parked</span>
                              )}
                            </td>
                            <td className="px-5 py-3.5 text-slate-400 text-[11px]">
                              {veh.registeredDate}
                            </td>
                            <td className="px-5 py-3.5 font-sans">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                Active Registry
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 6: PARKING HISTORY ===================== */}
          {activeTab === 'history' && <ParkingHistory />}

          {/* ===================== TAB 7: ANALYTICS ===================== */}
          {activeTab === 'analytics' && (
            <Analytics onNavigatePage={(page) => handleTabSelect(page)} />
          )}

          {/* ===================== TAB 8: SETTINGS ===================== */}
          {activeTab === 'settings' && (
            <Settings onNavigatePage={(page) => handleTabSelect(page)} />
          )}

        </main>
      </div>

      {/* ===================== MODAL: ADD PARKING SLOT ===================== */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Parking Slot"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Slot Identifier (e.g., A11, E1) *
            </label>
            <input
              type="text"
              required
              value={addForm.id}
              onChange={(e) => setAddForm({ ...addForm, id: e.target.value.toUpperCase() })}
              placeholder="e.g. E1"
              className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Zone Assignment</label>
              <select
                value={addForm.zone}
                onChange={(e) => setAddForm({ ...addForm, zone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Zone A">Zone A (Ground)</option>
                <option value="Zone B">Zone B (Mid Level)</option>
                <option value="Zone C">Zone C (Executive)</option>
                <option value="Zone D">Zone D (Basement)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Vehicle Classification</label>
              <select
                value={addForm.type}
                onChange={(e) => setAddForm({ ...addForm, type: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Standard">Standard (Sedan/Hatch)</option>
                <option value="SUV / Large">SUV / Large Vehicle</option>
                <option value="EV Charging">EV Fast Charging</option>
                <option value="Accessible">Accessible / Priority</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Hourly Tariff Rate (₹/hour)
            </label>
            <input
              type="number"
              min="10"
              max="200"
              value={addForm.hourlyRate}
              onChange={(e) => setAddForm({ ...addForm, hourlyRate: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:bg-navy-750 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold shadow-glow-sm transition-all"
            >
              Confirm & Create Slot
            </button>
          </div>
        </form>
      </Modal>

      {/* ===================== MODAL: EDIT PARKING SLOT ===================== */}
      <Modal
        isOpen={!!editingSlot}
        onClose={() => setEditingSlot(null)}
        title={`Edit Parking Slot ${editingSlot?.id}`}
      >
        <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Zone</label>
              <select
                value={editForm.zone}
                onChange={(e) => setEditForm({ ...editForm, zone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Zone A">Zone A</option>
                <option value="Zone B">Zone B</option>
                <option value="Zone C">Zone C</option>
                <option value="Zone D">Zone D</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Slot Type</label>
              <select
                value={editForm.type}
                onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Standard">Standard</option>
                <option value="SUV / Large">SUV / Large</option>
                <option value="EV Charging">EV Charging</option>
                <option value="Accessible">Accessible</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Hourly Tariff Rate (₹/hour)
            </label>
            <input
              type="number"
              min="10"
              max="200"
              value={editForm.hourlyRate}
              onChange={(e) => setEditForm({ ...editForm, hourlyRate: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingSlot(null)}
              className="px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:bg-navy-750 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold shadow-glow-sm transition-all"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>

      {/* ===================== MODAL: DELETE CONFIRMATION ===================== */}
      <Modal
        isOpen={!!deletingSlotId}
        onClose={() => setDeletingSlotId(null)}
        title="Confirm Slot Deletion"
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-rose-400" />
            <div>
              <p className="font-bold text-rose-200">Permanent Slot Removal</p>
              <p className="mt-1">
                Are you sure you want to delete parking slot <strong className="font-mono text-white">{deletingSlotId}</strong>? This action will remove the slot from real-time allocation.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setDeletingSlotId(null)}
              className="px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:bg-navy-750 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition-colors"
            >
              Yes, Delete Slot
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default AdminDashboard;
