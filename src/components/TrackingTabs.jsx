import React from 'react';
import { FaBarcode, FaHashtag, FaFileInvoice } from 'react-icons/fa';
import './TrackingTabs.css';

const TrackingTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'AWB', label: 'AWB Number', icon: <FaBarcode /> },
    { id: 'OrderID', label: 'Order ID', icon: <FaHashtag /> },
    { id: 'Reference', label: 'Reference Number', icon: <FaFileInvoice /> },
  ];

  return (
    <div className="tracking-tabs-container">
      <div className="tracking-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            type="button"
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrackingTabs;
