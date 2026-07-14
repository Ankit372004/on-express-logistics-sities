import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  BiPlus, BiEdit, BiTrash, BiX, BiSearch, BiBell, 
  BiLogOut, BiPackage, BiTachometer, BiTrendingUp, BiTrendingDown, BiError,
  BiChevronDown, BiChevronRight, BiCloudUpload, BiUserPlus, BiGroup, BiMapAlt,
  BiStoreAlt, BiCar, BiBookOpen, BiBarChartAlt2, BiReceipt, BiFile, BiSupport, 
  BiHelpCircle, BiCheckCircle, BiCreditCard, BiTime, BiMessageSquareDetail, 
  BiInfoCircle, BiDownload, BiUpload, BiRefresh, BiGasPump, BiCalendar
} from 'react-icons/bi';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import Logo from '../components/Logo';
import ReportsAnalytics from '../components/ReportsAnalytics';
import './Admin.css';

// Fallback Mock Data in case DB collections are empty or loading fails
const defaultNotifications = [
  { id: '1', type: 'success', message: 'Shipment LTX123456789IN delivered successfully.', time: '2h ago' },
  { id: '2', type: 'info', message: 'Shipment LTX123456789IN is out for delivery.', time: '4h ago' },
  { id: '3', type: 'warning', message: 'Shipment LTX123456789IN delayed due to traffic.', time: '6h ago' },
  { id: '4', type: 'invoice', message: 'Invoice INV-2025-125 generated successfully.', time: '1d ago' }
];

const defaultCustomers = [
  { id: '1', name: 'TechMart India', email: 'contact@techmart.in', shipments: 24, phone: '+91 98765 43210' },
  { id: '2', name: 'Fashion Hub', email: 'info@fashionhub.com', shipments: 18, phone: '+91 87654 32109' },
  { id: '3', name: 'Gadget World', email: 'support@gadgetworld.co', shipments: 32, phone: '+91 76543 21098' }
];

const defaultFleet = [
  { id: "1", vehicleNo: "BR01DB9895", type: "Tata 407", status: "Moving", driver: "Rajesh Kumar", fuelLevel: 78, totalDistanceKm: 4562 },
  { id: "2", vehicleNo: "HR55AC1234", type: "Ashok Leyland", status: "Moving", driver: "Suresh Dev", fuelLevel: 62, totalDistanceKm: 4125 },
  { id: "3", vehicleNo: "UP14HT6789", type: "Tata 1109", status: "Idle", driver: "Amit Patel", fuelLevel: 45, totalDistanceKm: 3876 },
  { id: "4", vehicleNo: "RJ19GA4321", type: "Eicher Pro 2049", status: "Stopped", driver: "Vikram Singh", fuelLevel: 20, totalDistanceKm: 3256 },
  { id: "5", vehicleNo: "MH12AB5678", type: "BharatBenz 1617", status: "Offline", driver: "Dinesh Sharma", fuelLevel: 90, totalDistanceKm: 2985 }
];

const defaultDrivers = [
  { id: "1", name: "Rajesh Kumar", license: "DL-12345", status: "Active", phone: "+91 99887 76655" },
  { id: "2", name: "Suresh Dev", license: "DL-67890", status: "Active", phone: "+91 88776 65544" },
  { id: "3", name: "Amit Patel", license: "DL-11223", status: "Active", phone: "+91 77665 54433" },
  { id: "4", name: "Vikram Singh", license: "DL-44556", status: "Active", phone: "+91 66554 43322" },
  { id: "5", name: "Dinesh Sharma", license: "DL-77889", status: "Active", phone: "+91 55443 32211" }
];

const defaultTrips = [
  { id: "1", vehicle: "BR01DB9895", route: "Jaipur → Delhi", status: "En Route", startTime: "May 21, 08:00 AM" },
  { id: "2", vehicle: "HR55AC1234", route: "Delhi → Agra", status: "En Route", startTime: "May 21, 09:30 AM" },
  { id: "3", vehicle: "UP14HT6789", route: "Rohtak → Delhi", status: "Completed", startTime: "May 20, 10:00 AM" }
];

const defaultFleetAlerts = [
  { id: "1", vehicle: "BR01DB9895", type: "critical", message: "Vehicle BR01DB9895 - Engine overheating detected", time: "10 min ago" },
  { id: "2", vehicle: "UP14HT6789", type: "warning", message: "Vehicle UP14HT6789 - Low fuel alert", time: "25 min ago" },
  { id: "3", vehicle: "RJ19GA4321", type: "critical", message: "Vehicle RJ19GA4321 - Harsh braking detected", time: "1 hr ago" },
  { id: "4", vehicle: "General", type: "info", message: "Maintenance Due - 5 vehicles maintenance due", time: "2 hrs ago" },
  { id: "5", vehicle: "General", type: "warning", message: "Driver Break Reminder - 3 drivers need break", time: "3 hrs ago" }
];

const defaultMaintenanceSchedule = [
  { id: "1", vehicle: "BR01DB9895", type: "Tata 407", dueInDays: 3, dueDate: "25 May 2025" },
  { id: "2", vehicle: "HR55AC1234", type: "Ashok Leyland", dueInDays: 7, dueDate: "29 May 2025" },
  { id: "3", vehicle: "UP14HT6789", type: "Tata 1109", dueInDays: 10, dueDate: "01 Jun 2025" }
];

