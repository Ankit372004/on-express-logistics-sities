import React from 'react';
import { BiHelpCircle, BiCheck, BiSearch } from 'react-icons/bi';
import './NotFound.css';

const NotFound = ({ searchedQuery, onReset }) => {
  return (
    <div className="not-found-container animate-fade-in">
      <div className="not-found-card">
        <div className="error-icon-wrapper">
          <BiSearch className="error-icon" />
        </div>
        
        <h2 className="error-title">Shipment Not Found</h2>
        
        <p className="error-message">
          We couldn't find any active shipping records matching the tracking identifier:{' '}
          <strong className="query-highlight">"{searchedQuery}"</strong>.
        </p>

        <div className="suggestion-box">
          <h4 className="suggestion-title">
            <BiHelpCircle className="suggestion-title-icon" />
            Troubleshooting Suggestions
          </h4>
          <ul className="suggestion-list">
            <li>
              <span className="check-bullet"><BiCheck /></span>
              <span>Double-check the spelling and casing of your Tracking / AWB number.</span>
            </li>
            <li>
              <span className="check-bullet"><BiCheck /></span>
              <span>Ensure you selected the correct tab (AWB, Order ID, or Reference).</span>
            </li>
            <li>
              <span className="check-bullet"><BiCheck /></span>
              <span>Confirm with the sender if the package has been physically dispatched.</span>
            </li>
            <li>
              <span className="check-bullet"><BiCheck /></span>
              <span>New shipments may take up to 24 hours to appear in the system.</span>
            </li>
          </ul>
        </div>

        <button onClick={onReset} className="btn-reset">
          Track Another Shipment
        </button>
      </div>
    </div>
  );
};

export default NotFound;
