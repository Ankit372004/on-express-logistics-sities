import React from 'react';
import { BiInfoCircle, BiMap, BiFlag, BiUserCheck } from 'react-icons/bi';
import './ShipmentSummary.css';

const ShipmentSummary = ({ summary }) => {
  if (!summary) return null;

  const cards = [
    {
      title: 'Shipment Status',
      value: summary.status,
      icon: <BiInfoCircle className="summary-icon icon-status" />,
    },
    {
      title: 'Current Hub',
      value: summary.currentHub,
      icon: <BiMap className="summary-icon icon-hub" />,
    },
    {
      title: 'Next Destination',
      value: summary.nextDestination,
      icon: <BiFlag className="summary-icon icon-dest" />,
    },
    {
      title: 'Delivery Partner',
      value: summary.deliveryPartner,
      icon: <BiUserCheck className="summary-icon icon-partner" />,
    },
  ];

  return (
    <div className="shipment-summary-grid">
      {cards.map((card, index) => (
        <div className="summary-card" key={index}>
          <div className="summary-card-content">
            <span className="summary-card-title">{card.title}</span>
            <span className="summary-card-value">{card.value}</span>
          </div>
          <div className="summary-icon-wrapper">{card.icon}</div>
        </div>
      ))}
    </div>
  );
};

export default ShipmentSummary;
