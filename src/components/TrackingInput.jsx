import React, { useState, useEffect } from 'react';
import { BiRefresh } from 'react-icons/bi';
import { CgSpinner } from 'react-icons/cg';
import './TrackingInput.css';

const TrackingInput = ({ activeTab, setActiveTab, onSearch, loading }) => {
  const [trackBy, setTrackBy] = useState('shipment'); // 'shipment' or 'reference'
  const [inputValue, setInputValue] = useState('ON-54321-EXP'); // Pre-fill with demo AWB
  const [captchaText, setCaptchaText] = useState('');
  const [userCaptcha, setUserCaptcha] = useState('');
  const [error, setError] = useState('');

  // Generate a random captcha code
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Avoid confusing chars like O, 0, I, 1
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
    setUserCaptcha(result); // Pre-fill with the correct captcha for ease of testing
  };

  // Generate captcha on mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  // Update parent tab state when radio button changes
  useEffect(() => {
    if (trackBy === 'shipment') {
      setActiveTab('AWB'); // Default to AWB/Shipment
      setInputValue('ON-54321-EXP'); // Pre-fill with demo AWB
    } else {
      setActiveTab('Reference');
      setInputValue('REF-88301'); // Pre-fill with demo reference
    }
    setError('');
  }, [trackBy, setActiveTab]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedVal = inputValue.trim();
    const trimmedCaptcha = userCaptcha.trim();

    if (!trimmedVal) {
      setError(`Please enter a valid ${trackBy === 'shipment' ? 'Shipment' : 'Reference'} Number.`);
      return;
    }

    if (!trimmedCaptcha) {
      setError('Please enter the captcha code.');
      return;
    }

    if (trimmedCaptcha.toUpperCase() !== captchaText) {
      setError('Invalid captcha code. Please try again.');
      generateCaptcha();
      return;
    }

    setError('');
    onSearch(trimmedVal);
  };

  return (
    <form className="dtdc-tracking-form" onSubmit={handleSubmit}>
      {/* 1. Track By Radios */}
      <div className="track-by-container">
        <span className="track-by-label">Track By:</span>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="trackBy"
              value="shipment"
              checked={trackBy === 'shipment'}
              onChange={() => setTrackBy('shipment')}
              disabled={loading}
            />
            <span className="custom-radio"></span>
            Shipment Number
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="trackBy"
              value="reference"
              checked={trackBy === 'reference'}
              onChange={() => setTrackBy('reference')}
              disabled={loading}
            />
            <span className="custom-radio"></span>
            Reference Number
          </label>
        </div>
      </div>

      {/* 2. Main Input */}
      <div className="form-field-group">
        <input
          type="text"
          className="dtdc-input-field"
          placeholder={
            trackBy === 'shipment'
              ? 'Enter Shipment Number (e.g. ON-54321-EXP)'
              : 'Enter Reference Number (e.g. REF-88301)'
          }
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (e.target.value.trim()) setError('');
          }}
          disabled={loading}
        />
      </div>

      {/* 3. Captcha Section */}
      <div className="captcha-wrapper">
        <div className="captcha-box-display">
          <span className="captcha-noise-line"></span>
          <span className="captcha-noise-line-2"></span>
          <span className="captcha-code-text">{captchaText}</span>
        </div>
        <button
          type="button"
          className="btn-captcha-refresh"
          onClick={generateCaptcha}
          title="Refresh Captcha"
          disabled={loading}
        >
          <BiRefresh />
        </button>
        <input
          type="text"
          className="captcha-input-field"
          placeholder="Enter captcha"
          value={userCaptcha}
          onChange={(e) => {
            setUserCaptcha(e.target.value);
            if (e.target.value.trim()) setError('');
          }}
          disabled={loading}
          maxLength={6}
        />
      </div>

      {/* 4. Error message */}
      {error && <p className="dtdc-error-text">{error}</p>}

      {/* 5. Submit Button */}
      <button type="submit" className="btn-dtdc-track" disabled={loading}>
        {loading ? (
          <>
            <CgSpinner className="dtdc-spinner" />
            <span>Tracking...</span>
          </>
        ) : (
          <span>TRACK ORDER NOW</span>
        )}
      </button>

      {/* 6. Footer note */}
      <div className="dtdc-form-footer">
        <h5 className="footer-note-title">Can't Find Your Order Details?</h5>
        <p className="footer-note-desc">
          Your AWB / Tracking number was sent to you via Email and SMS at the time of order confirmation.
        </p>
      </div>
    </form>
  );
};

export default TrackingInput;
