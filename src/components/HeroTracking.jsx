import React from 'react';
import TrackingInput from './TrackingInput';
import heroTruckImg from '../assets/hero-truck.jpg';
import './HeroTracking.css';

const HeroTracking = ({ activeTab, setActiveTab, onSearch, loading }) => {
  return (
    <section className="hero-tracking">
      <div className="hero-container">
        {/* Left Column: Headline, Subtitle and Search Card */}
        <div className="hero-left-column">
          <div className="hero-text-content">
            <h1 className="hero-title-split">
              Track <span className="hero-title-highlight">Shipments,</span> With Ease
            </h1>
            <p className="hero-subtitle-split">
              Check your parcel's latest updates and delivery status right here.
            </p>
          </div>

          <div className="search-card-split">
            <TrackingInput 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              onSearch={onSearch} 
              loading={loading} 
            />
          </div>
        </div>

        {/* Right Column: Branded Fleet Image */}
        <div className="hero-right-column">
          <div className="hero-image-wrapper">
            <img 
              src={heroTruckImg} 
              alt="ON Express Active Fleet" 
              className="hero-fleet-img" 
            />
            <div className="hero-image-overlay">
              <span className="fleet-status-badge">
                <span className="pulse-dot-green"></span>
                ACTIVE FLEET DEPLOYED
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroTracking;
