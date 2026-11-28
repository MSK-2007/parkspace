import React, { useState } from 'react';
import Modal from '../components/common/Modal';
import StatCard from '../components/common/StatCard';
import { useParking } from '../context/ParkingContext';
import { useAuth } from '../context/AuthContext';
import { useAI } from '../context/AIContext';
import { useToast } from '../context/ToastContext';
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
  Settings,
  Filter,
  RefreshCw,
  SlidersHorizontal,
  XCircle
} from 'lucide-react';

const AdminPanel = () => {
  const { currentUser, switchRole } = useAuth();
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

  // Active Admin Tabs
  const [activeTab, setActiveTab] = useState('slots'); // 'slots' | 'vehicles' | 'activities'

  // Modals state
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
    }
  };

  // Handle Delete Confirmation
  const confirmDelete = () => {
    if (!deletingSlotId) return;
    deleteParkingSlot(deletingSlotId);
    setDeletingSlotId(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span>Facility Administration & Control Center</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Full slot lifecycle management, vehicle registry search, real-time sensor control, and activity monitoring.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl shadow-glow-sm flex items-center gap-1.5 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Parking Slot</span>
          </button>
        </div>
      </div>

      {/* Role Switcher Banner if User mode */}
      {currentUser?.role !== 'admin' && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-300">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>Viewing in Driver Mode. Switch to Administrator for full supervisor permissions.</span>
          </div>
          <button
            onClick={switchRole}
            className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold rounded-lg text-xs"
          >
            Switch to Admin View
          </button>
        </div>
      )}

      {/* MODULE 1: ADMIN DISPLAY KPIS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard
          title="Total Slots"
          value={totalSlots}
          icon={CarFront}
        />
        <StatCard
          title="Available Slots"
          value={availableSlots}
          icon={CheckCircle2}
          change="Green"
          trend="up"
        />
        <StatCard
          title="Occupied Slots"
          value={occupiedSlots}
          icon={Car}
          change="Red"
          trend="down"
        />
        <StatCard
          title="Reserved Slots"
          value={reservedSlots}
          icon={Clock}
          change="Yellow"
        />
        <StatCard
          title="Registered Cars"
          value={registeredVehiclesList.length}
          icon={User}
        />
        <StatCard
          title="Total Sessions"
          value={history.length}
          icon={Activity}
        />
      </div>

      {/* Admin Module Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('slots')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'slots'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-glow-sm'
              : 'text-slate-400 hover:text-white hover:bg-navy-850'
          }`}
        >
          <CarFront className="w-4 h-4 text-emerald-400" />
          <span>Slot Management (CRUD & Status)</span>
          <span className="px-1.5 py-0.5 rounded-full bg-navy-800 text-[10px] text-slate-300">
            {totalSlots}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('vehicles')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'vehicles'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-glow-sm'
              : 'text-slate-400 hover:text-white hover:bg-navy-850'
          }`}
        >
          <Car className="w-4 h-4 text-emerald-400" />
          <span>Registered Vehicles Registry</span>
          <span className="px-1.5 py-0.5 rounded-full bg-navy-800 text-[10px] text-slate-300">
            {registeredVehiclesList.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('activities')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'activities'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-glow-sm'
              : 'text-slate-400 hover:text-white hover:bg-navy-850'
          }`}
        >
          <Activity className="w-4 h-4 text-emerald-400" />
          <span>System Activity Monitor</span>
          <span className="px-1.5 py-0.5 rounded-full bg-navy-800 text-[10px] text-slate-300">
            Live
          </span>
        </button>
      </div>

      {/* TAB 1: PARKING SLOT MANAGEMENT (CRUD + UPDATE STATUS) */}
      {activeTab === 'slots' && (
        <div className="space-y-4">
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
                        No slots found matching your filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredSlots.map((slot) => {
                      const isAvail = slot.status === 'available';
                      const isOcc = slot.status === 'occupied';
                      const isRes = slot.status === 'reserved';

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
                                  isAvail ? 'bg-emerald-400' : isOcc ? 'bg-red-500' : 'bg-yellow-400'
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
                            {/* Update Slot Status Dropdown */}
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
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEdit(slot)}
                                title="Edit Slot"
                                className="p-1.5 rounded-lg bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                              >
                                <Edit2 className="w-3.5 h-3.5 text-emerald-400" />
                              </button>
                              <button
                                onClick={() => setDeletingSlotId(slot.id)}
                                title="Delete Slot"
                                className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors"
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

      {/* TAB 2: SEARCH REGISTERED VEHICLES */}
      {activeTab === 'vehicles' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-between gap-3 shadow-card-dark">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={vehicleSearch}
                onChange={(e) => setVehicleSearch(e.target.value)}
                placeholder="Search by license plate, owner, car type..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-navy-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold whitespace-nowrap">
              {filteredVehicles.length} Registered Records
            </span>
          </div>

          <div className="rounded-2xl bg-navy-900 border border-slate-800 overflow-hidden shadow-card-dark">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-850 text-slate-400 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-5 py-3.5">Registration Plate</th>
                    <th className="px-5 py-3.5">Owner / Driver</th>
                    <th className="px-5 py-3.5">Vehicle Type</th>
                    <th className="px-5 py-3.5">Current Location</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Entry Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {filteredVehicles.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-5 py-8 text-center text-slate-500">
                        No registered vehicles found matching search query.
                      </td>
                    </tr>
                  ) : (
                    filteredVehicles.map((v, i) => (
                      <tr key={i} className="hover:bg-navy-850/50 transition-colors">
                        <td className="px-5 py-3.5 font-bold text-white text-sm">
                          {v.plate}
                        </td>
                        <td className="px-5 py-3.5 text-slate-200 font-sans font-medium">
                          {v.owner}
                        </td>
                        <td className="px-5 py-3.5 text-slate-400 font-sans">
                          {v.type}
                        </td>
                        <td className="px-5 py-3.5 text-emerald-400 font-bold">
                          {v.currentSlot.startsWith('Exited') ? 'Facility Exited' : `Slot ${v.currentSlot}`}
                        </td>
                        <td className="px-5 py-3.5 font-sans">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                              v.status === 'Parked'
                                ? 'bg-red-500/20 text-red-300 border-red-500'
                                : 'bg-slate-800 text-slate-300 border-slate-700'
                            }`}
                          >
                            {v.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-slate-400 text-[11px]">
                          {v.entryTime}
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

      {/* TAB 3: SYSTEM ACTIVITY MONITOR */}
      {activeTab === 'activities' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-between shadow-card-dark">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Real-Time Audit Trail & Edge Telemetry</span>
              </h3>
              <p className="text-xs text-slate-400">
                Live stream of barrier sensor triggers, ANPR plate recognition, and slot transitions.
              </p>
            </div>
            <button
              onClick={triggerSensorSimulation}
              className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Trigger Test Event</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-navy-950 border border-slate-800 font-mono text-xs max-h-96 overflow-y-auto space-y-1.5">
            {activityLogs.map((log, index) => (
              <div
                key={index}
                className="p-2 rounded bg-navy-900/60 border border-slate-800/80 flex items-start gap-2 text-[11px]"
              >
                <span className="text-emerald-400 flex-shrink-0">●</span>
                <span className={log.includes('WARN') ? 'text-amber-400' : log.includes('ANPR') ? 'text-cyan-300' : 'text-slate-300'}>
                  {log}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: ADD PARKING SLOT */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add New Parking Bay"
          subtitle="Expand facility inventory with new monitored parking bay."
        >
          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Slot ID (e.g. A11, E1) <span className="text-emerald-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. A11"
                  value={addForm.id}
                  onChange={(e) => setAddForm({ ...addForm, id: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono font-bold text-white uppercase focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Zone / Section
                </label>
                <select
                  value={addForm.zone}
                  onChange={(e) => {
                    const z = e.target.value;
                    const fl = z.replace('Zone ', '');
                    setAddForm({
                      ...addForm,
                      zone: z,
                      floor: fl,
                      floorName: `${z} - Level ${fl}`
                    });
                  }}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Zone A">Zone A (Ground Floor)</option>
                  <option value="Zone B">Zone B (Basement 1)</option>
                  <option value="Zone C">Zone C (Basement 2)</option>
                  <option value="Zone D">Zone D (Rooftop Deck)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Slot Classification</label>
                <select
                  value={addForm.type}
                  onChange={(e) => setAddForm({ ...addForm, type: e.target.value })}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Standard">Standard Bay</option>
                  <option value="EV">50kW EV Fast Charger</option>
                  <option value="Disabled">Accessible (Wheelchair)</option>
                  <option value="VIP">VIP Valet Bay</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Hourly Rate (₹)</label>
                <input
                  type="number"
                  value={addForm.hourlyRate}
                  onChange={(e) => setAddForm({ ...addForm, hourlyRate: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-navy-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Slot</span>
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL 2: EDIT PARKING SLOT */}
      {editingSlot && (
        <Modal
          isOpen={!!editingSlot}
          onClose={() => setEditingSlot(null)}
          title={`Edit Slot ${editingSlot.id}`}
          subtitle="Modify bay classification, rate, and zone properties."
        >
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Zone</label>
                <input
                  type="text"
                  value={editForm.zone}
                  onChange={(e) => setEditForm({ ...editForm, zone: e.target.value })}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Hourly Rate (₹)</label>
                <input
                  type="number"
                  value={editForm.hourlyRate}
                  onChange={(e) => setEditForm({ ...editForm, hourlyRate: e.target.value })}
                  className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Slot Classification</label>
              <select
                value={editForm.type}
                onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Standard">Standard Bay</option>
                <option value="EV">50kW EV Fast Charger</option>
                <option value="Disabled">Accessible (Wheelchair)</option>
                <option value="VIP">VIP Valet Bay</option>
              </select>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingSlot(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-navy-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL 3: DELETE CONFIRMATION */}
      {deletingSlotId && (
        <Modal
          isOpen={!!deletingSlotId}
          onClose={() => setDeletingSlotId(null)}
          title="Delete Parking Bay?"
          subtitle={`Are you sure you want to remove Slot ${deletingSlotId} from facility inventory?`}
          maxWidth="max-w-sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-slate-400">
              This action will permanently delete Slot <strong className="text-white">{deletingSlotId}</strong>. If a vehicle is currently parked, it will be vacated.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setDeletingSlotId(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 bg-navy-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-500 rounded-lg transition-colors"
              >
                Yes, Delete Slot
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminPanel;
