import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SAMPLE_DETECTIONS, AI_CONFIG } from '../services/aiService';
import { useParking, getFormattedTimestamp } from './ParkingContext';
import { useToast } from './ToastContext';
import { useNotifications } from './NotificationContext';

const AIContext = createContext(null);

export const AIProvider = ({ children }) => {
  const { slots, enterVehicle, exitVehicle, totalSlots } = useParking();
  const { addToast } = useToast();
  const { addNotification } = useNotifications();

  // Persistent detection history
  const [detections, setDetections] = useState(() => {
    try {
      const saved = localStorage.getItem('parksphere_ai_detections');
      return saved ? JSON.parse(saved) : SAMPLE_DETECTIONS;
    } catch (e) {
      return SAMPLE_DETECTIONS;
    }
  });

  // Camera views
  const [activeCameraId, setActiveCameraId] = useState('cam-01');
  const [isStreamPaused, setIsStreamPaused] = useState(false);
  const [boundingBoxesVisible, setBoundingBoxesVisible] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [fps, setFps] = useState(30);
  const [latencyMs, setLatencyMs] = useState(16);

  // Live activity logs
  const [activityLogs, setActivityLogs] = useState([
    `[${getFormattedTimestamp()}] [INFO] [AI-Engine] Simulated YOLOv8-Nano inference engine initialized.`,
    `[${getFormattedTimestamp()}] [INFO] [VideoInput] Mock RTSP video stream online (1920x1080 @ 30 FPS).`,
    `[${getFormattedTimestamp()}] [INFO] [ANPR-Module] Synthetic OCR character segmentation loaded.`
  ]);

  // Smart Automation toggle state
  const [isAutoAutomationActive, setIsAutoAutomationActive] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('parksphere_ai_detections', JSON.stringify(detections));
    } catch (e) {}
  }, [detections]);

  // Add terminal log
  const addActivityLog = useCallback((msg, level = 'INFO') => {
    const time = getFormattedTimestamp().split(' ')[1];
    setActivityLogs((prev) => [`[${time}] [${level}] ${msg}`, ...prev.slice(0, 49)]);
  }, []);

  // Jitter FPS and latency slightly for live feel
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isStreamPaused) {
        setFps(Math.round(29 + Math.random() * 2));
        setLatencyMs(Math.round(14 + Math.random() * 4));
      }
    }, 1500);
    return () => clearInterval(timer);
  }, [isStreamPaused]);

  // ================= MODULE 3: SMART AUTOMATION GENERATORS =================

  // 1. Generate Simulated Vehicle Arrival
  const generateSimulatedArrival = useCallback(() => {
    const availableSlots = slots.filter((s) => s.status === 'available');
    if (availableSlots.length === 0) {
      addToast('Simulation Notice: All parking bays are currently full!', 'warning');
      addActivityLog('Arrival rejected: Zero available bays across all 4 zones.', 'WARN');
      return null;
    }

    const randomSlot = availableSlots[Math.floor(Math.random() * availableSlots.length)];
    const mockPlates = [
      'KA-05-MM-2384', 'MH-12-PQ-9988', 'DL-03-CD-7412', 'TN-09-XY-3129',
      'KA-01-AB-9876', 'TS-07-EA-4512', 'KL-07-BZ-8822', 'GA-02-C-1945'
    ];
    const mockOwners = [
      'Aakash Verma', 'Sneha Patel', 'Anand Kulkarni', 'Farhan Ali',
      'Shalini Roy', 'Tanmay Sen', 'Kavita Joshi', 'Rohan Bhat'
    ];
    const mockModels = [
      'Tata Curvv EV', 'Hyundai Creta', 'Skoda Slavia', 'Audi A4',
      'Kia Sonet', 'Mahindra XUV700', 'Honda City', 'MG ZS EV'
    ];

    const idx = Math.floor(Math.random() * mockPlates.length);
    const plate = mockPlates[idx];
    const owner = mockOwners[idx];
    const model = mockModels[idx];
    const conf = +(97.5 + Math.random() * 2.3).toFixed(1);
    const plateConf = +(98.0 + Math.random() * 1.8).toFixed(1);
    const timeNow = getFormattedTimestamp();

    // Register vehicle entry into slot
    const entryResult = enterVehicle({
      slotId: randomSlot.id,
      vehicleNumber: plate,
      ownerName: owner,
      vehicleType: model,
      hourlyRate: randomSlot.hourlyRate
    });

    if (entryResult.success) {
      const newDetection = {
        id: 'det-' + Date.now().toString().slice(-5),
        timestamp: timeNow,
        cameraId: 'cam-01',
        cameraName: 'Gate 01 ANPR Inflow Camera',
        class: 'Vehicle',
        subClass: model,
        confidence: conf,
        licensePlate: plate,
        plateConfidence: plateConf,
        slotAssigned: randomSlot.id,
        action: `Assigned to Slot ${randomSlot.id} (Marked Red)`,
        type: 'arrival',
        isSimulated: true,
        bbox: { x: 180 + Math.floor(Math.random() * 40), y: 140, width: 170, height: 110 }
      };

      setDetections((prev) => [newDetection, ...prev.slice(0, 49)]);
      addActivityLog(`[YOLOv8-Sim] Detected ${model} conf=${conf}% bbox=[180, 140, 170, 110]`, 'DETECT');
      addActivityLog(`[ANPR-Sim] License plate recognized '${plate}' conf=${plateConf}%`, 'ANPR');
      addActivityLog(`[DISPATCH] Slot ${randomSlot.id} status: Available ➔ OCCUPIED (Red)`, 'STATE');

      return newDetection;
    }
    return null;
  }, [slots, enterVehicle, addActivityLog, addToast]);

  // 2. Generate Simulated Vehicle Departure
  const generateSimulatedDeparture = useCallback(() => {
    const occupiedSlots = slots.filter((s) => s.status === 'occupied');
    if (occupiedSlots.length === 0) {
      addToast('Simulation Notice: No occupied vehicles currently in facility.', 'info');
      addActivityLog('Departure rejected: No active vehicles to exit.', 'WARN');
      return null;
    }

    const randomSlot = occupiedSlots[Math.floor(Math.random() * occupiedSlots.length)];
    const plate = randomSlot.vehicleNumber || 'KA-XX-0000';
    const owner = randomSlot.ownerName || 'Driver';
    const conf = +(98.0 + Math.random() * 1.8).toFixed(1);
    const timeNow = getFormattedTimestamp();

    // Exit vehicle
    const exitResult = exitVehicle(randomSlot.id);

    if (exitResult.success) {
      const newDetection = {
        id: 'det-' + Date.now().toString().slice(-5),
        timestamp: timeNow,
        cameraId: 'cam-04',
        cameraName: 'Gate 02 Outflow Checkout Camera',
        class: 'Vehicle',
        subClass: randomSlot.vehicleType || 'Car',
        confidence: conf,
        licensePlate: plate,
        plateConfidence: 99.2,
        slotAssigned: randomSlot.id,
        action: `Slot ${randomSlot.id} Released (Duration: ${exitResult.summary.duration})`,
        type: 'departure',
        isSimulated: true,
        bbox: { x: 240, y: 150, width: 160, height: 100 }
      };

      setDetections((prev) => [newDetection, ...prev.slice(0, 49)]);
      addActivityLog(`[YOLOv8-Sim] Departure detection for ${plate} conf=${conf}%`, 'DETECT');
      addActivityLog(`[DISPATCH] Slot ${randomSlot.id} released ➔ AVAILABLE (Green)`, 'STATE');
      addActivityLog(`[BILLING] Checkout calculated for ${owner}: ${exitResult.summary.duration} (₹${exitResult.summary.fee})`, 'BILL');

      return newDetection;
    }
    return null;
  }, [slots, exitVehicle, addActivityLog, addToast]);

  // 3. Automated simulation interval (Smart Automation loop)
  useEffect(() => {
    let interval = null;
    if (isAutoAutomationActive) {
      addActivityLog('Smart Automation background generator ACTIVATED (10s pulse).', 'AUTO');
      interval = setInterval(() => {
        // Randomly alternate between arrival and departure
        if (Math.random() > 0.45) {
          generateSimulatedArrival();
        } else {
          generateSimulatedDeparture();
        }
      }, 10000);
    } else {
      addActivityLog('Smart Automation background generator PAUSED.', 'INFO');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoAutomationActive, generateSimulatedArrival, generateSimulatedDeparture, addActivityLog]);

  return (
    <AIContext.Provider
      value={{
        isSimulated: true,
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
        addActivityLog,
        clearLogs: () => setActivityLogs([]),
        isAutoAutomationActive,
        setIsAutoAutomationActive,
        generateSimulatedArrival,
        generateSimulatedDeparture
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within AIProvider');
  }
  return context;
};