const Admin = () => {
  const [shipments, setShipments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [customers, setCustomers] = useState([]);
  
  // Fleet States
  const [fleet, setFleet] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [fleetAlerts, setFleetAlerts] = useState([]);
  const [maintenanceSchedule, setMaintenanceSchedule] = useState([]);

  // New Shipment Subviews States
  const [masters, setMasters] = useState([]);
  const [managers, setManagers] = useState([]);
  const [consignments, setConsignments] = useState([]);
  const [vouchers, setVouchers] = useState([]);

  // Shipment Master Subview tabs & data states
  const [activeMasterTab, setActiveMasterTab] = useState('office');
  const [masterOffices, setMasterOffices] = useState([]);
  const [masterParties, setMasterParties] = useState([]);
  const [masterItems, setMasterItems] = useState([]);
  const [masterStations, setMasterStations] = useState([]);
  const [masterUnits, setMasterUnits] = useState([]);
  const [masterVehicles, setMasterVehicles] = useState([]);
  const [masterUsers, setMasterUsers] = useState([]);
  const [masterRates, setMasterRates] = useState([]);
  const [masterFranchises, setMasterFranchises] = useState([]);

  const [loading, setLoading] = useState(true);

  // Search and widgets state
  const [searchQuery, setSearchQuery] = useState('');
  const [trackingInput, setTrackingInput] = useState('');
  const [trackedShipment, setTrackedShipment] = useState(null);
  
  // Modals visibility state
  const [showModal, setShowModal] = useState(false); // Add/Edit Shipment
  const [isEditing, setIsEditing] = useState(false);
  
  const [showBulkModal, setShowBulkModal] = useState(false); // Bulk Upload
  const [bulkText, setBulkText] = useState('');
  
  const [showCustomerModal, setShowCustomerModal] = useState(false); // Add Customer
  const [customerFormData, setCustomerFormData] = useState({ name: '', email: '', phone: '' });
  
  const [showUpgradeModal, setShowUpgradeModal] = useState(false); // Upgrade Plan
  const [showTrackingModal, setShowTrackingModal] = useState(false); // Tracking timeline
  const [showProfileDropdown, setShowProfileDropdown] = useState(false); // Profile click dropdown
  
  // New Fleet Modals
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [vehicleFormData, setVehicleFormData] = useState({ vehicleNo: '', type: 'Tata 407', status: 'Moving', driver: '', fuelLevel: 75, totalDistanceKm: 3000 });

  const [showDriverModal, setShowDriverModal] = useState(false);
  const [driverFormData, setDriverFormData] = useState({ name: '', license: '', phone: '' });

  const [showTripModal, setShowTripModal] = useState(false);
  const [tripFormData, setTripFormData] = useState({ vehicle: '', route: 'Jaipur → Delhi', status: 'En Route', startTime: 'May 21, 10:00 AM' });

  // New Shipment Subviews Modals
  const [showMasterModal, setShowMasterModal] = useState(false);
  const [masterFormData, setMasterFormData] = useState({ hubName: '', code: '', city: '', baseRate: '', transitDays: '', manager: '', status: 'Active' });

  const [showSubMasterModal, setShowSubMasterModal] = useState(false);
  const [subMasterFormData, setSubMasterFormData] = useState({});

  const [showManagerModal, setShowManagerModal] = useState(false);
  const [managerFormData, setManagerFormData] = useState({ name: '', role: 'Logistics Manager', email: '', phone: '', status: 'Active' });

  const [showVoucherModal, setShowVoucherModal] = useState(false);
  const [voucherFormData, setVoucherFormData] = useState({ description: '', category: 'Fuel', debitAmount: '0', creditAmount: '0', paymentMode: 'UPI', transactionStatus: 'Approved' });

  // Trips Chart Switch Tab State ('Daily', 'Weekly', 'Monthly', 'Yearly')
  const [tripsChartTab, setTripsChartTab] = useState('Daily');

  // Active Sidebar view panel (shows custom tables for sub-modules)
  const [activeSubView, setActiveSubView] = useState(null); // 'customers', 'fleet', 'warehouses', 'upgrade'

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const viewParam = params.get('view');
    const tabParam = params.get('tab');
    if (viewParam) {
      if (viewParam === 'new') {
        handleAddShipment();
      } else {
        setActiveSubView(viewParam);
        if (viewParam === 'master' && tabParam) {
          setActiveMasterTab(tabParam);
        }
      }
    }
  }, [location]);

  const initialFormState = {
    trackingNumber: '',
    senderName: '',
    receiverName: '',
    destination: '',
    status: 'Pending',
    weight: '',
    serviceType: 'Standard Ground'
  };

  const [formData, setFormData] = useState(initialFormState);

  const fetchData = async () => {
    try {
      const resShipments = await axios.get('http://localhost:5000/shipments');
      setShipments(resShipments.data);

      const resNotif = await axios.get('http://localhost:5000/notifications').catch(() => ({ data: [] }));
      setNotifications(resNotif.data.length > 0 ? resNotif.data : defaultNotifications);

      const resCust = await axios.get('http://localhost:5000/customers').catch(() => ({ data: [] }));
      setCustomers(resCust.data.length > 0 ? resCust.data : defaultCustomers);

      // Fetch Fleet Collections
      const resFleet = await axios.get('http://localhost:5000/fleet').catch(() => ({ data: [] }));
      setFleet(resFleet.data.length > 0 ? resFleet.data : defaultFleet);

      const resDrivers = await axios.get('http://localhost:5000/drivers').catch(() => ({ data: [] }));
      setDrivers(resDrivers.data.length > 0 ? resDrivers.data : defaultDrivers);

      const resTrips = await axios.get('http://localhost:5000/trips').catch(() => ({ data: [] }));
      setTrips(resTrips.data.length > 0 ? resTrips.data : defaultTrips);

      const resAlerts = await axios.get('http://localhost:5000/fleet_alerts').catch(() => ({ data: [] }));
      setFleetAlerts(resAlerts.data.length > 0 ? resAlerts.data : defaultFleetAlerts);

      const resMaint = await axios.get('http://localhost:5000/maintenance_schedule').catch(() => ({ data: [] }));
      setMaintenanceSchedule(resMaint.data.length > 0 ? resMaint.data : defaultMaintenanceSchedule);

      // Fetch New Collections
      const resMasters = await axios.get('http://localhost:5000/masters').catch(() => ({ data: [] }));
      setMasters(resMasters.data.length > 0 ? resMasters.data : [
        { id: "m1", hubName: "Mumbai Main Hub", code: "MUM-01", city: "Mumbai", baseRate: 45, transitDays: 2, manager: "Rohan Deshmukh", status: "Active" },
        { id: "m2", hubName: "Delhi Sorting Hub", code: "DEL-02", city: "New Delhi", baseRate: 50, transitDays: 3, manager: "Karan Malhotra", status: "Active" },
        { id: "m3", hubName: "Bangalore Central Hub", code: "BLR-03", city: "Bengaluru", baseRate: 40, transitDays: 1, manager: "Siddharth Raju", status: "Active" }
      ]);

      const resManagersList = await axios.get('http://localhost:5000/managers').catch(() => ({ data: [] }));
      setManagers(resManagersList.data.length > 0 ? resManagersList.data : [
        { id: "mgr1", name: "Amit Sharma", role: "Operations Director", email: "amit.sharma@onexpress.com", phone: "+91 98123 45678", status: "Active", joinedDate: "2024-03-12" },
        { id: "mgr2", name: "Priya Nair", role: "Logistics Manager", email: "priya.nair@onexpress.com", phone: "+91 88234 56789", status: "Active", joinedDate: "2024-07-22" },
        { id: "mgr3", name: "Vikram Rathore", role: "Warehouse Supervisor", email: "vikram.rathore@onexpress.com", phone: "+91 77345 67890", status: "Inactive", joinedDate: "2025-01-15" }
      ]);

      const resConsignments = await axios.get('http://localhost:5000/consignments').catch(() => ({ data: [] }));
      setConsignments(resConsignments.data.length > 0 ? resConsignments.data : [
        { id: "cns1", consignmentNumber: "CNS-8823401", trackingNumber: "ON-54321-EXP", customerName: "TechGear Solutions", weightKg: 2.4, sizeDimensions: "30x20x15 cm", courierPartner: "ON Express Priority", handlingClass: "Fragile / Electronics", loadingStatus: "Dispatched" },
        { id: "cns2", consignmentNumber: "CNS-9912384", trackingNumber: "LTX123456789IN", customerName: "Fashion Hub", weightKg: 1.2, sizeDimensions: "15x15x10 cm", courierPartner: "ON Express Standard", handlingClass: "Standard Apparel", loadingStatus: "Awaiting Pickup" }
      ]);

      const resVouchers = await axios.get('http://localhost:5000/vouchers').catch(() => ({ data: [] }));
      setVouchers(resVouchers.data.length > 0 ? resVouchers.data : [
        { id: "vch1", voucherNumber: "VCH-2026-901", date: "2026-07-12", description: "Fuel reimbursement - Trip BR01DB9895", category: "Fuel", debitAmount: 4500, creditAmount: 0, paymentMode: "UPI", transactionStatus: "Approved" },
        { id: "vch2", voucherNumber: "VCH-2026-902", date: "2026-07-13", description: "Freight charges paid to third-party fleet", category: "Freight", debitAmount: 18200, creditAmount: 0, paymentMode: "Bank Transfer", transactionStatus: "Pending" },
        { id: "vch3", voucherNumber: "VCH-2026-903", date: "2026-07-14", description: "Customer invoice payment received - Inv-00125", category: "Customer Payments", debitAmount: 0, creditAmount: 32000, paymentMode: "UPI", transactionStatus: "Approved" }
      ]);

      // Fetch Master Sub-collections
      const resOffices = await axios.get('http://localhost:5000/master_offices').catch(() => ({ data: [] }));
      setMasterOffices(resOffices.data.length > 0 ? resOffices.data : [
        { id: "mo1", officeName: "Mumbai Corporate HQ", code: "MUM-HQ", city: "Mumbai", phone: "+91 22 4567 8901", status: "Active" },
        { id: "mo2", officeName: "Delhi Regional Office", code: "DEL-RO", city: "New Delhi", phone: "+91 11 3456 7890", status: "Active" },
        { id: "mo3", officeName: "Bengaluru Tech Hub", code: "BLR-TH", city: "Bengaluru", phone: "+91 80 5678 9012", status: "Active" }
      ]);

      const resParties = await axios.get('http://localhost:5000/master_parties').catch(() => ({ data: [] }));
      setMasterParties(resParties.data.length > 0 ? resParties.data : [
        { id: "mp1", partyName: "Reliance Retail Ltd", clientCode: "REL-RETAIL", gstNumber: "27AAACR1234F1Z0", contactPerson: "Ramesh Kumar", status: "Active" },
        { id: "mp2", partyName: "Amazon India Logistics", clientCode: "AMZN-LOG", gstNumber: "29AAACA5678H2Z5", contactPerson: "Shreya Patel", status: "Active" }
      ]);

      const resItems = await axios.get('http://localhost:5000/master_items').catch(() => ({ data: [] }));
      setMasterItems(resItems.data.length > 0 ? resItems.data : [
        { id: "mi1", itemName: "Smartphone Electronics Pack", category: "Electronics", packageType: "Cardboard Box", defaultWeight: 1.5, hazardClass: "Non-Hazardous" },
        { id: "mi2", itemName: "Premium Apparel Carton", category: "Apparel", packageType: "Carton Box", defaultWeight: 12.0, hazardClass: "Non-Hazardous" }
      ]);

      const resStations = await axios.get('http://localhost:5000/master_stations').catch(() => ({ data: [] }));
      setMasterStations(resStations.data.length > 0 ? resStations.data : [
        { id: "ms1", stationName: "Mumbai Main Sorting Station", code: "MUM-SS", state: "Maharashtra", zone: "West", deliveryPinCodes: "400001, 400002" },
        { id: "ms2", stationName: "Delhi Gateway Station", code: "DEL-GW", state: "Delhi", zone: "North", deliveryPinCodes: "110001, 110002" }
      ]);

      const resUnits = await axios.get('http://localhost:5000/master_units').catch(() => ({ data: [] }));
      setMasterUnits(resUnits.data.length > 0 ? resUnits.data : [
        { id: "mu1", unitName: "Kilogram", abbreviation: "Kg", description: "Standard weight unit" },
        { id: "mu2", unitName: "Standard Box", abbreviation: "Box", description: "Cardboard package cargo unit" }
      ]);

      const resVehicles = await axios.get('http://localhost:5000/master_vehicles').catch(() => ({ data: [] }));
      setMasterVehicles(resVehicles.data.length > 0 ? resVehicles.data : [
        { id: "mv1", vehicleNo: "MH02AA1234", type: "Tata 407", driverName: "Rajesh Kumar", capacityTons: 4.5, status: "Active" },
        { id: "mv2", vehicleNo: "DL01BC5678", type: "Ashok Leyland 1615", driverName: "Suresh Dev", capacityTons: 16.0, status: "Active" }
      ]);

      const resUsers = await axios.get('http://localhost:5000/master_users').catch(() => ({ data: [] }));
      setMasterUsers(resUsers.data.length > 0 ? resUsers.data : [
        { id: "musr1", name: "Ankit Singh", role: "Admin", email: "admin@onexpress.com", phone: "+91 99999 88888", status: "Active" },
        { id: "musr2", name: "Rohit Sharma", role: "Operations Manager", email: "rohit.sharma@onexpress.com", phone: "+91 88888 77777", status: "Active" }
      ]);

      const resRates = await axios.get('http://localhost:5000/master_rates').catch(() => ({ data: [] }));
      setMasterRates(resRates.data.length > 0 ? resRates.data : [
        { id: "mr1", serviceType: "Express Air", sourceZone: "North", destinationZone: "West", ratePerKg: 85, handlingCharge: 250 },
        { id: "mr2", serviceType: "Standard Ground", sourceZone: "North", destinationZone: "South", ratePerKg: 35, handlingCharge: 100 }
      ]);

      const resFranchises = await axios.get('http://localhost:5000/master_franchises').catch(() => ({ data: [] }));
      setMasterFranchises(resFranchises.data.length > 0 ? resFranchises.data : [
        { id: "mf1", franchiseName: "Express Logistics Franchise", code: "EL-FRAN-01", ownerName: "Sunil Varma", city: "Pune", commissionRate: 12.5, status: "Active" },
        { id: "mf2", franchiseName: "South Speed Freight Franchise", code: "SSF-FRAN-02", ownerName: "K. Venkatesh", city: "Chennai", commissionRate: 15, status: "Active" }
      ]);

    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Calculate Metrics based on the reference image values and increments
  const metrics = useMemo(() => {
    // We assume 3 shipments initially exist in DB
    const initialDbCount = 3;
    const addedCount = shipments.length > initialDbCount ? shipments.length - initialDbCount : 0;

    const total = 1248 + addedCount;

    // Filter status counts
    const deliveredCount = shipments.filter(s => s.status === 'Delivered').length;
    const inTransitCount = shipments.filter(s => s.status === 'In Transit').length;
    const delayedCount = shipments.filter(s => s.status === 'Delayed').length;

    // Delivered
    const delivered = 986 + (deliveredCount > 1 ? deliveredCount - 1 : 0);

    // In Transit
    const inTransit = 214 + (inTransitCount > 1 ? inTransitCount - 1 : 0);

    // Delayed/Exceptions
    const delayed = 48 + delayedCount;

    // Revenue in Lakhs
    const baseRevenue = 12.45;
    const calculatedRevenue = baseRevenue + (addedCount * 0.18);

    return {
      total,
      delivered,
      inTransit,
      delayed,
      revenue: calculatedRevenue.toFixed(2)
    };
  }, [shipments]);

  // Fleet Sub-Dashboard dynamic calculations
  const fleetMetrics = useMemo(() => {
    const totalVehiclesAdded = fleet.length > 5 ? fleet.length - 5 : 0;
    const totalVehicles = 128 + totalVehiclesAdded;

    const activeAdded = fleet.filter((v, idx) => idx >= 5 && (v.status === 'Moving' || v.status === 'Idle')).length;
    const activeVehicles = 98 + activeAdded;

    const totalDriversAdded = drivers.length > 5 ? drivers.length - 5 : 0;
    const totalDrivers = 156 + totalDriversAdded;

    const totalTripsAdded = trips.length > 3 ? trips.length - 3 : 0;
    const totalTrips = 342 + totalTripsAdded;

    // Distances sum
    const baseDist = 48562;
    const addedDist = fleet.slice(5).reduce((sum, v) => sum + (parseFloat(v.totalDistanceKm) || 0), 0);

    return {
      totalVehicles,
      activeVehicles,
      totalDrivers,
      totalTrips,
      onTimeDelivery: '92.6%',
      totalDistance: (baseDist + addedDist).toLocaleString()
    };
  }, [fleet, drivers, trips]);

  // Donut Chart data for Fleet Statuses
  const fleetStatusPieData = useMemo(() => {
    const movingCount = 65 + fleet.filter((v, i) => i >= 5 && v.status === 'Moving').length;
    const idleCount = 18 + fleet.filter((v, i) => i >= 5 && v.status === 'Idle').length;
    const stoppedCount = 12 + fleet.filter((v, i) => i >= 5 && v.status === 'Stopped').length;
    const offlineCount = 33 + fleet.filter((v, i) => i >= 5 && v.status === 'Offline').length;
    const total = movingCount + idleCount + stoppedCount + offlineCount;

    return [
      { name: 'Moving', value: movingCount, percent: ((movingCount / total) * 100).toFixed(1), color: '#10b981' },
      { name: 'Idle', value: idleCount, percent: ((idleCount / total) * 100).toFixed(1), color: '#f59e0b' },
      { name: 'Stopped', value: stoppedCount, percent: ((stoppedCount / total) * 100).toFixed(1), color: '#ef4444' },
      { name: 'Offline', value: offlineCount, percent: ((offlineCount / total) * 100).toFixed(1), color: '#64748b' }
    ];
  }, [fleet]);

  // Average Fuel Level calculation
  const averageFuelLevel = useMemo(() => {
    if (fleet.length === 0) return 68;
    return Math.round(fleet.reduce((sum, v) => sum + (v.fuelLevel || 68), 0) / fleet.length);
  }, [fleet]);

  // Completed vs Planned Trips data for line chart
  const tripsChartData = useMemo(() => {
    if (tripsChartTab === 'Weekly') {
      return [
        { name: 'Week 1', Completed: 65, Planned: 80 },
        { name: 'Week 2', Completed: 112, Planned: 95 },
        { name: 'Week 3', Completed: 85, Planned: 90 },
        { name: 'Week 4', Completed: 120, Planned: 110 }
      ];
    } else if (tripsChartTab === 'Monthly') {
      return [
        { name: 'Jan', Completed: 210, Planned: 240 },
        { name: 'Feb', Completed: 280, Planned: 290 },
        { name: 'Mar', Completed: 342, Planned: 310 },
        { name: 'Apr', Completed: 310, Planned: 330 },
        { name: 'May', Completed: 390, Planned: 360 }
      ];
    } else if (tripsChartTab === 'Yearly') {
      return [
        { name: '2023', Completed: 1800, Planned: 2000 },
        { name: '2024', Completed: 3200, Planned: 3000 },
        { name: '2025', Completed: 4100, Planned: 3800 }
      ];
    }
    // Default: Daily (May 15 to May 21)
    return [
      { name: 'May 15', Completed: 25, Planned: 48 },
      { name: 'May 16', Completed: 110, Planned: 80 },
      { name: 'May 17', Completed: 90, Planned: 102 },
      { name: 'May 18', Completed: 120, Planned: 75 },
      { name: 'May 19', Completed: 165, Planned: 115 },
      { name: 'May 20', Completed: 90, Planned: 110 },
      { name: 'May 21', Completed: 140, Planned: 125 }
    ];
  }, [tripsChartTab]);

  // Shipment Overview Line Chart Data (Default Dashboard)
  const shipmentOverviewData = useMemo(() => {
    return [
      { date: '01 May', Delivered: 340, 'In Transit': 180, Delayed: 28 },
      { date: '05 May', Delivered: 420, 'In Transit': 210, Delayed: 32 },
      { date: '10 May', Delivered: 490, 'In Transit': 200, Delayed: 30 },
      { date: '15 May', Delivered: 580, 'In Transit': 240, Delayed: 45 },
      { date: '20 May', Delivered: 630, 'In Transit': 260, Delayed: 35 },
      { date: '25 May', Delivered: 710, 'In Transit': 230, Delayed: 42 },
      { date: '30 May', Delivered: metrics.delivered, 'In Transit': metrics.inTransit, Delayed: metrics.delayed }
    ];
  }, [metrics]);

  // Donut chart status distribution (Default Dashboard)
  const statusPieData = useMemo(() => {
    const totalVal = metrics.delivered + metrics.inTransit + metrics.delayed;
    const delPercent = Math.round((metrics.delivered / totalVal) * 100) || 79;
    const transPercent = Math.round((metrics.inTransit / totalVal) * 100) || 17;
    const deldPercent = 100 - delPercent - transPercent;

    return [
      { name: 'Delivered', value: metrics.delivered, percent: delPercent, color: '#10b981' },
      { name: 'In Transit', value: metrics.inTransit, percent: transPercent, color: '#2563eb' },
      { name: 'Delayed', value: metrics.delayed, percent: deldPercent, color: '#ef4444' }
    ];
  }, [metrics]);

  // Export report to CSV
  const handleExportFleetReport = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Vehicle Number,Vehicle Type,Driver,Status,Fuel Level (%),Total Distance (km)\n";
    
    fleet.forEach(v => {
      csvContent += `${v.id},${v.vehicleNo},${v.type},${v.driver},${v.status},${v.fuelLevel},${v.totalDistanceKm}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `fleet_report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Add Vehicle handler
  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      const newVehicle = {
        ...vehicleFormData,
        id: (fleet.length + 1).toString(),
        fuelLevel: parseInt(vehicleFormData.fuelLevel) || 75,
        totalDistanceKm: parseInt(vehicleFormData.totalDistanceKm) || 3000
      };
      await axios.post('http://localhost:5000/fleet', newVehicle);

      // Post alert notification log
      await axios.post('http://localhost:5000/notifications', {
        type: 'info',
        message: `Registered vehicle ${newVehicle.vehicleNo} (${newVehicle.type}) to logistics fleet.`,
        time: 'Just now'
      }).catch(() => {});

      // Add to fleet alerts collection
      await axios.post('http://localhost:5000/fleet_alerts', {
        vehicle: newVehicle.vehicleNo,
        type: 'info',
        message: `Vehicle ${newVehicle.vehicleNo} successfully registered.`,
        time: 'Just now'
      }).catch(() => {});

      setShowVehicleModal(false);
      setVehicleFormData({ vehicleNo: '', type: 'Tata 407', status: 'Moving', driver: '', fuelLevel: 75, totalDistanceKm: 3000 });
      fetchData();
      alert(`Vehicle ${newVehicle.vehicleNo} added successfully!`);
    } catch (err) {
      alert("Failed to add vehicle to database.");
    }
  };

  // Add Driver handler
  const handleAddDriver = async (e) => {
    e.preventDefault();
    try {
      const newDriver = {
        ...driverFormData,
        id: (drivers.length + 1).toString(),
        status: 'Active'
      };
      await axios.post('http://localhost:5000/drivers', newDriver);

      await axios.post('http://localhost:5000/notifications', {
        type: 'success',
        message: `Registered commercial operator license for ${newDriver.name}.`,
        time: 'Just now'
      }).catch(() => {});

      setShowDriverModal(false);
      setDriverFormData({ name: '', license: '', phone: '' });
      fetchData();
      alert(`Driver ${newDriver.name} registered successfully!`);
    } catch (err) {
      alert("Failed to add driver.");
    }
  };

  // Plan Trip handler
  const handlePlanTrip = async (e) => {
    e.preventDefault();
    try {
      const newTrip = {
        ...tripFormData,
        id: (trips.length + 1).toString()
      };
      await axios.post('http://localhost:5000/trips', newTrip);

      await axios.post('http://localhost:5000/notifications', {
        type: 'info',
        message: `Dispatched Trip Plan: vehicle ${newTrip.vehicle} en route ${newTrip.route}.`,
        time: 'Just now'
      }).catch(() => {});

      setShowTripModal(false);
      setTripFormData({ vehicle: '', route: 'Jaipur → Delhi', status: 'En Route', startTime: 'May 21, 10:00 AM' });
      fetchData();
      alert("Trip planned successfully!");
    } catch (err) {
      alert("Failed to plan trip.");
    }
  };

  // Standard Handlers
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this shipment?")) {
      try {
        await axios.delete(`http://localhost:5000/shipments/${id}`);
        fetchData();
      } catch (error) {
        console.error("Error deleting shipment:", error);
      }
    }
  };

  const handleEdit = (shipment) => {
    setFormData(shipment);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleAddShipment = () => {
    setFormData(initialFormState);
    setIsEditing(false);
    setShowModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/shipments/${formData.id}`, formData);
      } else {
        const randomNum = Math.floor(10000 + Math.random() * 90000);
        const newShipment = {
          ...formData,
          trackingNumber: formData.trackingNumber || `LTX${randomNum}IN`,
          shipmentId: `SH-${randomNum + 100000}-IND`,
          orderNumber: formData.orderNumber || `ORD${randomNum}`,
          referenceNumber: `REF-${randomNum}`,
          courierPartner: 'ON Express Priority',
          currentLocation: 'Origin Sort Facility',
          estimatedDeliveryDate: 'TBD',
          bookingDate: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
          dispatchDate: 'Awaiting Pickup',
          deliveryType: formData.serviceType,
          dimensions: 'Standard Box',
          packageType: 'Box',
          progressPercent: formData.status === 'Delivered' ? 100 : (formData.status === 'In Transit' ? 50 : 10),
          eta: '2-5 Days',
          remainingDistance: 'Calculating...',
          summary: {
            status: formData.status,
            currentHub: 'Origin Hub',
            nextDestination: formData.destination,
            deliveryPartner: 'ON Ground Fleet'
          },
          timeline: [],
          history: []
        };
        await axios.post('http://localhost:5000/shipments', newShipment);
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error("Error saving shipment:", error);
    }
  };

  const filteredShipments = useMemo(() => {
    if (!searchQuery) return shipments;
    const q = searchQuery.toLowerCase();
    return shipments.filter(s => 
      s.trackingNumber?.toLowerCase().includes(q) ||
      s.orderNumber?.toLowerCase().includes(q) ||
      s.senderName?.toLowerCase().includes(q) ||
      s.receiverName?.toLowerCase().includes(q) ||
      s.destination?.toLowerCase().includes(q)
    );
  }, [shipments, searchQuery]);

  const handleLogout = () => {
    navigate('/');
  };

  const handleTrackNow = async (id) => {
    if (!id || !id.trim()) return;
    try {
      const res = await axios.get('http://localhost:5000/shipments');
      const found = res.data.find(s => 
        s.trackingNumber?.toLowerCase() === id.trim().toLowerCase() ||
        s.orderNumber?.toLowerCase() === id.trim().toLowerCase()
      );
      if (found) {
        setTrackedShipment(found);
        setShowTrackingModal(true);
      } else {
        alert("Tracking number not found.");
      }
    } catch (err) {
      alert("Failed to track shipment.");
    }
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      const newCustomer = {
        ...customerFormData,
        id: (customers.length + 1).toString(),
        shipments: 0
      };
      await axios.post('http://localhost:5000/customers', newCustomer);
      
      await axios.post('http://localhost:5000/notifications', {
        type: 'success',
        message: `Registered corporate customer profile for ${newCustomer.name}.`,
        time: 'Just now'
      }).catch(() => {});

      setShowCustomerModal(false);
      setCustomerFormData({ name: '', email: '', phone: '' });
      fetchData();
      alert(`Customer ${newCustomer.name} registered successfully!`);
    } catch (err) {
      alert("Failed to add customer.");
    }
  };

  const handleAddMaster = async (e) => {
    e.preventDefault();
    try {
      const newMaster = {
        ...masterFormData,
        id: Math.random().toString(36).substring(2, 9),
        baseRate: parseFloat(masterFormData.baseRate) || 0,
        transitDays: parseInt(masterFormData.transitDays) || 1
      };
      await axios.post('http://localhost:5000/masters', newMaster);
      setShowMasterModal(false);
      setMasterFormData({ hubName: '', code: '', city: '', baseRate: '', transitDays: '', manager: '', status: 'Active' });
      fetchData();
      alert("Hub master entry added successfully!");
    } catch (err) {
      alert("Failed to add hub master entry.");
    }
  };

  const handleAddSubMaster = async (e) => {
    e.preventDefault();
    try {
      const collectionMap = {
        office: { endpoint: 'master_offices', label: 'Office Branch' },
        party: { endpoint: 'master_parties', label: 'Billing Party' },
        item: { endpoint: 'master_items', label: 'Cargo Item' },
        station: { endpoint: 'master_stations', label: 'Route Station' },
        unit: { endpoint: 'master_units', label: 'Measurement Unit' },
        vehicle: { endpoint: 'master_vehicles', label: 'Fleet Vehicle' },
        user: { endpoint: 'master_users', label: 'System User' },
        rate: { endpoint: 'master_rates', label: 'Shipping Rate' },
        franchise: { endpoint: 'master_franchises', label: 'Franchise Partner' }
      };

      const selected = collectionMap[activeMasterTab];
      if (!selected) return;

      const newEntry = {
        ...subMasterFormData,
        id: Math.random().toString(36).substring(2, 9)
      };

      // Numeric parsing for relevant fields
      if (activeMasterTab === 'item' && newEntry.defaultWeight) {
        newEntry.defaultWeight = parseFloat(newEntry.defaultWeight) || 0;
      }
      if (activeMasterTab === 'vehicle' && newEntry.capacityTons) {
        newEntry.capacityTons = parseFloat(newEntry.capacityTons) || 0;
      }
      if (activeMasterTab === 'rate') {
        newEntry.ratePerKg = parseFloat(newEntry.ratePerKg) || 0;
        newEntry.handlingCharge = parseFloat(newEntry.handlingCharge) || 0;
      }
      if (activeMasterTab === 'franchise' && newEntry.commissionRate) {
        newEntry.commissionRate = parseFloat(newEntry.commissionRate) || 0;
      }

      await axios.post(`http://localhost:5000/${selected.endpoint}`, newEntry);
      setShowSubMasterModal(false);
      setSubMasterFormData({});
      fetchData();
      alert(`${selected.label} entry added successfully!`);
    } catch (err) {
      alert("Failed to add entry to sub-master database.");
    }
  };

  const handleAddManager = async (e) => {
    e.preventDefault();
    try {
      const newManager = {
        ...managerFormData,
        id: Math.random().toString(36).substring(2, 9),
        joinedDate: new Date().toISOString().split('T')[0]
      };
      await axios.post('http://localhost:5000/managers', newManager);
      setShowManagerModal(false);
      setManagerFormData({ name: '', role: 'Logistics Manager', email: '', phone: '', status: 'Active' });
      fetchData();
      alert("Manager registered successfully!");
    } catch (err) {
      alert("Failed to register manager.");
    }
  };

  const handleAddVoucher = async (e) => {
    e.preventDefault();
    try {
      const randomNum = Math.floor(100 + Math.random() * 900);
      const newVoucher = {
        ...voucherFormData,
        id: Math.random().toString(36).substring(2, 9),
        voucherNumber: `VCH-2026-${randomNum}`,
        date: new Date().toISOString().split('T')[0],
        debitAmount: parseFloat(voucherFormData.debitAmount) || 0,
        creditAmount: parseFloat(voucherFormData.creditAmount) || 0
      };
      await axios.post('http://localhost:5000/vouchers', newVoucher);
      setShowVoucherModal(false);
      setVoucherFormData({ description: '', category: 'Fuel', debitAmount: '0', creditAmount: '0', paymentMode: 'UPI', transactionStatus: 'Approved' });
      fetchData();
      alert("Voucher logged successfully!");
    } catch (err) {
      alert("Failed to log voucher.");
    }
  };

  const getTimelineForShipment = (shipment) => {
    if (!shipment || !shipment.timeline || shipment.timeline.length === 0) {
      return [
        { stage: "Order Booked", status: "completed", date: shipment?.bookingDate || "June 28, 2026", time: "10:30 AM", location: "Origin Hub", description: "Shipment details received." },
        { stage: "In Transit", status: "current", date: shipment?.dispatchDate || "June 29, 2026", time: "02:00 AM", location: shipment?.currentLocation || "Nagpur Hub", description: "Cargo in transit." },
        { stage: "Delivered", status: "pending", date: "--", time: "--", location: shipment?.destination || "Mumbai Hub", description: "Awaiting final delivery." }
      ];
    }
    return shipment.timeline;
  };

  return (
    <div className="dashboard-layout animate-fade-in">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <Logo size={35} showText={true} textColor="#ffffff" />
        </div>
        <nav className="sidebar-nav">
          <div 
            className={`nav-item ${!activeSubView ? 'active' : ''}`}
            onClick={() => setActiveSubView(null)}
          >
            <BiTachometer size={18} /> <span>Dashboard</span>
          </div>

          <div className="nav-group-title">SHIPMENTS</div>
          <div className="nav-item" onClick={handleAddShipment}>
            <BiPlus size={18} /> <span>Create Shipment</span>
          </div>
          <div className="nav-item" onClick={() => { setActiveSubView(null); document.getElementById('recent-table')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <BiPackage size={18} /> <span>All Shipments</span>
          </div>
          <div className="nav-item" onClick={() => document.getElementById('track-input-widget')?.focus()}>
            <BiSearch size={18} /> <span>Tracking</span>
          </div>
          <div className={`nav-item ${activeSubView === 'master' ? 'active' : ''}`} onClick={() => { setActiveSubView('master'); setActiveMasterTab('office'); }}>
            <BiBookOpen size={18} /> <span>Master</span>
          </div>
          {activeSubView === 'master' && (
            <div className="sidebar-submenu" style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', margin: '0.2rem 0' }}>
              {[
                { tab: 'office', label: 'Office' },
                { tab: 'party', label: 'Party' },
                { tab: 'item', label: 'Item' },
                { tab: 'station', label: 'Station' },
                { tab: 'unit', label: 'Unit' },
                { tab: 'vehicle', label: 'Vehicle' },
                { tab: 'user', label: 'User' },
                { tab: 'rate', label: 'Rate' },
                { tab: 'franchise', label: 'Franchise' }
              ].map(({ tab, label }) => (
                <div
                  key={tab}
                  className={`nav-item submenu-item ${activeMasterTab === tab ? 'active' : ''}`}
                  style={{
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.8rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    color: activeMasterTab === tab ? 'var(--primary)' : 'var(--text-secondary)',
                    backgroundColor: activeMasterTab === tab ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent',
                    borderLeft: activeMasterTab === tab ? '2px solid var(--primary)' : 'none',
                    fontWeight: activeMasterTab === tab ? 600 : 400
                  }}
                  onClick={() => setActiveMasterTab(tab)}
                >
                  <span>{label}</span>
                </div>
              ))}
            </div>
          )}
          <div className={`nav-item ${activeSubView === 'manager-master' ? 'active' : ''}`} onClick={() => setActiveSubView('manager-master')}>
            <BiUserPlus size={18} /> <span>Manager Master</span>
          </div>
          <div className="nav-item" onClick={handleAddShipment}>
            <BiPlus size={18} /> <span>NEW</span>
          </div>
          <div className={`nav-item ${activeSubView === 'manager-consignment' ? 'active' : ''}`} onClick={() => setActiveSubView('manager-consignment')}>
            <BiPackage size={18} /> <span>Manager Consignment</span>
          </div>
          <div className={`nav-item ${activeSubView === 'voucher' ? 'active' : ''}`} onClick={() => setActiveSubView('voucher')}>
            <BiReceipt size={18} /> <span>Voucher</span>
          </div>
          <div className={`nav-item ${activeSubView === 'reports' ? 'active' : ''}`} onClick={() => setActiveSubView('reports')}>
            <BiBarChartAlt2 size={18} /> <span>Reports</span>
          </div>

          <div className="nav-group-title">OPERATIONS</div>
          <div className={`nav-item ${activeSubView === 'fleet' ? 'active' : ''}`} onClick={() => setActiveSubView('fleet')}>
            <BiCar size={18} /> <span>Fleet Management</span>
          </div>
          <div className={`nav-item ${activeSubView === 'warehouses' ? 'active' : ''}`} onClick={() => setActiveSubView('warehouses')}>
            <BiStoreAlt size={18} /> <span>Warehouses</span>
          </div>
          <div className="nav-item" onClick={() => alert("Route management engine online.")}>
            <BiMapAlt size={18} /> <span>Route Management</span>
          </div>

          <div className="nav-group-title">BUSINESS</div>
          <div className={`nav-item ${activeSubView === 'customers' ? 'active' : ''}`} onClick={() => setActiveSubView('customers')}>
            <BiUserPlus size={18} /> <span>Customers</span>
          </div>
          <div className={`nav-item ${activeSubView === 'reports' ? 'active' : ''}`} onClick={() => setActiveSubView('reports')}>
            <BiBarChartAlt2 size={18} /> <span>Reports & Analytics</span>
          </div>

          <div className="nav-group-title">SUPPORT</div>
          <div className="nav-item" onClick={() => alert("Support ticket gateway connected.")}>
            <BiSupport size={18} /> <span>Support Tickets</span>
          </div>
          <div className="nav-item" onClick={() => alert("Help Center portal loading...")}>
            <BiHelpCircle size={18} /> <span>Help Center</span>
          </div>
        </nav>
        
        {activeSubView === 'reports' ? (
          <div className="sidebar-promo-card-custom">
            <h4>Need Custom Report?</h4>
            <p>Create custom reports as per your business needs.</p>
            <button className="btn-sidebar-create" onClick={() => {
              window.dispatchEvent(new CustomEvent('trigger-create-report'));
            }}>Create Report ↗</button>
          </div>
        ) : (
          <div className="sidebar-promo-card" onClick={() => setShowUpgradeModal(true)}>
            <div className="promo-crown-icon">👑</div>
            <div className="promo-text-wrap">
              <h4>Upgrade Plan</h4>
              <p>Unlock advanced features</p>
            </div>
            <BiChevronRight size={20} className="promo-arrow" />
          </div>
        )}

        <div className="sidebar-footer">
          <button className="btn-logout" onClick={handleLogout}>
            <BiLogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Topbar */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <div className="topbar-search">
              <BiSearch size={20} />
              <input 
                type="text" 
                placeholder="Search shipments, tracking ID, vehicles..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="search-shortcut">Ctrl + K</span>
            </div>
          </div>
          
          <div className="topbar-profile">
            <button className="profile-icon-btn" title="Notifications" onClick={() => alert("12 system alerts active.")}>
              <BiBell size={20} />
              <span className="notification-badge-red">12</span>
            </button>
            <div className="profile-avatar-wrap" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
              <div className="avatar-img-circle">AS</div>
              <div className="profile-name-role">
                <span className="user-name">Ankit Singh</span>
                <span className="user-role">Admin</span>
              </div>
              <BiChevronDown size={18} className="profile-arrow-down" />
              
              {showProfileDropdown && (
                <div className="profile-dropdown-card">
                  <div className="dropdown-item" onClick={() => alert("Profile settings.")}>My Profile</div>
                  <div className="dropdown-item logout" onClick={handleLogout}>Log Out</div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Scroll Area */}
        <div className="dashboard-content">
          
          {/* Custom Subview Loader */}
          {activeSubView === 'fleet' ? (
            // Full High-Fidelity Fleet Management Dashboard
            <div className="fleet-subdashboard animate-fade-in">
              
              {/* Breadcrumbs Header */}
              <div className="fleet-breadcrumbs-header">
                <div>
                  <h1 className="fleet-title">Fleet Management</h1>
                  <div className="fleet-breadcrumbs">
                    <span onClick={() => setActiveSubView(null)}>Dashboard</span> <BiChevronRight /> <span className="active">Fleet Management</span>
                  </div>
                </div>
                
                <div className="fleet-header-actions">
                  <button className="btn-export-report" onClick={handleExportFleetReport}>
                    <BiDownload size={16} /> Export Report
                  </button>
                  <button className="btn-add-vehicle-top" onClick={() => setShowVehicleModal(true)}>
                    <BiPlus size={18} /> Add Vehicle
                  </button>
                </div>
              </div>

              {/* KPI Cards Row */}
              <div className="fleet-metrics-grid">
                <div className="fleet-metric-card">
                  <div className="metric-icon blue"><BiCar size={20} /></div>
                  <div className="metric-info">
                    <span className="label">Total Vehicles</span>
                    <strong className="value">{fleetMetrics.totalVehicles}</strong>
                    <span className="trend positive"><BiTrendingUp /> +8.5% vs last month</span>
                  </div>
                </div>

                <div className="fleet-metric-card">
                  <div className="metric-icon green"><BiCheckCircle size={20} /></div>
                  <div className="metric-info">
                    <span className="label">Active Vehicles</span>
                    <strong className="value">{fleetMetrics.activeVehicles}</strong>
                    <span className="trend positive"><BiTrendingUp /> +12.4% vs last month</span>
                  </div>
                </div>

                <div className="fleet-metric-card">
                  <div className="metric-icon purple"><BiGroup size={20} /></div>
                  <div className="metric-info">
                    <span className="label">Total Drivers</span>
                    <strong className="value">{fleetMetrics.totalDrivers}</strong>
                    <span className="trend positive"><BiTrendingUp /> +5.2% vs last month</span>
                  </div>
                </div>

                <div className="fleet-metric-card">
                  <div className="metric-icon orange"><BiMapAlt size={20} /></div>
                  <div className="metric-info">
                    <span className="label">Total Trips</span>
                    <strong className="value">{fleetMetrics.totalTrips}</strong>
                    <span className="trend positive"><BiTrendingUp /> +18.7% vs last month</span>
                  </div>
                </div>

                <div className="fleet-metric-card">
                  <div className="metric-icon light-blue"><BiTachometer size={20} /></div>
                  <div className="metric-info">
                    <span className="label">On-Time Delivery</span>
                    <strong className="value">{fleetMetrics.onTimeDelivery}</strong>
                    <span className="trend positive"><BiTrendingUp /> +4.3% vs last month</span>
                  </div>
                </div>

                <div className="fleet-metric-card">
                  <div className="metric-icon red"><BiMapAlt size={20} /></div>
                  <div className="metric-info">
                    <span className="label">Total Distance</span>
                    <strong className="value">{fleetMetrics.totalDistance} km</strong>
                    <span className="trend positive"><BiTrendingUp /> +7.8% vs last month</span>
                  </div>
                </div>
              </div>

              {/* Middle Row - Tracking, Status Overview, Alerts */}
              <div className="fleet-middle-grid">
                
                {/* 1. Live Fleet Tracking Vector Map */}
                <div className="fleet-map-card">
                  <div className="map-header-row">
                    <h3>Live Fleet Tracking</h3>
                    <button className="btn-view-all" onClick={() => alert("Showing full GIS network.")}>View All</button>
                  </div>
                  
                  {/* Custom vector representation of Delhi-Agra-Jaipur region */}
                  <div className="fleet-vector-map-wrap">
                    <svg width="100%" height="100%" viewBox="0 0 400 240" style={{ backgroundColor: '#f1f5f9' }}>
                      {/* Roads / Expressways representation */}
                      <path d="M 60,180 L 150,140 L 220,100 L 260,130" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" strokeDasharray="5,5" />
                      <path d="M 150,140 L 280,180 L 320,140" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                      <path d="M 220,100 L 210,50" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />

                      {/* City Hub Labels */}
                      <text x="50" y="195" fill="#334155" fontSize="10" fontWeight="700">Sikar</text>
                      <text x="140" y="155" fill="#334155" fontSize="10" fontWeight="700">Jaipur</text>
                      <text x="210" y="90" fill="#0f172a" fontSize="11" fontWeight="800">New Delhi</text>
                      <text x="200" y="40" fill="#334155" fontSize="10" fontWeight="700">Rohtak</text>
                      <text x="280" y="195" fill="#334155" fontSize="10" fontWeight="700">Agra</text>
                      <text x="315" y="130" fill="#334155" fontSize="10" fontWeight="700">Bharatpur</text>

                      {/* Active fleet dots mapping to database statuses */}
                      {fleet.map((v, i) => {
                        let coords = { x: 220, y: 100 }; // Delhi default
                        let label = v.vehicleNo;

                        if (v.vehicleNo === 'BR01DB9895') coords = { x: 190, y: 120 }; // Jaipur->Delhi Route
                        if (v.vehicleNo === 'HR55AC1234') coords = { x: 285, y: 160 }; // Delhi->Agra Route
                        if (v.vehicleNo === 'UP14HT6789') coords = { x: 210, y: 55 }; // Rohtak
                        if (v.vehicleNo === 'RJ19GA4321') coords = { x: 60, y: 180 }; // Sikar
                        if (v.vehicleNo === 'MH12AB5678') coords = { x: 300, y: 160 }; // Bharatpur

                        let dotColor = '#64748b';
                        if (v.status === 'Moving') dotColor = '#10b981';
                        if (v.status === 'Idle') dotColor = '#f59e0b';
                        if (v.status === 'Stopped') dotColor = '#ef4444';
                        if (v.status === 'Offline') dotColor = '#2563eb';

                        return (
                          <g key={v.id} className="map-vehicle-marker" style={{ cursor: 'pointer' }} onClick={() => alert(`Vehicle: ${v.vehicleNo}\nDriver: ${v.driver}\nStatus: ${v.status}\nFuel: ${v.fuelLevel}%`)}>
                            <circle cx={coords.x} cy={coords.y} r="8" fill={dotColor} stroke="#ffffff" strokeWidth="2" />
                            <circle cx={coords.x} cy={coords.y} r="14" fill={dotColor} fillOpacity="0.15" className="ping" />
                            <text x={coords.x + 10} y={coords.y + 4} fill="#475569" fontSize="8" fontWeight="600">{label}</text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                  
                  {/* Legend Row */}
                  <div className="map-legend-row">
                    <span className="item"><span className="dot green"></span> Moving ({fleetStatusPieData[0].value})</span>
                    <span className="item"><span className="dot yellow"></span> Idle ({fleetStatusPieData[1].value})</span>
                    <span className="item"><span className="dot red"></span> Stopped ({fleetStatusPieData[2].value})</span>
                    <span className="item"><span className="dot blue"></span> Offline ({fleetStatusPieData[3].value})</span>
                  </div>
                </div>

                {/* 2. Fleet Status Overview Donut & Fuel dial */}
                <div className="fleet-status-fuel-col">
                  
                  {/* Fleet status overview */}
                  <div className="fleet-chart-mini-card">
                    <h3>Fleet Status Overview</h3>
                    <div className="mini-card-donut-wrap">
                      <div className="pie-wrap" style={{ position: 'relative', width: '120px', height: '120px' }}>
                        <ResponsiveContainer>
                          <PieChart>
                            <Pie
                              data={fleetStatusPieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={38}
                              outerRadius={52}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {fleetStatusPieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="pie-center-val">
                          <strong style={{ fontSize: '1.2rem', color: '#0f172a' }}>{fleetMetrics.totalVehicles}</strong>
                          <span style={{ fontSize: '0.6rem', color: '#64748b', textTransform: 'uppercase' }}>Total</span>
                        </div>
                      </div>
                      
                      <div className="donut-details-list">
                        {fleetStatusPieData.map((item, idx) => (
                          <div key={idx} className="donut-details-row">
                            <span className="bullet" style={{ backgroundColor: item.color }}></span>
                            <span className="name">{item.name}</span>
                            <span className="pct">{item.percent}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Fuel Overview gauge card */}
                  <div className="fleet-chart-mini-card">
                    <div className="fuel-header-row">
                      <h3>Fuel Overview</h3>
                      <select className="mini-filter">
                        <option>This Month</option>
                      </select>
                    </div>
                    
                    <div className="fuel-gauge-dial-wrap">
                      <div className="semi-circle-gauge">
                        <svg width="150" height="85" viewBox="0 0 100 55">
                          <path d="M 10,50 A 40,40 0 0,1 90,50" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
                          <path d="M 10,50 A 40,40 0 0,1 90,50" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round"
                                strokeDasharray="125.6" strokeDashoffset={125.6 - (125.6 * averageFuelLevel) / 100} />
                        </svg>
                        <div className="gauge-value-text">
                          <strong>{averageFuelLevel}%</strong>
                          <span>Average Level</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Recent Alerts Card */}
                <div className="fleet-alerts-card">
                  <div className="card-header-row">
                    <h3>Recent Alerts</h3>
                    <span className="link-view-all" onClick={() => alert("Showing all fleet diagnostic telemetry.")}>View All</span>
                  </div>
                  
                  <div className="fleet-alerts-list">
                    {fleetAlerts.map(alert => {
                      let alertColorClass = 'warning';
                      if (alert.type === 'critical') alertColorClass = 'critical';
                      if (alert.type === 'info') alertColorClass = 'info';

                      return (
                        <div key={alert.id} className={`fleet-alert-item ${alertColorClass}`}>
                          <BiError size={18} className="alert-icon" />
                          <div className="alert-info">
                            <p>{alert.message}</p>
                            <span>{alert.time}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Row - Trips LineChart, Distance Progress, Maintenance List */}
              <div className="fleet-bottom-grid">
                
                {/* 1. Trips Overview Line Chart */}
                <div className="fleet-trips-overview-card">
                  <div className="card-header-row">
                    <h3>Trips Overview</h3>
                    <div className="trips-tabs-filter">
                      {['Daily', 'Weekly', 'Monthly', 'Yearly'].map(tab => (
                        <button 
                          key={tab} 
                          className={`tab-btn ${tripsChartTab === tab ? 'active' : ''}`}
                          onClick={() => setTripsChartTab(tab)}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="trips-chart-legend">
                    <span className="legend-item"><span className="line solid"></span> Completed Trips</span>
                    <span className="legend-item"><span className="line dashed"></span> Planned Trips</span>
                  </div>

                  <div style={{ width: '100%', height: 210 }}>
                    <ResponsiveContainer>
                      <LineChart data={tripsChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Line type="monotone" dataKey="Completed" stroke="#2563eb" strokeWidth={3} dot={{ r: 3 }} />
                        <Line type="monotone" dataKey="Planned" stroke="#64748b" strokeWidth={2} strokeDasharray="5,5" dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. Top Vehicles By Distance Progress */}
                <div className="fleet-vehicles-distance-card">
                  <div className="card-header-row">
                    <h3>Top Vehicles By Distance</h3>
                    <select className="mini-filter">
                      <option>This Month</option>
                    </select>
                  </div>

                  <div className="vehicles-distance-list">
                    {fleet.slice(0, 5).map((v) => {
                      const maxDistance = 5000;
                      const pct = Math.round((v.totalDistanceKm / maxDistance) * 100);

                      return (
                        <div key={v.id} className="distance-progress-row">
                          <div className="vehicle-icon-circle">
                            <BiCar size={16} />
                          </div>
                          
                          <div className="progress-details-wrap">
                            <div className="details-header">
                              <span className="no">{v.vehicleNo} <span className="type">({v.type})</span></span>
                              <strong className="distance">{v.totalDistanceKm.toLocaleString()} km</strong>
                            </div>
                            
                            <div className="bar-track">
                              <div className="bar-fill" style={{ width: `${pct}%` }}></div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Maintenance Schedule */}
                <div className="fleet-maintenance-card">
                  <div className="card-header-row">
                    <h3>Maintenance Schedule</h3>
                    <span className="link-view-all" onClick={() => alert("Showing warehouse workshops.")}>View All</span>
                  </div>

                  <div className="maintenance-schedule-list">
                    {maintenanceSchedule.map(m => (
                      <div key={m.id} className="maintenance-item-row">
                        <div className="maint-icon-wrap">
                          <BiCalendar size={18} />
                        </div>
                        <div className="maint-details">
                          <div className="top-row">
                            <strong>{m.vehicle}</strong>
                            <span className="due-badge">Due in {m.dueInDays} days</span>
                          </div>
                          <p>{m.type} • {m.dueDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="btn-view-all-maintenance" onClick={() => alert("Maintenance scheduler online.")}>
                    View All Maintenance
                  </button>
                </div>
              </div>

              {/* Quick Actions Footer Row */}
              <div className="fleet-footer-actions-row">
                <div className="action-box" onClick={() => setShowVehicleModal(true)}>
                  <BiCar size={20} className="icon blue" />
                  <div className="text">
                    <h4>Add New Vehicle</h4>
                    <p>Register a new vehicle</p>
                  </div>
                </div>

                <div className="action-box" onClick={() => setShowDriverModal(true)}>
                  <BiUserPlus size={20} className="icon purple" />
                  <div className="text">
                    <h4>Add New Driver</h4>
                    <p>Register a new driver</p>
                  </div>
                </div>

                <div className="action-box" onClick={() => setShowTripModal(true)}>
                  <BiMapAlt size={20} className="icon green" />
                  <div className="text">
                    <h4>Plan New Trip</h4>
                    <p>Create a new trip</p>
                  </div>
                </div>

                <div className="action-box" onClick={() => { const input = document.createElement('input'); input.type = 'file'; input.click(); }}>
                  <BiFile size={20} className="icon light-blue" />
                  <div className="text">
                    <h4>Upload Documents</h4>
                    <p>Upload fleet documents</p>
                  </div>
                </div>

                <div className="action-box" onClick={handleExportFleetReport}>
                  <BiBarChartAlt2 size={20} className="icon orange" />
                  <div className="text">
                    <h4>Generate Report</h4>
                    <p>Download analytics</p>
                  </div>
                </div>
              </div>

            </div>
          ) : activeSubView === 'customers' ? (
            <div className="subview-container animate-fade-in">
              <div className="subview-header">
                <h2>Customers Directory</h2>
                <button className="btn-add-shipment" onClick={() => setShowCustomerModal(true)}>
                  <BiUserPlus size={18} /> Add Customer
                </button>
              </div>
              <div className="table-card">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer Name</th>
                      <th>Email Address</th>
                      <th>Phone</th>
                      <th>Active Shipments</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map(c => (
                      <tr key={c.id}>
                        <td><strong>{c.name}</strong></td>
                        <td>{c.email}</td>
                        <td>{c.phone || '+91 99999 88888'}</td>
                        <td><span className="status-badge-admin status-In-Transit">{c.shipments || 0} Ships</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn-back-dash" onClick={() => setActiveSubView(null)}>Back to Dashboard</button>
            </div>
          ) : activeSubView === 'warehouses' ? (
            <div className="subview-container animate-fade-in">
              <div className="subview-header">
                <h2>Operational Warehouses</h2>
              </div>
              <div className="metrics-grid">
                <div className="metric-card">
                  <h4>Mumbai Gateway</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status: Full Active</p>
                  <strong>12 operational docks</strong>
                </div>
                <div className="metric-card">
                  <h4>Delhi Sorting Hub</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status: Active</p>
                  <strong>8 operational docks</strong>
                </div>
                <div className="metric-card">
                  <h4>Bangalore Warehouse</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status: Active</p>
                  <strong>6 operational docks</strong>
                </div>
              </div>
              <button className="btn-back-dash" onClick={() => setActiveSubView(null)}>Back to Dashboard</button>
            </div>
          ) : activeSubView === 'reports' ? (
            <ReportsAnalytics shipments={shipments} fetchData={fetchData} />
          ) : activeSubView === 'master' ? (
            <div className="subview-container animate-fade-in">
              <div className="subview-header">
                <h2>Logistics Master Databases</h2>
                <button className="btn-add-shipment" onClick={() => {
                  const defaultForms = {
                    office: { officeName: '', code: '', city: '', phone: '', status: 'Active' },
                    party: { partyName: '', clientCode: '', gstNumber: '', contactPerson: '', status: 'Active' },
                    item: { itemName: '', category: 'Electronics', packageType: 'Box', defaultWeight: '', hazardClass: 'Non-Hazardous' },
                    station: { stationName: '', code: '', state: '', zone: 'North', deliveryPinCodes: '' },
                    unit: { unitName: '', abbreviation: '', description: '' },
                    vehicle: { vehicleNo: '', type: 'Tata 407', driverName: '', capacityTons: '', status: 'Active' },
                    user: { name: '', role: 'Hub Supervisor', email: '', phone: '', status: 'Active' },
                    rate: { serviceType: 'Standard Ground', sourceZone: 'North', destinationZone: 'South', ratePerKg: '', handlingCharge: '' },
                    franchise: { franchiseName: '', code: '', ownerName: '', city: '', commissionRate: '', status: 'Active' }
                  };
                  setSubMasterFormData(defaultForms[activeMasterTab] || {});
                  setShowSubMasterModal(true);
                }}>
                  <BiPlus size={18} /> Add {activeMasterTab.charAt(0).toUpperCase() + activeMasterTab.slice(1)} Entry
                </button>
              </div>


              <div className="table-card">
                {activeMasterTab === 'office' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Office Code</th>
                        <th>Office Name</th>
                        <th>City Location</th>
                        <th>Contact Phone</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterOffices.map(o => (
                        <tr key={o.id}>
                          <td><strong>{o.code}</strong></td>
                          <td>{o.officeName}</td>
                          <td>{o.city}</td>
                          <td>{o.phone}</td>
                          <td><span className={`status-badge-admin status-${o.status}`}>{o.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'party' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Client Code</th>
                        <th>Party / Client Name</th>
                        <th>GST Identification</th>
                        <th>Contact Person</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterParties.map(p => (
                        <tr key={p.id}>
                          <td><strong>{p.clientCode}</strong></td>
                          <td>{p.partyName}</td>
                          <td>{p.gstNumber}</td>
                          <td>{p.contactPerson}</td>
                          <td><span className={`status-badge-admin status-${p.status}`}>{p.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'item' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Package Type</th>
                        <th>Default Wt (kg)</th>
                        <th>Handling Class</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterItems.map(i => (
                        <tr key={i.id}>
                          <td><strong>{i.itemName}</strong></td>
                          <td>{i.category}</td>
                          <td>{i.packageType}</td>
                          <td>{i.defaultWeight} kg</td>
                          <td><span className={`status-badge-admin status-${i.hazardClass !== 'Non-Hazardous' ? 'Delayed' : 'Delivered'}`}>{i.hazardClass}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'station' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Station Code</th>
                        <th>Station / Hub Name</th>
                        <th>State</th>
                        <th>Zone</th>
                        <th>Serviced Pin Codes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterStations.map(s => (
                        <tr key={s.id}>
                          <td><strong>{s.code}</strong></td>
                          <td>{s.stationName}</td>
                          <td>{s.state}</td>
                          <td>{s.zone}</td>
                          <td style={{ fontSize: '0.8rem', color: '#64748b' }}>{s.deliveryPinCodes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'unit' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Unit Name</th>
                        <th>Abbreviation</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterUnits.map(u => (
                        <tr key={u.id}>
                          <td><strong>{u.unitName}</strong></td>
                          <td><span style={{ fontFamily: 'monospace', fontWeight: 700, padding: '0.2rem 0.5rem', background: '#eff6ff', borderRadius: '4px', color: '#1e40af' }}>{u.abbreviation}</span></td>
                          <td>{u.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'vehicle' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Vehicle Plate No</th>
                        <th>Vehicle Type</th>
                        <th>Assigned Driver</th>
                        <th>Max Capacity</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterVehicles.map(v => (
                        <tr key={v.id}>
                          <td><strong>{v.vehicleNo}</strong></td>
                          <td>{v.type}</td>
                          <td>{v.driverName}</td>
                          <td>{v.capacityTons} Tons</td>
                          <td><span className={`status-badge-admin status-${v.status}`}>{v.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'user' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Role / Permission</th>
                        <th>Email Address</th>
                        <th>Phone</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterUsers.map(u => (
                        <tr key={u.id}>
                          <td><strong>{u.name}</strong></td>
                          <td>{u.role}</td>
                          <td>{u.email}</td>
                          <td>{u.phone}</td>
                          <td><span className={`status-badge-admin status-${u.status}`}>{u.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'rate' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Service Type</th>
                        <th>Source Zone</th>
                        <th>Dest Zone</th>
                        <th>Rate (per kg)</th>
                        <th>Handling Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterRates.map(r => (
                        <tr key={r.id}>
                          <td><strong>{r.serviceType}</strong></td>
                          <td>{r.sourceZone}</td>
                          <td>{r.destinationZone}</td>
                          <td style={{ fontWeight: 600, color: 'var(--primary)' }}>₹{r.ratePerKg}</td>
                          <td>₹{r.handlingCharge}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeMasterTab === 'franchise' && (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Franchise Code</th>
                        <th>Franchise Name</th>
                        <th>Owner / Operator</th>
                        <th>City location</th>
                        <th>Commission Share</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterFranchises.map(f => (
                        <tr key={f.id}>
                          <td><strong>{f.code}</strong></td>
                          <td>{f.franchiseName}</td>
                          <td>{f.ownerName}</td>
                          <td>{f.city}</td>
                          <td style={{ fontWeight: 600 }}>{f.commissionRate}%</td>
                          <td><span className={`status-badge-admin status-${f.status}`}>{f.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              <button className="btn-back-dash" onClick={() => setActiveSubView(null)}>Back to Dashboard</button>
            </div>
          ) : activeSubView === 'manager-master' ? (
            <div className="subview-container animate-fade-in">
              <div className="subview-header">
                <h2>System Managers & Admins</h2>
                <button className="btn-add-shipment" onClick={() => setShowManagerModal(true)}>
                  <BiUserPlus size={18} /> Add Manager
                </button>
              </div>
              <div className="table-card">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Designated Role</th>
                      <th>Email Address</th>
                      <th>Phone Number</th>
                      <th>Status</th>
                      <th>Joined Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {managers.map(mgr => (
                      <tr key={mgr.id}>
                        <td><strong>{mgr.name}</strong></td>
                        <td>{mgr.role}</td>
                        <td>{mgr.email}</td>
                        <td>{mgr.phone}</td>
                        <td><span className={`status-badge-admin status-${mgr.status}`}>{mgr.status}</span></td>
                        <td>{mgr.joinedDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn-back-dash" onClick={() => setActiveSubView(null)}>Back to Dashboard</button>
            </div>
          ) : activeSubView === 'manager-consignment' ? (
            <div className="subview-container animate-fade-in">
              <div className="subview-header">
                <h2>Consignment Cargo Operations</h2>
              </div>
              <div className="table-card">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Consignment ID</th>
                      <th>Tracking Ref</th>
                      <th>Customer / Sender</th>
                      <th>Cargo Weight</th>
                      <th>Dimensions</th>
                      <th>Partner Carrier</th>
                      <th>Class Categories</th>
                      <th>Dispatch Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consignments.map(cns => (
                      <tr key={cns.id}>
                        <td><strong>{cns.consignmentNumber}</strong></td>
                        <td><span className="tracking-id-badge" style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--primary)' }}>{cns.trackingNumber}</span></td>
                        <td>{cns.customerName}</td>
                        <td>{cns.weightKg} kg</td>
                        <td>{cns.sizeDimensions}</td>
                        <td>{cns.courierPartner}</td>
                        <td><span className="handling-class-badge" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: '#f1f5f9', borderRadius: '4px', color: '#475569' }}>{cns.handlingClass}</span></td>
                        <td><span className={`status-badge-admin status-${cns.loadingStatus.replace(/\s+/g, '-')}`}>{cns.loadingStatus}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn-back-dash" onClick={() => setActiveSubView(null)}>Back to Dashboard</button>
            </div>
          ) : activeSubView === 'voucher' ? (
            <div className="subview-container animate-fade-in">
              <div className="subview-header">
                <h2>Financial Ledger Vouchers</h2>
                <button className="btn-add-shipment" onClick={() => setShowVoucherModal(true)}>
                  <BiReceipt size={18} /> Log Voucher
                </button>
              </div>
              <div className="table-card">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Voucher ID</th>
                      <th>Billing Date</th>
                      <th>Voucher Description</th>
                      <th>Cost Category</th>
                      <th>Debit (Out)</th>
                      <th>Credit (In)</th>
                      <th>Payment Type</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vouchers.map(vch => (
                      <tr key={vch.id}>
                        <td><strong>{vch.voucherNumber}</strong></td>
                        <td>{vch.date}</td>
                        <td>{vch.description}</td>
                        <td><span className="category-label" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: '#eff6ff', borderRadius: '4px', color: '#1e40af', fontWeight: 600 }}>{vch.category}</span></td>
                        <td style={{ color: vch.debitAmount > 0 ? '#ef4444' : '#64748b', fontWeight: vch.debitAmount > 0 ? 600 : 400 }}>{vch.debitAmount > 0 ? `₹${vch.debitAmount.toLocaleString()}` : '-'}</td>
                        <td style={{ color: vch.creditAmount > 0 ? '#10b981' : '#64748b', fontWeight: vch.creditAmount > 0 ? 600 : 400 }}>{vch.creditAmount > 0 ? `₹${vch.creditAmount.toLocaleString()}` : '-'}</td>
                        <td>{vch.paymentMode}</td>
                        <td><span className={`status-badge-admin status-${vch.transactionStatus}`}>{vch.transactionStatus}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn-back-dash" onClick={() => setActiveSubView(null)}>Back to Dashboard</button>
            </div>
          ) : activeSubView === 'reports' ? (
            <ReportsAnalytics shipments={shipments} fetchData={fetchData} />
          ) : (
            // Default Dashboard View
            <>
              {/* Top Greeting Block */}
              <div className="dashboard-greeting-block">
                <h1>Good Morning, Ankit 👋</h1>
                <p>Here's what's happening with your logistics operations today.</p>
              </div>

              {/* KPI Metrics Cards */}
              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-header">
                    <span>Total Shipments</span>
                    <div className="metric-icon icon-blue"><BiPackage size={20} /></div>
                  </div>
                  <div className="metric-value">{metrics.total.toLocaleString()}</div>
                  <div className="metric-trend trend-up"><BiTrendingUp /> +18.2% vs last month</div>
                </div>
                
                <div className="metric-card">
                  <div className="metric-header">
                    <span>Delivered</span>
                    <div className="metric-icon icon-green"><BiCheckCircle size={20} /></div>
                  </div>
                  <div className="metric-value">{metrics.delivered.toLocaleString()}</div>
                  <div className="metric-trend trend-up"><BiTrendingUp /> +15.7% vs last month</div>
                </div>

                <div className="metric-card">
                  <div className="metric-header">
                    <span>In Transit</span>
                    <div className="metric-icon icon-orange"><BiTachometer size={20} /></div>
                  </div>
                  <div className="metric-value">{metrics.inTransit.toLocaleString()}</div>
                  <div className="metric-trend trend-down"><BiTrendingDown /> -5.3% vs last month</div>
                </div>

                <div className="metric-card">
                  <div className="metric-header">
                    <span>Delayed</span>
                    <div className="metric-icon icon-red"><BiTime size={20} /></div>
                  </div>
                  <div className="metric-value">{metrics.delayed}</div>
                  <div className="metric-trend trend-down"><BiTrendingDown /> -12.5% vs last month</div>
                </div>

                <div className="metric-card">
                  <div className="metric-header">
                    <span>Revenue</span>
                    <div className="metric-icon icon-purple"><BiCreditCard size={20} /></div>
                  </div>
                  <div className="metric-value">₹{metrics.revenue}L</div>
                  <div className="metric-trend trend-up"><BiTrendingUp /> +22.4% vs last month</div>
                </div>
              </div>

              {/* Middle Section (Charts, Quick Actions, Tracking input) */}
              <div className="charts-panels-grid">
                {/* Shipment Overview Line Chart */}
                <div className="chart-card">
                  <div className="chart-card-header">
                    <h3 className="chart-title">Shipment Overview</h3>
                    <select className="chart-select-filter">
                      <option>This Month</option>
                      <option>Last Month</option>
                    </select>
                  </div>
                  
                  <div className="chart-legend-top">
                    <span className="legend-item"><span className="bullet green"></span> Delivered</span>
                    <span className="legend-item"><span className="bullet blue"></span> In Transit</span>
                    <span className="legend-item"><span className="bullet red"></span> Delayed</span>
                  </div>

                  <div style={{ width: '100%', height: 260 }}>
                    <ResponsiveContainer>
                      <LineChart data={shipmentOverviewData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Line type="monotone" dataKey="Delivered" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="In Transit" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="Delayed" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Shipments by Status Donut Chart */}
                <div className="chart-card">
                  <h3 className="chart-title">Shipments by Status</h3>
                  <div className="donut-chart-container" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    <div style={{ width: '55%', height: 200, position: 'relative' }}>
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie
                            data={statusPieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {statusPieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      
                      <div className="pie-center-label">
                        <span className="pie-number">79%</span>
                        <span className="pie-label">Success</span>
                      </div>
                    </div>
                    
                    <div className="donut-legend-right" style={{ width: '45%' }}>
                      {statusPieData.map((item, idx) => (
                        <div key={idx} className="donut-legend-row">
                          <span className="bullet" style={{ backgroundColor: item.color }}></span>
                          <span className="name">{item.name}</span>
                          <span className="percent">{item.percent}%</span>
                          <span className="count">({item.value})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Widgets */}
                <div className="widgets-column-wrap">
                  {/* Quick Actions */}
                  <div className="widget-card quick-actions-widget">
                    <h3>Quick Actions</h3>
                    <div className="quick-actions-grid">
                      <button className="action-button-square" onClick={handleAddShipment}>
                        <div className="icon-wrap blue"><BiPlus size={22} /></div>
                        <span>Create Shipment</span>
                      </button>
                      <button className="action-button-square" onClick={() => document.getElementById('track-input-widget')?.focus()}>
                        <div className="icon-wrap green"><BiSearch size={22} /></div>
                        <span>Track Shipment</span>
                      </button>
                      <button className="action-button-square" onClick={() => setShowCustomerModal(true)}>
                        <div className="icon-wrap purple"><BiUserPlus size={22} /></div>
                        <span>Add Customer</span>
                      </button>
                    </div>
                  </div>

                  {/* Track Your Shipment Input */}
                  <div className="widget-card tracking-search-widget">
                    <h3>Track Your Shipment</h3>
                    <div className="tracking-form-inner">
                      <input 
                        id="track-input-widget"
                        type="text" 
                        placeholder="Enter Tracking ID (e.g. LTX123456789IN)" 
                        value={trackingInput}
                        onChange={(e) => setTrackingInput(e.target.value)}
                      />
                      <button className="btn-track-now" onClick={() => handleTrackNow(trackingInput)}>
                        Track Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section (Shipments List + Notifications Sidebar) */}
              <div className="table-notifications-grid">
                {/* Recent Shipments Table */}
                <div className="table-card" id="recent-table">
                  <div className="table-header">
                    <h3>Recent Shipments</h3>
                    <button className="btn-view-all" onClick={() => alert("Showing all database records.")}>View All</button>
                  </div>
                  
                  {loading ? (
                    <div className="loading-spinner-wrap">Loading shipments from database...</div>
                  ) : (
                    <div className="table-responsive-wrapper">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Tracking ID</th>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Origin → Destination</th>
                            <th>Status</th>
                            <th>ETA</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredShipments.map(s => {
                            const originCity = s.currentLocation ? s.currentLocation.split(',')[0] : 'Origin';
                            const destCity = s.destination ? s.destination.split(',')[0] : 'Dest';
                            const customerName = s.senderName || 'Walk-in Client';

                            return (
                              <tr key={s.id}>
                                <td>
                                  <span className="tracking-id-link" onClick={() => handleTrackNow(s.trackingNumber)}>
                                    {s.trackingNumber}
                                  </span>
                                </td>
                                <td>{s.orderNumber || 'ORD-TBD'}</td>
                                <td>{customerName}</td>
                                <td>{originCity} → {destCity}</td>
                                <td>
                                  <span className={`status-badge-admin status-${s.status.replace(/\s+/g, '-')}`}>
                                    {s.status}
                                  </span>
                                </td>
                                <td>{s.estimatedDeliveryDate !== 'TBD' ? s.estimatedDeliveryDate : 'TBD'}</td>
                                <td>
                                  <div className="table-row-actions">
                                    <button className="btn-table-track" onClick={() => handleTrackNow(s.trackingNumber)}>
                                      Track <BiChevronDown />
                                    </button>
                                    <button className="btn-icon-circle edit" onClick={() => handleEdit(s)} title="Edit Shipment">
                                      <BiEdit />
                                    </button>
                                    <button className="btn-icon-circle delete" onClick={() => handleDelete(s.id)} title="Delete Shipment">
                                      <BiTrash />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredShipments.length === 0 && (
                            <tr>
                              <td colSpan="7" style={{ textAlign: 'center', padding: '30px' }}>No shipments matching query.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Notifications Widget */}
                <div className="widget-card notifications-sidebar-widget">
                  <div className="widget-header">
                    <h3>Notifications</h3>
                    <span className="view-all-link" onClick={() => alert("Showing all audit logs.")}>View All</span>
                  </div>
                  
                  <div className="notifications-list-inner">
                    {notifications.slice(0, 5).map((n) => {
                      let icon = <BiInfoCircle className="notif-icon info" />;
                      if (n.type === 'success') icon = <BiCheckCircle className="notif-icon success" style={{ color: '#10b981' }} />;
                      if (n.type === 'warning') icon = <BiError className="notif-icon warning" style={{ color: '#f59e0b' }} />;
                      if (n.type === 'invoice') icon = <BiReceipt className="notif-icon invoice" style={{ color: '#8b5cf6' }} />;
                      if (n.type === 'info') icon = <BiTachometer className="notif-icon info" style={{ color: '#2563eb' }} />;

                      return (
                        <div key={n.id || Math.random()} className="notification-item-row">
                          {icon}
                          <div className="notif-message-time">
                            <p className="notif-msg">{n.message}</p>
                            <span className="notif-time">{n.time || '10m ago'}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Footer Section (Business at a glance + grow promo) */}
              <div className="footer-widgets-row">
                <div className="widget-card business-at-glance-widget">
                  <h3>Business at a Glance</h3>
                  <div className="glance-grid-row">
                    <div className="glance-stat-col" onClick={() => setActiveSubView('customers')}>
                      <span className="label">Customers</span>
                      <strong className="value">{532 + (customers.length > 3 ? customers.length - 3 : 0)}</strong>
                      <span className="trend positive">+21 this month</span>
                    </div>
                    <div className="glance-stat-col" onClick={() => alert("Operational across India hubs.")}>
                      <span className="label">Locations</span>
                      <strong className="value">28</strong>
                      <span className="trend">Across India</span>
                    </div>
                    <div className="glance-stat-col" onClick={() => setActiveSubView('fleet')}>
                      <span className="label">Fleet Vehicles</span>
                      <strong className="value">{156 + (fleet.length > 5 ? fleet.length - 5 : 0)}</strong>
                      <span className="trend positive">Active</span>
                    </div>
                    <div className="glance-stat-col" onClick={() => setActiveSubView('warehouses')}>
                      <span className="label">Warehouses</span>
                      <strong className="value">12</strong>
                      <span className="trend positive">Operational</span>
                    </div>
                    <div className="glance-stat-col" onClick={() => alert("Partner networks connected.")}>
                      <span className="label">Delivery Partners</span>
                      <strong className="value">320</strong>
                      <span className="trend positive">Active</span>
                    </div>
                  </div>
                </div>

                <div className="grow-business-purple-promo-card">
                  <div className="promo-inner-content">
                    <h3>Grow Your Logistics Business</h3>
                    <p>Upgrade to Premium plan and unlock advanced features, analytics & priority support.</p>
                    <button className="btn-upgrade-now" onClick={() => setShowUpgradeModal(true)}>
                      Upgrade Now →
                    </button>
                  </div>
                  <div className="promo-graphic-wrap">
                    <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="10" y="30" width="80" height="50" rx="6" fill="#ffffff" fillOpacity="0.15" />
                      <rect x="70" y="40" width="40" height="40" rx="4" fill="#ffffff" fillOpacity="0.25" />
                      <circle cx="35" cy="80" r="10" fill="#ffffff" />
                      <circle cx="90" cy="80" r="10" fill="#ffffff" />
                      <rect x="15" y="45" width="20" height="15" fill="#ffffff" fillOpacity="0.4" />
                      <rect x="40" y="45" width="20" height="15" fill="#ffffff" fillOpacity="0.4" />
                    </svg>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </main>

      {/* Register Vehicle Modal */}
      {showVehicleModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '480px' }}>
            <div className="admin-modal-header">
              <h3>🚛 Register New Fleet Vehicle</h3>
              <button className="btn-icon-close" onClick={() => setShowVehicleModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddVehicle}>
              <div className="admin-form-group">
                <label>Vehicle Number</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  value={vehicleFormData.vehicleNo}
                  onChange={(e) => setVehicleFormData(prev => ({ ...prev, vehicleNo: e.target.value }))}
                  placeholder="e.g. BR01DB9895"
                  required
                />
              </div>

              <div className="modal-two-columns">
                <div className="admin-form-group">
                  <label>Vehicle Type / Model</label>
                  <select 
                    className="admin-form-input"
                    value={vehicleFormData.type}
                    onChange={(e) => setVehicleFormData(prev => ({ ...prev, type: e.target.value }))}
                  >
                    <option value="Tata 407">Tata 407</option>
                    <option value="Ashok Leyland">Ashok Leyland</option>
                    <option value="Tata 1109">Tata 1109</option>
                    <option value="Eicher Pro 2049">Eicher Pro 2049</option>
                    <option value="BharatBenz 1617">BharatBenz 1617</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Operational Status</label>
                  <select 
                    className="admin-form-input"
                    value={vehicleFormData.status}
                    onChange={(e) => setVehicleFormData(prev => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="Moving">Moving</option>
                    <option value="Idle">Idle</option>
                    <option value="Stopped">Stopped</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Assign Driver</label>
                <select 
                  className="admin-form-input"
                  value={vehicleFormData.driver}
                  onChange={(e) => setVehicleFormData(prev => ({ ...prev, driver: e.target.value }))}
                  required
                >
                  <option value="">-- Select Driver --</option>
                  {drivers.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="modal-two-columns">
                <div className="admin-form-group">
                  <label>Fuel Level (%)</label>
                  <input 
                    type="number" 
                    className="admin-form-input"
                    value={vehicleFormData.fuelLevel}
                    onChange={(e) => setVehicleFormData(prev => ({ ...prev, fuelLevel: e.target.value }))}
                    min="1" max="100"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Total Distance (km)</label>
                  <input 
                    type="number" 
                    className="admin-form-input"
                    value={vehicleFormData.totalDistanceKm}
                    onChange={(e) => setVehicleFormData(prev => ({ ...prev, totalDistanceKm: e.target.value }))}
                    placeholder="e.g. 4500"
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowVehicleModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Confirm Register</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Register Driver Modal */}
      {showDriverModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '420px' }}>
            <div className="admin-modal-header">
              <h3>👤 Register Commercial Driver</h3>
              <button className="btn-icon-close" onClick={() => setShowDriverModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddDriver}>
              <div className="admin-form-group">
                <label>Driver Full Name</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  value={driverFormData.name}
                  onChange={(e) => setDriverFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Satish Kumar"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Commercial Driving License (CDL)</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  value={driverFormData.license}
                  onChange={(e) => setDriverFormData(prev => ({ ...prev, license: e.target.value }))}
                  placeholder="e.g. DL-992013"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Phone Number</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  value={driverFormData.phone}
                  onChange={(e) => setDriverFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="e.g. +91 99999 55555"
                />
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowDriverModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Register Driver</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Plan Trip Modal */}
      {showTripModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '450px' }}>
            <div className="admin-modal-header">
              <h3>🗺️ Plan Logistics Trip</h3>
              <button className="btn-icon-close" onClick={() => setShowTripModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            
            <form onSubmit={handlePlanTrip}>
              <div className="admin-form-group">
                <label>Select Fleet Vehicle</label>
                <select 
                  className="admin-form-input"
                  value={tripFormData.vehicle}
                  onChange={(e) => setTripFormData(prev => ({ ...prev, vehicle: e.target.value }))}
                  required
                >
                  <option value="">-- Select Vehicle --</option>
                  {fleet.map(v => (
                    <option key={v.id} value={v.vehicleNo}>{v.vehicleNo} ({v.type})</option>
                  ))}
                </select>
              </div>

              <div className="admin-form-group">
                <label>Cargo Shipping Route</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  value={tripFormData.route}
                  onChange={(e) => setTripFormData(prev => ({ ...prev, route: e.target.value }))}
                  placeholder="e.g. Jaipur → Delhi"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Start Dispatch Time</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  value={tripFormData.startTime}
                  onChange={(e) => setTripFormData(prev => ({ ...prev, startTime: e.target.value }))}
                  placeholder="e.g. May 21, 10:00 AM"
                />
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowTripModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Launch Route Trip</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create/Edit Shipment Modal */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in">
            <div className="admin-modal-header">
              <h3>{isEditing ? '✏️ Edit Shipment' : '📦 Create New Shipment'}</h3>
              <button className="btn-icon-close" onClick={() => setShowModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="admin-form-group">
                <label>Tracking Number</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  name="trackingNumber"
                  value={formData.trackingNumber || ''} 
                  onChange={handleFormChange}
                  placeholder="Leave blank to auto-generate"
                  disabled={isEditing}
                />
              </div>

              <div className="modal-two-columns">
                <div className="admin-form-group">
                  <label>Sender / Customer Name</label>
                  <input 
                    type="text" 
                    className="admin-form-input" 
                    name="senderName"
                    value={formData.senderName || ''} 
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Receiver Name</label>
                  <input 
                    type="text" 
                    className="admin-form-input" 
                    name="receiverName"
                    value={formData.receiverName || ''} 
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Destination City</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  name="destination"
                  value={formData.destination || ''} 
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="modal-two-columns">
                <div className="admin-form-group">
                  <label>Service Type</label>
                  <select 
                    className="admin-form-input" 
                    name="serviceType"
                    value={formData.serviceType || 'Standard Ground'} 
                    onChange={handleFormChange}
                  >
                    <option value="Standard Ground">Standard Ground</option>
                    <option value="Express Air">Express Air</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Status</label>
                  <select 
                    className="admin-form-input" 
                    name="status"
                    value={formData.status || 'Pending'} 
                    onChange={handleFormChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Delayed">Delayed</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Package Weight (kg)</label>
                <input 
                  type="text" 
                  className="admin-form-input" 
                  name="weight"
                  value={formData.weight || ''} 
                  onChange={handleFormChange}
                />
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">{isEditing ? 'Save Changes' : 'Confirm & Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bulk Upload Modal */}
      {showBulkModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '650px' }}>
            <div className="admin-modal-header">
              <h3>☁️ Bulk Upload Cargo Shipments</h3>
              <button className="btn-icon-close" onClick={() => setShowBulkModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            
            <textarea
              className="bulk-textarea-box"
              style={{ width: '100%', height: '220px', padding: '10px', fontFamily: 'monospace', fontSize: '0.85rem', backgroundColor: '#f1f5f9', border: '1px solid var(--border-color)', borderRadius: '6px', outline: 'none' }}
              placeholder="Paste JSON manifest array here..."
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
            />

            <div className="admin-modal-footer">
              <button type="button" className="btn-cancel" onClick={() => setShowBulkModal(false)}>Cancel</button>
              <button type="button" className="btn-save" onClick={() => alert("JSON parsed successfully")}>Confirm Bulk Upload</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {showCustomerModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '450px' }}>
            <div className="admin-modal-header">
              <h3>👤 Register New Customer</h3>
              <button className="btn-icon-close" onClick={() => setShowCustomerModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            <form onSubmit={handleAddCustomer}>
              <div className="admin-form-group">
                <label>Customer Name</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={customerFormData.name}
                  onChange={(e) => setCustomerFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="admin-form-input"
                  value={customerFormData.email}
                  onChange={(e) => setCustomerFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowCustomerModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Add Customer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upgrade Premium Modal */}
      {showUpgradeModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '450px', textAlign: 'center' }}>
            <div className="admin-modal-header" style={{ border: 'none' }}>
              <button className="btn-icon-close" style={{ marginLeft: 'auto' }} onClick={() => setShowUpgradeModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            <div style={{ padding: '0 10px 20px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>👑</div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '10px', color: '#0f172a' }}>Upgrade to Premium</h2>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '25px' }}>
                Get access to automated route optimization, driver telemetry, multi-warehouse integrations, and 24/7 dedicated freight support.
              </p>
              <button className="btn-save" style={{ width: '100%', padding: '12px', fontSize: '1rem', borderRadius: '8px' }} onClick={() => setShowUpgradeModal(false)}>
                Activate Pro Subscription
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tracking Details Modal */}
      {showTrackingModal && trackedShipment && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '600px' }}>
            <div className="admin-modal-header">
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>🔍 Shipment Status Tracking</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  AWB: {trackedShipment.trackingNumber} | ID: {trackedShipment.shipmentId}
                </span>
              </div>
              <button className="btn-icon-close" onClick={() => { setShowTrackingModal(false); setTrackedShipment(null); }}>
                <BiX size={24} />
              </button>
            </div>

            <div className="tracking-modal-inner" style={{ padding: '10px 0' }}>
              <div className="tracker-summary-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', padding: '15px', backgroundColor: '#f8fafc', borderRadius: '8px', marginBottom: '20px', border: '1px solid #e2e8f0' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Current Status</span>
                  <span className={`status-badge-admin status-${trackedShipment.status.replace(/\s+/g, '-')}`} style={{ marginTop: '5px' }}>
                    {trackedShipment.status}
                  </span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>ETA</span>
                  <strong style={{ fontSize: '0.95rem', color: '#0f172a', display: 'block', marginTop: '5px' }}>{trackedShipment.estimatedDeliveryDate}</strong>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Route</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                    {trackedShipment.currentLocation.split(',')[0]} → {trackedShipment.destination.split(',')[0]}
                  </span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Weight / Service</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{trackedShipment.weight || '1.2 kg'} / {trackedShipment.serviceType || 'Standard'}</span>
                </div>
              </div>

              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '15px', color: '#0f172a' }}>Journey Timeline</h4>
              
              <div className="tracker-stepper-list" style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingLeft: '10px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '10px', bottom: '10px', left: '19px', width: '2px', backgroundColor: '#e2e8f0', zIndex: 1 }}></div>

                {getTimelineForShipment(trackedShipment).map((step, idx) => {
                  let circleColor = '#cbd5e1';
                  let textColor = '#64748b';
                  let ring = 'none';

                  if (step.status === 'completed') {
                    circleColor = '#10b981';
                    textColor = '#0f172a';
                  } else if (step.status === 'current') {
                    circleColor = '#2563eb';
                    textColor = '#0f172a';
                    ring = '0 0 0 4px rgba(37, 99, 235, 0.2)';
                  }

                  return (
                    <div key={idx} style={{ display: 'flex', gap: '20px', zIndex: 2, position: 'relative' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: circleColor, border: '3px solid #ffffff', boxShadow: ring, flexShrink: 0, marginTop: '2px' }}></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h5 style={{ fontWeight: 700, color: textColor, fontSize: '0.9rem' }}>{step.stage}</h5>
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{step.date} {step.time !== '--' ? `• ${step.time}` : ''}</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                          {step.description} {step.location !== '--' ? `(${step.location})` : ''}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Sub Master Modal */}
      {showSubMasterModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '450px' }}>
            <div className="admin-modal-header">
              <h3>📦 Add {activeMasterTab.charAt(0).toUpperCase() + activeMasterTab.slice(1)} Entry</h3>
              <button className="btn-icon-close" onClick={() => setShowSubMasterModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            <form onSubmit={handleAddSubMaster}>
              
              {activeMasterTab === 'office' && (
                <>
                  <div className="admin-form-group">
                    <label>Office Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.officeName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, officeName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Office Code</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.code || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, code: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>City</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.city || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, city: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Phone Number</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.phone || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, phone: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Status</label>
                    <select className="admin-form-input" value={subMasterFormData.status || 'Active'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, status: e.target.value }))}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}

              {activeMasterTab === 'party' && (
                <>
                  <div className="admin-form-group">
                    <label>Party / Client Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.partyName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, partyName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Client Code</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.clientCode || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, clientCode: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>GST Number</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.gstNumber || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, gstNumber: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Contact Person</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.contactPerson || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, contactPerson: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Status</label>
                    <select className="admin-form-input" value={subMasterFormData.status || 'Active'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, status: e.target.value }))}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}

              {activeMasterTab === 'item' && (
                <>
                  <div className="admin-form-group">
                    <label>Item Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.itemName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, itemName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Category</label>
                    <select className="admin-form-input" value={subMasterFormData.category || 'Electronics'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, category: e.target.value }))}>
                      <option value="Electronics">Electronics</option>
                      <option value="Apparel">Apparel</option>
                      <option value="Chemicals">Chemicals</option>
                      <option value="General">General Cargo</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Package Type</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.packageType || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, packageType: e.target.value }))} placeholder="e.g. Cardboard Box" />
                  </div>
                  <div className="admin-form-group">
                    <label>Default Weight (kg)</label>
                    <input type="number" step="0.1" className="admin-form-input" required value={subMasterFormData.defaultWeight || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, defaultWeight: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Hazard Class</label>
                    <select className="admin-form-input" value={subMasterFormData.hazardClass || 'Non-Hazardous'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, hazardClass: e.target.value }))}>
                      <option value="Non-Hazardous">Non-Hazardous</option>
                      <option value="Flammable Liquid">Flammable Liquid (Class 3)</option>
                      <option value="Toxic Substance">Toxic Substance (Class 6)</option>
                    </select>
                  </div>
                </>
              )}

              {activeMasterTab === 'station' && (
                <>
                  <div className="admin-form-group">
                    <label>Station Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.stationName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, stationName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Station Code</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.code || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, code: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>State</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.state || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, state: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Zone</label>
                    <select className="admin-form-input" value={subMasterFormData.zone || 'North'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, zone: e.target.value }))}>
                      <option value="North">North</option>
                      <option value="South">South</option>
                      <option value="East">East</option>
                      <option value="West">West</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Serviced Pin Codes (comma-separated)</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.deliveryPinCodes || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, deliveryPinCodes: e.target.value }))} />
                  </div>
                </>
              )}

              {activeMasterTab === 'unit' && (
                <>
                  <div className="admin-form-group">
                    <label>Unit Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.unitName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, unitName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Abbreviation</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.abbreviation || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, abbreviation: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Description</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.description || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, description: e.target.value }))} />
                  </div>
                </>
              )}

              {activeMasterTab === 'vehicle' && (
                <>
                  <div className="admin-form-group">
                    <label>Vehicle Plate Number</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.vehicleNo || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, vehicleNo: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Vehicle Type</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.type || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, type: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Assigned Driver</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.driverName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, driverName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Max Payload Capacity (Tons)</label>
                    <input type="number" step="0.1" className="admin-form-input" required value={subMasterFormData.capacityTons || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, capacityTons: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Status</label>
                    <select className="admin-form-input" value={subMasterFormData.status || 'Active'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, status: e.target.value }))}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}

              {activeMasterTab === 'user' && (
                <>
                  <div className="admin-form-group">
                    <label>Full Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.name || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, name: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Role</label>
                    <select className="admin-form-input" value={subMasterFormData.role || 'Hub Supervisor'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, role: e.target.value }))}>
                      <option value="Admin">Admin</option>
                      <option value="Operations Manager">Operations Manager</option>
                      <option value="Hub Supervisor">Hub Supervisor</option>
                      <option value="Courier Agent">Courier Agent</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Email Address</label>
                    <input type="email" className="admin-form-input" required value={subMasterFormData.email || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, email: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Phone Number</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.phone || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, phone: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Status</label>
                    <select className="admin-form-input" value={subMasterFormData.status || 'Active'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, status: e.target.value }))}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}

              {activeMasterTab === 'rate' && (
                <>
                  <div className="admin-form-group">
                    <label>Service Type</label>
                    <select className="admin-form-input" value={subMasterFormData.serviceType || 'Standard Ground'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, serviceType: e.target.value }))}>
                      <option value="Express Air">Express Air</option>
                      <option value="Standard Ground">Standard Ground</option>
                      <option value="Super Saver">Super Saver</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Source Zone</label>
                    <select className="admin-form-input" value={subMasterFormData.sourceZone || 'North'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, sourceZone: e.target.value }))}>
                      <option value="North">North</option>
                      <option value="South">South</option>
                      <option value="East">East</option>
                      <option value="West">West</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Destination Zone</label>
                    <select className="admin-form-input" value={subMasterFormData.destinationZone || 'South'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, destinationZone: e.target.value }))}>
                      <option value="North">North</option>
                      <option value="South">South</option>
                      <option value="East">East</option>
                      <option value="West">West</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Rate (per kg) (₹)</label>
                    <input type="number" step="0.1" className="admin-form-input" required value={subMasterFormData.ratePerKg || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, ratePerKg: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Handling Charge (₹)</label>
                    <input type="number" step="1" className="admin-form-input" required value={subMasterFormData.handlingCharge || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, handlingCharge: e.target.value }))} />
                  </div>
                </>
              )}

              {activeMasterTab === 'franchise' && (
                <>
                  <div className="admin-form-group">
                    <label>Franchise Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.franchiseName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, franchiseName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Franchise Code</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.code || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, code: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Owner Name</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.ownerName || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, ownerName: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>City Location</label>
                    <input type="text" className="admin-form-input" required value={subMasterFormData.city || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, city: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Commission Share Rate (%)</label>
                    <input type="number" step="0.1" className="admin-form-input" required value={subMasterFormData.commissionRate || ''} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, commissionRate: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label>Status</label>
                    <select className="admin-form-input" value={subMasterFormData.status || 'Active'} onChange={(e) => setSubMasterFormData(prev => ({ ...prev, status: e.target.value }))}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}

              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowSubMasterModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Add Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Manager Modal */}
      {showManagerModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '450px' }}>
            <div className="admin-modal-header">
              <h3>👤 Register System Manager</h3>
              <button className="btn-icon-close" onClick={() => setShowManagerModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            <form onSubmit={handleAddManager}>
              <div className="admin-form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={managerFormData.name}
                  onChange={(e) => setManagerFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Designated Role</label>
                <select
                  className="admin-form-input"
                  value={managerFormData.role}
                  onChange={(e) => setManagerFormData(prev => ({ ...prev, role: e.target.value }))}
                >
                  <option value="Operations Director">Operations Director</option>
                  <option value="Logistics Manager">Logistics Manager</option>
                  <option value="Warehouse Supervisor">Warehouse Supervisor</option>
                  <option value="Dispatch Supervisor">Dispatch Supervisor</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="admin-form-input"
                  value={managerFormData.email}
                  onChange={(e) => setManagerFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={managerFormData.phone}
                  onChange={(e) => setManagerFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowManagerModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Register Manager</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Log Voucher Modal */}
      {showVoucherModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content animate-fade-in" style={{ maxWidth: '450px' }}>
            <div className="admin-modal-header">
              <h3>💳 Log Financial Voucher</h3>
              <button className="btn-icon-close" onClick={() => setShowVoucherModal(false)}>
                <BiX size={24} />
              </button>
            </div>
            <form onSubmit={handleAddVoucher}>
              <div className="admin-form-group">
                <label>Voucher Description</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={voucherFormData.description}
                  onChange={(e) => setVoucherFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="e.g. Office supplies / Fuel allowance"
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Cost Category</label>
                <select
                  className="admin-form-input"
                  value={voucherFormData.category}
                  onChange={(e) => setVoucherFormData(prev => ({ ...prev, category: e.target.value }))}
                >
                  <option value="Fuel">Fuel Allowance</option>
                  <option value="Freight">Freight Expense</option>
                  <option value="Warehouse">Warehouse Rent/Ops</option>
                  <option value="Customer Payments">Customer Payments</option>
                  <option value="Admin">Administrative Cost</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Debit Amount (Outflow) (₹)</label>
                <input
                  type="number"
                  className="admin-form-input"
                  value={voucherFormData.debitAmount}
                  onChange={(e) => setVoucherFormData(prev => ({ ...prev, debitAmount: e.target.value }))}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Credit Amount (Inflow) (₹)</label>
                <input
                  type="number"
                  className="admin-form-input"
                  value={voucherFormData.creditAmount}
                  onChange={(e) => setVoucherFormData(prev => ({ ...prev, creditAmount: e.target.value }))}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Payment Mode</label>
                <select
                  className="admin-form-input"
                  value={voucherFormData.paymentMode}
                  onChange={(e) => setVoucherFormData(prev => ({ ...prev, paymentMode: e.target.value }))}
                >
                  <option value="UPI">UPI</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cash">Cash</option>
                  <option value="Corporate Card">Corporate Card</option>
                </select>
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowVoucherModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Log Voucher</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Admin;
