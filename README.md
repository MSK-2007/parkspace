# ParkSphere – AI-Enabled Smart Parking & Autonomous Vehicle Guidance System

**ParkSphere** is an AI-powered smart parking management, computer vision surveillance, and autonomous vehicle guidance web application engineered as a comprehensive **BCA Final-Year Capstone Project**.

It provides an end-to-end smart mobility platform designed to alleviate urban parking congestion, automate license plate recognition (ANPR), optimize subterranean bay allocation across multiple zones, and deliver turn-by-turn indoor wayfinding.

---

## 🎯 Project Objectives

1. **Intelligent Bay Optimization:** Dynamically monitor 40 designated parking slots (`A1`–`D10`) using IoT ultrasonic sensor state models with visual color coding (Green = Available, Red = Occupied, Yellow = Reserved).
2. **Autonomous Vehicle Guidance:** Direct arriving drivers from the barrier gate to the optimal, closest vacant bay using shortest-path (Dijkstra-inspired) indoor route visualization.
3. **Automated Inflow & Outflow Processing:** Record vehicle registration numbers, owner names, entry/exit timestamps, and dynamically compute parking durations and fees.
4. **Computer Vision Surveillance Telemetry:** Provide multi-camera preview zones with YOLOv8 bounding boxes, ANPR OCR optical captures, and edge hardware telemetry.
5. **Data Persistence & Auditability:** Retain all parking sessions, ticket logs, and settings in browser `localStorage` with CSV data export and printable tax invoice generation.

---

## 🚀 System Architecture & Modules

```
                              ┌────────────────────────────────────────┐
                              │            ParkSphere Web UI           │
                              │   (React 18 + Vite 5 + Tailwind CSS)   │
                              └───────────────────┬────────────────────┘
                                                  │
          ┌───────────────────────┬───────────────┴───────────────┬───────────────────────┐
          │                       │                               │                       │
┌─────────▼─────────┐   ┌─────────▼─────────┐           ┌─────────▼─────────┐   ┌─────────▼─────────┐
│  Smart Parking    │   │   AI Monitoring   │           │ Vehicle Guidance  │   │   Admin & Control │
│  Management       │   │  (Simulated CV)   │           │  & Wayfinding     │   │   (Full CRUD)     │
├───────────────────┤   ├───────────────────┤           ├───────────────────┤   ├───────────────────┤
│ • 40 Slots (A-D)  │   │ • 4 Camera Nodes  │           │ • Reg. Plate Find │   │ • Add/Edit/Delete │
│ • Green/Red/Yellow│   │ • YOLOv8 Boxes    │           │ • Nearest Rec.    │   │ • Status Changer  │
│ • Vehicle Entry   │   │ • ANPR OCR Scan   │           │ • Animated Route  │   │ • Vehicle Search  │
│ • Vehicle Exit    │   │ • Telemetry Logs  │           │ • Turn Directions │   │ • Activity Log    │
│ • Duration & Bill │   │ • Python/CV Hook  │           │ • 1-Click Reserve │   │ • Rate Control    │
└─────────┬─────────┘   └─────────┬─────────┘           └─────────┬─────────┘   └─────────┬─────────┘
          │                       │                               │                       │
          └───────────────────────┼───────────────────────────────┴───────────────────────┘
                                  ▼
               ┌─────────────────────────────────────┐
               │    Persistent State (HTML5 Storage) │
               │  parksphere_slots_v2 / history_v2   │
               └─────────────────────────────────────┘
```

---

## 🌟 Key Functional Modules

### 1. 🅿️ Smart Parking Management Module
- **40 Parking Bays (A1–D10):**
  - **Zone A:** `A1` to `A10` (Ground Level - Premium & 50kW EV Fast Charging)
  - **Zone B:** `B1` to `B10` (Basement 1 - Standard Stalls & High Clearance Bays)
  - **Zone C:** `C1` to `C10` (Basement 2 - Economy Bays & Long Stay Stalls)
  - **Zone D:** `D1` to `D10` (North Rooftop Deck - Solar Canopy Stalls)
