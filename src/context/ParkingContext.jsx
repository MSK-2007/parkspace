import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_SLOTS, INITIAL_PARKING_HISTORY } from '../data/initialData';
import { useNotifications } from './NotificationContext';
import { useToast } from './ToastContext';

const ParkingContext = createContext(null);

// Helper function to format timestamp: YYYY-MM-DD HH:mm:ss
export const getFormattedTimestamp = (dateObj = new Date()) => {
  const pad = (n) => String(n).padStart(2, '0');
  const y = dateObj.getFullYear();
  const m = pad(dateObj.getMonth() + 1);
  const d = pad(dateObj.getDate());
  const h = pad(dateObj.getHours());
  const min = pad(dateObj.getMinutes());
  const s = pad(dateObj.getSeconds());
  return `${y}-${m}-${d} ${h}:${min}:${s}`;
};

// Helper function to calculate duration between entry & exit
export const calculateParkingDuration = (entryTimeString, exitTimeString) => {
  try {
    const entry = new Date(entryTimeString.replace(' ', 'T'));
    const exit = exitTimeString ? new Date(exitTimeString.replace(' ', 'T')) : new Date();

    const diffMs = Math.max(0, exit - entry);
    const totalMinutes = Math.max(1, Math.floor(diffMs / (1000 * 60)));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    let durationText = '';
    if (hours > 0) {
      durationText = `${hours}h ${minutes}m`;
    } else {
      durationText = `${minutes} min${minutes === 1 ? '' : 's'}`;
    }

    return {
      totalMinutes,
      hours,
      minutes,
      durationText,
      billableHours: Math.max(1, Math.ceil(totalMinutes / 60))
    };
  } catch (e) {
    return {
      totalMinutes: 60,
      hours: 1,
      minutes: 0,
      durationText: '1h 00m',
      billableHours: 1
    };
  }
};

