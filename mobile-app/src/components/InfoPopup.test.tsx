import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import InfoPopup from './InfoPopup';

describe('InfoPopup', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    mockOnClose.mockClear();
  });

  it('should not render when isOpen is false', () => {
    const { container } = render(<InfoPopup isOpen={false} onClose={mockOnClose} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render when isOpen is true', () => {
    render(<InfoPopup isOpen={true} onClose={mockOnClose} />);
    expect(screen.getByText('Configuration & Wiring')).toBeInTheDocument();
  });

  it('should display information about digital outputs and inputs', () => {
    render(<InfoPopup isOpen={true} onClose={mockOnClose} />);
    expect(screen.getByText(/Digital Outputs/)).toBeInTheDocument();
    expect(screen.getByText(/Digital Inputs/)).toBeInTheDocument();
  });

  it('should call onClose with false when OK is clicked without checkbox', () => {
    render(<InfoPopup isOpen={true} onClose={mockOnClose} />);
    const okButton = screen.getByText('OK');
    fireEvent.click(okButton);
    expect(mockOnClose).toHaveBeenCalledWith(false);
  });

  it('should call onClose with true when OK is clicked with checkbox checked', () => {
    render(<InfoPopup isOpen={true} onClose={mockOnClose} />);
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    const okButton = screen.getByText('OK');
    fireEvent.click(okButton);
    expect(mockOnClose).toHaveBeenCalledWith(true);
  });

  it('should call onClose when close button is clicked', () => {
    render(<InfoPopup isOpen={true} onClose={mockOnClose} />);
    const closeButton = screen.getByText('×');
    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should call onClose when overlay is clicked', () => {
    const { container } = render(<InfoPopup isOpen={true} onClose={mockOnClose} />);
    const overlay = container.querySelector('.popup-overlay');
    fireEvent.click(overlay!);
    expect(mockOnClose).toHaveBeenCalled();
  });
});
