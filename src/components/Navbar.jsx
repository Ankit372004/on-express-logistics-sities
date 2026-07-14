import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BiChevronDown, BiChevronRight } from 'react-icons/bi';
import Logo from './Logo';
import ShipNowModal from './ShipNowModal';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [showShipModal, setShowShipModal] = useState(false);

  const handleNavClick = (e, targetId) => {
    if (window.location.pathname !== '/') {
      e.preventDefault();
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
      return;
    }

    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="navbar-logo">
            <Logo size={36} showText={true} />
          </Link>

          <div className="navbar-links">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="nav-link">Track Shipment</Link>
            
            <div className="nav-item-dropdown">
              <span className="nav-link dropdown-trigger">
                Shipment <BiChevronDown className="chevron-icon" />
              </span>
              <div className="dropdown-menu-list">
                <div className="nested-dropdown-trigger">
                  <span className="dropdown-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                    Master <BiChevronRight size={16} />
                  </span>
                  <div className="nested-dropdown-menu">
                    <Link to="/admin?view=master&tab=office" className="dropdown-item">Office</Link>
                    <Link to="/admin?view=master&tab=party" className="dropdown-item">Party</Link>
                    <Link to="/admin?view=master&tab=item" className="dropdown-item">Item</Link>
                    <Link to="/admin?view=master&tab=station" className="dropdown-item">Station</Link>
                    <Link to="/admin?view=master&tab=unit" className="dropdown-item">Unit</Link>
                    <Link to="/admin?view=master&tab=vehicle" className="dropdown-item">Vehicle</Link>
                    <Link to="/admin?view=master&tab=user" className="dropdown-item">User</Link>
                    <Link to="/admin?view=master&tab=rate" className="dropdown-item">Rate</Link>
                    <Link to="/admin?view=master&tab=franchise" className="dropdown-item">Franchise</Link>
                  </div>
                </div>
                <Link to="/admin?view=manager-master" className="dropdown-item">Manager Master</Link>
                <Link to="/admin?view=new" className="dropdown-item">NEW</Link>
                <Link to="/admin?view=manager-consignment" className="dropdown-item">Manager Consignment</Link>
                <Link to="/admin?view=voucher" className="dropdown-item">Voucher</Link>
                <Link to="/admin?view=reports" className="dropdown-item">Reports</Link>
              </div>
            </div>

            <Link to="/services" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="nav-link">Services</Link>
            <Link to="/features" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="nav-link">Features</Link>
            <a href="#support" onClick={(e) => handleNavClick(e, 'support')} className="nav-link">Support</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')} className="nav-link">FAQs</a>
          </div>

          <div className="navbar-actions">
            <Link to="/login" className="btn-portal">Business Portal</Link>
            <button className="btn-ship-now" onClick={() => setShowShipModal(true)}>Ship Now</button>
          </div>
        </div>
      </nav>

      <ShipNowModal isOpen={showShipModal} onClose={() => setShowShipModal(false)} />
    </>
  );
};

export default Navbar;
