import React, { useEffect } from 'react';
import { BiWorld, BiMapPin, BiTimeFive, BiMobile, BiCheckShield, BiStore, BiMoney, BiPackage, BiSupport } from 'react-icons/bi';
import FAQ from '../components/FAQ';
import './Features.css';

const Features = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuresList = [
    {
      icon: <BiMapPin />,
      title: "Nationwide Coverage",
      desc: "Reach every corner of the country with our expansive delivery network covering all 29 states."
    },
    {
      icon: <BiWorld />,
      title: "Global Network",
      desc: "Ship seamlessly to 220+ countries across the globe with our international logistics partners."
    },
    {
      icon: <BiTimeFive />,
      title: "Real-Time Tracking",
      desc: "Stay updated with minute-by-minute visibility on your shipments from dispatch to delivery."
    },
    {
      icon: <BiStore />,
      title: "PUDO (Pick-Up & Drop-Off)",
      desc: "Access thousands of convenient PUDO points nationwide to pick up or drop off your parcels."
    },
    {
      icon: <BiMobile />,
      title: "ON Express App",
      desc: "Book, track, and manage all your shipments directly from your smartphone anytime, anywhere."
    },
    {
      icon: <BiPackage />,
      title: "E-Commerce Ready",
      desc: "Seamless API integrations with major e-commerce platforms like Shopify, WooCommerce, and Magento."
    },
    {
      icon: <BiCheckShield />,
      title: "Trusted & Secure Handling",
      desc: "Advanced security protocols and insurance coverage to ensure your items are always safe."
    },
    {
      icon: <BiSupport />,
      title: "Dedicated Support",
      desc: "24/7 customer support team ready to resolve your queries and ensure smooth deliveries."
    },
    {
      icon: <BiMoney />,
      title: "Early COD Remittance",
      desc: "Get your Cash On Delivery (COD) funds remitted securely within 2 business days."
    }
  ];

  return (
    <div className="features-page animate-fade-in">
      
      {/* Hero Section */}
      <section className="features-hero">
        <img 
          src="/images/features_hero_bg_1782882614426.png" 
          alt="ON Express Logistics" 
          className="features-hero-bg" 
        />
        <div className="features-hero-content">
          <h1 className="features-hero-title">
            All You <span className="text-accent">Need</span>, In One Place
          </h1>
          <p className="features-hero-subtitle">
            Discover the features that make us India's most trusted logistics partner. 
            From personal deliveries to enterprise supply chains, ON Express handles it all.
          </p>
          <button className="btn-know-more">KNOW MORE</button>
        </div>
      </section>

      {/* Business Verticals Section */}
      <section className="business-verticals">
        <div className="section-header">
          <h2 className="section-title">
            BUSINESS <span className="text-accent">VERTICALS</span>
          </h2>
        </div>
        
        <div className="verticals-container">
          <div className="vertical-card">
            <img src="/images/personal_courier_1782882624708.png" alt="Personal Courier" className="vertical-card-img" />
            <div className="vertical-card-overlay">
              Personal Courier
            </div>
          </div>
          
          <div className="vertical-card">
            <img src="/images/bulk_shipping_1782882638835.png" alt="Bulk Shipping" className="vertical-card-img" />
            <div className="vertical-card-overlay">
              Bulk Shipping
            </div>
          </div>
          
          <div className="vertical-card">
            <img src="/images/ecommerce_shipping_1782882653581.png" alt="E-commerce Shipping" className="vertical-card-img" />
            <div className="vertical-card-overlay">
              E-commerce Shipping
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="key-features">
        <div className="section-header">
          <h2 className="section-title">
            <span className="text-accent">KEY</span> FEATURES
          </h2>
        </div>
        
        <div className="features-container">
          {featuresList.map((feature, index) => (
            <div className="feature-item" key={index}>
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <FAQ />
      
    </div>
  );
};

export default Features;