export const ParkingProvider = ({ children }) => {
  // Persistent Slots
  const [slots, setSlots] = useState(() => {
    try {
      const saved = localStorage.getItem('parksphere_slots_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 40 && parsed[0]?.id === 'A1') {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading saved slots:', e);
    }
    return INITIAL_SLOTS;
  });

  // Persistent History
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('parksphere_history_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading history:', e);
    }
    return INITIAL_PARKING_HISTORY;
  });

  const [selectedGuidanceSlot, setSelectedGuidanceSlot] = useState(null);

  // Dynamic pricing
  const [pricingConfig, setPricingConfig] = useState({
    standardRate: 40,
    evRate: 50,
    vipRate: 60,
    disabledRate: 30,
    peakSurgeMultiplier: 1.25,
    surgeActive: false
  });

  // Settings configuration
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('parksphere_settings');
      return saved
        ? JSON.parse(saved)
        : {
            capacityAlertThreshold: 85,
            autoCloseGateAtFull: true,
            demoModeActive: true,
            simulationSpeedSeconds: 10,
            soundNotifications: true,
            pushNotifications: true,
            peakHourAlerts: true,
            maintenanceAutoBlock: true
          };
    } catch (e) {
      return {
        capacityAlertThreshold: 85,
        autoCloseGateAtFull: true,
        demoModeActive: true,
        simulationSpeedSeconds: 10,
        soundNotifications: true,
        pushNotifications: true,
        peakHourAlerts: true,
        maintenanceAutoBlock: true
      };
    }
  });

  const { addNotification } = useNotifications();
  const { addToast } = useToast();

  // Sync slots to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('parksphere_slots_v2', JSON.stringify(slots));
    } catch (e) {
      console.error('Failed to save slots to localStorage:', e);
    }
  }, [slots]);

  // Sync history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('parksphere_history_v2', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history to localStorage:', e);
    }
  }, [history]);

  // Sync settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('parksphere_settings', JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }, [settings]);

  // Dashboard Statistics
  const totalSlots = slots.length;
  const availableSlots = slots.filter((s) => s.status === 'available').length;
  const occupiedSlots = slots.filter((s) => s.status === 'occupied').length;
  const reservedSlots = slots.filter((s) => s.status === 'reserved').length;
  const occupancyPercentage = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

  // Registered Vehicles (unique active + recent historical vehicles)
  const registeredVehiclesList = Array.from(
    new Map(
      [
        ...slots
          .filter((s) => s.vehicleNumber)
          .map((s) => [s.vehicleNumber, {
            plate: s.vehicleNumber,
            owner: s.ownerName || 'Driver',
            type: s.vehicleType || s.type || 'Car',
            currentSlot: s.id,
            status: s.status === 'occupied' ? 'Parked' : 'Reserved',
            entryTime: s.entryTime || 'Active'
          }]),
        ...history.map((h) => [h.vehicleNumber || h.vehiclePlate, {
          plate: h.vehicleNumber || h.vehiclePlate,
          owner: h.ownerName || h.driverName || 'Driver',
          type: h.vehicleType || 'Car',
          currentSlot: h.status === 'Active' ? h.slotId : 'Exited',
          status: h.status === 'Active' ? 'Parked' : 'Completed',
          entryTime: h.entryTime
        }])
      ]
    ).values()
  ).filter((v) => v.plate && v.plate !== 'Unknown');

  // ================= 1. VEHICLE ENTRY =================
  const enterVehicle = ({
    slotId,
    vehicleNumber,
    ownerName,
    vehicleType = 'Car',
    hourlyRate = null
  }) => {
    const cleanSlotId = slotId?.trim().toUpperCase();
    const cleanVehicleNumber = vehicleNumber?.trim().toUpperCase();
    const cleanOwnerName = ownerName?.trim();

    if (!cleanSlotId) return { success: false, error: 'Please select a parking slot.' };
    if (!cleanVehicleNumber) return { success: false, error: 'Vehicle registration number is required.' };
    if (!cleanOwnerName) return { success: false, error: 'Owner name is required.' };

    const targetSlot = slots.find((s) => s.id === cleanSlotId);
    if (!targetSlot) return { success: false, error: `Slot ${cleanSlotId} not found.` };
    if (targetSlot.status === 'occupied') {
      return { success: false, error: `Slot ${cleanSlotId} is already occupied by vehicle ${targetSlot.vehicleNumber}.` };
    }

    const entryTimeString = getFormattedTimestamp();
    const effectiveRate = hourlyRate || targetSlot.hourlyRate || 40;
    const ticketId = 'TKT-' + Math.floor(10000 + Math.random() * 90000);

    // Update slot: mark as occupied (Red)
    setSlots((prev) =>
      prev.map((s) =>
        s.id === cleanSlotId
          ? {
              ...s,
              status: 'occupied',
              vehicleNumber: cleanVehicleNumber,
              ownerName: cleanOwnerName,
              vehicleType,
              entryTime: entryTimeString,
              hourlyRate: effectiveRate
            }
          : s
      )
    );

    // Create active history record
    const newRecord = {
      id: ticketId,
      slotId: cleanSlotId,
      zone: targetSlot.zone || `Zone ${targetSlot.floor}`,
      floor: targetSlot.floorName || `Level ${targetSlot.floor}`,
      vehicleNumber: cleanVehicleNumber,
      ownerName: cleanOwnerName,
      vehicleType,
      entryTime: entryTimeString,
      exitTime: 'Active Session',
      duration: 'In Progress',
      totalAmount: effectiveRate,
      status: 'Active',
      paymentMethod: 'ParkSphere Wallet',
      paymentStatus: 'Pre-Authorized'
    };

    setHistory((prev) => [newRecord, ...prev]);
    setSelectedGuidanceSlot({ ...targetSlot, id: cleanSlotId });

    addNotification({
      title: `Vehicle Entry: Slot ${cleanSlotId}`,
      message: `${cleanVehicleNumber} (${cleanOwnerName}) assigned to ${cleanSlotId}. Marked as OCCUPIED.`,
      type: 'ai-vision'
    });

    addToast(`Vehicle ${cleanVehicleNumber} parked in Slot ${cleanSlotId}!`, 'success');

    return {
      success: true,
      ticket: newRecord,
      slot: { ...targetSlot, status: 'occupied', vehicleNumber: cleanVehicleNumber, ownerName: cleanOwnerName }
    };
  };

  // ================= 2. VEHICLE EXIT =================
  const exitVehicle = (slotId, exitTimestamp = null) => {
    const cleanSlotId = slotId?.trim().toUpperCase();
    const targetSlot = slots.find((s) => s.id === cleanSlotId);

    if (!targetSlot) return { success: false, error: `Slot ${cleanSlotId} not found.` };
    if (targetSlot.status !== 'occupied' && targetSlot.status !== 'reserved') {
      return { success: false, error: `Slot ${cleanSlotId} is not currently occupied.` };
    }

    const exitTimeString = exitTimestamp || getFormattedTimestamp();
    const entryTimeString = targetSlot.entryTime || getFormattedTimestamp(new Date(Date.now() - 3600000));
    
    // Calculate duration
    const durationInfo = calculateParkingDuration(entryTimeString, exitTimeString);
    const hourlyRate = targetSlot.hourlyRate || 40;
    const computedFee = Math.round(durationInfo.billableHours * hourlyRate);

    const exitedVehicleNumber = targetSlot.vehicleNumber || 'Unknown';
    const exitedOwnerName = targetSlot.ownerName || 'Driver';

    // Release slot: mark as available (Green)
    setSlots((prev) =>
      prev.map((s) =>
        s.id === cleanSlotId
          ? {
              ...s,
              status: 'available',
              vehicleNumber: null,
              ownerName: null,
              vehicleType: null,
              entryTime: null
            }
          : s
      )
    );

    // Update active history record to Completed
    setHistory((prev) =>
      prev.map((item) => {
        if (item.slotId === cleanSlotId && item.status === 'Active') {
          return {
            ...item,
            status: 'Completed',
            exitTime: exitTimeString,
            duration: durationInfo.durationText,
            totalAmount: computedFee,
            paymentStatus: 'Paid'
          };
        }
        return item;
      })
    );

    const summary = {
      slotId: cleanSlotId,
      vehicleNumber: exitedVehicleNumber,
      ownerName: exitedOwnerName,
      entryTime: entryTimeString,
      exitTime: exitTimeString,
      duration: durationInfo.durationText,
      totalMinutes: durationInfo.totalMinutes,
      hourlyRate,
      fee: computedFee
    };

    addNotification({
      title: `Vehicle Exit: Slot ${cleanSlotId}`,
      message: `${exitedVehicleNumber} exited. Duration: ${durationInfo.durationText}. Fee: ₹${computedFee}. Slot released.`,
      type: 'system'
    });

    addToast(`Slot ${cleanSlotId} released! Duration: ${durationInfo.durationText} (₹${computedFee})`, 'info');

    return { success: true, summary };
  };

  // ================= 3. RESERVE SLOT (Yellow) =================
  const reserveSlot = ({ slotId, vehicleNumber, ownerName }) => {
    const cleanSlotId = slotId?.trim().toUpperCase();
    const cleanVehicleNumber = vehicleNumber?.trim().toUpperCase() || 'RESERVED';
    const cleanOwnerName = ownerName?.trim() || 'Reserved Guest';

    const targetSlot = slots.find((s) => s.id === cleanSlotId);
    if (!targetSlot) return { success: false, error: 'Slot not found' };
    if (targetSlot.status !== 'available') {
      return { success: false, error: `Slot ${cleanSlotId} is not available.` };
    }

    const nowString = getFormattedTimestamp();

    setSlots((prev) =>
      prev.map((s) =>
        s.id === cleanSlotId
          ? {
              ...s,
              status: 'reserved',
              vehicleNumber: cleanVehicleNumber,
              ownerName: cleanOwnerName,
              entryTime: nowString
            }
          : s
      )
    );

    addNotification({
      title: `Slot ${cleanSlotId} Reserved`,
      message: `Bay marked as RESERVED (Yellow) for ${cleanVehicleNumber}.`,
      type: 'booking'
    });

    addToast(`Slot ${cleanSlotId} marked as Reserved (Yellow)`, 'warning');
    return { success: true };
  };

  // ================= 4. ADMIN SLOT CRUD =================
  const addParkingSlot = (newSlotData) => {
    const cleanId = newSlotData.id?.trim().toUpperCase();
    if (!cleanId) return { success: false, error: 'Slot ID is required.' };

    if (slots.some((s) => s.id === cleanId)) {
      return { success: false, error: `Slot ID ${cleanId} already exists!` };
    }

    const zone = newSlotData.zone || `Zone ${cleanId.charAt(0)}`;
    const floor = newSlotData.floor || cleanId.charAt(0);
    const floorName = newSlotData.floorName || `${zone} Level`;

    const newSlot = {
      id: cleanId,
      zone,
      floor,
      floorName,
      type: newSlotData.type || 'Standard',
      status: 'available',
      vehicleNumber: null,
      ownerName: null,
      vehicleType: null,
      entryTime: null,
      hourlyRate: parseInt(newSlotData.hourlyRate) || 40,
      features: newSlotData.features || ['Covered Bay', 'CCTV 4K']
    };

    setSlots((prev) => [...prev, newSlot]);
    addToast(`Slot ${cleanId} added to facility inventory!`, 'success');
    return { success: true, slot: newSlot };
  };

  const editParkingSlot = (slotId, updatedFields) => {
    const cleanId = slotId?.trim().toUpperCase();
    if (!slots.some((s) => s.id === cleanId)) {
      return { success: false, error: `Slot ${cleanId} not found.` };
    }

    setSlots((prev) =>
      prev.map((s) => {
        if (s.id === cleanId) {
          return {
            ...s,
            ...updatedFields,
            hourlyRate: updatedFields.hourlyRate ? parseInt(updatedFields.hourlyRate) : s.hourlyRate
          };
        }
        return s;
      })
    );

    addToast(`Slot ${cleanId} updated successfully!`, 'success');
    return { success: true };
  };

  const deleteParkingSlot = (slotId) => {
    const cleanId = slotId?.trim().toUpperCase();
    if (!slots.some((s) => s.id === cleanId)) {
      return { success: false, error: `Slot ${cleanId} not found.` };
    }

    setSlots((prev) => prev.filter((s) => s.id !== cleanId));
    addToast(`Slot ${cleanId} deleted from inventory.`, 'info');
    return { success: true };
  };

  const updateSlotStatus = (slotId, newStatus, vehicleNumber = null, ownerName = null) => {
    const cleanId = slotId?.trim().toUpperCase();
    const cleanStatus = newStatus.toLowerCase(); // 'available' | 'occupied' | 'reserved'

    setSlots((prev) =>
      prev.map((s) => {
        if (s.id === cleanId) {
          if (cleanStatus === 'available') {
            return {
              ...s,
              status: 'available',
              vehicleNumber: null,
              ownerName: null,
              vehicleType: null,
              entryTime: null
            };
          } else if (cleanStatus === 'occupied') {
            return {
              ...s,
              status: 'occupied',
              vehicleNumber: vehicleNumber || s.vehicleNumber || 'KA-01-ADMIN',
              ownerName: ownerName || s.ownerName || 'Admin Assigned',
              entryTime: s.entryTime || getFormattedTimestamp()
            };
          } else if (cleanStatus === 'reserved') {
            return {
              ...s,
              status: 'reserved',
              vehicleNumber: vehicleNumber || s.vehicleNumber || 'RESERVED',
              ownerName: ownerName || s.ownerName || 'VIP Guest',
              entryTime: s.entryTime || getFormattedTimestamp()
            };
          }
        }
        return s;
      })
    );

    addToast(`Slot ${cleanId} status set to ${newStatus.toUpperCase()}`, 'info');
    return { success: true };
  };

  // Update Settings
  const updateSettings = (updatedFields) => {
    setSettings((prev) => ({
      ...prev,
      ...updatedFields
    }));
    addToast('Settings updated and saved persistently.', 'success');
  };

  // Reset to initial 40 slots & initial history
  const resetToDefaults = () => {
    setSlots(INITIAL_SLOTS);
    setHistory(INITIAL_PARKING_HISTORY);
    try {
      localStorage.setItem('parksphere_slots_v2', JSON.stringify(INITIAL_SLOTS));
      localStorage.setItem('parksphere_history_v2', JSON.stringify(INITIAL_PARKING_HISTORY));
    } catch (e) {}
    addToast('Reset to default 40 parking slots (A1-D10) and seed history.', 'info');
  };

  // IoT Simulation: random entry or exit
  const triggerSensorSimulation = () => {
    const availableList = slots.filter((s) => s.status === 'available');
    const occupiedList = slots.filter((s) => s.status === 'occupied');

    if (Math.random() > 0.45 && availableList.length > 0) {
      const randomSlot = availableList[Math.floor(Math.random() * availableList.length)];
      const mockPlates = ['KA-05-MM-2384', 'MH-12-PQ-9988', 'DL-03-CD-7412', 'TN-09-XY-3129', 'KA-01-AB-9876'];
      const mockOwners = ['Rohit Varma', 'Sneha Patel', 'Anand K', 'Farhan Ali', 'Shalini R'];
      const mockModels = ['Tata Nexon', 'Hyundai Creta', 'Skoda Slavia', 'Audi A4', 'Kia Sonet'];

      const pIdx = Math.floor(Math.random() * mockPlates.length);
      enterVehicle({
        slotId: randomSlot.id,
        vehicleNumber: mockPlates[pIdx],
        ownerName: mockOwners[pIdx],
        vehicleType: mockModels[pIdx]
      });
    } else if (occupiedList.length > 0) {
      const randomSlot = occupiedList[Math.floor(Math.random() * occupiedList.length)];
      exitVehicle(randomSlot.id);
    }
  };

  return (
    <ParkingContext.Provider
      value={{
        slots,
        history,
        totalSlots,
        availableSlots,
        occupiedSlots,
        reservedSlots,
        occupancyPercentage,
        registeredVehiclesList,
        selectedGuidanceSlot,
        setSelectedGuidanceSlot,
        pricingConfig,
        setPricingConfig,
        settings,
        updateSettings,
        enterVehicle,
        exitVehicle,
        reserveSlot,
        addParkingSlot,
        editParkingSlot,
        deleteParkingSlot,
        updateSlotStatus,
        resetToDefaults,
        triggerSensorSimulation
      }}
    >
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => {
  const context = useContext(ParkingContext);
  if (!context) {
    throw new Error('useParking must be used within ParkingProvider');
  }
  return context;
};
