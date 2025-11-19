import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DeviceOverviewScreen from './screens/DeviceOverviewScreen';
import ConfigurationScreen from './screens/ConfigurationScreen';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/device/device-123" replace />} />
          <Route path="/device/:deviceId" element={<DeviceOverviewScreen />} />
          <Route path="/device/:deviceId/configuration" element={<ConfigurationScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
