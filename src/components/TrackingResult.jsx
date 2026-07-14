import React, { useState } from 'react';
import { 
  BiCopy, BiCheck, BiHeadphone, BiMapPin, BiCalendar, BiPackage, BiCheckCircle
} from 'react-icons/bi';
import { FaWhatsapp, FaEnvelope, FaSms, FaEllipsisH } from 'react-icons/fa';
import './TrackingResult.css';

const TrackingResult = ({ data }) => {
  const [activeTab, setActiveTab] = useState('Track Details');

  // Clipboard copies state
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedAWB, setCopiedAWB] = useState(false);

  if (!data) return null;

  const copyToClipboard = (text, setCopiedState) => {
    navigator.clipboard.writeText(text);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'badge-delivered';
      case 'in transit': return 'badge-transit';
      case 'pending': return 'badge-pending';
      case 'delayed': return 'badge-delayed';
      default: return 'badge-transit';
    }
  };

  return (
    <div className="track-columns-grid animate-fade-in" style={{ marginTop: '2rem' }}>
      
      {/* COLUMN 1: Shipment Summary Card */}
      <div className="track-col summary-col">
        <div className="results-card">
          <div className="card-heading-row">
            <h3>Shipment Summary</h3>
          </div>

          <div className="summary-waybill-row">
            <div>
              <span className="summary-label">Waybill No.</span>
              <div className="waybill-val-copy">
                <strong className="waybill-value">{data.trackingNumber}</strong>
                <button 
                  type="button"
                  className={`btn-copy-small ${copiedAWB ? 'copied' : ''}`}
                  onClick={() => copyToClipboard(data.trackingNumber, setCopiedAWB)}
                  title="Copy Waybill"
                >
                  {copiedAWB ? <BiCheck size={14} /> : <BiCopy size={13} />}
                </button>
              </div>
            </div>
            <span className={`status-badge-capsule ${getStatusBadgeClass(data.status)}`}>
              {data.status}
            </span>
          </div>

          <div className="summary-details-list">
            <div className="detail-item">
              <span className="label">Reference No.</span>
              <span className="value">{data.referenceNumber || 'REF123456'}</span>
            </div>

            <div className="detail-item">
              <span className="label">Service Type</span>
              <span className="value">{data.deliveryType || 'Express Delivery'}</span>
            </div>

            <div className="detail-item">
              <span className="label">Origin</span>
              <span className="value">{data.details?.origin || 'Delhi, India'}</span>
            </div>

            <div className="detail-item">
              <span className="label">Destination</span>
              <span className="value">{data.destination || 'Mumbai, India'}</span>
            </div>

            <div className="detail-item">
              <span className="label">Shipped On</span>
              <span className="value">{data.bookingDate || '08 Jul 2025, 10:30 AM'}</span>
            </div>

            <div className="detail-item">
              <span className="label">Expected Delivery</span>
              <span className="value">{data.estimatedDeliveryDate || '11 Jul 2025, Before 06:00 PM'}</span>
            </div>
          </div>

          <div className="summary-support-box">
            <h4>Need Help?</h4>
            <p>Our support team is here to help you.</p>
            <button className="btn-summary-support" onClick={() => alert("Initiating live chat support helper...")}>
              <BiHeadphone size={16} />
              <span>Contact Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* COLUMN 2: Tabbed Journey/Specification Card */}
      <div className="track-col timeline-col">
        <div className="results-card tabs-card">
          <div className="tabs-header-row">
            <button 
              className={`tab-link-btn ${activeTab === 'Track Details' ? 'active' : ''}`}
              onClick={() => setActiveTab('Track Details')}
            >
              Track Details
            </button>
            <button 
              className={`tab-link-btn ${activeTab === 'Shipment Info' ? 'active' : ''}`}
              onClick={() => setActiveTab('Shipment Info')}
            >
              Shipment Info
            </button>
          </div>

          <div className="tab-contents-area">
            {activeTab === 'Track Details' && (
              <div className="vertical-timeline-stepper">
                {data.timeline?.map((step, idx) => {
                  let stepClass = 'step-pending';
                  if (step.status === 'completed') stepClass = 'step-completed';
                  if (step.status === 'current') stepClass = 'step-current';

                  return (
                    <div key={idx} className={`timeline-step-item ${stepClass}`}>
                      <div className="timeline-connector"></div>
                      
                      <div className="step-indicator-node">
                        {step.status === 'completed' ? (
                          <div className="node-circle green-checked">✔</div>
                        ) : step.status === 'current' ? (
                          <div className="node-circle blue-truck">🚚</div>
                        ) : (
                          <div className="node-circle gray-empty"></div>
                        )}
                      </div>

                      <div className="step-details-content">
                        <div className="step-header-meta">
                          <h4 className="stage-title">{step.stage}</h4>
                          <span className="stage-time">{step.date} {step.time !== '--' ? `at ${step.time}` : ''}</span>
                        </div>
                        <p className="stage-desc">{step.description}</p>
                        
                        <div className="stage-location-row">
                          <BiMapPin size={12} className="loc-icon" />
                          <span className="location-name">{step.location}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'Shipment Info' && (
              <div className="shipment-specifications-grid">
                <div className="spec-group">
                  <label>Sender Name</label>
                  <span>{data.senderName}</span>
                </div>
                <div className="spec-group">
                  <label>Receiver Name</label>
                  <span>{data.receiverName}</span>
                </div>
                <div className="spec-group">
                  <label>Weight (Actual)</label>
                  <span>{data.weight || '1.8 kg'}</span>
                </div>
                <div className="spec-group">
                  <label>Dimensions</label>
                  <span>{data.dimensions || '25 x 25 x 20 cm'}</span>
                </div>
                <div className="spec-group">
                  <label>Package Category</label>
                  <span>{data.packageType || 'Standard Box'}</span>
                </div>
                <div className="spec-group">
                  <label>Courier Provider</label>
                  <span>{data.courierPartner || 'LATO Express Priority'}</span>
                </div>
                <div className="spec-group">
                  <label>Booking Date</label>
                  <span>{data.bookingDate || '08 Jul 2025'}</span>
                </div>
                <div className="spec-group">
                  <label>Expected Date</label>
                  <span>{data.estimatedDeliveryDate || '11 Jul 2025'}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* COLUMN 3: Live Transit Map and Link Sharing */}
      <div className="track-col live-status-col">
        
        {/* Graphic Roadmap / Status Card */}
        <div className="results-card roadmap-card">
          <div className="card-heading-row">
            <h3>Live Shipment Status</h3>
          </div>

          <div className="roadmap-graphic-container">
            <div className="roadmap-graphic-track">
              <svg viewBox="0 0 100 20" className="route-svg-path">
                <path d="M 10 10 Q 30 5 50 15 T 90 10" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="3 3" />
                <path d="M 10 10 Q 30 5 50 15 T 90 10" fill="none" stroke="#2563eb" strokeWidth="2" strokeDashoffset="0" />
                <circle cx="10" cy="10" r="3" fill="#10b981" />
                <circle cx="50" cy="15" r="4" fill="#2563eb" />
                <circle cx="90" cy="10" r="3" fill="#cbd5e1" />
              </svg>
              <div className="truck-avatar-dot" style={{ left: '50%', top: '70%' }}>🚚</div>
            </div>
          </div>

          <div className="roadmap-meta-details">
            <h4 className="roadmap-status-text">{data.status}</h4>
            <p className="roadmap-subtext">Your shipment is on the way</p>
            
            <div className="roadmap-location-hub">
              <strong className="hub-name">{data.currentLocation}</strong>
              <span className="updated-time">Updated: {data.bookingDate?.split(',')[0]} at {data.timeline?.find(s => s.status === 'current')?.time || '09:15 AM'}</span>
            </div>
          </div>

          <div className="roadmap-progress-stepper-dots">
            <div className="stepper-dot active"></div>
            <div className="stepper-dot active"></div>
            <div className="stepper-dot active"></div>
            <div className="stepper-dot current"></div>
            <div className="stepper-dot"></div>
            <div className="stepper-dot"></div>
          </div>
        </div>

        {/* Share Tracking Card */}
        <div className="results-card share-card">
          <div className="card-heading-row">
            <h3>Share Tracking</h3>
          </div>
          <p className="share-desc">Share your tracking link with others</p>

          <div className="share-link-input-group">
            <input 
              type="text" 
              readOnly 
              value={`https://latoexpress.com/track/${data.trackingNumber}`} 
            />
            <button 
              type="button" 
              className={`btn-share-copy ${copiedLink ? 'copied' : ''}`}
              onClick={() => copyToClipboard(`https://latoexpress.com/track/${data.trackingNumber}`, setCopiedLink)}
            >
              {copiedLink ? <BiCheck size={18} /> : <BiCopy size={16} />}
            </button>
          </div>

          <div className="share-channels-social">
            <div className="channel-btn whatsapp" onClick={() => window.open(`https://api.whatsapp.com/send?text=Track%20my%20shipment%20at%20https://latoexpress.com/track/${data.trackingNumber}`, '_blank')}>
              <div className="social-icon-circle"><FaWhatsapp size={16} /></div>
              <span>WhatsApp</span>
            </div>

            <div className="channel-btn email" onClick={() => window.location.href = `mailto:?subject=Shipment%20Tracking%20Link&body=Here%20is%20the%20tracking%20link%20for%20my%20shipment:%20https://latoexpress.com/track/${data.trackingNumber}`}>
              <div className="social-icon-circle"><FaEnvelope size={16} /></div>
              <span>Email</span>
            </div>

            <div className="channel-btn sms" onClick={() => window.open(`sms:?&body=Track%20my%20shipment%20at%20https://latoexpress.com/track/${data.trackingNumber}`)}>
              <div className="social-icon-circle"><FaSms size={16} /></div>
              <span>SMS</span>
            </div>

            <div className="channel-btn more" onClick={() => alert("More sharing options: Copy the direct link above to share via Slack, Teams, or Skype.")}>
              <div className="social-icon-circle"><FaEllipsisH size={16} /></div>
              <span>More</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default TrackingResult;
