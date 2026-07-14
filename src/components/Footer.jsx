import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6'; // Modern X icon
import Logo from './Logo';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* 5-Column Grid */}
        <div className="footer-top-grid">
          {/* Column 1: Services */}
          <div className="footer-links-col">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links-list">
              <li><a href="#services">EXPRESS PARCEL</a></li>
              <li><a href="#services">EXPRESS PREMIUM</a></li>
              <li><a href="#services">AIRMAX New</a></li>
              <li><a href="#services">THIRD PARTY LOGISTICS</a></li>
              <li><a href="#services">INTERNATIONAL SHIPPING</a></li>
              <li><a href="#services">LTL (LESS THAN TRUCKLOAD)</a></li>
              <li><a href="#services">RAFTAAR</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div className="footer-links-col">
            <h4 className="footer-title">Solutions</h4>
            <ul className="footer-links-list">
              <li><a href="#solutions">PERSONAL COURIER</a></li>
              <li><a href="#solutions">E-COMMERCE</a></li>
              <li><a href="#solutions">BUSINESS-TO-BUSINESS</a></li>
              <li><a href="#solutions">TEMPERATURE CONTROLLED</a></li>
              <li><a href="#solutions">ONDC</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="footer-links-col">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links-list">
              <li><a href="#about">ABOUT US</a></li>
              <li><a href="#awards">AWARDS & RECOGNITION</a></li>
              <li><a href="#directors">BOARD OF DIRECTORS</a></li>
              <li><a href="#csr">CSR</a></li>
              <li><a href="#investors">INVESTOR RELATIONS</a></li>
            </ul>
          </div>

          {/* Column 4: Other Links */}
          <div className="footer-links-col">
            <h4 className="footer-title">Other Links</h4>
            <ul className="footer-links-list">
              <li><a href="#blogs">BLOGS</a></li>
              <li><a href="#features">FEATURES</a></li>
              <li><Link to="/">TRACK</Link></li>
              <li><a href="#commerce">RAPID COMMERCE</a></li>
              <li><a href="#enquiry">BUSINESS ENQUIRY</a></li>
            </ul>
          </div>

          {/* Column 5: Self Service */}
          <div className="footer-links-col">
            <h4 className="footer-title">Self Service</h4>
            <ul className="footer-links-list">
              <li><Link to="/login">CUSTOMER LOGIN</Link></li>
              <li><Link to="/login">CHANNEL PARTNER LOGIN</Link></li>
              <li><Link to="/login">EMPLOYEE LOGIN</Link></li>
              <li><a href="#bazaar">MY ON EXPRESS BAZAAR</a></li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom Bar: Brand Logo, Social Icons, App Downloads */}
        <div className="footer-bottom-row">
          {/* Logo & Copyright */}
          <div className="footer-brand-copyright">
            <Logo size={40} showText={true} textColor="#FFFFFF" />
            <p className="copyright-text-dtdc">
              © {new Date().getFullYear()} ON Express. All rights reserved.
            </p>
          </div>

          {/* Social Icons */}
          <div className="footer-social-section">
            <span className="social-label">Follow Us On Social:</span>
            <div className="social-icons-row">
              <a href="#facebook" className="social-icon-btn"><FaFacebookF /></a>
              <a href="#instagram" className="social-icon-btn"><FaInstagram /></a>
              <a href="#x" className="social-icon-btn"><FaXTwitter /></a>
              <a href="#youtube" className="social-icon-btn"><FaYoutube /></a>
            </div>
          </div>

          {/* App Downloads */}
          <div className="footer-app-downloads">
            <span className="app-download-label">Download MY ON EXPRESS APP</span>
            <div className="app-badges-row">
              <a href="#playstore" className="app-badge-mock btn-google-play">
                <span className="badge-sub">GET IT ON</span>
                <span className="badge-main">Google Play</span>
              </a>
              <a href="#appstore" className="app-badge-mock btn-app-store">
                <span className="badge-sub">Download on the</span>
                <span className="badge-main">App Store</span>
              </a>
              <a href="#webportal" className="app-badge-mock btn-web-portal">
                <span className="badge-sub">Access via</span>
                <span className="badge-main">Web Portal</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
