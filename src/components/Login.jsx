import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Droplets, Leaf, Mail, Lock } from 'lucide-react';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === '123456') {
      navigate('/dashboard');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card shadow-soft animate-fade-in">
        {/* Left Side - Welcome Content with background image */}
        <div className="login-welcome">
          <div className="welcome-content">
            <h2>Harness the Power of Smart Irrigation</h2>
            <p>Monitor real-time water flow, manage tunnel gates, and optimize your agricultural yield with AquaFlow Agro's precision technology.</p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-wrapper">
          <div className="login-header">
            <div className="logo">
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Droplets size={40} color="var(--primary)" fill="rgba(2, 132, 199, 0.1)" />
                <Leaf size={18} color="var(--accent-green)" fill="var(--accent-green)" style={{ position: 'absolute', bottom: 0, right: -5 }} />
              </div>
              <h2>AquaFlow Agro</h2>
            </div>
            <p className="login-subtitle">Secure Admin Access</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message">{error}</div>}
            
            <div className="floating-group">
              <div className="input-container">
                <div className="field-icon">
                  <Mail size={18} />
                </div>
                <input 
                  type="text" 
                  className="floating-input" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder=" "
                  required
                />
                <label className="floating-label">Username or Email</label>
              </div>
            </div>

            <div className="floating-group">
              <div className="input-container">
                <div className="field-icon">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="floating-input" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder=" "
                  required
                />
                <label className="floating-label">Password</label>
                <button 
                  type="button" 
                  className="btn-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary login-btn">
              Sign In to Dashboard
            </button>
          </form>
          
          <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            &copy; 2024 AquaFlow Agro. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
