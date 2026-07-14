import React, { useState, useEffect } from 'react';
import FAQ from '../components/FAQ';
import SupportCards from '../components/SupportCards';
import { BiPackage, BiStore, BiBuilding, BiWorld, BiMobile, BiCheckCircle, BiAward, BiShieldQuarter } from 'react-icons/bi';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const [connectionsTab, setConnectionsTab] = useState('parcel');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const connectionDetails = {
    parcel: {
      title: 'Express Parcel',
      desc: 'Our standard domestic courier service offering delivery of documents and parcels to over 15,300 pin codes. Seamless integrations with e-commerce systems, secure packaging, and cash-on-delivery services.',
      img: '/images/ecommerce_shipping_1782882653581.png',
      linkText: 'Explore Parcel Services'
    },
    premium: {
      title: 'Express Premium',
      desc: 'Time-sensitive delivery solutions for critical documents, passports, and high-value parcels. Features next-day guaranteed delivery in major metro cities, priority handling, and direct hand-to-hand tracking.',
      img: '/images/personal_courier_1782882624708.png',
      linkText: 'Explore Premium Services'
    },
    dfl: {
      title: 'Direct Freight Logistics (DFL)',
      desc: 'End-to-end heavy cargo and freight shipments across land, air, and sea. Ideal for manufacturing, bulk retail supply chains, and enterprise inventory transportation with custom cargo containers.',
      img: '/images/bulk_shipping_1782882638835.png',
      linkText: 'Explore Freight Solutions'
    },
    retail: {
      title: 'Retail & PUDO',
      desc: 'Convenient walk-in services at thousands of ON Express retail shops and partner PUDO points. Drop off your items on the way to work, or choose local retail collection for your incoming orders.',
      img: '/images/features_hero_bg_1782882614426.png',
      linkText: 'Find PUDO Stores'
    }
  };

  return (
    <div className="services-page animate-fade-in">
      {/* 1. Services Hero Banner */}
      <section className="services-hero">
        <div className="services-hero-overlay"></div>
        <img 
          src="/images/hero_background.png" 
          alt="ON Express Logistics Banner" 
          className="services-hero-bg" 
        />
        <div className="services-hero-content">
          <h1 className="services-hero-title">OUR SERVICES</h1>
          <p className="services-hero-subtitle">
            Leading Courier and Logistics Company in India
          </p>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="stats-section">
        <div className="stats-grid-container">
          <div className="stat-card">
            <span className="stat-number">500+</span>
            <span className="stat-label">Operating Fleet Size</span>
          </div>
          
          <div className="stat-card">
            <span className="stat-number">15,300+</span>
            <span className="stat-label">Pincodes Covered</span>
          </div>

          <div className="stat-globe-center">
            <div className="globe-icon-circle">
              <BiWorld className="globe-spinner-icon" />
            </div>
            <div className="globe-text-content">
              <span className="globe-title-top">Made in India</span>
              <span className="globe-title-bottom">Built For The World</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-number">96%</span>
            <span className="stat-label">Population Reach Across India</span>
          </div>

          <div className="stat-card">
            <span className="stat-number">220+</span>
            <span className="stat-label">Destinations Connected Globally</span>
          </div>
        </div>
      </section>

      {/* 3. Service Suite Section */}
      <section className="suite-section" id="services-suite">
        <div className="suite-header">
          <h2 className="suite-title">ON Express Suite</h2>
          <div className="suite-underline"></div>
        </div>

        <div className="suite-cards-grid">
          <div className="suite-card">
            <div className="suite-card-icon-box card-red">
              <BiPackage className="suite-card-icon" />
            </div>
            <h3 className="suite-card-title">For Individuals</h3>
            <p className="suite-card-desc">
              Send documents, books, apparel, electronics, and personal parcels anywhere in India or internationally with door-to-door delivery.
            </p>
            <button className="suite-card-btn" onClick={(e) => { e.preventDefault(); alert("Individuals portal booking system launching..."); }}>SHIP NOW</button>
          </div>

          <div className="suite-card">
            <div className="suite-card-icon-box card-red">
              <BiStore className="suite-card-icon" />
            </div>
            <h3 className="suite-card-title">For B2C</h3>
            <p className="suite-card-desc">
              E-commerce delivery solutions featuring next-day shipping, Cash On Delivery (COD) collection, automated APIs, and reverse pickup.
            </p>
            <button className="suite-card-btn" onClick={(e) => { e.preventDefault(); alert("B2C partner request form loading..."); }}>PARTNER WITH US</button>
          </div>

          <div className="suite-card">
            <div className="suite-card-icon-box card-red">
              <BiBuilding className="suite-card-icon" />
            </div>
            <h3 className="suite-card-title">For B2B</h3>
            <p className="suite-card-desc">
              Enterprise logistics, corporate mailroom management, heavy cargo freight, warehousing solutions, and customs clearing.
            </p>
            <button className="suite-card-btn" onClick={(e) => { e.preventDefault(); alert("Corporate inquiry form loading..."); }}>GET A QUOTE</button>
          </div>
        </div>
      </section>

      {/* 4. Closer Connections Smarter Solutions */}
      <section className="connections-section">
        <div className="connections-container">
          <div className="connections-left">
            <h2 className="connections-title">Closer Connections Smarter Solutions</h2>
            <p className="connections-desc">
              We combine our extensive shipping network with state-of-the-art tracking tech and robust supply chain solutions to deliver peace of mind. Check out our diverse solutions for every scenario.
            </p>
            <div className="connections-bullet-points">
              <div className="bullet-item">
                <BiCheckCircle className="bullet-icon" />
                <span>End-to-End Visibility</span>
              </div>
              <div className="bullet-item">
                <BiCheckCircle className="bullet-icon" />
                <span>Flexible Payment Options</span>
              </div>
              <div className="bullet-item">
                <BiCheckCircle className="bullet-icon" />
                <span>Insured Shipments</span>
              </div>
            </div>
          </div>

          <div className="connections-right">
            <div className="connections-tabs">
              {Object.keys(connectionDetails).map((key) => (
                <button
                  key={key}
                  className={`conn-tab-btn ${connectionsTab === key ? 'active' : ''}`}
                  onClick={() => setConnectionsTab(key)}
                >
                  {connectionDetails[key].title}
                </button>
              ))}
            </div>

            <div className="connections-tab-content">
              <img
                src={connectionDetails[connectionsTab].img}
                alt={connectionDetails[connectionsTab].title}
                className="connections-tab-img"
              />
              <div className="connections-tab-text-box">
                <h4 className="conn-tab-content-title">{connectionDetails[connectionsTab].title}</h4>
                <p className="conn-tab-content-desc">{connectionDetails[connectionsTab].desc}</p>
                <button className="conn-tab-content-btn" onClick={(e) => { e.preventDefault(); alert(`Redirecting to details for ${connectionDetails[connectionsTab].title}...`); }}>{connectionDetails[connectionsTab].linkText} →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ship Smart Stay Ahead (Mobile Promo) */}
      <section className="mobile-promo-section">
        <div className="promo-grid">
          <div className="promo-info">
            <h2 className="promo-title">SHIP SMART<br />STAY AHEAD</h2>
            <p className="promo-desc">
              Experience logistics at your fingertips. Book shipments, track live couriers, estimate shipping costs, and schedule returns on the go with the MY ON EXPRESS APP.
            </p>
            <ul className="promo-features">
              <li><BiMobile className="promo-feat-icon" /> One-click barcode scanning</li>
              <li><BiMobile className="promo-feat-icon" /> Real-time push notification updates</li>
              <li><BiMobile className="promo-feat-icon" /> Manage bulk shipping profiles</li>
            </ul>
          </div>

          <div className="promo-mockup-wrapper">
            <div className="phone-mockup">
              <div className="phone-screen-header">
                <div className="speaker"></div>
                <div className="camera"></div>
              </div>
              <div className="phone-screen-body">
                <div className="app-logo-header">ON Express Mobile</div>
                <div className="phone-track-box">
                  <h5>TRACK SHIPMENT</h5>
                  <input type="text" placeholder="Enter AWB (e.g. ON-54321-EXP)" defaultValue="ON-54321-EXP" readOnly />
                  <button className="btn-app-track" onClick={(e) => { e.preventDefault(); alert("Use the tracking search on the home page to see details."); }}>TRACK NOW</button>
                </div>
                <div className="phone-recent-activities">
                  <h6>RECENT SHIPMENTS</h6>
                  <div className="mini-card-activity">
                    <span className="dot-green"></span>
                    <div>
                      <p className="act-awb">ON-54321-EXP</p>
                      <p className="act-status">Out for Delivery</p>
                    </div>
                  </div>
                  <div className="mini-card-activity">
                    <span className="dot-blue"></span>
                    <div>
                      <p className="act-awb">REF-88301</p>
                      <p className="act-status">In Transit - Hub</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="promo-downloads">
            <span className="download-label">SCAN TO DOWNLOAD</span>
            <div className="qr-codes-grid">
              <div className="qr-box">
                <div className="mock-qr-code">
                  <div className="qr-dot qr-pos-1"></div>
                  <div className="qr-dot qr-pos-2"></div>
                  <div className="qr-dot qr-pos-3"></div>
                </div>
                <div className="qr-badge">
                  <FaGooglePlay className="badge-icon" />
                  <span>Google Play</span>
                </div>
              </div>

              <div className="qr-box">
                <div className="mock-qr-code">
                  <div className="qr-dot qr-pos-1"></div>
                  <div className="qr-dot qr-pos-2"></div>
                  <div className="qr-dot qr-pos-3"></div>
                </div>
                <div className="qr-badge">
                  <FaApple className="badge-icon" />
                  <span>App Store</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Words That Guide Us */}
      <section className="quotes-section">
        <div className="quotes-container">
          <img
            src="/images/founder_portrait.png"
            alt="Founder Mr. Subhasish Chakraborty"
            className="quote-founder-img"
          />
          <div className="quote-text-box">
            <span className="quote-icon">“</span>
            <blockquote className="quote-text">
              When you build something meaningful, it's people and their stories that move us forward.
            </blockquote>
            <cite className="quote-author">Mr. Subhasish Chakraborty</cite>
            <p className="quote-author-title">Founder, Chairman & Managing Director</p>
            <button className="quote-btn" onClick={(e) => { e.preventDefault(); alert("Strategic vision booklet downloading in background..."); }}>READ OUR STRATEGIC VISION</button>
          </div>
        </div>
      </section>

      {/* 7. Brands Ticker */}
      <section className="brands-ticker-section">
        <h3 className="brands-ticker-title">BRANDS THAT TRUST US</h3>
        <div className="ticker-wrapper">
          <div className="ticker-content">
            <span>OLA ELECTRIC</span>
            <span>BIRKENSTOCK</span>
            <span>NYKAA</span>
            <span>ZOMATO</span>
            <span>FLIPKART</span>
            <span>JIO DIGITAL</span>
            <span>OLA ELECTRIC</span>
            <span>BIRKENSTOCK</span>
            <span>NYKAA</span>
            <span>ZOMATO</span>
            <span>FLIPKART</span>
            <span>JIO DIGITAL</span>
          </div>
        </div>
      </section>

      {/* 8. Awards Section */}
      <section className="awards-section">
        <div className="awards-container">
          <div className="awards-title-col">
            <h2 className="awards-main-title">AWARDS</h2>
          </div>
          
          <div className="awards-grid">
            <div className="award-card-large">
              <BiAward className="award-icon-large" />
              <h4>APPROVED AS GREAT PLACE TO WORK FOR 2026</h4>
              <p>Recognized for outstanding workplace culture, diversity, employee empowerment, and career growth pathways.</p>
              <button className="btn-award-read" onClick={(e) => { e.preventDefault(); alert("Full awards booklet downloading..."); }}>READ ARTICLE</button>
            </div>

            <div className="awards-right-stack">
              <div className="award-card-small">
                <div className="award-sm-header">
                  <BiShieldQuarter className="award-icon-sm" />
                  <h5>LOGISTICS LEADERSHIP AWARD</h5>
                </div>
                <p>Awarded for excellence in nationwide shipping networks and supply chain resilience.</p>
                <button className="btn-award-read" onClick={(e) => { e.preventDefault(); alert("Award Details loading..."); }}>VIEW MORE</button>
              </div>

              <div className="award-card-small">
                <div className="award-sm-header">
                  <BiAward className="award-icon-sm" />
                  <h5>CUSTOMER EXCELLENCE</h5>
                </div>
                <p>Voted best-in-class support desk and dispute resolution service in logistics.</p>
                <button className="btn-award-read" onClick={(e) => { e.preventDefault(); alert("Award Details loading..."); }}>VIEW MORE</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <SupportCards />
    </div>
  );
};

export default Services;
