import React, { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { BiCalculator, BiCheckCircle, BiPackage } from 'react-icons/bi';
import axios from 'axios';
import './ShipNowModal.css';

const ShipNowModal = ({ isOpen, onClose }) => {
  const [origin, setOrigin] = useState('Mumbai, Maharashtra');
  const [destination, setDestination] = useState('Delhi, NCR');
  const [weight, setWeight] = useState(2);
  const [service, setService] = useState('Express Air');
  
  const [rate, setRate] = useState(null);
  const [bookedAWB, setBookedAWB] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const calculateRate = (e) => {
    e.preventDefault();
    const w = parseFloat(weight) || 1;
    const perKg = service === 'Express Air' ? 120 : 60;
    const base = w * perKg + 50;
    const surcharge = Math.round(base * 0.1);
    const gst = Math.round((base + surcharge) * 0.18);
    const total = base + surcharge + gst;

    setRate({
      base,
      surcharge,
      gst,
      total,
      eta: service === 'Express Air' ? '2 Days' : '5 Days'
    });
  };

  const handleBook = async () => {
    setLoading(true);
    
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const newAWB = `ON-${randomNum}-EXP`;

    const newShipment = {
      trackingNumber: newAWB,
      shipmentId: `SH-${randomNum + 100000}-IND`,
      orderNumber: `ORD-${randomNum + 200000}`,
      referenceNumber: `REF-${randomNum}`,
      status: 'Pending',
      courierPartner: 'ON Express Priority',
      currentLocation: origin,
      destination: destination,
      estimatedDeliveryDate: 'July 05, 2026',
      bookingDate: 'June 30, 2026',
      dispatchDate: 'Awaiting Pickup',
      deliveryType: service,
      weight: `${weight} kg`,
      dimensions: '20 x 15 x 10 cm',
      packageType: 'Cardboard Box',
      serviceType: service === 'Express Air' ? 'Next-Day Air' : 'Standard Ground',
      senderName: 'Demo User (Booked)',
      receiverName: `Recipient (${destination.split(',')[0]})`,
      progressPercent: 10,
      eta: service === 'Express Air' ? '2 Days' : '5 Days',
      remainingDistance: 'Calculating...',
      mapData: {
        truckLocation: { x: 30, y: 70 },
        originCoords: { x: 30, y: 70 },
        destCoords: { x: 70, y: 40 },
        currentHub: `${origin.split(',')[0]} Hub`,
        nextDestination: 'Sorting Facility',
        routePoints: [
          { x: 30, y: 70 },
          { x: 70, y: 40 }
        ]
      },
      summary: {
        status: 'Pending',
        currentHub: `${origin.split(',')[0]} Hub`,
        nextDestination: destination,
        deliveryPartner: 'ON Ground Fleet'
      },
      details: {
        origin: origin,
        destination: destination,
        bookingDate: 'June 30, 2026',
        dispatchDate: 'Awaiting Pickup',
        packageType: 'Cardboard Box',
        weight: `${weight} kg`,
        dimensions: '20 x 15 x 10 cm',
        serviceType: service,
        expectedDelivery: 'July 05, 2026'
      },
      timeline: [
        {
          stage: 'Order Placed',
          status: 'current',
          date: 'June 30, 2026',
          time: '05:00 PM',
          location: origin,
          description: 'Shipment booked online via Rate Calculator. Awaiting courier pickup.'
        },
        {
          stage: 'Picked Up',
          status: 'pending',
          date: '--',
          time: '--',
          location: '--',
          description: 'Awaiting pickup.'
        },
        {
          stage: 'Reached Warehouse',
          status: 'pending',
          date: '--',
          time: '--',
          location: '--',
          description: 'Awaiting sorting.'
        },
        {
          stage: 'In Transit',
          status: 'pending',
          date: '--',
          time: '--',
          location: '--',
          description: 'Package in transit.'
        },
        {
          stage: 'Arrived at Destination Hub',
          status: 'pending',
          date: '--',
          time: '--',
          location: '--',
          description: 'Awaiting arrival.'
        },
        {
          stage: 'Out for Delivery',
          status: 'pending',
          date: '--',
          time: '--',
          location: '--',
          description: 'Package delivery pending.'
        },
        {
          stage: 'Delivered',
          status: 'pending',
          date: '--',
          time: '--',
          location: '--',
          description: 'Delivery pending.'
        }
      ],
      history: [
        {
          date: 'June 30, 2026',
          time: '05:00 PM',
          location: origin,
          status: 'Order Placed',
          description: 'Shipment booked online. Manifest generated.'
        }
      ]
    };

    try {
      await axios.post('http://localhost:5000/shipments', newShipment);
      setBookedAWB(newAWB);
      setSuccess(true);
    } catch (error) {
      console.error("Failed to book shipment", error);
      alert("Failed to book shipment. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const resetModal = () => {
    setRate(null);
    setSuccess(false);
    setBookedAWB('');
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card animate-fade-in">
        <button className="modal-close-btn" onClick={resetModal} title="Close">
          <IoMdClose />
        </button>

        {!success ? (
          <>
            <div className="modal-header">
              <BiPackage className="modal-header-icon" />
              <h3 className="modal-title">Ship Now - Rate Calculator</h3>
              <p className="modal-subtitle">Calculate domestic shipping costs and book instantly.</p>
            </div>

            <form className="modal-form" onSubmit={calculateRate}>
              <div className="modal-grid-fields">
                <div className="modal-field">
                  <label>Origin City</label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label>Destination City</label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label>Package Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    min="0.1"
                    step="0.1"
                    required
                  />
                </div>
                <div className="modal-field">
                  <label>Service Type</label>
                  <select value={service} onChange={(e) => setService(e.target.value)}>
                    <option value="Express Air">Express Air (Fastest)</option>
                    <option value="Standard Ground">Standard Ground (Economy)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-modal-calculate">
                <BiCalculator /> Calculate Rate
              </button>
            </form>

            {rate && (
              <div className="rate-results-card animate-fade-in">
                <h4 className="rate-title">Estimated Pricing</h4>
                <div className="rate-breakdown">
                  <div className="rate-row">
                    <span>Base Freight Charge:</span>
                    <span>₹{rate.base}</span>
                  </div>
                  <div className="rate-row">
                    <span>Fuel Surcharge (10%):</span>
                    <span>₹{rate.surcharge}</span>
                  </div>
                  <div className="rate-row">
                    <span>GST (18%):</span>
                    <span>₹{rate.gst}</span>
                  </div>
                  <hr />
                  <div className="rate-row total-row">
                    <span>Total Cost:</span>
                    <span>₹{rate.total}</span>
                  </div>
                  <div className="rate-row eta-row">
                    <span>Estimated Delivery (ETA):</span>
                    <strong>{rate.eta}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-modal-book"
                  onClick={handleBook}
                  disabled={loading}
                >
                  {loading ? 'Booking Cargo...' : 'Confirm & Book Shipment'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="booking-success-view text-center animate-fade-in">
            <BiCheckCircle className="success-check-icon" />
            <h3 className="success-title">Shipment Booked Successfully!</h3>
            <p className="success-desc">
              Your pickup has been scheduled. Use the AWB number below to track this package in real-time.
            </p>

            <div className="awb-display-box">
              <span className="awb-label">YOUR TRACKING NUMBER</span>
              <h2 className="awb-number">{bookedAWB}</h2>
            </div>

            <p className="success-hint">
              💡 <em>Tip: Copy this AWB, close this modal, and search it on the home page!</em>
            </p>

            <button className="btn-modal-close-success" onClick={resetModal}>
              Close & Track Package
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShipNowModal;
