import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './DeviceOverviewScreen.css';

const DeviceOverviewScreen: React.FC = () => {
  const navigate = useNavigate();
  const { deviceId } = useParams<{ deviceId: string }>();

  const handleNavigateToConfiguration = () => {
    navigate(`/device/${deviceId}/configuration`);
  };

  return (
    <div className="device-overview-screen">
      <header className="overview-header">
        <h1 className="overview-title">Device Overview</h1>
        <p className="device-id">Device ID: {deviceId}</p>
      </header>

      <div className="overview-content">
        <div className="overview-card">
          <h2>Device Information</h2>
          <p>View and manage your device settings and configuration.</p>
        </div>

        <button
          className="config-button"
          onClick={handleNavigateToConfiguration}
        >
          Configuration & Wiring
        </button>

        <div className="info-section">
          <h3>Quick Actions</h3>
          <ul>
            <li>View device status</li>
            <li>Check connectivity</li>
            <li>Manage IO ports</li>
            <li>Configure settings</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DeviceOverviewScreen;