- **Standardized Color Indicators:**
  - 🟢 **Green = Available:** Vacant slot ready for immediate entry.
  - 🔴 **Red = Occupied:** Parked vehicle with license number, owner name, and entry timestamp.
  - 🟡 **Yellow = Reserved:** Pre-booked parking bay awaiting arrival.
- **Inflow / Outflow Actions:**
  - `+ Vehicle Entry`: Select slot, input vehicle number and owner name, mark Occupied (Red).
  - `- Vehicle Exit`: Calculate exact duration, compute billing fee, release to Available (Green), generate tax invoice.

### 2. 📹 AI Computer Vision Monitoring (`/aimonitoring`)
> ⚠️ **IMPORTANT ACADEMIC DISCLOSURE:**
> AI computer vision detection, bounding box overlays, and ANPR plate recognition in this web demo are **SIMULATED** using synthetic telemetry and sample video streams for demonstration purposes. Real camera-based AI inference requires connecting a physical CCTV/USB camera running an external Python + OpenCV + YOLOv8 script.

- **4-Camera Preview Arena:** North Gate ANPR, Zone A Central Aisle, Zone B EV Charger Bay, and South Gate Outflow.
- **Inference Overlays:** YOLOv8 bounding boxes, ANPR OCR captures, and slot vacancy markers.
- **Controls & HUD:** Pause/Resume stream, toggle bounding boxes, adjust confidence threshold slider (`75%` to `99%`), and monitor live FPS & latency.
- **Activity Log Terminal:** Scrolling monospace event stream with timestamps and log levels (`DETECT`, `ANPR`, `STATE`, `BILL`).
- **Python + OpenCV Blueprint:** Built-in copyable script (`parksphere_ai_detector.py`) demonstrating integration with RTSP CCTV cameras and REST webhooks.

### 3. 🧭 Autonomous Vehicle Guidance (`/guidance`)
- **Vehicle Registration Input:** Quick plate selector and manual entry.
- **Available Slot Finder:** Real-time query of vacant bays.
- **AI Nearest Slot Allocator:** Calculates the closest available bay to the entrance (e.g. `A2`, 18m walking distance, 35s arrival).
- **Interactive SVG Route Canvas:** Animated vehicle trajectory moving from Gate 01 barrier through pillars into the assigned bay.
- **Step-by-Step Directions:** Turn directions, distance countdowns, and landmark pillar alerts.
- **1-Click Slot Reservation:** Instantly claims the bay, marks Occupied/Reserved, and updates facility metrics.

### 4. 📜 Parking History & CSV Export (`/history`)
- **Complete Audit Trail:** Displays Ticket ID, Vehicle Registration Number, Owner Name, Slot ID, Entry Time, Exit Time, Duration, and Amount.
- **Search & Multi-Criteria Filtering:** Live search by plate, owner, or slot ID. Filter by status (`Active` / `Completed`) or date (`Today`, `Yesterday`, `Older`).
- **Sorting:** Multi-column sort by Newest, Oldest, Amount (High to Low / Low to High), and Duration.
- **CSV Data Export:** 1-click export generating `ParkSphere_Parking_History.csv` containing all columns for spreadsheet reporting.
- **Digital Tax Invoice:** Modal with QR code simulation, GST breakdown, and print capability.

### 5. 📊 Visual Analytics & Trends (`/analytics`)
- **Occupancy Charts:** Real-time capacity vs. occupied vs. available vs. reserved breakdown.
- **Hourly Traffic Flow:** Hourly inflow (entries) and outflow (exits) bars throughout operating hours highlighting the 18:00 peak rush.
- **Vehicle Inflow Classification:** Distribution of Sedans (42%), SUVs (31%), EVs (18%), and Two-Wheelers (9%).
- **Section-Wise Utilization:** Comparative utilization cards and progress bars for Zone A, Zone B, Zone C, and Zone D.

