// 40 Parking Slots Dataset: A1-A10, B1-B10, C1-C10, D1-D10
// Colors: Green = Available, Red = Occupied, Yellow = Reserved

export const INITIAL_SLOTS = [
  // ================= ZONE A: Slots A1 to A10 =================
  {
    id: 'A1',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'EV',
    status: 'occupied', // Red
    vehicleNumber: 'KA-01-MJ-4590',
    ownerName: 'Manish Kumar',
    vehicleType: 'EV (Tesla Model 3)',
    entryTime: '2026-11-28 17:45',
    hourlyRate: 50,
    features: ['50kW EV Fast Charger', 'CCTV 4K']
  },
  {
    id: 'A2',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 40,
    features: ['Covered Bay', 'Wide Stall']
  },
  {
    id: 'A3',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 40,
    features: ['Covered Bay']
  },
  {
    id: 'A4',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'VIP',
    status: 'occupied', // Red
    vehicleNumber: 'MH-02-EE-8821',
    ownerName: 'Rahul Verma',
    vehicleType: 'Luxury (BMW 5 Series)',
    entryTime: '2026-11-28 18:20',
    hourlyRate: 60,
    features: ['VIP Valet Access', 'CCTV 4K']
  },
  {
    id: 'A5',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Standard',
    status: 'reserved', // Yellow
    vehicleNumber: 'KA-05-AB-7714',
    ownerName: 'Ananya Roy',
    vehicleType: 'SUV (Kia Seltos)',
    entryTime: '2026-11-28 19:30',
    hourlyRate: 40,
    features: ['Reserved Bay', 'Near Gate 1']
  },
  {
    id: 'A6',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 40,
    features: ['Covered Bay']
  },
  {
    id: 'A7',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'DL-04-AK-1029',
    ownerName: 'Vikram Mehta',
    vehicleType: 'Car (Hyundai Creta)',
    entryTime: '2026-11-28 18:05',
    hourlyRate: 40,
    features: ['Covered Bay']
  },
  {
    id: 'A8',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Disabled',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 30,
    features: ['Wheelchair Accessible Ramp']
  },
  {
    id: 'A9',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'EV',
    status: 'occupied', // Red
    vehicleNumber: 'KA-51-EV-3312',
    ownerName: 'Priya Sharma',
    vehicleType: 'EV (Tata Nexon EV)',
    entryTime: '2026-11-28 18:50',
    hourlyRate: 50,
    features: ['22kW Fast Charger']
  },
  {
    id: 'A10',
    zone: 'Zone A',
    floor: 'A',
    floorName: 'Zone A - Ground Level (North)',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 40,
    features: ['Standard Bay']
  },

  // ================= ZONE B: Slots B1 to B10 =================
  {
    id: 'B1',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 35,
    features: ['Sensory Lighting', 'Wide Bay']
  },
  {
    id: 'B2',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'KA-04-MP-6621',
    ownerName: 'Arjun Das',
    vehicleType: 'Car (Maruti Swift)',
    entryTime: '2026-11-28 18:15',
    hourlyRate: 35,
    features: ['Sensory Lighting']
  },
  {
    id: 'B3',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'DL-01-CQ-5511',
    ownerName: 'Sanjay Reddy',
    vehicleType: 'Hatchback (VW Polo)',
    entryTime: '2026-11-28 17:40',
    hourlyRate: 35,
    features: ['Sensory Lighting']
  },
  {
    id: 'B4',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'EV',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 45,
    features: ['22kW EV Charger']
  },
  {
    id: 'B5',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'reserved', // Yellow
    vehicleNumber: 'TN-07-BL-4040',
    ownerName: 'Karthik Subramanian',
    vehicleType: 'MUV (Toyota Innova)',
    entryTime: '2026-11-28 19:45',
    hourlyRate: 35,
    features: ['Reserved Bay']
  },
  {
    id: 'B6',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 35,
    features: ['Standard Bay']
  },
  {
    id: 'B7',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'KA-02-MN-1111',
    ownerName: 'Deepak Joshi',
    vehicleType: 'SUV (Mahindra Thar)',
    entryTime: '2026-11-28 19:00',
    hourlyRate: 35,
    features: ['High Clearance Bay']
  },
  {
    id: 'B8',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 35,
    features: ['Standard Bay']
  },
  {
    id: 'B9',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 35,
    features: ['Standard Bay']
  },
  {
    id: 'B10',
    zone: 'Zone B',
    floor: 'B',
    floorName: 'Zone B - Basement Level 1',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'KA-03-HA-9090',
    ownerName: 'Neha Sen',
    vehicleType: 'Sedan (Honda City)',
    entryTime: '2026-11-28 16:50',
    hourlyRate: 35,
    features: ['Near Lift 1']
  },

  // ================= ZONE C: Slots C1 to C10 =================
  {
    id: 'C1',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate', 'Long Stay Allowed']
  },
  {
    id: 'C2',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C3',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'KA-09-EF-2468',
    ownerName: 'Divya Nair',
    vehicleType: 'SUV (Skoda Kushaq)',
    entryTime: '2026-11-28 15:30',
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C4',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C5',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C6',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'reserved', // Yellow
    vehicleNumber: 'TS-08-GH-3344',
    ownerName: 'Rohan Gupta',
    vehicleType: 'Car (Hyundai i20)',
    entryTime: '2026-11-28 20:00',
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C7',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'MH-14-DX-7890',
    ownerName: 'Alok Saxena',
    vehicleType: 'Sedan (Verna)',
    entryTime: '2026-11-28 17:10',
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C8',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C9',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate']
  },
  {
    id: 'C10',
    zone: 'Zone C',
    floor: 'C',
    floorName: 'Zone C - Basement Level 2',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Economy Rate']
  },

  // ================= ZONE D: Slots D1 to D10 =================
  {
    id: 'D1',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 30,
    features: ['Open Deck', 'Solar Canopy']
  },
  {
    id: 'D2',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'KA-05-MM-2384',
    ownerName: 'Tanvi Agarwal',
    vehicleType: 'Car (Tata Altroz)',
    entryTime: '2026-11-28 18:30',
    hourlyRate: 30,
    features: ['Solar Canopy']
  },
  {
    id: 'D3',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 30,
    features: ['Open Deck']
  },
  {
    id: 'D4',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'EV',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 40,
    features: ['Solar Powered 22kW EV Charger']
  },
  {
    id: 'D5',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'reserved', // Yellow
    vehicleNumber: 'KA-53-Z-9001',
    ownerName: 'Suresh Rao',
    vehicleType: 'SUV (Brezza)',
    entryTime: '2026-11-28 20:10',
    hourlyRate: 30,
    features: ['Reserved Bay']
  },
  {
    id: 'D6',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'MH-12-PQ-9988',
    ownerName: 'Harish Nambiar',
    vehicleType: 'Sedan (Slavia)',
    entryTime: '2026-11-28 19:15',
    hourlyRate: 30,
    features: ['Open Deck']
  },
  {
    id: 'D7',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 30,
    features: ['Open Deck']
  },
  {
    id: 'D8',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 30,
    features: ['Open Deck']
  },
  {
    id: 'D9',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Disabled',
    status: 'available', // Green
    vehicleNumber: null,
    ownerName: null,
    vehicleType: null,
    entryTime: null,
    hourlyRate: 25,
    features: ['Direct Elevator Access']
  },
  {
    id: 'D10',
    zone: 'Zone D',
    floor: 'D',
    floorName: 'Zone D - North Rooftop Deck',
    type: 'Standard',
    status: 'occupied', // Red
    vehicleNumber: 'DL-03-CD-7412',
    ownerName: 'Kunal Kapoor',
    vehicleType: 'Car (Baleno)',
    entryTime: '2026-11-28 17:55',
    hourlyRate: 30,
    features: ['Near Stairwell 3']
  }
];

