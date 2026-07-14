import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BiUser, BiLockAlt, BiShow, BiHide } from 'react-icons/bi';
import Logo from '../components/Logo';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('admin@onexpress.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email === 'admin@onexpress.com' && password === 'password123') {
        setSuccess(true);
        setLoading(false);
        setTimeout(() => {
          navigate('/admin'); // Redirect to admin dashboard after login
        }, 1500);
      } else {
        setError('Invalid email or password. Please use the demo credentials.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="login-page-container animate-fade-in">
      <div className="login-card">
        {/* Brand Header */}
        <div className="login-brand-header">
          <Logo size={46} showText={true} />
          <h2 className="login-title">Portal Sign In</h2>
          <p className="login-subtitle">Access your enterprise logistics dashboard.</p>
        </div>

        {/* Demo Credentials Box */}
        <div className="demo-credentials-banner">
          <span className="demo-banner-title">🔑 DEMO CREDENTIALS</span>
          <div className="demo-details">
            <span>Email: <strong>admin@onexpress.com</strong></span>
            <span>Password: <strong>password123</strong></span>
          </div>
        </div>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleLogin}>
          {/* Email Field */}
          <div className="login-field-group">
            <label className="login-field-label">Email Address</label>
            <div className="login-input-wrapper">
              <span className="login-input-icon"><BiUser /></span>
              <input
                type="email"
                className="login-input"
                placeholder="enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading || success}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="login-field-group">
            <label className="login-field-label">Password</label>
            <div className="login-input-wrapper">
              <span className="login-input-icon"><BiLockAlt /></span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="login-input"
                placeholder="enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading || success}
              />
              <button
                type="button"
                className="btn-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading || success}
              >
                {showPassword ? <BiHide /> : <BiShow />}
              </button>
            </div>
          </div>

          {error && <p className="login-error-text">{error}</p>}
          {success && <p className="login-success-text">✓ Login Successful! Redirecting...</p>}

          {/* Action Buttons */}
          <button type="submit" className="btn-login-submit" disabled={loading || success}>
            {loading ? 'Signing In...' : 'Sign In to Portal'}
          </button>
        </form>
        
        <div className="login-card-footer">
          <a href="#forgot" className="forgot-link">Forgot Password?</a>
          <span className="bullet"></span>
          <a href="#register" className="forgot-link">Register Business Account</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
