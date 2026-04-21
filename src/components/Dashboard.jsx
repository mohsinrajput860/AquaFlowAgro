import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Power, Bell, Activity, Map as MapIcon, LogOut, CheckCircle, AlertCircle, Droplets, Clock, MapPin, Settings, Server, Wifi, WifiOff } from 'lucide-react';
import './Dashboard.css';
import InfoCard from './InfoCard';
import MapDiagram from './MapDiagram';

export default function Dashboard({ isWaterFlowActive, setIsWaterFlowActive }) {
  const navigate = useNavigate();
  const [showNotification, setShowNotification] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  // ESP8266 Configuration
  const [espIp, setEspIp] = useState(localStorage.getItem('espIp') || '192.168.1.100');
  const [isEspOnline, setIsEspOnline] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const espUrl = `http://${espIp}`;

  // Helper to send commands to ESP
  const sendEspCommand = async (endpoint) => {
    try {
      setIsSyncing(true);
      const response = await fetch(`${espUrl}/${endpoint}`, { mode: 'cors' });
      if (response.ok) {
        console.log(`Command /${endpoint} sent successfully`);
        return true;
      }
    } catch (error) {
      console.error(`Failed to send command /${endpoint}:`, error);
    } finally {
      setIsSyncing(false);
    }
    return false;
  };

  // Polling logic to check ESP status and sensor notifications
  const checkEspStatus = useCallback(async () => {
    try {
      setIsSyncing(true);
      // We expect /status to return {"request": true/false, "motor": "open"/"closed"}
      const response = await fetch(`${espUrl}/status`, { 
        mode: 'cors',
        signal: AbortController.timeout ? AbortController.timeout(3000) : null 
      });
      
      if (response.ok) {
        const data = await response.json();
        setIsEspOnline(true);
        
        // Handle Notification Signal from ESP (Sensor Trigger)
        if (data.request && !isWaterFlowActive) {
          setShowNotification(true);
        } else {
          setShowNotification(false);
        }

        // Sync local motor state with hardware state
        if (data.motor === 'open' && !isWaterFlowActive) setIsWaterFlowActive(true);
        if (data.motor === 'closed' && isWaterFlowActive) setIsWaterFlowActive(false);
      } else {
        setIsEspOnline(false);
      }
    } catch (error) {
      setIsEspOnline(false);
    } finally {
      setIsSyncing(false);
    }
  }, [espUrl, isWaterFlowActive, setIsWaterFlowActive]);

  // Set up polling interval
  useEffect(() => {
    const interval = setInterval(checkEspStatus, 5000); // Check every 5 seconds
    checkEspStatus(); // Initial check
    return () => clearInterval(interval);
  }, [checkEspStatus]);

  const handleAllowFlow = async () => {
    const success = await sendEspCommand('open');
    if (success) {
      setIsWaterFlowActive(true);
      setShowModal(false);
      setShowNotification(false);
    } else {
      alert("Failed to connect to ESP8266. Check IP and Network.");
    }
  };

  const handleStopSystem = async () => {
    const success = await sendEspCommand('close');
    if (success) {
      setIsWaterFlowActive(false);
    } else {
      alert("Failed to send stop command to ESP8266.");
    }
  };

  const saveSettings = () => {
    localStorage.setItem('espIp', espIp);
    setShowSettings(false);
    checkEspStatus();
  };

  const handleDenyFlow = () => {
    setShowModal(false);
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="animate-fade-in">
        {/* Topbar */}
        <header className="topbar shadow-soft">
          <div className="topbar-logo">
            <div className="logo-icon">
              <Droplets size={32} color="var(--primary)" fill="rgba(2, 132, 199, 0.2)" />
            </div>
            <h1>AquaFlow Agro</h1>
            <button 
              className="btn-secondary" 
              style={{marginLeft: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', padding: '0.5rem 1rem'}} 
              onClick={() => navigate('/diagram')}
            >
              <MapIcon size={18} />
              System Map
            </button>
          </div>
          <div className="topbar-actions">
            <div className={`system-status ${isEspOnline ? 'online' : 'offline'}`}>
              <span className={`status-dot ${isEspOnline ? 'online' : 'offline'}`}></span>
              {isEspOnline ? 'ESP Online' : 'ESP Offline'}
              {isSyncing && <div className="sync-spinner"></div>}
            </div>
            
            <button className="btn-icon" onClick={() => setShowSettings(!showSettings)} title="ESP Settings">
              <Settings size={20} />
            </button>

            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={18} style={{marginRight: '8px'}} />
              Logout
            </button>
          </div>
        </header>

        {/* ESP Settings Drawer */}
        {showSettings && (
          <div className="settings-drawer animate-slide-down shadow-soft">
            <div className="settings-header">
              <h3><Server size={18} /> ESP8266 Configuration</h3>
              <p>Set modules IP address for direct communication</p>
            </div>
            <div className="settings-body">
              <div className="input-group">
                <label>ESP IP Address</label>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input 
                    type="text" 
                    value={espIp} 
                    onChange={(e) => setEspIp(e.target.value)} 
                    placeholder="192.168.1.100"
                  />
                  <button className="btn btn-primary" onClick={saveSettings}>Save</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <main className="dashboard-main">
          {/* Hero Section */}
          <section className="dashboard-hero shadow-soft">
            <div className="hero-content">
              <h2>Precision Irrigation Infrastructure</h2>
              <p>
                AquaFlow Agro utilizes state-of-the-art tunnel irrigation technology 
                to deliver water with surgical precision. Our automated DC motors and 
                ultrasonic sensors ensure that every gallon is managed efficiently.
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-value">98%</span>
                  <span className="stat-label">Efficiency</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">24/7</span>
                  <span className="stat-label">Monitoring</span>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <img src="/tunnel_irrigation.png" alt="Tunnel Irrigation System" />
            </div>
          </section>

          <div className="dashboard-grid">
            {/* Flow Control Card */}
            <InfoCard 
              title="System Control Node" 
              icon={Activity}
              status={isWaterFlowActive ? 'success' : 'default'}
              footer={
                <>
                  <span><MapPin size={14} style={{marginRight: '4px'}} /> Sectors: B-42, C-18</span>
                  <span>Active Channels: {isWaterFlowActive ? '2' : '0'}</span>
                </>
              }
            >
              <div className={`status-indicator-large ${isWaterFlowActive ? 'active' : 'inactive'}`}>
                <Droplets size={72} strokeWidth={1.5} />
                <div className="status-label-group">
                  <span className="status-text">{isWaterFlowActive ? 'FLOW ACTIVE' : 'SYSTEM IDLE'}</span>
                  <span className="status-subtext">Precision Gate Management</span>
                </div>
                {isWaterFlowActive && (
                  <div style={{ marginTop: '2rem', animation: 'fadeIn 0.5s ease-out' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem', fontWeight: 500 }}>
                      <Droplets size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                      Water flow is authorized and active.
                    </p>
                    <button className="btn btn-danger" onClick={handleStopSystem} style={{ padding: '0.6rem 2.5rem', borderRadius: '30px', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)' }}>
                      Stop System
                    </button>
                  </div>
                )}
              </div>
            </InfoCard>

            {/* Request Monitoring Card */}
            <InfoCard 
              title="Request Monitoring Hub" 
              icon={Bell}
              status={showNotification ? 'alert' : 'success'}
              footer={
                <>
                  <span><Clock size={14} style={{marginRight: '4px'}} /> Last sync: Just now</span>
                  <span>Security: High-Priority</span>
                </>
              }
            >
              {showNotification ? (
                <div className="alert-content">
                  <div className="alert-icon-wrapper">
                    <AlertCircle size={56} strokeWidth={1.5} />
                  </div>
                  <h4>Pending Authorization</h4>
                  <p>Sensor grid B-42 reports low soil moisture. Requesting secondary gate activation.</p>
                  <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Review & Authorize
                  </button>
                </div>
              ) : (
                <div className="no-alert-content">
                  <div style={{ marginBottom: '1.5rem', opacity: 0.9 }}>
                    <CheckCircle size={64} strokeWidth={1.5} />
                  </div>
                  <h4>System Synchronized</h4>
                  <p>All sensors functioning within normal parameters. No pending requests.</p>
                </div>
              )}
            </InfoCard>
          </div>
        </main>
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card animate-fade-in">
            <div style={{ 
              background: 'var(--accent-red-light)', 
              width: '80px', 
              height: '80px', 
              borderRadius: '24px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem' 
            }}>
               <AlertCircle size={40} color="var(--accent-red)" />
            </div>
            <h3>Critical Flow Authorization</h3>
            <p style={{ marginBottom: '2.5rem' }}>You are about to activate automated gates in Sector B-42. This action will redirect main reservoir flow to sub-tunnel 4. Do you approve?</p>
            <div className="modal-actions">
              <button className="btn btn-danger" onClick={handleDenyFlow}>Decline</button>
              <button className="btn btn-success" onClick={handleAllowFlow}>Approve Access</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
