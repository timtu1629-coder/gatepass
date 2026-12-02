const BASE_VEHICLES = [
  {
    id: 1,
    regNo: 'HR 26 DK 4587',
    vehicleType: 'Car (Sedan)',
    driver: 'Rohit Sharma',
    department: 'Sales',
    gateOutTime: '09:52 AM',
    expectedReturn: '02:00 PM',
    status: 'In Transit',
    passNo: 'GP-0154',
    phone: '+91 98112 34501',
    destination: 'Gurugram Client Site',
    purpose: 'Client Meeting & Demo',
  },
  {
    id: 2,
    regNo: 'DL 8C AB 1234',
    vehicleType: 'Car (SUV)',
    driver: 'Priya Singh',
    department: 'HR',
    gateOutTime: '10:08 AM',
    expectedReturn: '01:00 PM',
    status: 'Inside Factory',
    passNo: 'GP-0155',
    phone: '+91 98112 34502',
    destination: 'Plant Bay A-2',
    purpose: 'Staff & Audit Inspection',
  },
  {
    id: 3,
    regNo: 'RJ 14 CU 7788',
    vehicleType: 'Car (Hatchback)',
    driver: 'Amit Verma',
    department: 'Purchase',
    gateOutTime: '09:12 AM',
    expectedReturn: '12:30 PM',
    status: 'In Transit',
    passNo: 'GP-0156',
    phone: '+91 98112 34503',
    destination: 'Manesar Vendor Hub',
    purpose: 'Vendor Material Pickup',
  },
  {
    id: 4,
    regNo: 'HR 26 ET 9090',
    vehicleType: 'Car (Sedan)',
    driver: 'Sandeep Yadav',
    department: 'Production',
    gateOutTime: '09:40 AM',
    expectedReturn: '01:30 PM',
    status: 'Inside Factory',
    passNo: 'GP-0157',
    phone: '+91 98112 34504',
    destination: 'Main Assembly Block',
    purpose: 'Shift Supervisor Round',
  },
  {
    id: 5,
    regNo: 'UP 16 FT 3456',
    vehicleType: 'Car (SUV)',
    driver: 'Neha Gupta',
    department: 'Finance',
    gateOutTime: '10:05 AM',
    expectedReturn: '02:30 PM',
    status: 'Inside Factory',
    passNo: 'GP-0158',
    phone: '+91 98112 34505',
    destination: 'Admin Parking Zone',
    purpose: 'Bank & Compliance Visit',
  },
  {
    id: 6,
    regNo: 'PB 10 FR 1122',
    vehicleType: 'Car (Sedan)',
    driver: 'Vikram Singh',
    department: 'Maintenance',
    gateOutTime: '08:45 AM',
    expectedReturn: '12:15 PM',
    status: 'Available',
    passNo: 'GP-0159',
    phone: '+91 98112 34506',
    destination: 'Standby Pool',
    purpose: 'Ready for Assignment',
  },
];

const STATE_PREFIXES = ['HR 26', 'DL 8C', 'UP 16', 'RJ 14', 'PB 10', 'HR 55', 'DL 3C', 'UP 14', 'HR 51', 'DL 10'];
const SERIES = ['AK', 'BM', 'CQ', 'DK', 'ET', 'FR', 'GM', 'HN', 'JP', 'KL', 'MN', 'PQ', 'RS', 'SV', 'TX', 'UV', 'WX', 'YZ'];
const VEHICLE_TYPES = ['Car (Sedan)', 'Car (SUV)', 'Car (Hatchback)', 'Utility Van'];
const FIRST_NAMES = [
  'Aarav', 'Rohan', 'Priya', 'Ananya', 'Karan', 'Vikram', 'Neha', 'Sandeep', 'Pooja', 'Manoj',
  'Deepak', 'Arjun', 'Ritu', 'Vivek', 'Harsh', 'Gaurav', 'Komal', 'Nikhil', 'Shreya', 'Rahul',
  'Siddharth', 'Meera', 'Tarun', 'Kavita', 'Abhishek', 'Swati', 'Prashant', 'Divya', 'ankit', 'Nisha',
];
const LAST_NAMES = [
  'Sharma', 'Verma', 'Singh', 'Gupta', 'Yadav', 'Mehta', 'Nair', 'Kumar', 'Joshi', 'Tiwari',
  'Malhotra', 'Chauhan', 'Kapoor', 'Bansal', 'Gill', 'Saxena', 'Mishra', 'Patel', 'Agarwal', 'Rao',
];
const DEPARTMENTS = ['Sales', 'HR', 'Purchase', 'Production', 'Finance', 'Maintenance', 'Logistics', 'Admin', 'Quality', 'Security'];
const DESTINATIONS = [
  'Gurugram Client Site', 'Manesar Vendor Hub', 'Faridabad Warehouse', 'Noida Sector 62',
  'Bawal Industrial Area', 'Okhla Phase II', 'Plant Bay A-2', 'Main Assembly Block',
  'Admin Parking Zone', 'Standby Pool', 'IMT Sohna', 'Bhiwadi Plant-2',
];
const PURPOSES = [
  'Client Meeting & Demo', 'Vendor Material Pickup', 'Component Dispatch', 'Bank & Compliance Visit',
  'Staff & Audit Inspection', 'Shift Supervisor Round', 'Urgent Spare Delivery', 'Dealer Onboarding',
  'Supplier Quality Check', 'Lab Sample Transfer', 'Guest Pickup & Escort', 'Scheduled Maintenance',
];
const STATUS_POOL = [
  'Available', 'Available', 'Available', 'Available', 'Available', 'Available',
  'Inside Factory', 'Inside Factory', 'Inside Factory', 'Inside Factory',
  'In Transit', 'In Transit', 'In Transit',
  'Overdue',
  'Maintenance',
];

