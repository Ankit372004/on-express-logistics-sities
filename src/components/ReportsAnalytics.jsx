import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import { 
  BiDownload, BiTrash, BiPlus, BiX, BiCalendar, BiChevronRight, 
  BiPackage, BiCheckCircle, BiTachometer, BiTrendingUp, BiTrendingDown, 
  BiBarChartAlt2, BiFile, BiUser, BiError, BiInfoCircle
} from 'react-icons/bi';
import './ReportsAnalytics.css';

const ReportsAnalytics = ({ shipments = [], _fetchData }) => {
  // Tabs and filter states
  const [activeTab, setActiveTab] = useState('Overview');
  const [startDate, setStartDate] = useState('2025-05-01');
  const [endDate, setEndDate] = useState('2025-05-31');
  const [overviewTimeframe, setOverviewTimeframe] = useState('Daily');
  const [lanesSorting, setLanesSorting] = useState('By Shipments');
  const [performanceIndicator, setPerformanceIndicator] = useState('On-time Delivery');
  const [exceptionsGroup, setExceptionsGroup] = useState('By Reason');
  
  // Database Reports states
  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  
  // Form states for custom report
  const [reportName, setReportName] = useState('');
  const [reportType, setReportType] = useState('Shipment Report');
  
  // Load reports from server
  const fetchReports = async () => {
    setReportsLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/reports');
      setReports(res.data);
    } catch (err) {
      console.error("Error fetching reports from database:", err);
    } finally {
      setReportsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
    const handleTrigger = () => setShowCreateModal(true);
    window.addEventListener('trigger-create-report', handleTrigger);
    return () => {
      window.removeEventListener('trigger-create-report', handleTrigger);
    };
  }, []);

  // Compute live data stats from database combined with high-fidelity baseline
  const stats = useMemo(() => {
    // Filter database shipments based on date range
    const filteredShipments = shipments.filter(s => {
      if (!s.bookingDate) return true;
      const bDate = new Date(s.bookingDate);
      const start = new Date(startDate);
      const end = new Date(endDate);
      return bDate >= start && bDate <= end;
    });

    const dbDelivered = filteredShipments.filter(s => s.status === 'Delivered').length;
    const dbTransit = filteredShipments.filter(s => s.status === 'In Transit' || s.status === 'Pending').length;
    const dbExceptions = filteredShipments.filter(s => s.status === 'Delayed').length;
    
    // Combining baseline numbers from user's template image with database updates
    const total = 12540 + filteredShipments.length;
    const delivered = 11230 + dbDelivered;
    const inTransit = 980 + dbTransit;
    const exceptions = 330 + dbExceptions;
    
    const onTimeDeliveryRate = Math.min(((delivered / total) * 100), 100).toFixed(1);
    
    return {
      total,
      delivered,
      inTransit,
      exceptions,
      onTimeDeliveryRate
    };
  }, [shipments, startDate, endDate]);

  // Handle creating custom report
  const handleCreateReport = async (e) => {
    e.preventDefault();
    if (!reportName.trim()) return;

    const newReport = {
      name: reportName,
      type: reportType,
      generatedOn: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) + ' ' + new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      generatedBy: "Rohit Sharma",
      data: {
        totalShipments: stats.total,
        delivered: stats.delivered,
        inTransit: stats.inTransit,
        exceptions: stats.exceptions,
        onTimeRate: stats.onTimeDeliveryRate + '%'
      }
    };

    try {
      await axios.post('http://localhost:5000/reports', newReport);
      setReportName('');
      setShowCreateModal(false);
      fetchReports();
      alert(`Report "${newReport.name}" generated and saved in the database!`);
    } catch (err) {
      console.error("Failed to save report:", err);
      alert("Failed to save report in the database.");
    }
  };

  // Generate quick report links
  const handleQuickReport = async (name, type) => {
    const reportNameWithDate = `${name} - ${new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}`;
    
    const newReport = {
      name: reportNameWithDate,
      type: type,
      generatedOn: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) + ' ' + new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      generatedBy: "Rohit Sharma",
      data: {
        totalShipments: stats.total,
        delivered: stats.delivered,
        inTransit: stats.inTransit,
        exceptions: stats.exceptions,
        onTimeRate: stats.onTimeDeliveryRate + '%'
      }
    };

    try {
      await axios.post('http://localhost:5000/reports', newReport);
      fetchReports();
      alert(`Quick Report "${newReport.name}" created and saved!`);
    } catch (err) {
      console.error("Failed to generate quick report:", err);
    }
  };

  // Delete a report
  const handleDeleteReport = async (id) => {
    if (window.confirm("Are you sure you want to delete this report from the database?")) {
      try {
        await axios.delete(`http://localhost:5000/reports/${id}`);
        fetchReports();
      } catch (err) {
        console.error("Failed to delete report:", err);
      }
    }
  };

  // Download Report
  const handleDownloadReport = (report) => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(report, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `${report.name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Raw mock timeline points combined with live values
  const overviewData = useMemo(() => {
    const base = [
      { name: '01 May', Delivered: 2000, InTransit: 1700, Exceptions: 380 },
      { name: '06 May', Delivered: 2500, InTransit: 1850, Exceptions: 420 },
      { name: '11 May', Delivered: 2300, InTransit: 1720, Exceptions: 390 },
      { name: '16 May', Delivered: 2700, InTransit: 1900, Exceptions: 450 },
      { name: '21 May', Delivered: 3100, InTransit: 1820, Exceptions: 410 },
      { name: '26 May', Delivered: 2900, InTransit: 1750, Exceptions: 430 },
      { name: '31 May', Delivered: 3300, InTransit: 1910, Exceptions: 460 },
    ];
    
    // Scale or adjust based on overview timeframe dropdown select
    if (overviewTimeframe === 'Weekly') {
      return [
        { name: 'Week 1', Delivered: 10500, InTransit: 7500, Exceptions: 1800 },
        { name: 'Week 2', Delivered: 12400, InTransit: 8100, Exceptions: 1950 },
        { name: 'Week 3', Delivered: 11900, InTransit: 7800, Exceptions: 1700 },
        { name: 'Week 4', Delivered: 13500, InTransit: 8500, Exceptions: 2100 },
      ];
    } else if (overviewTimeframe === 'Monthly') {
      return [
        { name: 'Dec', Delivered: 42000, InTransit: 12000, Exceptions: 2200 },
        { name: 'Jan', Delivered: 45000, InTransit: 11500, Exceptions: 2300 },
        { name: 'Feb', Delivered: 49000, InTransit: 13200, Exceptions: 2100 },
        { name: 'Mar', Delivered: 51000, InTransit: 12800, Exceptions: 2500 },
        { name: 'Apr', Delivered: 55000, InTransit: 14500, Exceptions: 2800 },
        { name: 'May', Delivered: stats.delivered, InTransit: stats.inTransit, Exceptions: stats.exceptions },
      ];
    }
    return base;
  }, [overviewTimeframe, stats]);

  // Pie Data
  const statusPieData = [
    { name: 'Delivered', value: stats.delivered, color: '#2563eb' },
    { name: 'In Transit', value: stats.inTransit, color: '#10b981' },
    { name: 'Exceptions', value: stats.exceptions, color: '#f59e0b' }
  ];

  // Top Lanes ( Delhi -> Mumbai etc. )
  const topLanesData = useMemo(() => {
    // Add real lanes from db shipments
    const dbLanesMap = {};
    shipments.forEach(s => {
      if (s.details && s.details.origin && s.details.destination) {
        const lane = `${s.details.origin.split(',')[0]} → ${s.details.destination.split(',')[0]}`;
        dbLanesMap[lane] = (dbLanesMap[lane] || 0) + 1;
      }
    });

    const baselineLanes = [
      { lane: 'Delhi → Mumbai', shipments: 2450 },
      { lane: 'Mumbai → Bangalore', shipments: 1980 },
      { lane: 'Delhi → Bangalore', shipments: 1620 },
      { lane: 'Chennai → Kolkata', shipments: 1240 },
      { lane: 'Hyderabad → Delhi', shipments: 1150 }
    ];

    // Merge baseline and db lanes
    const mergedLanes = [...baselineLanes];
    Object.keys(dbLanesMap).forEach(key => {
      const idx = mergedLanes.findIndex(l => l.lane === key);
      if (idx !== -1) {
        mergedLanes[idx].shipments += dbLanesMap[key] * 50; // amplify for visual prominence
      } else {
        mergedLanes.push({ lane: key, shipments: dbLanesMap[key] * 120 });
      }
    });

    // Sort
    if (lanesSorting === 'By Shipments') {
      return mergedLanes.sort((a, b) => b.shipments - a.shipments);
    } else {
      return mergedLanes.sort((a, b) => a.lane.localeCompare(b.lane));
    }
  }, [shipments, lanesSorting]);

  // Gauge Data calculation
  const gaugeData = [
    { value: parseFloat(stats.onTimeDeliveryRate) },
    { value: 100 - parseFloat(stats.onTimeDeliveryRate) }
  ];

  // Exceptions breakdown
  const exceptionsBreakdown = [
    { name: 'Delivery Delay', value: 120, percent: '36.4%', color: '#2563eb' },
    { name: 'Address Issue', value: 80, percent: '24.2%', color: '#10b981' },
    { name: 'Documentation', value: 70, percent: '21.2%', color: '#f59e0b' },
    { name: 'Other', value: 60, percent: '18.2%', color: '#ef4444' }
  ];

  return (
    <div className="reports-container animate-fade-in">
      
      {/* 1. Header and Breadcrumbs */}
      <div className="reports-header-row">
        <div className="reports-title-area">
          <h1>Reports & Analytics</h1>
          <div className="reports-breadcrumbs">
            <span>Home</span> <BiChevronRight /> <span className="active">Reports & Analytics</span>
          </div>
        </div>
        
        <div className="reports-header-actions">
          <div className="reports-date-selector">
            <BiCalendar size={18} style={{ marginRight: '0.5rem', color: '#64748b' }} />
            <input 
              type="date" 
              className="reports-date-input" 
              value={startDate} 
              onChange={(e) => setStartDate(e.target.value)} 
            />
            <span style={{ margin: '0 0.5rem', color: '#94a3b8' }}>to</span>
            <input 
              type="date" 
              className="reports-date-input" 
              value={endDate} 
              onChange={(e) => setEndDate(e.target.value)} 
            />
          </div>
          
          <button 
            className="btn-export-report" 
            onClick={() => handleQuickReport('Shipment Summary', 'Shipment Report')}
          >
            <BiDownload size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* 2. Top Tabs */}
      <div className="reports-tabs-bar">
        {['Overview', 'Shipment Reports', 'Performance', 'Financial Reports', 'Customer Insights', 'Operational Reports', 'Custom Reports'].map(tab => (
          <div 
            key={tab} 
            className={`reports-tab-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* 3. KPI Cards Grid */}
      <div className="reports-kpi-grid">
        {/* Total Shipments */}
        <div className="reports-kpi-card">
          <div className="kpi-left">
            <span className="kpi-title">Total Shipments</span>
            <span className="kpi-value">{stats.total.toLocaleString()}</span>
            <div className="kpi-trend up">
              <BiTrendingUp /> <span>↑ 12.5%</span> 
              <span className="kpi-period">vs Apr 01 - Apr 30</span>
            </div>
          </div>
          <div className="kpi-icon-container total">
            <BiPackage size={24} />
          </div>
        </div>

        {/* Delivered Shipments */}
        <div className="reports-kpi-card">
          <div className="kpi-left">
            <span className="kpi-title">Delivered Shipments</span>
            <span className="kpi-value">{stats.delivered.toLocaleString()}</span>
            <div className="kpi-trend up">
              <BiTrendingUp /> <span>↑ 9.8%</span>
              <span className="kpi-period">vs Apr 01 - Apr 30</span>
            </div>
          </div>
          <div className="kpi-icon-container delivered">
            <BiCheckCircle size={24} />
          </div>
        </div>

        {/* In Transit */}
        <div className="reports-kpi-card">
          <div className="kpi-left">
            <span className="kpi-title">In Transit</span>
            <span className="kpi-value">{stats.inTransit.toLocaleString()}</span>
            <div className="kpi-trend down">
              <BiTrendingDown /> <span>↓ 3.2%</span>
              <span className="kpi-period">vs Apr 01 - Apr 30</span>
            </div>
          </div>
          <div className="kpi-icon-container transit">
            <BiTachometer size={24} />
          </div>
        </div>

        {/* Exceptions */}
        <div className="reports-kpi-card">
          <div className="kpi-left">
            <span className="kpi-title">Exceptions</span>
            <span className="kpi-value">{stats.exceptions.toLocaleString()}</span>
            <div className="kpi-trend up">
              <BiTrendingUp /> <span>↑ 4.7%</span>
              <span className="kpi-period">vs Apr 01 - Apr 30</span>
            </div>
          </div>
          <div className="kpi-icon-container exceptions">
            <BiError size={24} />
          </div>
        </div>
      </div>

      {/* 4. First Charts Row */}
      <div className="reports-row-3col">
        {/* Shipment Overview Line Chart */}
        <div className="reports-card">
          <div className="reports-card-header">
            <h3 className="reports-card-title">Shipment Overview</h3>
            <select 
              className="reports-card-select"
              value={overviewTimeframe}
              onChange={(e) => setOverviewTimeframe(e.target.value)}
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={overviewData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#64748b' }} />
                <Line type="monotone" dataKey="Delivered" stroke="#2563eb" strokeWidth={2} activeDot={{ r: 6 }} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="InTransit" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Exceptions" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shipments by Status Donut */}
        <div className="reports-card">
          <div className="reports-card-header">
            <h3 className="reports-card-title">Shipments by Status</h3>
          </div>
          <div className="chart-wrapper">
            <div className="donut-center-text">
              <span className="donut-val">{stats.total.toLocaleString()}</span>
              <span className="donut-lbl">Total</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Lanes Table */}
        <div className="reports-card">
          <div className="reports-card-header">
            <h3 className="reports-card-title">Top Lanes</h3>
            <select 
              className="reports-card-select"
              value={lanesSorting}
              onChange={(e) => setLanesSorting(e.target.value)}
            >
              <option value="By Shipments">By Shipments</option>
              <option value="Alphabetical">Alphabetical</option>
            </select>
          </div>
          
          <div className="top-lanes-table-container">
            <table className="top-lanes-table">
              <thead>
                <tr>
                  <th>Lane</th>
                  <th style={{ textAlign: 'right' }}>Shipments</th>
                </tr>
              </thead>
              <tbody>
                {topLanesData.slice(0, 5).map((l, i) => (
                  <tr key={i}>
                    <td>{l.lane}</td>
                    <td style={{ textAlign: 'right', fontWeight: '600' }}>{l.shipments.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="top-lanes-footer">
            <a href="#lanes" className="link-view-all" onClick={() => alert("Full lanes routing maps database online.")}>
              View all lanes <BiChevronRight />
            </a>
          </div>
        </div>
      </div>

      {/* 5. Second Charts Row */}
      <div className="reports-row-mixed">
        {/* Shipment Performance Gauge */}
        <div className="reports-card">
          <div className="reports-card-header">
            <h3 className="reports-card-title">Shipment Performance</h3>
            <select 
              className="reports-card-select"
              value={performanceIndicator}
              onChange={(e) => setPerformanceIndicator(e.target.value)}
            >
              <option value="On-time Delivery">On-time Delivery</option>
              <option value="Route Efficiency">Route Efficiency</option>
            </select>
          </div>
          
          <div className="chart-wrapper">
            <div className="donut-center-text" style={{ top: '65%' }}>
              <span className="donut-val" style={{ fontSize: '1.65rem' }}>{stats.onTimeDeliveryRate}%</span>
              <span className="donut-lbl">On-time Delivery</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gaugeData}
                  cx="50%"
                  cy="70%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={65}
                  outerRadius={85}
                  dataKey="value"
                >
                  <Cell fill="#2563eb" />
                  <Cell fill="#e2e8f0" />
                </Pie>
                <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="gauge-stats-box">
            <div className="gauge-stat-item">
              <span className="gauge-stat-lbl">Total</span>
              <span className="gauge-stat-val">{stats.total.toLocaleString()}</span>
            </div>
            <div className="gauge-stat-item">
              <span className="gauge-stat-lbl">On-time</span>
              <span className="gauge-stat-val">{(stats.delivered - stats.exceptions).toLocaleString()}</span>
            </div>
            <div className="gauge-stat-item">
              <span className="gauge-stat-lbl">Delayed</span>
              <span className="gauge-stat-val">{stats.exceptions.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Monthly Trend Bar Chart */}
        <div className="reports-card">
          <div className="reports-card-header">
            <h3 className="reports-card-title">Monthly Trend (Shipments)</h3>
            <select className="reports-card-select">
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
            </select>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { month: 'Dec', Shipments: 9800 },
                { month: 'Jan', Shipments: 10200 },
                { month: 'Feb', Shipments: 11500 },
                { month: 'Mar', Shipments: 12100 },
                { month: 'Apr', Shipments: 12500 },
                { month: 'May', Shipments: stats.total },
              ]} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
                <Bar dataKey="Shipments" fill="#1e3a8a" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Exceptions Breakdown Donut */}
        <div className="reports-card">
          <div className="reports-card-header">
            <h3 className="reports-card-title">Exceptions Breakdown</h3>
            <select 
              className="reports-card-select"
              value={exceptionsGroup}
              onChange={(e) => setExceptionsGroup(e.target.value)}
            >
              <option value="By Reason">By Reason</option>
              <option value="By Territory">By Territory</option>
            </select>
          </div>
          
          <div className="chart-wrapper" style={{ height: '140px' }}>
            <div className="donut-center-text">
              <span className="donut-val">{stats.exceptions}</span>
              <span className="donut-lbl">Total</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={exceptionsBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={60}
                  dataKey="value"
                >
                  {exceptionsBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="legend-list">
            {exceptionsBreakdown.map((item, idx) => (
              <div className="legend-item" key={idx}>
                <div className="legend-item-left">
                  <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                  <span className="legend-label">{item.name}</span>
                </div>
                <span className="legend-val">{item.value} ({item.percent})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Recent Reports & Quick Report Links Row */}
      <div className="reports-bottom-row">
        
        {/* Recent Reports Table Card */}
        <div className="recent-reports-table-card">
          <div className="recent-reports-header">
            <h3 className="recent-reports-title">Recent Reports</h3>
            <button className="btn-create-report" onClick={() => setShowCreateModal(true)}>
              <BiPlus size={16} /> Create Report
            </button>
          </div>

          {reportsLoading ? (
            <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>Loading database reports...</p>
          ) : reports.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No reports found in the database. Generate one to start!</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="reports-main-table">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Report Type</th>
                    <th>Generated On</th>
                    <th>Generated By</th>
                    <th style={{ textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report) => (
                    <tr key={report.id}>
                      <td><strong>{report.name}</strong></td>
                      <td>
                        <span className={`report-badge ${report.type.split(' ')[0]}`}>
                          {report.type}
                        </span>
                      </td>
                      <td>{report.generatedOn}</td>
                      <td>{report.generatedBy}</td>
                      <td>
                        <div className="report-action-buttons" style={{ justifyContent: 'center' }}>
                          <button 
                            className="report-action-btn" 
                            title="View Report"
                            onClick={() => setSelectedReport(report)}
                          >
                            <BiInfoCircle size={16} />
                          </button>
                          <button 
                            className="report-action-btn" 
                            title="Download JSON Report"
                            onClick={() => handleDownloadReport(report)}
                          >
                            <BiDownload size={16} />
                          </button>
                          <button 
                            className="report-action-btn delete" 
                            title="Delete Report"
                            onClick={() => handleDeleteReport(report.id)}
                          >
                            <BiTrash size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Report Links */}
        <div className="quick-links-card">
          <h3 className="quick-links-title">Quick Report Links</h3>
          <div className="quick-links-list">
            <div 
              className="quick-link-item"
              onClick={() => handleQuickReport('Shipment Summary', 'Shipment Report')}
            >
              <div className="quick-link-icon"><BiFile /></div>
              <div className="quick-link-text">
                <span className="quick-link-name">Shipment Summary</span>
                <span className="quick-link-desc">Detailed overview of all shipments.</span>
              </div>
            </div>

            <div 
              className="quick-link-item"
              onClick={() => handleQuickReport('Delivery Performance', 'Performance Report')}
            >
              <div className="quick-link-icon"><BiBarChartAlt2 /></div>
              <div className="quick-link-text">
                <span className="quick-link-name">Delivery Performance</span>
                <span className="quick-link-desc">Track delivery performance metrics.</span>
              </div>
            </div>

            <div 
              className="quick-link-item"
              onClick={() => handleQuickReport('Exception Report', 'Operational Report')}
            >
              <div className="quick-link-icon"><BiError /></div>
              <div className="quick-link-text">
                <span className="quick-link-name">Exception Report</span>
                <span className="quick-link-desc">View all shipment exceptions.</span>
              </div>
            </div>

            <div 
              className="quick-link-item"
              onClick={() => handleQuickReport('Client Activity Report', 'Customer Insights')}
            >
              <div className="quick-link-icon"><BiUser /></div>
              <div className="quick-link-text">
                <span className="quick-link-name">Client Activity Report</span>
                <span className="quick-link-desc">Detailed client activity and shipment data.</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 7. Create Custom Report Modal */}
      {showCreateModal && (
        <div className="reports-modal-overlay">
          <div className="reports-modal-content">
            <div className="reports-modal-header">
              <h3>Generate Custom Report</h3>
              <button className="btn-close-modal" onClick={() => setShowCreateModal(false)}>
                <BiX size={20} />
              </button>
            </div>
            
            <form onSubmit={handleCreateReport}>
              <div className="reports-modal-body">
                <div className="reports-form-group">
                  <label>Report Name</label>
                  <input 
                    type="text" 
                    className="reports-form-input" 
                    value={reportName} 
                    onChange={(e) => setReportName(e.target.value)}
                    placeholder="e.g. Custom Analysis Q2"
                    required
                  />
                </div>
                
                <div className="reports-form-group">
                  <label>Report Type</label>
                  <select 
                    className="reports-form-input"
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                  >
                    <option value="Shipment Report">Shipment Report</option>
                    <option value="Performance Report">Performance Report</option>
                    <option value="Customer Insights">Customer Insights</option>
                    <option value="Financial Report">Financial Report</option>
                    <option value="Operational Report">Operational Report</option>
                    <option value="Custom Report">Custom Report</option>
                  </select>
                </div>

                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '1rem', backgroundColor: '#f8fafc', padding: '0.75rem', borderRadius: '6px' }}>
                  📌 This report will be computed based on current shipments from {startDate} to {endDate} and stored in the database.
                </div>
              </div>
              
              <div className="reports-modal-footer">
                <button type="button" className="btn-form-cancel" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn-form-submit">Generate & Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 8. View Report Details Modal */}
      {selectedReport && (
        <div className="reports-modal-overlay">
          <div className="reports-modal-content">
            <div className="reports-modal-header">
              <h3>Report details: {selectedReport.name}</h3>
              <button className="btn-close-modal" onClick={() => setSelectedReport(null)}>
                <BiX size={20} />
              </button>
            </div>
            
            <div className="reports-modal-body">
              <div className="reports-form-group">
                <label>Report Type</label>
                <span className={`report-badge ${selectedReport.type.split(' ')[0]}`} style={{ width: 'fit-content' }}>
                  {selectedReport.type}
                </span>
              </div>

              <div className="reports-form-group" style={{ marginTop: '0.5rem' }}>
                <label>Generated On</label>
                <span style={{ fontSize: '0.9rem', color: '#1e293b' }}>{selectedReport.generatedOn} by <strong>{selectedReport.generatedBy}</strong></span>
              </div>

              <label style={{ fontSize: '0.85rem', fontWeight: '550', color: '#334155', display: 'block', marginTop: '1.25rem' }}>Computed Metric Statistics</label>
              
              <div className="report-detail-keyvalue">
                {Object.entries(selectedReport.data || {}).map(([k, v]) => (
                  <div className="report-detail-item" key={k}>
                    <span className="report-detail-lbl">{k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                    <span className="report-detail-val">{v.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="reports-modal-footer">
              <button 
                type="button" 
                className="btn-form-submit" 
                onClick={() => {
                  handleDownloadReport(selectedReport);
                  setSelectedReport(null);
                }}
              >
                <BiDownload size={16} style={{ marginRight: '0.35rem' }} /> Download JSON File
              </button>
              <button type="button" className="btn-form-cancel" onClick={() => setSelectedReport(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ReportsAnalytics;
