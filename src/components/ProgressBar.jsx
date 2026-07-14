import React, { useEffect, useState } from 'react';
import './ProgressBar.css';

const ProgressBar = ({ percent, status }) => {
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const [isDriving, setIsDriving] = useState(true);

  useEffect(() => {
    // Start driving animation
    setIsDriving(true);
    const widthTimer = setTimeout(() => {
      setAnimatedWidth(percent);
    }, 150);

    // Stop wheels spinning after the progress bar transition completes (1.5 seconds)
    const driveTimer = setTimeout(() => {
      setIsDriving(false);
    }, 1650);

    return () => {
      clearTimeout(widthTimer);
      clearTimeout(driveTimer);
    };
  }, [percent]);

  const getStatusColor = () => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'var(--success)';
      case 'in transit':
        return 'var(--primary)';
      case 'pending':
        return 'var(--warning)';
      case 'delayed':
        return 'var(--danger)';
      default:
        return 'var(--primary)';
    }
  };

  return (
    <div className="progress-bar-card">
      <div className="progress-info">
        <span className="progress-label">Delivery Progress</span>
        <span className="progress-value" style={{ color: getStatusColor() }}>
          {percent}% Completed
        </span>
      </div>

      <div className="progress-track-wrapper">
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${animatedWidth}%`,
              backgroundColor: getStatusColor(),
              boxShadow: `0 0 10px ${getStatusColor()}40`
            }}
          >
            {/* The Moving Brand Truck */}
            {percent > 0 && (
              <div className="moving-truck-container">
                <div className="css-truck">
                  {/* Truck Cargo Body */}
                  <div className="truck-cargo">
                    <span className="truck-logo-text">
                      ON <span className="logo-highlight-orange">EXPRESS</span>
                    </span>
                  </div>
                  {/* Truck Cabin */}
                  <div className="truck-cabin">
                    <div className="cabin-window"></div>
                  </div>
                  {/* Rotating Wheels */}
                  <div className={`truck-wheel wheel-back ${isDriving ? 'spinning' : ''}`}></div>
                  <div className={`truck-wheel wheel-front ${isDriving ? 'spinning' : ''}`}></div>
                </div>
              </div>
            )}
            <div className="progress-glow"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
