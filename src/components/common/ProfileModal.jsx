import React, { useState } from 'react';
import Modal from './Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { User, Car, Phone, Mail, Wallet, Shield, Check, PlusCircle } from 'lucide-react';

const ProfileModal = ({ isOpen, onClose }) => {
  const { currentUser, updateProfile, switchRole } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    vehiclePlate: currentUser?.vehiclePlate || '',
    vehicleModel: currentUser?.vehicleModel || '',
  });

  const [topUpAmount, setTopUpAmount] = useState('200');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    addToast('Profile & vehicle details updated successfully!', 'success');
    onClose();
  };

  const handleTopUp = () => {
    const amt = parseFloat(topUpAmount);
    if (!amt || amt <= 0) return;
    updateProfile({
      walletBalance: (currentUser?.walletBalance || 0) + amt
    });
    addToast(`Added ₹${amt} to ParkSphere Wallet!`, 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Driver Profile & Vehicles"
      subtitle="Manage your personal information, fast pass wallet, and registered car."
    >
      <form onSubmit={handleSave} className="space-y-4">
        {/* User Card */}
        <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-navy-850 border border-slate-800">
          <div className="w-12 h-12 rounded-xl bg-navy-800 border border-emerald-500/40 flex items-center justify-center overflow-hidden">
            {currentUser?.avatar ? (
              <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <User className="w-6 h-6 text-emerald-400" />
            )}
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white">{currentUser?.name}</h4>
            <p className="text-xs text-slate-400">{currentUser?.email}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {currentUser?.role === 'admin' ? 'Facility Administrator' : 'Verified Driver'}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">ID: {currentUser?.id}</span>
            </div>
          </div>
        </div>

        {/* Wallet Balance Top-up */}
        <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-slate-200">ParkSphere Smart Wallet</span>
            </div>
            <span className="text-sm font-mono font-bold text-emerald-400">
              ₹{currentUser?.walletBalance || 0}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mb-2.5">
            Auto-debits parking sessions at exit gate for seamless barrier-free transit.
          </p>
          <div className="flex items-center gap-2">
            {['100', '200', '500'].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setTopUpAmount(val)}
                className={`flex-1 py-1 text-xs rounded font-medium border transition-colors ${
                  topUpAmount === val
                    ? 'bg-emerald-500 text-white border-emerald-400'
                    : 'bg-navy-800 text-slate-300 border-slate-700 hover:border-slate-600'
                }`}
              >
                +₹{val}
              </button>
            ))}
            <button
              type="button"
              onClick={handleTopUp}
              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-navy-950 text-xs font-bold rounded flex items-center gap-1 transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Top Up
            </button>
          </div>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">License Plate No.</label>
            <div className="relative">
              <Car className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={formData.vehiclePlate}
                onChange={(e) => setFormData({ ...formData, vehiclePlate: e.target.value.toUpperCase() })}
                placeholder="KA-01-AB-1234"
                className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white font-mono uppercase focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Vehicle Model & Make</label>
            <input
              type="text"
              value={formData.vehicleModel}
              onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
              placeholder="e.g. Honda City / Nexon EV"
              className="w-full px-3 py-2 bg-navy-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-2 flex items-center justify-between border-t border-slate-800">
          <button
            type="button"
            onClick={() => {
              switchRole();
              onClose();
            }}
            className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1.5 transition-colors"
          >
            <Shield className="w-3.5 h-3.5" />
            Switch to {currentUser?.role === 'admin' ? 'Driver View' : 'Admin View'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-navy-800 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-navy-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Check className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default ProfileModal;