export const INITIAL_PARKING_HISTORY = [
  {
    id: 'TKT-10492',
    slotId: 'A1',
    zone: 'Zone A',
    vehicleNumber: 'KA-01-MJ-4590',
    ownerName: 'Manish Kumar',
    vehicleType: 'EV (Tesla Model 3)',
    entryTime: '2026-11-28 17:45',
    exitTime: 'Active Session',
    duration: 'Active',
    totalAmount: 100,
    status: 'Active',
    paymentMethod: 'ParkSphere Wallet',
    paymentStatus: 'Pending Checkout'
  },
  {
    id: 'TKT-10488',
    slotId: 'B2',
    zone: 'Zone B',
    vehicleNumber: 'KA-04-MP-6621',
    ownerName: 'Arjun Das',
    vehicleType: 'Car (Maruti Swift)',
    entryTime: '2026-11-28 18:15',
    exitTime: 'Active Session',
    duration: 'Active',
    totalAmount: 70,
    status: 'Active',
    paymentMethod: 'UPI',
    paymentStatus: 'Pre-Authorized'
  },
  {
    id: 'TKT-10410',
    slotId: 'A2',
    zone: 'Zone A',
    vehicleNumber: 'KA-03-NC-4491',
    ownerName: 'Manish Kumar',
    vehicleType: 'Sedan (Honda City)',
    entryTime: '2026-11-28 13:00',
    exitTime: '2026-11-28 16:30',
    duration: '3h 30m',
    totalAmount: 140,
    status: 'Completed',
    paymentMethod: 'ParkSphere Wallet',
    paymentStatus: 'Paid'
  },
  {
    id: 'TKT-10350',
    slotId: 'C3',
    zone: 'Zone C',
    vehicleNumber: 'KA-09-EF-2468',
    ownerName: 'Divya Nair',
    vehicleType: 'SUV (Skoda Kushaq)',
    entryTime: '2026-11-28 10:15',
    exitTime: '2026-11-28 14:45',
    duration: '4h 30m',
    totalAmount: 112.5,
    status: 'Completed',
    paymentMethod: 'Fastag',
    paymentStatus: 'Paid'
  },
  {
    id: 'TKT-10214',
    slotId: 'D6',
    zone: 'Zone D',
    vehicleNumber: 'MH-12-PQ-9988',
    ownerName: 'Harish Nambiar',
    vehicleType: 'Sedan (Slavia)',
    entryTime: '2026-11-27 15:00',
    exitTime: '2026-11-27 18:00',
    duration: '3h 00m',
    totalAmount: 90,
    status: 'Completed',
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid'
  }
];

export const HOURLY_OCCUPANCY_DATA = [
  { hour: '08:00', occupancy: 30, aiPredicted: 32 },
  { hour: '10:00', occupancy: 55, aiPredicted: 58 },
  { hour: '12:00', occupancy: 78, aiPredicted: 75 },
  { hour: '14:00', occupancy: 65, aiPredicted: 70 },
  { hour: '16:00', occupancy: 68, aiPredicted: 65 },
  { hour: '18:00', occupancy: 90, aiPredicted: 88 }, // Peak Rush Hour
  { hour: '20:00', occupancy: 60, aiPredicted: 62 },
  { hour: '22:00', occupancy: 35, aiPredicted: 30 },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Smart Inflow: Vehicle Entered',
    message: 'KA-01-MJ-4590 parked in slot A1. Ultrasonic sensor activated.',
    time: '2 mins ago',
    type: 'ai-vision',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Slot A5 Reserved',
    message: 'Kia Seltos (KA-05-AB-7714) reserved slot A5 (Yellow).',
    time: '12 mins ago',
    type: 'booking',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Peak Rush Alert',
    message: 'Facility approaching 65% capacity. Real-time rate dynamic surge active.',
    time: '28 mins ago',
    type: 'alert',
    read: true
  }
];
