import React, { useState } from 'react';
import './InfoPopup.css';

interface InfoPopupProps {
  isOpen: boolean;
  onClose: (doNotShowAgain: boolean) => void;
}

const InfoPopup: React.FC<InfoPopupProps> = ({ isOpen, onClose }) => {
  const [doNotShowAgain, setDoNotShowAgain] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    onClose(doNotShowAgain);
  };

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h3>Configuration & Wiring</h3>
          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <div className="popup-body">
          <p>
            This screen shows all the digital inputs and outputs available on your device.
          </p>
          <p>
            <strong>Digital Outputs (DO):</strong> Control devices like valves, pumps, and other equipment.
          </p>
          <p>
            <strong>Digital Inputs (DI):</strong> Receive signals from sensors and switches.
          </p>
          <p>
            You can assign devices to empty ports by clicking "Assign device" next to any available port.
          </p>
        </div>
        <div className="popup-footer">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={doNotShowAgain}
              onChange={(e) => setDoNotShowAgain(e.target.checked)}
            />
            <span>Do not show again</span>
          </label>
          <button className="ok-button" onClick={handleClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoPopup;
