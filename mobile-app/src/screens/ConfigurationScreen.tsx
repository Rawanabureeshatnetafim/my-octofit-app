import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DeviceTree, IO, IO_TYPE_DIGITAL_INPUT, IO_TYPE_DIGITAL_OUTPUT } from '../models';
import { deviceApi } from '../services/api';
import { getPopupPreference, savePopupPreference } from '../utils/storage';
import InfoPopup from '../components/InfoPopup';
import ConfirmDialog from '../components/ConfirmDialog';
import IOPortItem from '../components/IOPortItem';
import './ConfigurationScreen.css';

const TOTAL_DIGITAL_OUTPUTS = 16;
const TOTAL_DIGITAL_INPUTS = 8;

const ConfigurationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { deviceId } = useParams<{ deviceId: string }>();
  const [deviceTree, setDeviceTree] = useState<DeviceTree | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'DO' | 'DI'>('DO');
  const [showInfoPopup, setShowInfoPopup] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Mock farmId - in a real app, this would come from context or auth
  const farmId = 'farm-123';

  useEffect(() => {
    loadDeviceTree();
    checkPopupPreference();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deviceId]);

  const loadDeviceTree = async () => {
    if (!deviceId) {
      setError('Device ID is required');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await deviceApi.getDeviceTree(deviceId);
      setDeviceTree(data);
      setError(null);
    } catch (err) {
      console.error('Error loading device tree:', err);
      setError('Failed to load device configuration. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const checkPopupPreference = () => {
    if (!deviceId) return;
    const doNotShowAgain = getPopupPreference(deviceId, farmId);
    if (!doNotShowAgain) {
      setShowInfoPopup(true);
    }
  };

  const handleCloseInfoPopup = (doNotShowAgain: boolean) => {
    setShowInfoPopup(false);
    if (deviceId && doNotShowAgain) {
      savePopupPreference(deviceId, farmId, true);
    }
  };

  const handleBackClick = () => {
    if (hasChanges) {
      setShowConfirmDialog(true);
    } else {
      navigate(-1);
    }
  };

  const handleConfirmNavigation = () => {
    setShowConfirmDialog(false);
    navigate(-1);
  };

  const handleCancelNavigation = () => {
    setShowConfirmDialog(false);
  };

  const handleAssignDevice = (portType: 'DO' | 'DI', portNumber: number) => {
    // TODO: Implement assign device functionality
    console.log(`Assign device to ${portType} ${portNumber}`);
    setHasChanges(true);
  };

  const getDigitalOutputs = (): IO[] => {
    if (!deviceTree) return [];
    return deviceTree.ios.filter(io => io.ioType.id === IO_TYPE_DIGITAL_OUTPUT);
  };

  const getDigitalInputs = (): IO[] => {
    if (!deviceTree) return [];
    return deviceTree.ios.filter(io => io.ioType.id === IO_TYPE_DIGITAL_INPUT);
  };

  const getIOForPort = (portType: 'DO' | 'DI', portNumber: number): IO | undefined => {
    const ios = portType === 'DO' ? getDigitalOutputs() : getDigitalInputs();
    return ios.find(io => io.ioAddress === portNumber);
  };

  const renderPorts = () => {
    const totalPorts = activeTab === 'DO' ? TOTAL_DIGITAL_OUTPUTS : TOTAL_DIGITAL_INPUTS;
    const ports = [];

    for (let i = 1; i <= totalPorts; i++) {
      const io = getIOForPort(activeTab, i);
      ports.push(
        <IOPortItem
          key={`${activeTab}-${i}`}
          portNumber={i}
          portType={activeTab}
          io={io}
          onAssignDevice={() => handleAssignDevice(activeTab, i)}
        />
      );
    }

    return ports;
  };

  const getActiveIOCount = (): number => {
    return activeTab === 'DO' ? getDigitalOutputs().length : getDigitalInputs().length;
  };

  const getTotalPorts = (): number => {
    return activeTab === 'DO' ? TOTAL_DIGITAL_OUTPUTS : TOTAL_DIGITAL_INPUTS;
  };

  if (loading) {
    return (
      <div className="configuration-screen">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading configuration...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="configuration-screen">
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button className="retry-button" onClick={loadDeviceTree}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="configuration-screen">
      <header className="screen-header">
        <button className="back-button" onClick={handleBackClick}>
          ← Back
        </button>
        <h1 className="screen-title">Configuration</h1>
      </header>

      <div className="tabs-container">
        <button
          className={`tab-button ${activeTab === 'DO' ? 'active' : ''}`}
          onClick={() => setActiveTab('DO')}
        >
          Digital Outputs
        </button>
        <button
          className={`tab-button ${activeTab === 'DI' ? 'active' : ''}`}
          onClick={() => setActiveTab('DI')}
        >
          Digital Inputs
        </button>
      </div>

      <div className="content-container">
        <div className="section-header">
          <h2 className="section-title">
            {activeTab === 'DO' ? 'Digital Outputs' : 'Digital Inputs'}
          </h2>
          <p className="port-count">
            {getActiveIOCount()} / {getTotalPorts()} ports configured
          </p>
        </div>

        <div className="ports-list">
          {renderPorts()}
        </div>
      </div>

      <InfoPopup isOpen={showInfoPopup} onClose={handleCloseInfoPopup} />
      
      <ConfirmDialog
        isOpen={showConfirmDialog}
        title="Unsaved Changes"
        message="You have unsaved changes. Are you sure you want to leave this screen?"
        onConfirm={handleConfirmNavigation}
        onCancel={handleCancelNavigation}
      />
    </div>
  );
};

export default ConfigurationScreen;
