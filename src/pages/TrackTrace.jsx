import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  BiSearch, BiCopy, BiCheck, BiX, BiEdit, BiHeadphone, 
  BiChevronDown, BiMapPin, BiCalendar, BiPackage, BiUser, BiMap, BiCheckCircle, BiRefresh
} from 'react-icons/bi';
import { FaShippingFast, FaWhatsapp, FaEnvelope, FaSms, FaEllipsisH } from 'react-icons/fa';
import Logo from '../components/Logo';
import './TrackTrace.css';

const TrackTrace = () => {
  const { trackingNo } = useParams();
  const navigate = useNavigate();

  const [searchType, setSearchType] = useState('Waybill No.');
  const [searchQuery, setSearchQuery] = useState(trackingNo || '');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [shipment, setShipment] = useState(null);
  const [activeTab, setActiveTab] = useState('Track Details');

  // Clipboard copies state
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedAWB, setCopiedAWB] = useState(false);

  // Inline location editing state
  const [editIndex, setEditIndex] = useState(null); // timeline index being edited
  const [editLocationValue, setEditLocationValue] = useState('');
  
  const [editSummaryField, setEditSummaryField] = useState(null); // 'origin' or 'destination' or 'currentLocation'

  const fetchShipment = async (queryStr) => {
    if (!queryStr) return;
    setLoading(true);
    setSearched(true);
    setShipment(null);

    try {
      const res = await axios.get('http://localhost:5000/shipments');
      const data = res.data;
      if (data && data.length > 0) {
        const found = data.find(s => 
          s.trackingNumber?.toLowerCase() === queryStr.toLowerCase() ||
          s.orderNumber?.toLowerCase() === queryStr.toLowerCase() ||
          s.referenceNumber?.toLowerCase() === queryStr.toLowerCase()
        );
        setShipment(found || null);
      }
    } catch (err) {
      console.error("Error searching shipment:", err);
      setShipment(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (trackingNo) {
      setSearchQuery(trackingNo);
      fetchShipment(trackingNo);
    }
  }, [trackingNo]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/track/${searchQuery.trim()}`);
  };

  // CRUD Operation: PUT request to save updated location back to backend / database
  const saveLocationUpdate = async (updatedShipment) => {
    try {
      setLoading(true);
      const res = await axios.put(`http://localhost:5000/shipments/${updatedShipment.id}`, updatedShipment);
      setShipment(res.data);
      setEditIndex(null);
      setEditSummaryField(null);
    } catch (err) {
      alert("Failed to save location updates to server.");
      console.error("Error updating location:", err);
    } finally {
      setLoading(false);
    }
  };

  // Timeline location update
  const handleSaveTimelineLocation = (idx) => {
    if (!shipment) return;
    const updatedTimeline = [...shipment.timeline];
    updatedTimeline[idx] = {
      ...updatedTimeline[idx],
      location: editLocationValue
    };

    // If the step being updated is the "current" one, sync it with currentLocation as well
    let updatedCurrentLocation = shipment.currentLocation;
    if (updatedTimeline[idx].status === 'current') {
      updatedCurrentLocation = editLocationValue;
    }

    const updatedShipment = {
      ...shipment,
      currentLocation: updatedCurrentLocation,
      timeline: updatedTimeline
    };
    saveLocationUpdate(updatedShipment);
  };

  // Summary Location update (Origin / Destination)
  const handleSaveSummaryLocation = () => {
    if (!shipment) return;
    
    let updatedShipment = { ...shipment };
    if (editSummaryField === 'origin') {
      updatedShipment = {
        ...updatedShipment,
        currentLocation: editSummaryField === 'currentLocation' ? editLocationValue : updatedShipment.currentLocation,
        details: {
          ...updatedShipment.details,
          origin: editLocationValue
        }
      };
      if (updatedShipment.timeline && updatedShipment.timeline.length > 0) {
        const updatedTimeline = [...updatedShipment.timeline];
        updatedTimeline[0] = { ...updatedTimeline[0], location: editLocationValue };
        updatedShipment.timeline = updatedTimeline;
      }
    } else if (editSummaryField === 'destination') {
      updatedShipment = {
        ...updatedShipment,
        destination: editLocationValue,
        details: {
          ...updatedShipment.details,
          destination: editLocationValue
        }
      };
      if (updatedShipment.timeline && updatedShipment.timeline.length > 0) {
        const updatedTimeline = [...updatedShipment.timeline];
        const lastIdx = updatedTimeline.length - 1;
        updatedTimeline[lastIdx] = { ...updatedTimeline[lastIdx], location: editLocationValue };
        updatedShipment.timeline = updatedTimeline;
      }
    } else if (editSummaryField === 'currentLocation') {
      updatedShipment = {
        ...updatedShipment,
        currentLocation: editLocationValue
      };
      
      // Also update the active 'current' timeline step location for matching presentation
      const updatedTimeline = shipment.timeline.map(step => {
        if (step.status === 'current') {
          return { ...step, location: editLocationValue };
        }
        return step;
      });
      updatedShipment.timeline = updatedTimeline;
    }

    saveLocationUpdate(updatedShipment);
  };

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
    <div className="track-trace-page">
      {/* 1. Header Banner Area */}
      <div className="track-banner">
        <div className="banner-content">
          <h1>Track & Trace</h1>
          <p>Track your shipment in real-time and get the latest updates.</p>
        </div>
      </div>

      {/* 2. Floating Search Form Card */}
      <div className="track-search-container">
        <form onSubmit={handleSearchSubmit} className="track-search-card">
          <div className="search-field type-field">
            <label>Tracking Type</label>
            <div className="select-wrap">
              <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                <option>Waybill No.</option>
                <option>Reference No.</option>
                <option>Order ID</option>
              </select>
              <BiChevronDown className="select-arrow" />
            </div>
          </div>

          <div className="search-field query-field">
            <label>Enter Waybill Number</label>
            <input 
              type="text" 
              placeholder="e.g. LTEX987654321" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-track-submit">
            <BiSearch size={18} />
            <span>Track Now</span>
          </button>

          <button type="button" className="btn-multiple-tracking" onClick={() => alert("Multiple tracking inputs: Please enter comma-separated numbers.")}>
            <BiMap size={16} />
            <span>Multiple Tracking</span>
          </button>
        </form>
      </div>

      {/* 3. Search Results Content Layout */}
      <div className="track-results-wrap">
        {loading && (
          <div className="track-loading-spinner">
            <div className="spinner"></div>
            <p>Retrieving shipment dispatch logs...</p>
          </div>
        )}

        {!loading && searched && !shipment && (
          <div className="track-not-found">
            <div className="not-found-icon">🔍</div>
            <h3>Shipment Record Not Found</h3>
            <p>We couldn't locate any records matching "<strong>{searchQuery}</strong>". Please check your waybill number and try again.</p>
            <button className="btn-reset-search" onClick={() => { setSearched(false); setShipment(null); setSearchQuery(''); navigate('/track'); }}>
              Clear Search
            </button>
          </div>
        )}

        {!loading && shipment && (
          <div className="track-columns-grid animate-fade-in">
            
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
                      <strong className="waybill-value">{shipment.trackingNumber}</strong>
                      <button 
                        type="button"
                        className={`btn-copy-small ${copiedAWB ? 'copied' : ''}`}
                        onClick={() => copyToClipboard(shipment.trackingNumber, setCopiedAWB)}
                        title="Copy Waybill"
                      >
                        {copiedAWB ? <BiCheck size={14} /> : <BiCopy size={13} />}
                      </button>
                    </div>
                  </div>
                  <span className={`status-badge-capsule ${getStatusBadgeClass(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </div>

                <div className="summary-details-list">
                  <div className="detail-item">
                    <span className="label">Reference No.</span>
                    <span className="value">{shipment.referenceNumber || 'REF123456'}</span>
                  </div>

                  <div className="detail-item">
                    <span className="label">Service Type</span>
                    <span className="value">{shipment.deliveryType || 'Express Delivery'}</span>
                  </div>

                  <div className="detail-item">
                    <span className="label">Origin</span>
                    <div className="editable-location-row">
                      {editSummaryField === 'origin' ? (
                        <div className="inline-edit-input-wrap">
                          <input 
                            type="text" 
                            value={editLocationValue} 
                            onChange={(e) => setEditLocationValue(e.target.value)}
                            className="inline-edit-input"
                          />
                          <button className="btn-inline-save" onClick={handleSaveSummaryLocation}><BiCheck /></button>
                          <button className="btn-inline-cancel" onClick={() => setEditSummaryField(null)}><BiX /></button>
                        </div>
                      ) : (
                        <>
                          <span className="value">{shipment.details?.origin || 'Delhi, India'}</span>
                          <button 
                            className="btn-location-edit-pencil" 
                            onClick={() => { setEditSummaryField('origin'); setEditLocationValue(shipment.details?.origin || 'Delhi, India'); }}
                          >
                            <BiEdit size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="label">Destination</span>
                    <div className="editable-location-row">
                      {editSummaryField === 'destination' ? (
                        <div className="inline-edit-input-wrap">
                          <input 
                            type="text" 
                            value={editLocationValue} 
                            onChange={(e) => setEditLocationValue(e.target.value)}
                            className="inline-edit-input"
                          />
                          <button className="btn-inline-save" onClick={handleSaveSummaryLocation}><BiCheck /></button>
                          <button className="btn-inline-cancel" onClick={() => setEditSummaryField(null)}><BiX /></button>
                        </div>
                      ) : (
                        <>
                          <span className="value">{shipment.destination || 'Mumbai, India'}</span>
                          <button 
                            className="btn-location-edit-pencil" 
                            onClick={() => { setEditSummaryField('destination'); setEditLocationValue(shipment.destination || 'Mumbai, India'); }}
                          >
                            <BiEdit size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="label">Shipped On</span>
                    <span className="value">{shipment.bookingDate || '08 Jul 2025, 10:30 AM'}</span>
                  </div>

                  <div className="detail-item">
                    <span className="label">Expected Delivery</span>
                    <span className="value">{shipment.estimatedDeliveryDate || '11 Jul 2025, Before 06:00 PM'}</span>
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
                      {shipment.timeline?.map((step, idx) => {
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
                                {editIndex === idx ? (
                                  <div className="inline-edit-input-wrap">
                                    <input 
                                      type="text" 
                                      value={editLocationValue} 
                                      onChange={(e) => setEditLocationValue(e.target.value)}
                                      className="inline-edit-input"
                                    />
                                    <button className="btn-inline-save" onClick={() => handleSaveTimelineLocation(idx)}><BiCheck /></button>
                                    <button className="btn-inline-cancel" onClick={() => setEditIndex(null)}><BiX /></button>
                                  </div>
                                ) : (
                                  <>
                                    <span className="location-name">{step.location}</span>
                                    <button 
                                      className="btn-location-edit-pencil" 
                                      onClick={() => { setEditIndex(idx); setEditLocationValue(step.location); }}
                                    >
                                      <BiEdit size={12} />
                                    </button>
                                  </>
                                )}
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
                        <span>{shipment.senderName}</span>
                      </div>
                      <div className="spec-group">
                        <label>Receiver Name</label>
                        <span>{shipment.receiverName}</span>
                      </div>
                      <div className="spec-group">
                        <label>Weight (Actual)</label>
                        <span>{shipment.weight || '1.8 kg'}</span>
                      </div>
                      <div className="spec-group">
                        <label>Dimensions</label>
                        <span>{shipment.dimensions || '25 x 25 x 20 cm'}</span>
                      </div>
                      <div className="spec-group">
                        <label>Package Category</label>
                        <span>{shipment.packageType || 'Standard Box'}</span>
                      </div>
                      <div className="spec-group">
                        <label>Courier Provider</label>
                        <span>{shipment.courierPartner || 'LATO Express Priority'}</span>
                      </div>
                      <div className="spec-group">
                        <label>Booking Date</label>
                        <span>{shipment.bookingDate || '08 Jul 2025'}</span>
                      </div>
                      <div className="spec-group">
                        <label>Expected Date</label>
                        <span>{shipment.estimatedDeliveryDate || '11 Jul 2025'}</span>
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
                  <h4 className="roadmap-status-text">{shipment.status}</h4>
                  <p className="roadmap-subtext">Your shipment is on the way</p>
                  
                  <div className="roadmap-location-hub">
                    <div className="editable-location-row" style={{ justifyContent: 'center' }}>
                      {editSummaryField === 'currentLocation' ? (
                        <div className="inline-edit-input-wrap">
                          <input 
                            type="text" 
                            value={editLocationValue} 
                            onChange={(e) => setEditLocationValue(e.target.value)}
                            className="inline-edit-input"
                          />
                          <button className="btn-inline-save" onClick={handleSaveSummaryLocation}><BiCheck /></button>
                          <button className="btn-inline-cancel" onClick={() => setEditSummaryField(null)}><BiX /></button>
                        </div>
                      ) : (
                        <>
                          <strong className="hub-name">{shipment.currentLocation}</strong>
                          <button 
                            className="btn-location-edit-pencil" 
                            onClick={() => { setEditSummaryField('currentLocation'); setEditLocationValue(shipment.currentLocation); }}
                          >
                            <BiEdit size={13} />
                          </button>
                        </>
                      )}
                    </div>
                    <span className="updated-time">Updated: {shipment.bookingDate?.split(',')[0]} at {shipment.timeline?.find(s => s.status === 'current')?.time || '09:15 AM'}</span>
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
                    value={`https://latoexpress.com/track/${shipment.trackingNumber}`} 
                  />
                  <button 
                    type="button" 
                    className={`btn-share-copy ${copiedLink ? 'copied' : ''}`}
                    onClick={() => copyToClipboard(`https://latoexpress.com/track/${shipment.trackingNumber}`, setCopiedLink)}
                  >
                    {copiedLink ? <BiCheck size={18} /> : <BiCopy size={16} />}
                  </button>
                </div>

                <div className="share-channels-social">
                  <div className="channel-btn whatsapp" onClick={() => window.open(`https://api.whatsapp.com/send?text=Track%20my%20shipment%20at%20https://latoexpress.com/track/${shipment.trackingNumber}`, '_blank')}>
                    <div className="social-icon-circle"><FaWhatsapp size={16} /></div>
                    <span>WhatsApp</span>
                  </div>

                  <div className="channel-btn email" onClick={() => window.location.href = `mailto:?subject=Shipment%20Tracking%20Link&body=Here%20is%20the%20tracking%20link%20for%20my%20shipment:%20https://latoexpress.com/track/${shipment.trackingNumber}`}>
                    <div className="social-icon-circle"><FaEnvelope size={16} /></div>
                    <span>Email</span>
                  </div>

                  <div className="channel-btn sms" onClick={() => window.open(`sms:?&body=Track%20my%20shipment%20at%20https://latoexpress.com/track/${shipment.trackingNumber}`)}>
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
        )}
      </div>

      {/* 4. Value Features Banner Footer */}
      <div className="track-features-banner">
        <div className="feature-item-box">
          <div className="icon-wrap"><BiRefresh size={22} /></div>
          <div className="text-info">
            <h4>Real-time Updates</h4>
            <p>Get live updates on your shipment</p>
          </div>
        </div>

        <div className="feature-item-box">
          <div className="icon-wrap"><BiCheckCircle size={22} /></div>
          <div className="text-info">
            <h4>Secure & Reliable</h4>
            <p>Your shipments are safe with us</p>
          </div>
        </div>

        <div className="feature-item-box">
          <div className="icon-wrap"><BiHeadphone size={22} /></div>
          <div className="text-info">
            <h4>24/7 Support</h4>
            <p>We're here to help anytime</p>
          </div>
        </div>

        <div className="feature-item-box">
          <div className="icon-wrap"><BiMap size={22} /></div>
          <div className="text-info">
            <h4>Nationwide Coverage</h4>
            <p>Delivering across 500+ cities</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackTrace;
