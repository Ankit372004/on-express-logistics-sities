import React from 'react';
import './SkeletonLoader.css';

const SkeletonLoader = () => {
  return (
    <div className="skeleton-container">
      {/* Header Card Skeleton */}
      <div className="skeleton-card skeleton-header-card">
        <div className="skeleton-header-top">
          <div className="skeleton-block skeleton-title"></div>
          <div className="skeleton-block skeleton-badge"></div>
        </div>
        <div className="skeleton-divider"></div>
        <div className="skeleton-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-grid-item">
              <div className="skeleton-circle"></div>
              <div className="skeleton-text-group">
                <div className="skeleton-block skeleton-label"></div>
                <div className="skeleton-block skeleton-value"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bar Skeleton */}
      <div className="skeleton-card skeleton-progress-card">
        <div className="skeleton-block skeleton-progress-text"></div>
        <div className="skeleton-block skeleton-progress-bar"></div>
      </div>

      {/* 4 Cards Grid Skeleton */}
      <div className="skeleton-summary-grid">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton-card skeleton-summary-card">
            <div className="skeleton-text-group">
              <div className="skeleton-block skeleton-summary-label"></div>
              <div className="skeleton-block skeleton-summary-val"></div>
            </div>
            <div className="skeleton-circle"></div>
          </div>
        ))}
      </div>

      {/* Two-Column Dashboard Skeleton */}
      <div className="skeleton-dashboard-grid">
        <div className="skeleton-col">
          <div className="skeleton-card skeleton-large-card">
            <div className="skeleton-block skeleton-sec-title"></div>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton-timeline-item">
                <div className="skeleton-circle"></div>
                <div className="skeleton-block skeleton-timeline-line"></div>
              </div>
            ))}
          </div>
        </div>
        <div className="skeleton-col">
          <div className="skeleton-card skeleton-large-card">
            <div className="skeleton-block skeleton-sec-title"></div>
            <div className="skeleton-block skeleton-map-placeholder"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
