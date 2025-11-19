import React from 'react';
import { IO } from '../models';
import './IOPortItem.css';

interface IOPortItemProps {
  portNumber: number;
  portType: 'DO' | 'DI';
  io?: IO;
  onAssignDevice: () => void;
}

const IOPortItem: React.FC<IOPortItemProps> = ({
  portNumber,
  portType,
  io,
  onAssignDevice,
}) => {
  return (
    <div className="io-port-item">
      <div className="port-label">
        {portType} {portNumber}
      </div>
      <div className="port-content">
        {io ? (
          <div className="io-assigned">
            <span className="io-name">{io.name}</span>
          </div>
        ) : (
          <button className="assign-button" onClick={onAssignDevice}>
            Assign device
          </button>
        )}
      </div>
    </div>
  );
};

export default IOPortItem;
