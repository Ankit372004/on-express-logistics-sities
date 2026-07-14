import React from 'react';
import { BiCheckCircle, BiCircle } from 'react-icons/bi';
import { FaShippingFast } from 'react-icons/fa';
import './Timeline.css';

const Timeline = ({ timeline }) => {
  if (!timeline) return null;

  const getStepIcon = (status) => {
    switch (status) {
      case 'completed':
        return (
          <div className="timeline-icon-wrapper icon-completed">
            <BiCheckCircle className="timeline-icon" />
          </div>
        );
      case 'current':
        return (
          <div className="timeline-icon-wrapper icon-current">
            <FaShippingFast className="timeline-icon timeline-icon-pulse" />
          </div>
        );
      case 'pending':
      default:
        return (
          <div className="timeline-icon-wrapper icon-pending">
            <BiCircle className="timeline-icon" />
          </div>
        );
    }
  };

  return (
    <div className="timeline-container">
      {timeline.map((step, index) => (
        <div key={index} className={`timeline-item ${step.status}`}>
          <div className="timeline-badge-column">
            {getStepIcon(step.status)}
            {index !== timeline.length - 1 && (
              <div className={`timeline-line ${step.status === 'completed' ? 'line-completed' : ''}`}></div>
            )}
          </div>
          
          <div className="timeline-content-card">
            <div className="timeline-header">
              <span className="timeline-stage-title">{step.stage}</span>
              {step.date !== '--' && (
                <span className="timeline-time">
                  {step.date} • {step.time}
                </span>
              )}
            </div>
            {step.location !== '--' && (
              <div className="timeline-location">{step.location}</div>
            )}
            <p className="timeline-desc">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
