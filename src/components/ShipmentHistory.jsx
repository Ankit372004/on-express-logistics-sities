import React from 'react';
import './ShipmentHistory.css';

const ShipmentHistory = ({ history }) => {
  if (!history || history.length === 0) return null;

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'history-badge-delivered';
      case 'in transit':
        return 'history-badge-in-transit';
      case 'reached warehouse':
      case 'picked up':
        return 'history-badge-warehouse';
      case 'order placed':
        return 'history-badge-placed';
      case 'delayed':
        return 'history-badge-delayed';
      default:
        return 'history-badge-default';
    }
  };

  return (
    <div className="history-table-wrapper">
      <table className="history-table">
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>Location</th>
            <th>Status</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {history.map((log, index) => (
            <tr key={index} className="history-row">
              <td className="history-datetime">
                <span className="h-date">{log.date}</span>
                <span className="h-time">{log.time}</span>
              </td>
              <td className="history-location">{log.location}</td>
              <td>
                <span className={`history-status-badge ${getStatusBadgeClass(log.status)}`}>
                  {log.status}
                </span>
              </td>
              <td className="history-description">{log.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentHistory;
