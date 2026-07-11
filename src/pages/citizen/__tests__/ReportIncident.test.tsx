import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import ReportIncident from '../ReportIncident';

describe('ReportIncident Page Form Integration', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('renders hazard logging form elements with custom validation states', () => {
    render(<ReportIncident />);
    expect(screen.getByText('Report Local Hazard')).toBeInTheDocument();
    expect(screen.getByText('Hazard Type')).toBeInTheDocument();
    expect(screen.getByText('Inundation Severity')).toBeInTheDocument();
  });

  it('triggers geotag geolocation retrieval and fetches coords', () => {
    render(<ReportIncident />);
    
    const gpsBtn = screen.getByRole('button', { name: /Get GPS/i });
    fireEvent.click(gpsBtn);

    // Synchronously advance fake timers within act()
    act(() => {
      vi.advanceTimersByTime(750);
    });

    expect(screen.getByText(/Validated GPS Coords/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue('Anik Wadala Link Rd, near Bus Terminal')).toBeInTheDocument();
  });

  it('displays success panel upon proper form submission', () => {
    render(<ReportIncident />);
    
    const descInput = screen.getByPlaceholderText(/Briefly state severity/i);
    const locInput = screen.getByPlaceholderText(/Street name or landmark details/i);

    fireEvent.change(descInput, { target: { value: 'Severe drainage blockage at Sector 4' } });
    fireEvent.change(locInput, { target: { value: 'Sion Circle Link Road' } });

    const submitBtn = screen.getByRole('button', { name: /Submit Official Report/i });
    fireEvent.click(submitBtn);

    act(() => {
      vi.advanceTimersByTime(950);
    });

    expect(screen.getByText('Incident Logged Successfully')).toBeInTheDocument();
    expect(screen.getByText('Forwarded to Control Center')).toBeInTheDocument();
  });
});
