import React, { useState, useEffect } from 'react';
import { BiNavigation, BiMapPin, BiTimeFive } from 'react-icons/bi';
import { FaTruck, FaTachometerAlt, FaUser } from 'react-icons/fa';
import heroTruckImg from '../assets/hero-truck.jpg';
import './MapSection.css';

const MapSection = ({ mapData, eta, remainingDistance }) => {
  const [speed, setSpeed] = useState(68);

  // Simulate slight speed fluctuations for the live telematics feel
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const nextSpeed = prev + change;
        return nextSpeed > 75 ? 75 : nextSpeed < 55 ? 55 : nextSpeed;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!mapData) {
    return (
      <div className="map-placeholder">
        <p>No map coordinates available for this shipment.</p>
      </div>
    );
  }

  const { originCoords, destCoords, truckLocation, routePoints, currentHub, nextDestination } = mapData;

  // Create SVG path string from routePoints
  const pathData = routePoints
    ? `M ${routePoints.map(p => `${p.x},${p.y}`).join(' L ')}`
    : `M ${originCoords.x},${originCoords.y} L ${destCoords.x},${destCoords.y}`;

  return (
    <div className="map-section-wrapper">
      {/* 1. Map Metrics HUD */}
      <div className="map-hud">
        <div className="hud-metric">
          <BiNavigation className="hud-icon icon-nav" />
          <div className="hud-text">
            <span className="hud-label">Remaining Distance</span>
            <span className="hud-value">{remainingDistance}</span>
          </div>
        </div>

        <div className="hud-divider"></div>

        <div className="hud-metric">
          <BiTimeFive className="hud-icon icon-time" />
          <div className="hud-text">
            <span className="hud-label">Estimated Time (ETA)</span>
            <span className="hud-value">{eta}</span>
          </div>
        </div>
      </div>

      {/* 2. Split Map & Fleet Feed Dashboard (Compact height) */}
      <div className="map-split-dashboard">
        
        {/* Left: Interactive SVG Map */}
        <div className="map-canvas">
          <svg viewBox="0 0 100 100" className="map-svg" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0, 87, 217, 0.03)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />

            <path
              d={pathData}
              fill="none"
              stroke="rgba(14, 165, 233, 0.15)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d={pathData}
              fill="none"
              className="route-line-animated"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 4"
            />

            {/* Origin Marker */}
            <circle cx={originCoords.x} cy={originCoords.y} r="3" className="map-point-pulse origin-pulse" />
            <circle cx={originCoords.x} cy={originCoords.y} r="1.5" fill="var(--success)" />

            {/* Destination Marker */}
            <circle cx={destCoords.x} cy={destCoords.y} r="3" className="map-point-pulse dest-pulse" />
            <circle cx={destCoords.x} cy={destCoords.y} r="1.5" fill="var(--danger)" />
          </svg>

          {/* Labels */}
          <div className="map-label-card origin-label" style={{ left: `${originCoords.x}%`, top: `${originCoords.y}%` }}>
            <BiMapPin className="label-pin-icon origin-pin" />
            <span>Origin</span>
          </div>

          <div className="map-label-card dest-label" style={{ left: `${destCoords.x}%`, top: `${destCoords.y}%` }}>
            <BiMapPin className="label-pin-icon dest-pin" />
            <span>Destination</span>
          </div>

          {/* Map Truck (in motion) */}
          <div
            className="map-truck-indicator"
            style={{
              left: `${truckLocation.x}%`,
              top: `${truckLocation.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="truck-ping"></div>
            <div className="truck-icon-wrapper">
              <FaTruck className="truck-map-icon truck-map-icon-moving" />
            </div>
          </div>
        </div>

        {/* Right: Live Fleet Camera Feed (Branded Truck in motion) */}
        <div className="fleet-camera-feed">
          <div className="feed-image-container">
            <img src={heroTruckImg} alt="Branded ON Express Truck" className="feed-truck-img" />
            <div className="feed-gradient-overlay"></div>
            
            {/* Live Camera Badge */}
            <div className="live-camera-badge">
              <span className="live-dot"></span>
              <span>LIVE FLEET FEED</span>
            </div>

            {/* Telemetry HUD overlay */}
            <div className="feed-telemetry-hud">
              <div className="telemetry-row">
                <div className="telemetry-item">
                  <FaTachometerAlt className="tel-icon" />
                  <span>Speed: <strong>{speed} km/h</strong></span>
                </div>
                <div className="telemetry-item">
                  <FaUser className="tel-icon" />
                  <span>Driver: <strong>A. Singh</strong></span>
                </div>
              </div>
              <div className="telemetry-row-sub">
                <span>Vehicle: <strong>BR-01-DB-9895</strong></span>
                <span className="tel-separator">|</span>
                <span>Route: <strong>Patna Highway</strong></span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Footer Transit Info */}
      <div className="map-footer-info">
        <span className="info-node">
          <strong>Current Hub: </strong> {currentHub}
        </span>
        <span className="info-arrow">➔</span>
        <span className="info-node">
          <strong>Next Stop: </strong> {nextDestination}
        </span>
      </div>
    </div>
  );
};

export default MapSection;
