import React from 'react';
import './ShipmentDetails.css';

const ShipmentDetails = ({ details }) => {
  if (!details) return null;

  const rows = [
    { label: 'Origin', value: details.origin },
    { label: 'Destination', value: details.destination },
    { label: 'Booking Date', value: details.bookingDate },
    { label: 'Dispatch Date', value: details.dispatchDate },
    { label: 'Package Type', value: details.packageType },
    { label: 'Weight', value: details.weight },
    { label: 'Dimensions', value: details.dimensions },
    { label: 'Service Type', value: details.serviceType },
    { label: 'Expected Delivery', value: details.expectedDelivery },
  ];

  return (
    <div className="details-table-wrapper">
      <table className="details-table">
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="details-row">
              <td className="details-label">{row.label}</td>
              <td className="details-value">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentDetails;
