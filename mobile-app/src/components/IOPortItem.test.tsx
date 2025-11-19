import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import IOPortItem from './IOPortItem';
import { IO } from '../models';

describe('IOPortItem', () => {
  const mockOnAssignDevice = jest.fn();

  beforeEach(() => {
    mockOnAssignDevice.mockClear();
  });

  it('should render port label correctly for DO', () => {
    render(
      <IOPortItem
        portNumber={5}
        portType="DO"
        onAssignDevice={mockOnAssignDevice}
      />
    );
    expect(screen.getByText('DO 5')).toBeInTheDocument();
  });

  it('should render port label correctly for DI', () => {
    render(
      <IOPortItem
        portNumber={3}
        portType="DI"
        onAssignDevice={mockOnAssignDevice}
      />
    );
    expect(screen.getByText('DI 3')).toBeInTheDocument();
  });

  it('should show "Assign device" button when no IO is assigned', () => {
    render(
      <IOPortItem
        portNumber={1}
        portType="DO"
        onAssignDevice={mockOnAssignDevice}
      />
    );
    expect(screen.getByText('Assign device')).toBeInTheDocument();
  });

  it('should call onAssignDevice when "Assign device" button is clicked', () => {
    render(
      <IOPortItem
        portNumber={1}
        portType="DO"
        onAssignDevice={mockOnAssignDevice}
      />
    );
    const assignButton = screen.getByText('Assign device');
    fireEvent.click(assignButton);
    expect(mockOnAssignDevice).toHaveBeenCalledTimes(1);
  });

  it('should display IO name when IO is assigned', () => {
    const mockIO: IO = {
      id: 'io-1',
      name: 'Main Valve',
      ioAddress: 1,
      ioType: { id: 4, name: 'Digital Output' }
    };

    render(
      <IOPortItem
        portNumber={1}
        portType="DO"
        io={mockIO}
        onAssignDevice={mockOnAssignDevice}
      />
    );
    expect(screen.getByText('Main Valve')).toBeInTheDocument();
    expect(screen.queryByText('Assign device')).not.toBeInTheDocument();
  });
});