function formatHourMin(totalMinutes, use12h = true) {
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  if (!use12h) {
    return `${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}

const GENERATED_VEHICLES = Array.from({ length: 144 }, (_, idx) => {
  const num = idx + 7;
  const prefix = STATE_PREFIXES[idx % STATE_PREFIXES.length];
  const ser = SERIES[(idx * 3) % SERIES.length];
  const digits = String(1000 + ((idx * 137) % 8999));
  const fName = FIRST_NAMES[idx % FIRST_NAMES.length];
  const cleanFirst = fName.charAt(0).toUpperCase() + fName.slice(1);
  const lName = LAST_NAMES[(idx * 5) % LAST_NAMES.length];
  const status = STATUS_POOL[idx % STATUS_POOL.length];
  const outMin = 7 * 60 + 30 + ((idx * 7) % 240);
  const retMin = outMin + 150 + ((idx * 15) % 180);

  return {
    id: num,
    regNo: `${prefix} ${ser} ${digits}`,
    vehicleType: VEHICLE_TYPES[idx % VEHICLE_TYPES.length],
    driver: `${cleanFirst} ${lName}`,
    department: DEPARTMENTS[idx % DEPARTMENTS.length],
    gateOutTime: formatHourMin(outMin, true),
    expectedReturn: formatHourMin(retMin, true),
    status,
    passNo: `GP-${String(153 + num).padStart(4, '0')}`,
    phone: `+91 98112 ${String(34500 + num).padStart(5, '0')}`,
    destination: status === 'Available' ? 'Standby Pool' : DESTINATIONS[idx % DESTINATIONS.length],
    purpose: status === 'Available' ? 'Ready for Assignment' : PURPOSES[idx % PURPOSES.length],
  };
});

export const INITIAL_VEHICLES = [...BASE_VEHICLES, ...GENERATED_VEHICLES];

export const INITIAL_MOVEMENTS = Array.from({ length: 80 }, (_, idx) => {
  const v = INITIAL_VEHICLES[idx % INITIAL_VEHICLES.length];
  const isOut = v.status === 'In Transit' || v.status === 'Overdue' || idx % 2 === 0;
  const mins = Math.max(450, 10 * 60 + 20 - idx * 3);
  return {
    id: `m-${idx + 1}`,
    time: formatHourMin(mins, false),
    regNo: v.regNo,
    gate: isOut ? 'Gate OUT' : 'Gate IN',
    statusLabel: isOut ? (v.status === 'Overdue' ? 'Overdue' : 'In Transit') : 'Inside Factory',
    type: isOut ? 'out' : 'in',
  };
});

export const STATUS_STYLES = {
  'In Transit': {
    badgeBg: 'bg-amber-500/20 border-amber-500/40 text-amber-300',
    pillBg: 'bg-[#f59e0b] text-[#091220] font-semibold',
    dot: '#f59e0b',
  },
  'Inside Factory': {
    badgeBg: 'bg-blue-500/20 border-blue-500/40 text-blue-300',
    pillBg: 'bg-[#2563eb] text-white font-semibold',
    dot: '#3b82f6',
  },
  Available: {
    badgeBg: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300',
    pillBg: 'bg-[#10b981] text-[#052e22] font-semibold',
    dot: '#10b981',
  },
  Overdue: {
    badgeBg: 'bg-rose-500/20 border-rose-500/40 text-rose-300',
    pillBg: 'bg-[#ef4444] text-white font-semibold',
    dot: '#ef4444',
  },
  Maintenance: {
    badgeBg: 'bg-violet-500/20 border-violet-500/40 text-violet-300',
    pillBg: 'bg-[#8b5cf6] text-white font-semibold',
    dot: '#8b5cf6',
  },
};
