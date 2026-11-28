/**
 * ParkSphere AI Computer Vision & Telemetry Service
 * 
 * NOTE: SIMULATED DETECTION ENGINE
 * This service provides synthetic inference events, bounding box coordinates,
 * and ANPR OCR captures for demonstration purposes.
 * 
 * Code Structure: Pre-configured to hook into a real Python + OpenCV + YOLOv8
 * backend service (e.g. FastAPI / Flask on port 8000) when deployed on live hardware.
 */

export const AI_CONFIG = {
  isSimulated: true,
  engineName: 'YOLOv8-Nano + PaddleOCR (Simulated)',
  sampleFps: 30,
  latencyMs: 16,
  apiEndpoint: 'http://localhost:8000/api/v1/detect', // Future Python/OpenCV backend
  wsEndpoint: 'ws://localhost:8000/ws/cctv-stream',
  confidenceThreshold: 0.85
};

export const SAMPLE_DETECTIONS = [
  {
    id: 'det-101',
    timestamp: '2026-11-28 20:01:14',
    cameraId: 'cam-01',
    cameraName: 'Gate 01 ANPR Inflow Camera',
    class: 'Vehicle',
    subClass: 'Sedan (Honda City)',
    confidence: 98.6,
    licensePlate: 'KA-03-NC-4491',
    plateConfidence: 99.2,
    slotAssigned: 'A2',
    action: 'Entry Barrier Raised',
    type: 'arrival',
    bbox: { x: 210, y: 160, width: 180, height: 110 }
  },
  {
    id: 'det-102',
    timestamp: '2026-11-28 19:48:22',
    cameraId: 'cam-02',
    cameraName: 'Zone A Optical Sensor Cam',
    class: 'Vehicle',
    subClass: 'Electric Vehicle (Tesla Model 3)',
    confidence: 99.1,
    licensePlate: 'KA-01-MJ-4590',
    plateConfidence: 99.5,
    slotAssigned: 'A1',
    action: 'Occupancy Confirmed in Slot A1',
    type: 'parked',
    bbox: { x: 90, y: 220, width: 140, height: 90 }
  },
  {
    id: 'det-103',
    timestamp: '2026-11-28 19:30:05',
    cameraId: 'cam-03',
    cameraName: 'Zone B Basement Lane Camera',
    class: 'Vehicle',
    subClass: 'Hatchback (VW Polo)',
    confidence: 97.4,
    licensePlate: 'DL-01-CQ-5511',
    plateConfidence: 98.1,
    slotAssigned: 'B3',
    action: 'Occupancy Confirmed in Slot B3',
    type: 'parked',
    bbox: { x: 310, y: 180, width: 130, height: 85 }
  },
  {
    id: 'det-104',
    timestamp: '2026-11-28 19:10:40',
    cameraId: 'cam-01',
    cameraName: 'Gate 01 ANPR Inflow Camera',
    class: 'Vehicle',
    subClass: 'SUV (Mahindra Thar)',
    confidence: 98.0,
    licensePlate: 'KA-02-MN-1111',
    plateConfidence: 98.8,
    slotAssigned: 'B7',
    action: 'Entry Barrier Raised',
    type: 'arrival',
    bbox: { x: 190, y: 150, width: 175, height: 115 }
  },
  {
    id: 'det-105',
    timestamp: '2026-11-28 18:45:12',
    cameraId: 'cam-04',
    cameraName: 'Gate 02 Outflow Checkout Camera',
    class: 'Vehicle',
    subClass: 'SUV (Skoda Kushaq)',
    confidence: 98.9,
    licensePlate: 'KA-09-EF-2468',
    plateConfidence: 99.4,
    slotAssigned: 'C3',
    action: 'Vehicle Exited Facility • Slot Released',
    type: 'departure',
    bbox: { x: 260, y: 140, width: 160, height: 100 }
  }
];

export const PYTHON_OPENCV_SNIPPET = `# ParkSphere Real-Time CCTV AI Inference Pipeline
# Architecture: Python 3.10+ | OpenCV 4.8 | Ultralytics YOLOv8 | EasyOCR

import cv2
import requests
import json
from ultralytics import YOLO

# 1. Load trained YOLO model for parking lot detection
model = YOLO('yolov8n-parking.pt')

# 2. Connect to CCTV RTSP stream or USB Camera
cap = cv2.VideoCapture("rtsp://admin:pass@192.168.1.100:554/stream1")

PARKSPHERE_WEBHOOK = "http://localhost:5173/api/ai-event"

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break

    # Run AI inference
    results = model(frame, conf=0.85)

    for r in results:
        boxes = r.boxes
        for box in boxes:
            cls = int(box.cls[0])
            conf = float(box.conf[0])
            x1, y1, x2, y2 = map(int, box.xyxy[0])

            # Draw visual bounding box
            cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
            cv2.putText(frame, f"Car {conf:.2f}", (x1, y1 - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

    # Stream or post detection payload to ParkSphere frontend
    cv2.imshow("ParkSphere Edge AI Stream", frame)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()`;