### 6. ⚙️ Admin Control Panel (`/admin`)
- **KPI Metrics:** Total Slots, Available Slots, Occupied Slots, Reserved Slots, Registered Cars, and Session Count.
- **Slot Management (Full CRUD):** Add new parking bays, edit existing bay properties, delete bays, and update slot status (Available / Occupied / Reserved) directly via dropdown.
- **Registered Vehicle Registry:** Searchable table of all active and historically parked vehicles.
- **System Activity Monitor:** Chronological event logs with test event simulation triggers.

### 7. 🛠️ System Settings (`/settings`)
- **Capacity & Tariff Controls:** Base hourly rate, EV fast-charge surcharge, capacity warning threshold slider (70%–95%), and auto-close barrier at 100% capacity.
- **BCA Viva Demo Mode:** Toggle auto-simulation pulse (10s traffic generator).
- **Notification Preferences:** Toggle toast alerts and rush-hour notifications.
- **Factory Demo Reset:** Reverts to the clean default 40 slots (A1–D10) and seed history with 1 click.

---

## 💻 Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18 (Functional Components, Hooks, Context API) |
| **Build Tool & Dev Server** | Vite 5 |
| **Styling & Theme** | Tailwind CSS with custom Dark Navy (`#070b14`, `#0b1120`, `#0f172a`) & Emerald Green (`#10b981`, `#34d399`) |
| **Icons** | Lucide React |
| **Data Persistence** | HTML5 Web Storage (`localStorage`) |
| **Target Integration** | Python 3.10+, OpenCV 4.8+, Ultralytics YOLOv8, RTSP CCTV Streams |

---

## 🏃 Installation & Running Instructions

### Prerequisites
- Node.js (version 18+ or 20+ recommended)
- npm (version 9+ or 10+)

### Setup Commands
```bash
# 1. Clone repository / navigate to project directory
cd c:\Manish\ParkSphere

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production (tested & verified 0 errors)
npm run build
```

Open your web browser and navigate to:
**`http://localhost:5173/`**

---

## 🔑 Demo Evaluator Credentials (for BCA Viva Examination)

| Role | Email | Password | Pre-configured Persona |
| :--- | :--- | :--- | :--- |
| **Driver Account** | `user@parksphere.com` | `demo123` | Manish Kumar (`KA-03-NC-4491`, Honda City) |
| **Admin Account** | `admin@parksphere.com` | `admin123` | Facility Administrator (Tech Hub Bengaluru) |

*You can also click the **"Demo Driver"** or **"Demo Admin"** quick-access buttons directly on the Login screen.*

---

## ⚠️ System Limitations

1. **Simulated Computer Vision Inference:** In the client-only browser demo, bounding boxes and license plate OCR are synthetic and generated via telemetry state. A production deployment requires deploying the companion Python OpenCV service on an edge GPU (e.g. NVIDIA Jetson or workstation).
2. **Local Storage Bound:** Data is stored within the user's browser `localStorage`. Multi-user distributed synchronization requires a centralized database (PostgreSQL / MongoDB) and MQTT/WebSocket message broker.
3. **Indoor Positioning:** Wayfinding routes are simulated using architectural 2D coordinate graphs; physical indoor GPS requires Bluetooth Low Energy (BLE) beacons or Ultra-Wideband (UWB) tags.

---

## 🔮 Future Enhancements

1. **Physical CCTV RTSP Ingestion:** Connect live IP camera RTSP streams to an OpenCV backend and push real-time detection bounding box vectors over WebSockets.
2. **Mobile Companion App:** Develop a Flutter / React Native driver app with geolocation-triggered barrier opening.
3. **Automated FASTag & Payment Gateway:** Integrate Razorpay / Stripe for automated barrier-free payment processing upon exit.
4. **EV Smart Grid Balancing:** Dynamically balance load between 50kW chargers based on total facility power draw.
